#!/usr/bin/env python3
"""보드가 읽을 글을 여성 성우 목소리(Supertonic 3, F3)로 녹음한다. 무료, 개수 제한 없음.
쓰는 법: python3 voice.py lines.json out/
  lines.json: [{"t":"보드가 읽는 글 그대로","l":"ko"}, ...]  (l은 ko 또는 en, 없으면 ko)
  out/<열쇠>.mp3 파일과 out/<열쇠>.json({"a": base64}) 이 생긴다. 열쇠는 글에서 나온다(key 함수, 보드의 voKey와 같다)
처음 한 번 목소리(150MB)와 받아쓰기 점검용 모델(160MB)을 내려받는다."""
import json,os,re,sys,glob,subprocess,base64,struct
H=os.environ.get('VOICE_HOME',os.path.expanduser('~/.kbvoice'));REL='https://github.com/k2-fsa/sherpa-onnx/releases/download/'
SID=2;SPEED=.97;SR=24000
def key(t):
    a=0x811c9dc5;b=0x1505
    for c in struct.unpack('<%dH'%(len(t.encode('utf-16-le'))//2),t.encode('utf-16-le')):
        a=((a^c)*0x01000193)&0xffffffff;b=(b*33+c)&0xffffffff
    return '%08x%08x'%(a,b)
def fetch():
    os.makedirs(H,exist_ok=True)
    for d,u in [('sherpa-onnx-supertonic-3-tts-int8-2026-05-11','tts-models/'),('sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17','asr-models/')]:
        if not os.path.isdir(H+'/'+d):subprocess.run('curl -sSL --retry 3 "%s%s%s.tar.bz2" | tar xj -C "%s"'%(REL,u,d,H),shell=True,check=True)
    try:import sherpa_onnx,librosa,numpy
    except ImportError:subprocess.run([sys.executable,'-m','pip','install','--break-system-packages','-q','sherpa-onnx','librosa','numpy'],check=True)
_T=_R=None
def load():
    global _T,_R,so,np,librosa
    fetch();import sherpa_onnx as so,numpy as np,librosa
    d=H+'/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
    _T=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=int(os.environ.get('VT','2')))))
    d=H+'/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17/';_R={l:so.OfflineRecognizer.from_sense_voice(model=d+'model.int8.onnx',tokens=d+'tokens.txt',language=l,num_threads=int(os.environ.get('VT','2'))) for l in ['ko','en']}
# ---- 숫자와 기호를 읽는 말로 ----
D='영일이삼사오육칠팔구'
def sino(n):
    n=int(n)
    if n==0:return '영'
    o='';g=0
    while n:
        q=n%10000;s=''
        for i,u in enumerate(['','십','백','천']):
            x=q//10**i%10
            if x:s=(('' if x==1 and i else D[x])+u)+s
        if q:o=(('' if s=='일' and g==1 else s)+['','만','억','조'][g])+(' ' if o else '')+o
        n//=10000;g+=1
    return o
