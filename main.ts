import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor;
const[DV,VL,RF,NM,NA,NU,CC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const E=v=>v&&v.e,fi=x=>Number.isFinite(x)?x:NU,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s){const t=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]==v,LV=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']],pr=d=>{let a=d?pr(d-1):pc();while(t[i]&&LV[d].includes(t[i][5]))a=['b',t[i++][5],a,d?pr(d-1):pc()];return a;},prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const v=x[3].replaceAll('$','').split(':'),p=at(v[0]),q=v[1]?at(v[1]):p;return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1]),!v[1]];}if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(pr(4));i++;return['f',w,a];}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['l',NM];}const y=pr(4);i++;return y;},pc=()=>{let a=op('-')||op('+')?['u',t[i++][5],pc()]:prim();while(op('%')){i++;a=['u','%',a];}return a;};return pr(4);}
const EB=Date.UTC(1899,11,30),ds=(y,m,d)=>{const t=new Date(0);t.setUTCFullYear(y,m-1,d);return(t-EB)/864e5;},cv=s=>{const t=new Date(EB+s*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()];};
function wb(t){const C=new Map(),od=[];for(const l of t.split('\n')){if(!l)continue;const b=l.indexOf('\t'),r=l.slice(0,b),s=l.slice(b+1),[c,n]=at(r),x={c,r:n};if(s[0]=='='){x.a=ps(s.slice(1));od.push(r);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(n*32+c,x);}
const fs=[...C.values()].filter(x=>x.a),nm=(n,s)=>{if(n[0]=='g')s.push(n);else for(const a of n[0]=='f'?n[2]:n.slice(2))nm(a,s);},dp=new Map();
for(const f of fs){const s=[],o=new Set();nm(f.a,s);for(const q of s)for(const y of fs)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);dp.set(f,o);}
const cc=new Set();for(const f of fs){const s=new Set(),q=[f];let c=false;while(q.length){const w=q.pop();if(w===f&&s.size){c=true;break;}if(s.has(w))continue;s.add(w);for(const u of dp.get(w))q.push(u);}if(c)cc.add(f);}
const g=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(x.a){if(cc.has(x))return CC;if(x.v===undefined)x.v=ev(x.a)??0;}return x.v;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:VL)(NR.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:VL)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const or=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return(u>w)-(u<w);}const p=Number(a),q=Number(b);return(p>q)-(p<q);};
const rc=n=>n[0]=='g'?n:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o;};
const ns=a=>{const o=[];for(const n of a){const q=rc(n),vs=q?cs(q):[N(ev(n))];for(const v of vs){if(E(v))return v;if(!q||typeof v=='number')o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;const y=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!=y)continue;const o=or(x,v);if(t==0){if(!o)return k;}else if(o*t<=0)f=k;else break;}return f;};
const wh=v=>E(v)?v:Math.trunc(v),Z=n=>wh(N(ev(n))),ar=(a,l,h)=>a.length<l||a.length>h;
function sd(a,l){if(ar(a,1,2))return VL;const t=T(ev(a[0]));if(E(t))return t;const n=a.length==2?Z(a[1]):1;if(E(n))return n;if(n<0)return VL;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){if(ar(a,1,1))return VL;let n=N(ev(a[0]));if(E(n))return n;n=fl(n);return n>=61&&n<=2958465?cv(n)[k]:NU;}
const F={
SUM:a=>{const x=ns(a);return E(x)?x:fi(x.reduce((s,v)=>s+v,0));},
AVERAGE:a=>{const x=ns(a);if(E(x))return x;return x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):DV;},
MIN:a=>{const x=ns(a);return E(x)?x:x.reduce((m,v)=>v<m?v:m,x[0]??0);},
MAX:a=>{const x=ns(a);return E(x)?x:x.reduce((m,v)=>v>m?v:m,x[0]??0);},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v=='number')n++;continue;}const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!E(N(v))?1:0;}return n;},
IF:a=>{if(ar(a,2,3))return VL;const c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(ar(a,3,4))return VL;const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VL;const c=Z(a[2]);if(E(c))return c;const ap=a.length<4||B(ev(a[3]));if(E(ap))return ap;if(c<1)return VL;if(c>q[3]-q[1]+1)return RF;const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?NA:g(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(ar(a,2,3))return VL;const q=rc(a[0]);if(!q)return VL;let r=Z(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=Z(a[2]);if(E(c))return c;}else if(q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)return VL;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return g(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(ar(a,2,3))return VL;const v=ev(a[0]);if(E(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return VL;let t=a.length==3?Z(a[2]):1;if(E(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=T(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ar(a,1,1))return VL;const t=T(ev(a[0]));return E(t)?t:t.length;},
DATE:a=>{if(ar(a,3,3))return VL;const p=[];for(const x of a){const v=Z(x);if(E(v))return v;p.push(v);}if(p[0]<1900||p[0]>9999)return NU;const mo=p[0]*12+p[1]-1,yy=fl(mo/12),s=ds(yy,mo-yy*12+1,1)+p[2]-1;return s>=61&&s<=2958465?s:NU;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'g':return n[5]?g(n[1],n[2]):VL;case'u':{const v=ev(n[2]),x=N(v);return n[1]=='+'?v:E(x)?x:n[1]=='%'?x/100:x==0?0:-x;}case'f':{const f=F[n[1]];return f?f(n[2]):NM;}default:{const a=ev(n[2]),b=ev(n[3]),op=n[1];if(op=='&'){const s=T(a),t=T(b);return E(s)?s:E(t)?t:s+t;}if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(E(a))return a;if(E(b))return b;const o=or(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}const x=N(a),y=N(b);if(E(x))return x;if(E(y))return y;if(op=='^'){if(x==0)return y==0?NU:y<0?DV:0;const p=Math.pow(x,y);return Number.isNaN(p)?NU:fi(p);}if(op=='/')return y==0?DV:fi(x/y);return fi({'+':x+y,'-':x-y,'*':x*y}[op]);}}}
const fm=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v==0?0:v);
return od.map(r=>r+'\t'+fm(g(...at(r)))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
