import{mkdirSync as M,readdirSync as L,readFileSync as R,writeFileSync as W}from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const D0={e:'#DIV/0!'},VE={e:'#VALUE!'},RE={e:'#REF!'},NE={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const ie=v=>v&&v.e;
const J=v=>typeof v=='number',G=v=>typeof v=='string',H=v=>typeof v=='boolean';
let _;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]+|[-+*/^&=<>%(),]))/y;
function K(s){s=s.trim();let o=[],a=0,m;for(;a<s.length;){T.lastIndex=a;if(!(m=T.exec(s)))throw 0;a=T.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3].replace(/\$/g,'')]:m[5]?[3,m[5].toUpperCase()]:[4,m[6]])}return o}
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s,D){let t=K(s),i=0;
const is=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
const pr=()=>{let x=t[i++];if(!x)throw 0;
if(x[0]==0||x[0]==1)return['l',x[1]];
if(x[0]==2){let p=x[1].split(':');if(p.length==1){let[c,r]=C(p[0]);D.push([c,r,c,r]);return['r',c,r]}let[a,b]=C(p[0]),[c,d]=C(p[1]),g=[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)];D.push(g);return['g',...g]}
if(x[0]==3){if(is('(')){i++;let a=[];if(!is(')')){a.push(cm(1));for(;is(',');)i++,a.push(cm(1))}if(!is(')'))throw 0;i++;return['f',x[1],a]}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['n',x[1]]}
if(x[0]==4&&x[1]=='('){let e=cm(1);if(!is(')'))throw 0;i++;return e}throw 0};
const un=()=>is('-')||is('+')?['u',t[i++][1],un()]:pr();
const pc=()=>{let a=un();for(;is('%');)i++,a=['p',a];return a};
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const cm=p=>{let a=pc();for(;t[i]&&t[i][0]==4&&PR[t[i][1]]>=p;){let o=t[i++][1];a=['b',o,a,cm(PR[o]+1)]}return a};
let e=cm(1);if(t[i])throw 0;return e}
const F=Math.floor;
function Y(y,m,d){y-=m<=2;let e=F(y/400),o=y-e*400,q=F((153*(m+(m>2?-3:9))+2)/5)+d-1;return e*146097+o*365+F(o/4)-F(o/100)+q-719468}
function Z(z){z+=719468;let e=F(z/146097),o=z-e*146097,y=F((o-F(o/1460)+F(o/36524)-F(o/146096))/365),q=o-(365*y+F(y/4)-F(y/100)),p=F((5*q+2)/153),d=q-F((153*p+2)/5)+1,m=p+(p<10?3:-9);return[y+e*400+(m<=2?1:0),m,d]}
const EP=-25569;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>J(v)?v:v==null?0:ie(v)?v:H(v)?+v:(_=NR.exec(v))?_[3]=='%'?+_[1]/100:+_[1]:VE;
const S=v=>G(v)?v:v==null?'':ie(v)?v:H(v)?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15)||0);
const B=v=>H(v)?v:ie(v)?v:v==null?!1:J(v)?v!=0:/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:VE;
const rk=v=>J(v)?0:G(v)?1:2;
function Q(a,b){a=a??(J(b)?0:G(b)?'':!1);b=b??(J(a)?0:G(a)?'':!1);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){let l=a.toLowerCase(),w=b.toLowerCase();return l<w?-1:l>w?1:0}return a<b?-1:a>b?1:0}
const fi=x=>isFinite(x)?x:NU;
const CF=c=>c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
function PW(t){let o=[];for(let l of t.split('\n')){if(!l)continue;let x=l.indexOf('\t');o.push({f:l.slice(0,x),c:l.charCodeAt(0)-64,r:+l.slice(1,x),t:l.slice(x+1)})}return o}
function EW(t){let cs=PW(t),at={},fs=[];
for(let x of cs){if(x.t[0]=='='){x.q=[];try{x.a=P(x.t.slice(1),x.q)}catch{x.a=['n','?'];x.q=[]}fs.push(x)}else x.v=CF(x.t);at[x.r*32+x.c]=x}
for(let f of fs){f.d=[];for(let q of f.q)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let y=at[r*32+c];if(y&&y.a)f.d.push(y)}}
let cc=new Set();
for(let f of fs){let s=new Set([f]),k=[...f.d];for(;k.length;){let w=k.pop();if(w==f){cc.add(f);break}if(!s.has(w)){s.add(w);k.push(...w.d)}}}
const CV=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(cc.has(x))return CI;if(x.v==null)x.v=ev(x.a)??0;return x.v};
const RQ=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const CO=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(CV(c,r));return o};
const NM=a=>{let o=[];for(let x of a){let q=RQ(x);if(q)for(let v of CO(q)){if(ie(v))return v;if(J(v))o.push(v)}else{let v=N(ev(x));if(ie(v))return v;o.push(v)}}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||ie(x)||rk(x)!=rk(v))continue;let o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const HA=(a,l,h)=>a.length>=l&&a.length<=h;
const WI=a=>(_=N(ev(a)),ie(_)?_:Math.trunc(_));
function SD(a,l){if(!HA(a,1,2))return VE;let t=S(ev(a[0]));if(ie(t))return t;let n=a.length==2?WI(a[1]):1;if(ie(n))return n;if(n<0)return VE;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function PT(a,k){if(!HA(a,1,1))return VE;let n=N(ev(a[0]));if(ie(n))return n;n=F(n);if(n<61||n>2958465)return NU;return Z(n+EP)[k]}
const AG=(a,d)=>{let x=NM(a);if(ie(x))return x;let s=0;for(let v of x)s+=v;return d?x.length?fi(s/x.length):D0:fi(s)};
const MM=(a,g)=>{let x=NM(a);if(ie(x))return x;let m=x.length?x[0]:0;for(let v of x)if(g?v<m:v>m)m=v;return m};
const VQ=(a,l,h)=>{if(!HA(a,l,h))return VE;let v=ev(a[0]);if(ie(v))return v;if(v==null)return NA;let q=RQ(a[1]);if(!q)return VE;return[q,v]};
const FN={
SUM:a=>AG(a,0),AVERAGE:a=>AG(a,1),MIN:a=>MM(a,1),MAX:a=>MM(a,0),
COUNT:a=>{let n=0;for(let x of a){let q=RQ(x);if(q){for(let v of CO(q))if(J(v))n++}else{let v=ev(x);if(J(v))n++;else if(H(v)||(G(v)&&!ie(N(v))))n++}}return n},
IF:a=>{if(!HA(a,2,3))return VE;let c=B(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{let r=VQ(a,3,4);if(ie(r))return r;let[q,v]=r,c=WI(a[2]);if(ie(c))return c;let p=a.length==4?B(ev(a[3])):!0;if(ie(p))return p;if(c<1)return VE;if(c>q[2]-q[0]+1)return RE;let k=LK(v,CO([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:CV(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!HA(a,2,3))return VE;let q=RQ(a[0]);if(!q)return VE;let r=WI(a[1]);if(ie(r))return r;let c=1;if(a.length==3){c=WI(a[2]);if(ie(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RE;return CV(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{let r=VQ(a,2,3);if(ie(r))return r;let[q,v]=r,t=1;if(a.length==3){t=WI(a[2]);if(ie(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NA;let k=LK(v,CO(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=RQ(x);for(let v of q?CO(q):[ev(x)]){let t=S(v);if(ie(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),LEN:a=>{if(!HA(a,1,1))return VE;let t=S(ev(a[0]));return ie(t)?t:t.length},
DATE:a=>{if(!HA(a,3,3))return VE;let p=[];for(let x of a){let v=WI(x);if(ie(v))return v;p.push(v)}let[y,m,d]=p;if(y<1900||y>9999)return NU;let n=y*12+(m-1),yy=F(n/12),s=Y(yy,n-yy*12+1,1)+(d-1)-EP;return s<61||s>2958465?NU:s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return CV(n[1],n[2]);case'g':return VE;case'n':return NE;case'u':return n[1]=='+'?ev(n[2]):(_=N(ev(n[2])),ie(_)?_: _==0?0:-_);case'p':return(_=N(ev(n[1])),ie(_)?_: _/100);case'f':return(FN[n[1]]||(()=>NE))(n[2]);case'b':{let a=ev(n[2]),b=ev(n[3]),o=n[1];if(o=='&'){let s=S(a),t=S(b);return ie(s)?s:ie(t)?t:s+t}if(o[0]=='<'||o[0]=='>'||o[0]=='='){if(ie(a))return a;if(ie(b))return b;let k=Q(a,b);return o=='='?k==0:o=='<>'?k!=0:o=='<'?k<0:o=='>'?k>0:o=='<='?k<=0:k>=0}let x=N(a),y=N(b);return ie(x)?x:ie(y)?y:o=='+'?fi(x+y):o=='-'?fi(x-y):o=='*'?fi(x*y):o=='/'?(y==0?D0:fi(x/y)):x==0&&y==0?NU:x==0&&y<0?D0:(_=x**y,_!=_?NU:fi(_))}}throw 0}
const FV=v=>ie(v)?v.e:H(v)?(v?'TRUE':'FALSE'):G(v)?JSON.stringify(v):''+(v||0);
return fs.map(x=>x.f+'\t'+FV(CV(x.c,x.r))+'\n').join('')}
for(let id of L(I).sort()){let p=O+'/'+id,q=p+'/values.txt';try{M(p,{recursive:!0});W(q,EW(R(I+'/'+id+'/workbook.txt','utf8')))}catch{try{M(p,{recursive:!0});W(q,'')}catch{}}}