N1=['','한','두','세','네','다섯','여섯','일곱','여덟','아홉'];N10=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'];N1f=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉']
def nat(n):
    n=int(n);return '스무' if n==20 else N10[n//10]+N1[n%10]
CNT='개월(?!)|개(?!월|년|국)|명|마리|살|시간|시(?!속|험|작|장|민)|장(?!군|소)|권|병|대(?!조|신|한)|그루|송이|잔|벌|켤레|자루|봉지|묶음|사람|가지|상자|판|바퀴|조각|모둠|쪽(?!지)|칸|줄|번(?!째|호|지)|번째|그릇|접시|군데|배(?!추|경)|발|손|팀|켤|통|곳|달(?!러|력|걀)|알|팩|송이|곱'
HJ='[一-龥]'
def hanja(t):
    """한자는 일본어나 중국어로 읽어 버리니, 옆에 한글 소리가 있으면 그것만 읽고 없으면 '이 한자'라고 읽는다"""
    if not re.search(HJ,t):return t
    t=re.sub(HJ+r'+\((%s)\)'%'[가-힣 ]+',r'\1',t);t=re.sub(r'(?<=[가-힣])\(%s[^)]*\)'%HJ,'',t);t=re.sub('一, 二, 三','일, 이, 삼',t)
    t=re.sub(r"(?:한자 )?['‘\"“]?%s+['’\"”]?(은|이(?=[ 가-힣])|과|을)?"%HJ,lambda m:'이 한자'+{'은':'는','이':'가','과':'와','을':'를'}.get(m[1],''),t)
    return t
def words(t,lang='ko'):
    if lang=='en':return re.sub(r'\s+',' ',t).strip()
    m=re.match(r'^(\d)번$',t)
    if m:return D[int(m[1])]+' 번'
    t=hanja(t)
    t=re.sub(r'(\d),(?=\d{3})',r'\1',t)
    for a,b in [('℃','도'),('°C','도'),('°','도'),('cm²','제곱센티미터'),('cm³','세제곱센티미터'),('㎠','제곱센티미터'),('㎤','세제곱센티미터'),('m²','제곱미터'),('㎡','제곱미터'),('km','킬로미터'),('cm','센티미터'),('mm','밀리미터'),('kg','킬로그램'),('mL','밀리리터'),('%','퍼센트'),('→','에서 '),('~','에서 '),('□','네모'),('○','동그라미'),('( )',' 빈칸 '),('=',' 는 '),('×',' 곱하기 '),('÷',' 나누기 '),(' + ',' 더하기 '),(' - ',' 빼기 '),(' : ',' 대 '),('·',', '),('…','. ')]:t=t.replace(a,b)
    t=re.sub(r'(?<=\d) ?m(?![a-zA-Z])','미터',t);t=re.sub(r'(?<=\d) ?g(?![a-zA-Z])','그램',t);t=re.sub(r'(?<=\d) ?L(?![a-zA-Z])','리터',t)
    t=re.sub(r'(\d+)/(\d+)',lambda m:sino(m[2])+'분의 '+sino(m[1]),t)
    t=re.sub(r'(\d+)\.(\d+)',lambda m:sino(m[1])+'점 '+''.join(D[int(c)] for c in m[2]),t)
    t=re.sub(r'(\d+)\s?(?=(%s))'%CNT.replace('개월(?!)|',''),lambda m:(nat(m[1]) if 0<int(m[1])<100 else sino(m[1]))+' ',t)
    t=re.sub(r'\d+',lambda m:sino(m[0]) if len(m[0])<16 else m[0],t)
    t=re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D"“”‘’\'()\[\]<>《》「」『』*_]',' ',t) if not re.search('[a-zA-Z]',t) else re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200D"“”()\[\]<>《》「」『』*_]',' ',t)
    t=re.sub(r'[一-龥]+',lambda m:m[0],t)
    return re.sub(r'\s+([.,?!])',r'\1',re.sub(r'\s+',' ',t)).strip()
def runs(t,lang):
    """한국어 속 영어 낱말은 영어로 읽게 나눈다"""
    if lang=='en' or not re.search('[A-Za-z]{2}|[A-Za-z]+ [A-Za-z]',t):return [(t,lang)]
    if not re.search('[가-힣]',t):return [(t,'en')]
    o=[];
    for m in re.finditer(r"[A-Za-z][A-Za-z0-9 ,.'’!?-]*[A-Za-z.!?]|[A-Za-z]|[^A-Za-z]+",t):
        s=m[0].strip()
        if s and re.search('[A-Za-z가-힣0-9]',s):o.append((s,'en' if re.match('[A-Za-z]',s) else 'ko'))
    return o
def trim(a):
    e=np.abs(a);w=int(.01*SR0);q=np.convolve(e,np.ones(w)/w,'same');i=np.where(q>max(.004,q.max()*.02))[0]
    if not len(i):return a
    return a[max(0,i[0]-int(.03*SR0)):i[-1]+int(.07*SR0)]
def one(t,lang,steps,speed):
    global SR0
    g=so.GenerationConfig();g.sid=SID;g.speed=speed;g.num_steps=steps;g.extra={'lang':lang};x=t if re.search('[.!?]$',t) else t+('.' if len(t)>1 else '');r=_T.generate(x,g);SR0=r.sample_rate;return trim(np.array(r.samples,np.float32))
nz=lambda t:re.sub(r'[^가-힣a-z0-9]','',t.lower())
def cer(a,b):
    a,b=nz(a),nz(b)
    if not a:return 0
    p=list(range(len(b)+1))
    for i,x in enumerate(a):
        q=[i+1]
        for j,y in enumerate(b):q.append(min(p[j]+(x!=y),p[j+1]+1,q[j]+1))
        p=q
    return p[-1]/len(a)
def hear(a,l):
    r=_R[l];st=r.create_stream();st.accept_waveform(16000,librosa.resample(np.concatenate([np.zeros(int(.2*SR0),np.float32),a,np.zeros(int(.3*SR0),np.float32)]),orig_sr=SR0,target_sr=16000));r.decode_stream(st);return st.result.text
def speak(text,lang='ko'):
    """녹음하고, 다시 받아써서 틀리게 읽은 것은 다시 녹음한다. (소리, 오차)"""
    out=[];bad=0;n=0
    for t,l in runs(words(text,lang),lang):
        best=None
        for steps,sp in [(8,SPEED),(12,SPEED-.05),(10,SPEED+.04)]:
            a=one(t,l,steps,sp);c=9 if len(a)<.2*SR0 else cer(t,hear(a,l)) if len(nz(t))>3 else 0
            if best is None or c<best[0]:best=(c,a)
            if c<=.2:break
        bad+=best[0]*len(nz(t));n+=len(nz(t))
        if out:out.append(np.zeros(int(.1*SR0),np.float32))
        out.append(best[1])
    a=np.concatenate(out);rms=np.sqrt(np.mean(a[np.abs(a)>.01]**2)) if (np.abs(a)>.01).any() else .1
    return np.tanh(a*(.13/rms)*1.02)*.97,bad/max(1,n)
def mp3(a,path,rate='32k'):
    subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-f','f32le','-ar',str(SR0),'-ac','1','-i','pipe:0','-ar',str(SR),'-ac','1','-b:a',rate,'-write_xing','0','-id3v2_version','0','-map_metadata','-1',path],input=a.astype('<f4').tobytes(),check=True)
def from_more(o,gk=False):
    """날마다 더하는 내용(more/<날짜>)에서 보드가 소리로 읽는 글만 뽑는다. 이야기, 아침 영어, 초등 퀴즈 문제, (--gk면) 유치원 퀴즈"""
    L=[]
    for l in o.get('s',[]):
        a=l.split('|');L+=[{'t':a[1]},{'t':a[2]}]
    for l in o.get('e',[]):
        a=l.split('|');L.append({'t':'오늘은 '+a[0]+' 이야기야. 듣고 따라 해 봐.'})
        for x in a[1:]:
            q=x.split('~');L+=[{'t':q[0],'l':'en'},{'t':q[1]}]
    def qt(s,q):
        if s=='eng':return q.replace('( )',' 빈칸 ')
        q=re.sub(r'(\d+)/(\d+)',r'\2분의 \1',q.replace('( )','빈칸').replace('□','네모'))
        for x,y in [('÷',' 나누기 '),('×',' 곱하기 '),(' + ',' 더하기 '),(' - ',' 빼기 '),('=','는 '),(' : ',' 대 ')]:q=q.replace(x,y)
        return q
    for g in ('g6','g3','g1'):
        for s,q in o.get('q',{}).get(g,{}).items():L+=[{'t':qt(s,l.split('|')[0])} for l in q]
    if gk:
        ne=lambda t:re.sub(r'\s+',' ',re.sub('["“”]','',re.sub('[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\u26AA\uFE0F\u200D]',' ',t))).strip()
        for q in o.get('q',{}).get('gk',{}).values():
            for l in q:
                a=l.split('|');L+=[{'t':t} for t in [ne(a[0]),ne(a[1]),ne(a[2]),ne(a[3]),ne(a[5])] if t]
    return list({x['t']:x for x in L}.values())
if __name__=='__main__':
    # python3 voice.py --more more.json out/ [--gk] : 녹음하고 out/keys.json에 열쇠 목록을 쓴다
    if sys.argv[1]=='--more':
        L=from_more(json.load(open(sys.argv[2])),'--gk' in sys.argv);O=sys.argv[3];os.makedirs(O,exist_ok=True);json.dump([key(x['t']) for x in L],open(O+'/keys.json','w'))
    else:L=json.load(open(sys.argv[1]));O=sys.argv[2]
    os.makedirs(O,exist_ok=True);load();rep=[]
    for i,x in enumerate(L):
        k=key(x['t']);f='%s/%s.mp3'%(O,k)
        if os.path.exists(f):continue
        a,c=speak(x['t'],x.get('l','ko'));mp3(a,f);json.dump({'a':base64.b64encode(open(f,'rb').read()).decode()},open('%s/%s.json'%(O,k),'w'));rep.append((round(c,2),round(len(a)/SR0,1),x['t'][:60]))
        if i%50==0:print(i,'/',len(L),flush=True)
    rep.sort(reverse=True);print('녹음',len(rep),'개, 소리',round(sum(r[1] for r in rep)/60,1),'분. 오차가 큰 것:');[print(' ',*r) for r in rep[:int(os.environ.get('SHOW','12'))]]
