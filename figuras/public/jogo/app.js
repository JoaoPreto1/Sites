var Ad="figuras.jogo";var qo=6,Xo=()=>{try{return{nivel:1,feitos:[],memorias:[],...JSON.parse(localStorage.getItem(Ad))}}catch{return{nivel:1,feitos:[],memorias:[]}}},Nh=i=>{try{localStorage.setItem(Ad,JSON.stringify(i))}catch{}},Rd=()=>Xo().memorias,Yo=i=>{let e=Xo();e.memorias=[...new Set([...e.memorias,...i])],Nh(e)},$o=i=>{let e=Xo();e.nivel=i,e.feitos=[...new Set([...e.feitos,i-1])],Nh(e)},Cd=i=>{let e=Xo();e.nivel=i,Nh(e)};var _f=0,Au=1,yf=2;var Es=1,Mf=2,hr=3,Ys=0,Ln=1,hn=2,Ts=0,ur=1,Yn=2,Ru=3,Cu=4,bf=5;var xa=100,Sf=101,Ef=102,Tf=103,wf=104,Af=200,Rf=201,Cf=202,Pf=203,Pu=204,Iu=205,If=206,Lf=207,Df=208,zf=209,Uf=210,Ff=211,Nf=212,Of=213,Bf=214,Pl=0,Il=1,Ll=2,Wa=3,Dl=4,zl=5,Ul=6,Fl=7,Lu=0,Hf=1,kf=2,Qi=0,po=1,mo=2,go=3,ws=4,xo=5,vo=6,_o=7,pu="attached",lc="detached",Du=300,As=301,$s=302,yo=303,Mo=304,qa=1e3,$i=1001,Xa=1002,on=1003,cc=1004;var zu=1005;var qn=1006,Gf=1007;var va=1008;var ii=1009,Uu=1010,Fu=1011,dr=1012,hc=1013,Gi=1014,$n=1015,mn=1016,uc=1017,dc=1018,_a=1020,Nu=35902,Ou=35899,Bu=1021,Hu=1022,Ti=1023,Zi=1026,es=1027,ku=1028,fc=1029,Zs=1030,pc=1031;var mc=1033,bo=33776,So=33777,Eo=33778,To=33779,gc=35840,xc=35841,vc=35842,_c=35843,yc=36196,Mc=37492,bc=37496,Sc=37488,Ec=37489,wo=37490,Tc=37491,wc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Ic=37813,Lc=37814,Dc=37815,zc=37816,Uc=37817,Fc=37818,Nc=37819,Oc=37820,Bc=37821,Hc=36492,kc=36494,Gc=36495,Vc=36283,Wc=36284,Ao=36285,qc=36286;var kr=2300,Nl=2301,Rl=2302,mu=2303,gu=2400,xu=2401,vu=2402;var Vf=3200;var Ro=0,Wf=1,Rs="",Bt="srgb",Gr="srgb-linear",Vr="linear",Ot="srgb";var Cl=7680;var qf=519,Xf=512,Yf=513,$f=514,Gu=515,Zf=516,jf=517,Vu=518,Wu=519,qu=35044;var Xu="300 es",Si=2e3,Ya=2001;function U0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var F0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(F0.Float16Array=Float16Array);function N0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=Wr("canvas");return i.style.display="block",i}var Pd={},$a=null;function qr(...i){let e="THREE."+i.shift();$a?$a("log",e,...i):console.log(e,...i)}function Kf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=Kf(i);let e="THREE."+i.shift();if($a)$a("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=Kf(i);let e="THREE."+i.shift();if($a)$a("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ei(...i){let e=i.join(" ");e in Pd||(Pd[e]=!0,ut(...i))}function Qf(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var ep={[Pl]:Pl,[Ll]:Ul,[Dl]:Dl,[Wa]:zl,[Il]:Il,[Ul]:Ll,[Fl]:Fl,[zl]:Wa},ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oh=Math.PI/180,Ol=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function O0(i,e){return(i%e+e)%e}function Bh(i,e,t){return(1-t)*i+t*e}function Xc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function np(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=a[r+0],f=a[r+1],p=a[r+2],_=a[r+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),C=Math.sin(S);m=Math.sin(m*S)/C,o=Math.sin(o*S)/C,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(a/2),d=l(n/2),f=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-s*o,this._w=r*h-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),h=2*(o*t-a*s),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*h,this.y=n+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hh.copy(this).projectOnVector(e),this.sub(Hh)}reflect(e){return this.sub(Hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new k,Id=new Nn,vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],S=s[1],C=s[4],R=s[7],A=s[2],M=s[5],x=s[8];return a[0]=r*_+o*S+l*A,a[3]=r*g+o*C+l*M,a[6]=r*m+o*R+l*x,a[1]=c*_+h*S+u*A,a[4]=c*g+h*C+u*M,a[7]=c*m+h*R+u*x,a[2]=d*_+f*S+p*A,a[5]=d*g+f*C+p*M,a[8]=d*m+f*R+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-n*a*h+n*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*r)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*a-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kh=new vt,Ld=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B0(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ot&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ot&&(s.r=Va(s.r),s.g=Va(s.g),s.b=Va(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var Ct=B0();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Va(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wa,Bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wa===void 0&&(wa=Wr("canvas")),wa.width=e.width,wa.height=e.height;let s=wa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=xs(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xs(t[n]/255)*255):t[n]=xs(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H0=0,Za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Gh(s[r].image)):a.push(Gh(s[r]))}else a=Gh(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var k0=0,Vh=new k,Xn=class i extends ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$i,s=$i,a=qn,r=va,o=Ti,l=ii,c=i.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Cs(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qa:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qa:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Du;Xn.DEFAULT_ANISOTROPY=1;var zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,R=(f+1)/2,A=(m+1)/2,M=(h+d)/4,x=(u+_)/4,y=(p+g)/4;return C>R&&C>A?C<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(C),s=M/n,a=x/n):R>A?R<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(R),n=M/s,a=y/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=x/a,s=y/a),this.set(n,s,a,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Xn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Za(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends Xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var St=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,a,r,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,h,u,d,f,p,_,g)}set(e,t,n,s,a,r,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Aa.setFromMatrixColumn(e,0).length(),a=1/Aa.setFromMatrixColumn(e,1).length(),r=1/Aa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=r*h,f=r*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=r*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-r*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*h,t[9]=_-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let d=r*h,f=r*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let d=r*l,f=r*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=r*l,f=r*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G0,e,V0)}lookAt(e,t,n){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ns.crossVectors(n,hi),Ns.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ns.crossVectors(n,hi)),Ns.normalize(),Zo.crossVectors(hi,Ns),s[0]=Ns.x,s[4]=Zo.x,s[8]=hi.x,s[1]=Ns.y,s[5]=Zo.y,s[9]=hi.y,s[2]=Ns.z,s[6]=Zo.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],S=n[3],C=n[7],R=n[11],A=n[15],M=s[0],x=s[4],y=s[8],U=s[12],P=s[1],v=s[5],E=s[9],b=s[13],z=s[2],N=s[6],G=s[10],L=s[14],$=s[3],Z=s[7],ie=s[11],ye=s[15];return a[0]=r*M+o*P+l*z+c*$,a[4]=r*x+o*v+l*N+c*Z,a[8]=r*y+o*E+l*G+c*ie,a[12]=r*U+o*b+l*L+c*ye,a[1]=h*M+u*P+d*z+f*$,a[5]=h*x+u*v+d*N+f*Z,a[9]=h*y+u*E+d*G+f*ie,a[13]=h*U+u*b+d*L+f*ye,a[2]=p*M+_*P+g*z+m*$,a[6]=p*x+_*v+g*N+m*Z,a[10]=p*y+_*E+g*G+m*ie,a[14]=p*U+_*b+g*L+m*ye,a[3]=S*M+C*P+R*z+A*$,a[7]=S*x+C*v+R*N+A*Z,a[11]=S*y+C*E+R*G+A*ie,a[15]=S*U+C*b+R*L+A*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],S=l*f-c*d,C=o*f-c*u,R=o*d-l*u,A=r*f-c*h,M=r*d-l*h,x=r*u-o*h;return t*(_*S-g*C+m*R)-n*(p*S-g*A+m*M)+s*(p*C-_*A+m*x)-a*(p*R-_*M+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-n*(a*h-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],S=t*o-n*r,C=t*l-s*r,R=t*c-a*r,A=n*l-s*o,M=n*c-a*o,x=s*c-a*l,y=h*_-u*p,U=h*g-d*p,P=h*m-f*p,v=u*g-d*_,E=u*m-f*_,b=d*m-f*g,z=S*b-C*E+R*v+A*P-M*U+x*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/z;return e[0]=(o*b-l*E+c*v)*N,e[1]=(s*E-n*b-a*v)*N,e[2]=(_*x-g*M+m*A)*N,e[3]=(d*M-u*x-f*A)*N,e[4]=(l*P-r*b-c*U)*N,e[5]=(t*b-s*P+a*U)*N,e[6]=(g*R-p*x-m*C)*N,e[7]=(h*x-d*R+f*C)*N,e[8]=(r*E-o*P+c*y)*N,e[9]=(n*P-t*E-a*y)*N,e[10]=(p*M-_*R+m*S)*N,e[11]=(u*R-h*M-f*S)*N,e[12]=(o*U-r*v-l*y)*N,e[13]=(t*v-n*U+s*y)*N,e[14]=(_*C-p*A-g*S)*N,e[15]=(h*A-u*C+d*S)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,p=a*u,_=r*h,g=r*u,m=o*u,S=l*c,C=l*h,R=l*u,A=n.x,M=n.y,x=n.z;return s[0]=(1-(_+m))*A,s[1]=(f+R)*A,s[2]=(p-C)*A,s[3]=0,s[4]=(f-R)*M,s[5]=(1-(d+m))*M,s[6]=(g+S)*M,s[7]=0,s[8]=(p+C)*x,s[9]=(g-S)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Aa.set(s[0],s[1],s[2]).length(),o=Aa.set(s[4],s[5],s[6]).length(),l=Aa.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Ui.copy(this);let c=1/r,h=1/o,u=1/l;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,t.setFromRotationMatrix(Ui),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=Si,l=!1){let c=this.elements,h=2*a/(t-e),u=2*a/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=a/(r-a),_=r*a/(r-a);else if(o===Si)p=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Ya)p=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Si,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(r-a),_=r/(r-a);else if(o===Si)p=-2/(r-a),_=-(r+a)/(r-a);else if(o===Ya)p=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Aa=new k,Ui=new St,G0=new k(0,0,0),V0=new k(1,1,1),Ns=new k,Zo=new k,hi=new k,zd=new St,Ud=new Nn,vs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},W0=0,Fd=new k,Ra=new Nn,ds=new St,jo=new k,Cr=new k,q0=new k,X0=new Nn,Nd=new k(1,0,0),Od=new k(0,1,0),Bd=new k(0,0,1),Hd={type:"added"},Y0={type:"removed"},Ca={type:"childadded",child:null},Wh={type:"childremoved",child:null},qh=!0,Xh=!0,In=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new vs,n=new Nn,s=new k(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new vt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=qh,this.matrixWorldAutoUpdate=Xh,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ra.setFromAxisAngle(e,t),this.quaternion.multiply(Ra),this}rotateOnWorldAxis(e,t){return Ra.setFromAxisAngle(e,t),this.quaternion.premultiply(Ra),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Cr,jo,this.up):ds.lookAt(jo,Cr,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Ra.setFromRotationMatrix(ds),this.quaternion.premultiply(Ra.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hd),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y0),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hd),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,X0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh=e}};In.DEFAULT_UP=new k(0,1,0);var Ht=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},na={h:0,s:0,l:0};function Yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=O0(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Yh(r,a,e+1/3),this.g=Yh(r,a,e),this.b=Yh(r,a,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(a){a!==void 0&&parseFloat(a)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=Va(e.r),this.g=Va(e.g),this.b=Va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Ct.workingToColorSpace(Fn.copy(this),e),Math.round(Tt(Fn.r*255,0,255))*65536+Math.round(Tt(Fn.g*255,0,255))*256+Math.round(Tt(Fn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,a=Fn.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Bt){Ct.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(na),Fi.s===0&&(Fi.h=na.h),na.s===0&&(na.h=Fi.h);let n=Bh(Fi.h,na.h,t),s=Bh(Fi.s,na.s,t),a=Bh(Fi.l,na.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Xe;Xe.NAMES=ip;var la=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ca=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new k,fs=new k,$h=new k,ps=new k,Pa=new k,Ia=new k,kd=new k,Zh=new k,jh=new k,Jh=new k,Kh=new zt,Qh=new zt,eu=new zt,Ja=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Ni.subVectors(s,t),fs.subVectors(n,t),$h.subVectors(e,t);let r=Ni.dot(Ni),o=Ni.dot(fs),l=Ni.dot($h),c=fs.dot(fs),h=fs.dot($h),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(r*h-o*l)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ps.x),l.addScaledVector(r,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Kh.setScalar(0),Qh.setScalar(0),eu.setScalar(0),Kh.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,n),eu.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Kh,a.x),r.addScaledVector(Qh,a.y),r.addScaledVector(eu,a.z),r}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),fs.subVectors(e,t),Ni.cross(fs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ni.cross(fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;Pa.subVectors(s,n),Ia.subVectors(a,n),Zh.subVectors(e,n);let l=Pa.dot(Zh),c=Ia.dot(Zh);if(l<=0&&c<=0)return t.copy(n);jh.subVectors(e,s);let h=Pa.dot(jh),u=Ia.dot(jh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(n).addScaledVector(Pa,r);Jh.subVectors(e,a);let f=Pa.dot(Jh),p=Ia.dot(Jh);if(p>=0&&f<=p)return t.copy(a);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ia,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return kd.subVectors(a,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(kd,o);let m=1/(g+_+d);return r=_*m,o=d*m,t.copy(n).addScaledVector(Pa,r).addScaledVector(Ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_s=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Oi):Oi.fromBufferAttribute(a,r),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pr),Ko.subVectors(this.max,Pr),La.subVectors(e.a,Pr),Da.subVectors(e.b,Pr),za.subVectors(e.c,Pr),!tu(Z0,La,Da,za,Ko)))return!1;Os.subVectors(Da,La),Bs.subVectors(za,Da),ia.subVectors(La,za);let t=[0,-Os.z,Os.y,0,-Bs.z,Bs.y,0,-ia.z,ia.y,Os.z,0,-Os.x,Bs.z,0,-Bs.x,ia.z,0,-ia.x,-Os.y,Os.x,0,-Bs.y,Bs.x,0,-ia.y,ia.x,0];return tu(t,La,Da,za,Ko)?(Qo.crossVectors(Os,Bs),t=[Qo.x,Qo.y,Qo.z],tu(t,La,Da,za,Ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new k,new k,new k,new k,new k,new k,new k,new k],Oi=new k,Jo=new _s,La=new k,Da=new k,za=new k,Os=new k,Bs=new k,ia=new k,Pr=new k,Ko=new k,Qo=new k,sa=new k,Z0=[1,0,0,0,1,0,0,0,1];function tu(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){sa.fromArray(i,a);let o=s.x*Math.abs(sa.x)+s.y*Math.abs(sa.y)+s.z*Math.abs(sa.z),l=e.dot(sa),c=t.dot(sa),h=n.dot(sa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vn=new k,el=new ue,j0=0,Xt=class extends ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qu,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):np(e,this.array)}};var Ka=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qa=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},J0=new _s,Ir=new k,nu=new k,Bi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):J0.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(nu)),this.expandByPoint(Ir.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},K0=0,bi=new St,iu=new In,Ua=new k,ui=new _s,Lr=new _s,Xi=new k,tl=new k,nl=new k,$t=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U0(e)?Qa:Ka)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new vt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return iu.lookAt(e),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ua).negate(),this.translate(Ua.x,Ua.y,Ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];ui.setFromBufferAttribute(a),this.morphTargetsRelative?(tl.addVectors(this.boundingBox.min,ui.min),nl.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(tl),this.boundingBox.expandByPoint(nl)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(tl.addVectors(ui.min,Lr.min),nl.addVectors(ui.max,Lr.max),ui.expandByPoint(tl),ui.expandByPoint(nl)):(ui.expandByPoint(Lr.min),ui.expandByPoint(Lr.max))}ui.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Xi.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Xi));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(Ua.fromBufferAttribute(e,c),Xi.add(Ua)),s=Math.max(s,n.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new k,l[U]=new k;let h=new k,u=new k,d=new k,f=new ue,p=new ue,_=new ue,g=new k,m=new k;function S(U,P,v){c[U]=c[P]=c[v]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,v),f.fromBufferAttribute(a,U),p.fromBufferAttribute(a,P),_.fromBufferAttribute(a,v),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let E=1/(p.x*_.y-_.x*p.y);isFinite(E)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(E),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(E),o[U].add(g),o[P].add(g),o[v].add(g),l[U].add(m),l[P].add(m),l[v].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let U=0,P=C.length;U<P;++U){let v=C[U],E=v.start,b=v.count;for(let z=E,N=Math.min(e.count,E+b);z<N;z+=3)S(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let R=new k,A=new k,M=new k,x=new k;function y(U){M.fromBufferAttribute(s,U),x.copy(M);let P=o[U];R.copy(P),R.sub(M.multiplyScalar(M.dot(P))).normalize(),R.lengthSq()===0&&(Math.abs(x.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(x,R).normalize()),A.crossVectors(x,P);let E=A.dot(l[U])<0?-1:1;r.setXYZW(U,R.x,R.y,R.z,E)}for(let U=0,P=n.count;U<P;++U)c[U]&&y(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,a=new k,r=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xi.fromBufferAttribute(e,t),Xi.normalize(),e.setXYZ(t,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Xt(d,h,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qu,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new k,er=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Yc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):np(e,this.data.array)}},su=new k,Q0=new k,em=new vt,di=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=su.subVectors(n,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(su),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||em.getNormalMatrix(e),s=this.coplanarPoint(su).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tm=0,Hi=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=ur,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Iu,this.blendEquation=xa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ji=class extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fa,Dr=new k,Na=new k,Oa=new k,Ba=new ue,zr=new ue,sp=new St,il=new k,Ur=new k,sl=new k,Vd=new ue,au=new ue,Wd=new ue,ys=class extends In{constructor(e=new Ji){if(super(),this.isSprite=!0,this.type="Sprite",Fa===void 0){Fa=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $r(t,5);Fa.setIndex([0,1,2,0,2,3]),Fa.setAttribute("position",new er(n,3,0,!1)),Fa.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Fa,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Na.setFromMatrixScale(this.matrixWorld),sp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Oa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Na.multiplyScalar(-Oa.z);let n=this.material.rotation,s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));let r=this.center;al(il.set(-.5,-.5,0),Oa,r,Na,s,a),al(Ur.set(.5,-.5,0),Oa,r,Na,s,a),al(sl.set(.5,.5,0),Oa,r,Na,s,a),Vd.set(0,0),au.set(1,0),Wd.set(1,1);let o=e.ray.intersectTriangle(il,Ur,sl,!1,Dr);if(o===null&&(al(Ur.set(-.5,.5,0),Oa,r,Na,s,a),au.set(0,1),o=e.ray.intersectTriangle(il,sl,Ur,!1,Dr),o===null))return;let l=e.ray.origin.distanceTo(Dr);l<e.near||l>e.far||t.push({distance:l,point:Dr.clone(),uv:Ja.getInterpolation(Dr,il,Ur,sl,Vd,au,Wd,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function al(i,e,t,n,s,a){Ba.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zr.x=a*Ba.x-s*Ba.y,zr.y=s*Ba.x+a*Ba.y):zr.copy(Ba),i.copy(e),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(sp)}var gs=new k,ru=new k,rl=new k,ol=new k,tr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ru.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),ol.copy(this.origin).sub(ru);let a=e.distanceTo(t)*.5,r=-this.direction.dot(rl),o=ol.dot(this.direction),l=-ol.dot(rl),c=ol.lengthSq(),h=Math.abs(1-r*r),u,d,f,p;if(h>0)if(u=r*l-o,d=r*o-l,p=a*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ru).addScaledVector(rl,d),f}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,_=t.y-r.y,g=t.z-r.z,m=n.x-r.x,S=n.y-r.y,C=n.z-r.z,R=Math.abs(l),A=Math.abs(c),M=Math.abs(h),x,y,U,P,v,E,b,z,N,G,L,$;if(R>=A&&R>=M?(U=l,E=u,N=p,$=m,l>=0?(x=c,y=h,P=d,v=f,b=_,z=g,G=S,L=C):(x=h,y=c,P=f,v=d,b=g,z=_,G=C,L=S)):A>=M?(U=c,E=d,N=_,$=S,c>=0?(x=h,y=l,P=f,v=u,b=g,z=p,G=C,L=m):(x=l,y=h,P=u,v=f,b=p,z=g,G=m,L=C)):(U=h,E=f,N=g,$=C,h>=0?(x=l,y=c,P=u,v=d,b=p,z=_,G=m,L=S):(x=c,y=l,P=d,v=u,b=_,z=p,G=S,L=m)),U===0)return null;let Z=x/U,ie=y/U,ye=1/U,De=P-Z*E,it=v-ie*E,oe=b-Z*N,Pe=z-ie*N,Ae=G-Z*$,Be=L-ie*$,Re=Ae*Pe-Be*oe,Qe=De*Be-it*Ae,At=oe*it-Pe*De;if(s){if(Re<0||Qe<0||At<0)return null}else if((Re<0||Qe<0||At<0)&&(Re>0||Qe>0||At>0))return null;let qe=Re+Qe+At;if(qe===0)return null;let tt=ye*(Re*E+Qe*N+At*$);return(qe>0?tt<0:tt>0)?null:this.at(tt/qe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qd=new St,aa=new tr,ll=new Bi,Xd=new k,cl=new k,hl=new k,ul=new k,Yd=new k,$d=new k,Zd=new k,dl=new ue,fl=new ue,pl=new ue,ou=new zt,ml=new zt,jd=new k,gl=new k,je=class extends In{constructor(e=new $t,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(r&&l){ml.setScalar(0);for(let c=0,h=r.length;c<h;c++){let u=l[c];u!==0&&(ou.fromBufferAttribute(r[c],t),o?ml.addScaledVector(ou,u):ml.addScaledVector(ou.sub(n),u))}n.add(ml)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(a),aa.copy(e.ray).recast(e.near),!(ll.containsPoint(aa.origin)===!1&&(aa.intersectSphere(ll,Xd)===null||aa.origin.distanceToSquared(Xd)>(e.far-e.near)**2))&&(qd.copy(a).invert(),aa.copy(e.ray).applyMatrix4(qd),!(n.boundingBox!==null&&aa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,aa)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=r[g.materialIndex],S=Math.max(g.start,f.start),C=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let R=S,A=C;R<A;R+=3){let M=o.getX(R),x=o.getX(R+1),y=o.getX(R+2);s=xl(this,m,e,n,c,h,u,M,x,y),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let S=o.getX(g),C=o.getX(g+1),R=o.getX(g+2);s=xl(this,r,e,n,c,h,u,S,C,R),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=r[g.materialIndex],S=Math.max(g.start,f.start),C=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let R=S,A=C;R<A;R+=3){let M=R,x=R+1,y=R+2;s=xl(this,m,e,n,c,h,u,M,x,y),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let S=g,C=g+1,R=g+2;s=xl(this,r,e,n,c,h,u,S,C,R),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function nm(i,e,t,n,s,a,r,o){let l;if(e.side===Ln?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Ys,o),l===null)return null;gl.copy(o),gl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(gl);return c<t.near||c>t.far?null:{distance:c,point:gl.clone(),object:i}}function xl(i,e,t,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,cl),i.getVertexAttribute("position",l,hl),i.getVertexAttribute("position",c,ul);let h=nm(i,e,t,n,cl,hl,ul,jd);if(h){let u=new k;Ja.getBarycoord(jd,cl,hl,ul,u),s&&(i.getVertexAttribute("uv",o,dl),i.getVertexAttribute("uv",l,fl),i.getVertexAttribute("uv",c,pl),h.uv=new ue().addScaledVector(dl,u.x).addScaledVector(fl,u.y).addScaledVector(pl,u.z)),a&&(i.getVertexAttribute("uv1",o,dl),i.getVertexAttribute("uv1",l,fl),i.getVertexAttribute("uv1",c,pl),h.uv1=new ue().addScaledVector(dl,u.x).addScaledVector(fl,u.y).addScaledVector(pl,u.z)),r&&(i.getVertexAttribute("normal",o,Yd),i.getVertexAttribute("normal",l,$d),i.getVertexAttribute("normal",c,Zd),h.normal=new k().addScaledVector(Yd,u.x).addScaledVector($d,u.y).addScaledVector(Zd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};Ja.getNormal(cl,hl,ul,d.normal),h.face=d,h.barycoord=u}return h}var Fr=new zt,Jd=new zt,Kd=new zt,Qd=new zt,Nr=new zt,vl=new k,lu=new Bi,ef=new St,cu=new tr,nr=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pu,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _s),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vl),this.boundingBox.expandByPoint(vl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vl),this.boundingSphere.expandByPoint(vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lu.copy(this.boundingSphere),lu.applyMatrix4(s),e.ray.intersectsSphere(lu)!==!1&&(ef.copy(s).invert(),cu.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Nr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Nr),n.x=Nr.x,n.y=Nr.y,n.z=Nr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lc?this.bindMatrixInverse.copy(this.bindMatrix).invert():ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Jd.fromBufferAttribute(s.attributes.skinIndex,e),Kd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fr.copy(t),t.set(0,0,0,0)):(Fr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fr.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=Kd.getComponent(a);if(r!==0){let o=Jd.getComponent(a);Qd.copy(Fr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Qd,r)}}return t.isVector4&&(t.w=Fr.w),t.applyMatrix4(this.bindMatrixInverse)}},ir=class extends In{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends Xn{constructor(e=null,t=1,n=1,s,a,r,o,l,c=on,h=on,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tf=new St,im=new St,jr=class i{constructor(e=[],t=[]){this.uuid=Cs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new St;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){let o=e[a]?e[a].matrixWorld:im;tf.multiplyMatrices(o,t[a]),tf.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zr(t,e,e,Ti,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let a=e.bones[n],r=t[a];r===void 0&&(ut("Skeleton: No bone found with UUID:",a),r=new ir),this.bones.push(r),this.boneInverses.push(new St().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){let r=t[s];e.bones.push(r.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}};var ra=new Bi,sm=new ue(.5,.5),_l=new k,ks=class{constructor(e=new di,t=new di,n=new di,s=new di,a=new di,r=new di){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],p=a[8],_=a[9],g=a[10],m=a[11],S=a[12],C=a[13],R=a[14],A=a[15];if(s[0].setComponents(c-r,f-h,m-p,A-S).normalize(),s[1].setComponents(c+r,f+h,m+p,A+S).normalize(),s[2].setComponents(c+o,f+u,m+_,A+C).normalize(),s[3].setComponents(c-o,f-u,m-_,A-C).normalize(),n)s[4].setComponents(l,d,g,R).normalize(),s[5].setComponents(c-l,f-d,m-g,A-R).normalize();else if(s[4].setComponents(c-l,f-d,m-g,A-R).normalize(),t===Si)s[5].setComponents(c+l,f+d,m+g,A+R).normalize();else if(t===Ya)s[5].setComponents(l,d,g,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ra)}intersectsSprite(e){ra.center.set(0,0,0);let t=sm.distanceTo(e.center);return ra.radius=.7071067811865476+t,ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(ra)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_l.x=s.normal.x>0?e.max.x:e.min.x,_l.y=s.normal.y>0?e.max.y:e.min.y,_l.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nf=new St,Gl=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];nf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new ks),n[s].setFromProjectionMatrix(nf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vl=class extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sf=new St,_u=new tr,yl=new Bi,Ml=new k,Jr=class extends In{constructor(e=new $t,t=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=a,e.ray.intersectsSphere(yl)===!1)return;sf.copy(s).invert(),_u.copy(e.ray).applyMatrix4(sf);let o=a/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);Ml.fromBufferAttribute(u,g),af(Ml,g,l,s,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,_=f;p<_;p++)Ml.fromBufferAttribute(u,p),af(Ml,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function af(i,e,t,n,s,a,r){let o=_u.distanceSqToPoint(i);if(o<t){let l=new k;_u.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Kr=class extends Xn{constructor(e=[],t=As,n,s,a,r,o,l,c,h){super(e,t,n,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tn=class extends Xn{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ms=class extends Xn{constructor(e,t,n=Gi,s,a,r,o=on,l=on,c,h=Zi,u=1){if(h!==Zi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qr=class extends Ms{constructor(e,t=Gi,n=As,s,a,r=on,o=on,l,c=Zi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class i extends $t{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,a,4),p("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function p(_,g,m,S,C,R,A,M,x,y,U){let P=R/x,v=A/y,E=R/2,b=A/2,z=M/2,N=x+1,G=y+1,L=0,$=0,Z=new k;for(let ie=0;ie<G;ie++){let ye=ie*v-b;for(let De=0;De<N;De++){let it=De*P-E;Z[_]=it*S,Z[g]=ye*C,Z[m]=z,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[m]=M>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(De/x),u.push(1-ie/y),L+=1}}for(let ie=0;ie<y;ie++)for(let ye=0;ye<x;ye++){let De=d+ye+N*ie,it=d+ye+N*(ie+1),oe=d+(ye+1)+N*(ie+1),Pe=d+(ye+1)+N*ie;l.push(De,it,Pe),l.push(it,oe,Pe),$+=6}o.addGroup(f,$,U),f+=$,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ha=class i extends $t{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+a,_=s+1,g=new k,m=new k;for(let S=0;S<=p;S++){let C=0,R=0,A=0,M=0;if(S<=n){let U=S/n,P=U*Math.PI/2;R=-h-e*Math.cos(P),A=e*Math.sin(P),M=-e*Math.cos(P),C=U*u}else if(S<=n+a){let U=(S-n)/a;R=-h+U*t,A=e,M=0,C=u+U*d}else{let U=(S-n-a)/n,P=U*Math.PI/2;R=h+e*Math.sin(P),A=e*Math.cos(P),M=e*Math.sin(P),C=u+d+U*u}let x=Math.max(0,Math.min(1,C/f)),y=0;S===0?y=-.5/s:S===p&&(y=.5/s);for(let U=0;U<=s;U++){let P=U/s,v=P*Math.PI*2,E=Math.sin(v),b=Math.cos(v);m.x=-A*b,m.y=R,m.z=A*E,o.push(m.x,m.y,m.z),g.set(-A*b,M,A*E),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+y,x)}if(S>0){let U=(S-1)*_;for(let P=0;P<s;P++){let v=U+P,E=U+P+1,b=S*_+P,z=S*_+P+1;r.push(v,E,b),r.push(E,z,b)}}}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Gs=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let a=[],r=[],o=[],l=[],c=new k,h=new ue;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kt=class i extends $t{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;S(),r===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function S(){let R=new k,A=new k,M=0,x=(t-e)/n;for(let y=0;y<=a;y++){let U=[],P=y/a,v=P*(t-e)+e;for(let E=0;E<=s;E++){let b=E/s,z=b*l+o,N=Math.sin(z),G=Math.cos(z);A.x=v*N,A.y=-P*n+g,A.z=v*G,u.push(A.x,A.y,A.z),R.set(N,x,G).normalize(),d.push(R.x,R.y,R.z),f.push(b,1-P),U.push(p++)}_.push(U)}for(let y=0;y<s;y++)for(let U=0;U<a;U++){let P=_[U][y],v=_[U+1][y],E=_[U+1][y+1],b=_[U][y+1];(e>0||U!==0)&&(h.push(P,v,b),M+=3),(t>0||U!==a-1)&&(h.push(v,E,b),M+=3)}c.addGroup(m,M,0),m+=M}function C(R){let A=p,M=new ue,x=new k,y=0,U=R===!0?e:t,P=R===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let v=p;for(let E=0;E<=s;E++){let z=E/s*l+o,N=Math.cos(z),G=Math.sin(z);x.x=U*G,x.y=g*P,x.z=U*N,u.push(x.x,x.y,x.z),d.push(0,P,0),M.x=N*.5+.5,M.y=G*.5*P+.5,f.push(M.x,M.y),p++}for(let E=0;E<s;E++){let b=A+E,z=v+E;R===!0?h.push(z,z+1,b):h.push(z+1,z,b),y+=3}c.addGroup(m,y,R===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ua=class i extends kt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,a=n.length,r;t?r=t:r=e*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);let h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new ue:new k);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],a=[],r=[],o=new k,l=new St;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new k)}a[0]=new k,r[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Tt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Tt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends fi{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends sr{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Yu(){let i=0,e=0,t=0,n=0;function s(a,r,o,l){i=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){let r=a*a,o=r*a;return i+e*a+t*r+n*o}}}var rf=new k,of=new k,hu=new Yu,uu=new Yu,du=new Yu,Vs=class extends fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(of.subVectors(s[0],s[1]).add(s[0]),c=of);let u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(rf.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=rf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),hu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),uu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),du.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),uu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),du.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(hu.calc(l),uu.calc(l),du.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(i,e,t,n,s){let a=(n-e)*.5,r=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*i+t}function am(i,e){let t=1-i;return t*t*e}function rm(i,e){return 2*(1-i)*i*e}function om(i,e){return i*i*e}function Br(i,e,t,n){return am(i,e)+rm(i,t)+om(i,n)}function lm(i,e){let t=1-i;return t*t*t*e}function cm(i,e){let t=1-i;return 3*t*t*i*e}function hm(i,e){return 3*(1-i)*i*i*e}function um(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return lm(i,e)+cm(i,t)+hm(i,n)+um(i,s)}var to=class extends fi{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Hr(e,s.x,a.x,r.x,o.x),Hr(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends fi{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Hr(e,s.x,a.x,r.x,o.x),Hr(e,s.y,a.y,r.y,o.y),Hr(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends fi{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends fi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends fi{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Br(e,s.x,a.x,r.x),Br(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends fi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Br(e,s.x,a.x,r.x),Br(e,s.y,a.y,r.y),Br(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ki=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(lf(o,l.x,c.x,h.x,u.x),lf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:Vs,CubicBezierCurve:to,CubicBezierCurve3:ql,EllipseCurve:sr,LineCurve:no,LineCurve3:Xl,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ki}),$l=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=n){let r=s[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},da=class extends $l{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new no(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let a=new io(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){let o=new to(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ki(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,a,r,o,l),this}absellipse(e,t,n,s,a,r,o,l){let c=new sr(e,t,n,s,a,r,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ki=class extends da{constructor(e){super(e),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new da().fromJSON(s))}return this}};function dm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,a=ap(i,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(n&&(a=xm(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ao(a,r,t,o,l,c,0),r}function ap(i,e,t,n,s){let a;if(s===Rm(i,e,t,n)>0)for(let r=e;r<t;r+=n)a=cf(r/n|0,i[r],i[r+1],a);else for(let r=t-n;r>=e;r-=n)a=cf(r/n|0,i[r],i[r+1],a);return a&&ar(a,a.next)&&(oo(a),a=a.next),a}function fa(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ar(t,t.next)||rn(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(i,e,t,n,s,a,r){if(!i)return;!r&&a&&bm(i,n,s,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(a?pm(i,n,s,a):fm(i)){e.push(l.i,i.i,c.i),oo(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=mm(fa(i),e),ao(i,e,t,n,s,a,2)):r===2&&gm(i,e,t,n,s,a):ao(fa(i),e,t,n,s,a,1);break}}}function fm(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,a=t.x,r=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,a,r),u=Math.min(o,l,c),d=Math.max(s,a,r),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Or(s,o,a,l,r,c,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pm(i,e,t,n){let s=i.prev,a=i,r=i.next;if(rn(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,h=s.y,u=a.y,d=r.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=yu(f,p,e,t,n),S=yu(_,g,e,t,n),C=i.prevZ,R=i.nextZ;for(;C&&C.z>=m&&R&&R.z<=S;){if(C.x>=f&&C.x<=_&&C.y>=p&&C.y<=g&&C!==s&&C!==r&&Or(o,h,l,u,c,d,C.x,C.y)&&rn(C.prev,C,C.next)>=0||(C=C.prevZ,R.x>=f&&R.x<=_&&R.y>=p&&R.y<=g&&R!==s&&R!==r&&Or(o,h,l,u,c,d,R.x,R.y)&&rn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;C&&C.z>=m;){if(C.x>=f&&C.x<=_&&C.y>=p&&C.y<=g&&C!==s&&C!==r&&Or(o,h,l,u,c,d,C.x,C.y)&&rn(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;R&&R.z<=S;){if(R.x>=f&&R.x<=_&&R.y>=p&&R.y<=g&&R!==s&&R!==r&&Or(o,h,l,u,c,d,R.x,R.y)&&rn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function mm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ar(n,s)&&op(n,t,t.next,s)&&ro(n,s)&&ro(s,n)&&(e.push(n.i,t.i,s.i),oo(t),oo(t.next),t=i=s),t=t.next}while(t!==i);return fa(t)}function gm(i,e,t,n,s,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Tm(r,o)){let l=lp(r,o);r=fa(r,r.next),l=fa(l,l.next),ao(r,e,t,n,s,a,0),ao(l,e,t,n,s,a,0);return}o=o.next}r=r.next}while(r!==i)}function xm(i,e,t,n){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*n,l=a<r-1?e[a+1]*n:i.length,c=ap(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Em(c))}s.sort(vm);for(let a=0;a<s.length;a++)t=_m(s[a],t);return t}function vm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _m(i,e){let t=ym(i,e);if(!t)return e;let n=lp(t,i);return fa(n,n.next),fa(t,t.next)}function ym(i,e){let t=e,n=i.x,s=i.y,a=-1/0,r;if(ar(i,t))return t;do{if(ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&rp(s<c?n:a,s,l,c,s<c?a:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ro(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Mm(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function Mm(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function bm(i,e,t,n){let s=i;do s.z===0&&(s.z=yu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(i){let e,t=1;do{let n=i,s;i=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,t*=2}while(e>1);return i}function yu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Em(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rp(i,e,t,n,s,a,r,o){return(s-r)*(e-o)>=(i-r)*(a-o)&&(i-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(n-o)}function Or(i,e,t,n,s,a,r,o){return!(i===r&&e===o)&&rp(i,e,t,n,s,a,r,o)}function Tm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wm(i,e)&&(ro(i,e)&&ro(e,i)&&Am(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||ar(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ar(i,e){return i.x===e.x&&i.y===e.y}function op(i,e,t,n){let s=Sl(rn(i,e,t)),a=Sl(rn(i,e,n)),r=Sl(rn(t,n,i)),o=Sl(rn(t,n,e));return!!(s!==a&&r!==o||s===0&&bl(i,t,e)||a===0&&bl(i,n,e)||r===0&&bl(t,i,n)||o===0&&bl(t,e,n))}function bl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sl(i){return i>0?1:i<0?-1:0}function wm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&op(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ro(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function Am(i,e){let t=i,n=!1,s=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lp(i,e){let t=Mu(i.i,i.x,i.y),n=Mu(e.i,e.x,e.y),s=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function cf(i,e,t,n){let s=Mu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rm(i,e,t,n){let s=0;for(let a=e,r=t-n;a<t;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}var bu=class{static triangulate(e,t,n=2){return dm(e,t,n)}},oa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],a=[];hf(e),uf(n,e);let r=e.length;t.forEach(hf);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,uf(n,t[l]);let o=bu.triangulate(n,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function hf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bs=class i extends $t{constructor(e=new Ki([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(a,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Cm,C,R=!1,A,M,x,y;if(m){C=m.getSpacedPoints(h),R=!0,d=!1;let le=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,le),M=new k,x=new k,y=new k}d||(g=0,f=0,p=0,_=0);let U=o.extractPoints(c),P=U.shape,v=U.holes;!oa.isClockWise(P)&&(P=P.reverse());for(let le=0,ae=v.length;le<ae;le++){let Ee=v[le];oa.isClockWise(Ee)&&(v[le]=Ee.reverse())}function b(le){let Ee=10000000000000001e-36,He=le[0];for(let Ie=1;Ie<=le.length;Ie++){let ht=Ie%le.length,pe=le[ht],pt=pe.x-He.x,mt=pe.y-He.y,Rt=pt*pt+mt*mt,W=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(He.x),Math.abs(He.y)),Yt=Ee*W*W;if(Rt<=Yt){le.splice(ht,1),Ie--;continue}He=pe}}b(P),v.forEach(b);let z=v.length,N=P;for(let le=0;le<z;le++){let ae=v[le];P=P.concat(ae)}function G(le,ae,Ee){return ae||ft("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ae,Ee)}let L=P.length;function $(le,ae,Ee){let He,Ie,ht,pe=le.x-ae.x,pt=le.y-ae.y,mt=Ee.x-le.x,Rt=Ee.y-le.y,W=pe*pe+pt*pt,Yt=pe*Rt-pt*mt;if(Math.abs(Yt)>Number.EPSILON){let gt=Math.sqrt(W),ve=Math.sqrt(mt*mt+Rt*Rt),de=ae.x-pt/gt,ct=ae.y+pe/gt,q=Ee.x-Rt/ve,Ve=Ee.y+mt/ve,D=((q-de)*Rt-(Ve-ct)*mt)/(pe*Rt-pt*mt);He=de+pe*D-le.x,Ie=ct+pt*D-le.y;let w=He*He+Ie*Ie;if(w<=2)return new ue(He,Ie);ht=Math.sqrt(w/2)}else{let gt=!1;pe>Number.EPSILON?mt>Number.EPSILON&&(gt=!0):pe<-Number.EPSILON?mt<-Number.EPSILON&&(gt=!0):Math.sign(pt)===Math.sign(Rt)&&(gt=!0),gt?(He=-pt,Ie=pe,ht=Math.sqrt(W)):(He=pe,Ie=pt,ht=Math.sqrt(W/2))}return new ue(He/ht,Ie/ht)}let Z=[];for(let le=0,ae=N.length,Ee=ae-1,He=le+1;le<ae;le++,Ee++,He++)Ee===ae&&(Ee=0),He===ae&&(He=0),Z[le]=$(N[le],N[Ee],N[He]);let ie=[],ye,De=Z.concat();for(let le=0,ae=z;le<ae;le++){let Ee=v[le];ye=[];for(let He=0,Ie=Ee.length,ht=Ie-1,pe=He+1;He<Ie;He++,ht++,pe++)ht===Ie&&(ht=0),pe===Ie&&(pe=0),ye[He]=$(Ee[He],Ee[ht],Ee[pe]);ie.push(ye),De=De.concat(ye)}let it;if(g===0)it=oa.triangulateShape(N,v);else{let le=[],ae=[];for(let Ee=0;Ee<g;Ee++){let He=Ee/g,Ie=f*Math.cos(He*Math.PI/2),ht=p*Math.sin(He*Math.PI/2)+_;for(let pe=0,pt=N.length;pe<pt;pe++){let mt=G(N[pe],Z[pe],ht);Qe(mt.x,mt.y,-Ie),He===0&&le.push(mt)}for(let pe=0,pt=z;pe<pt;pe++){let mt=v[pe];ye=ie[pe];let Rt=[];for(let W=0,Yt=mt.length;W<Yt;W++){let gt=G(mt[W],ye[W],ht);Qe(gt.x,gt.y,-Ie),He===0&&Rt.push(gt)}He===0&&ae.push(Rt)}}it=oa.triangulateShape(le,ae)}let oe=it.length,Pe=p+_;for(let le=0;le<L;le++){let ae=d?G(P[le],De[le],Pe):P[le];R?(x.copy(A.normals[0]).multiplyScalar(ae.x),M.copy(A.binormals[0]).multiplyScalar(ae.y),y.copy(C[0]).add(x).add(M),Qe(y.x,y.y,y.z)):Qe(ae.x,ae.y,0)}for(let le=1;le<=h;le++)for(let ae=0;ae<L;ae++){let Ee=d?G(P[ae],De[ae],Pe):P[ae];R?(x.copy(A.normals[le]).multiplyScalar(Ee.x),M.copy(A.binormals[le]).multiplyScalar(Ee.y),y.copy(C[le]).add(x).add(M),Qe(y.x,y.y,y.z)):Qe(Ee.x,Ee.y,u/h*le)}for(let le=g-1;le>=0;le--){let ae=le/g,Ee=f*Math.cos(ae*Math.PI/2),He=p*Math.sin(ae*Math.PI/2)+_;for(let Ie=0,ht=N.length;Ie<ht;Ie++){let pe=G(N[Ie],Z[Ie],He);Qe(pe.x,pe.y,u+Ee)}for(let Ie=0,ht=v.length;Ie<ht;Ie++){let pe=v[Ie];ye=ie[Ie];for(let pt=0,mt=pe.length;pt<mt;pt++){let Rt=G(pe[pt],ye[pt],He);R?Qe(Rt.x,Rt.y+C[h-1].y,C[h-1].x+Ee):Qe(Rt.x,Rt.y,u+Ee)}}}Ae(),Be();function Ae(){let le=s.length/3;if(d){let ae=0,Ee=L*ae;for(let He=0;He<oe;He++){let Ie=it[He];At(Ie[2]+Ee,Ie[1]+Ee,Ie[0]+Ee)}ae=h+g*2,Ee=L*ae;for(let He=0;He<oe;He++){let Ie=it[He];At(Ie[0]+Ee,Ie[1]+Ee,Ie[2]+Ee)}}else{for(let ae=0;ae<oe;ae++){let Ee=it[ae];At(Ee[2],Ee[1],Ee[0])}for(let ae=0;ae<oe;ae++){let Ee=it[ae];At(Ee[0]+L*h,Ee[1]+L*h,Ee[2]+L*h)}}n.addGroup(le,s.length/3-le,0)}function Be(){let le=s.length/3,ae=0;Re(N,ae),ae+=N.length;for(let Ee=0,He=v.length;Ee<He;Ee++){let Ie=v[Ee];Re(Ie,ae),ae+=Ie.length}n.addGroup(le,s.length/3-le,1)}function Re(le,ae){let Ee=le.length;for(;--Ee>=0;){let He=Ee,Ie=Ee-1;Ie<0&&(Ie=le.length-1);for(let ht=0,pe=h+g*2;ht<pe;ht++){let pt=L*ht,mt=L*(ht+1),Rt=ae+He+pt,W=ae+Ie+pt,Yt=ae+Ie+mt,gt=ae+He+mt;qe(Rt,W,Yt,gt)}}}function Qe(le,ae,Ee){l.push(le),l.push(ae),l.push(Ee)}function At(le,ae,Ee){tt(le),tt(ae),tt(Ee);let He=s.length/3,Ie=S.generateTopUV(n,s,He-3,He-2,He-1);dt(Ie[0]),dt(Ie[1]),dt(Ie[2])}function qe(le,ae,Ee,He){tt(le),tt(ae),tt(He),tt(ae),tt(Ee),tt(He);let Ie=s.length/3,ht=S.generateSideWallUV(n,s,Ie-6,Ie-3,Ie-2,Ie-1);dt(ht[0]),dt(ht[1]),dt(ht[3]),dt(ht[1]),dt(ht[2]),dt(ht[3])}function tt(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function dt(le){a.push(le.x),a.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pm(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,r=e.shapes.length;a<r;a++){let o=t[e.shapes[a]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yl[s.type]().fromJSON(s)),new i(n,e.options)}},Cm={generateTopUV:function(i,e,t,n,s){let a=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(a,r),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,a){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[a*3],g=e[a*3+1],m=e[a*3+2];return Math.abs(o-h)<Math.abs(r-c)?[new ue(r,1-l),new ue(c,1-u),new ue(d,1-p),new ue(_,1-m)]:[new ue(o,1-l),new ue(h,1-u),new ue(f,1-p),new ue(g,1-m)]}};function Pm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pi=class i extends $t{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],h=1/t,u=new k,d=new ue,f=new k,p=new k,_=new k,g=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let S=0;S<=t;S++){let C=n+S*h*s,R=Math.sin(C),A=Math.cos(C);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*R,u.y=e[M].y,u.z=e[M].x*A,r.push(u.x,u.y,u.z),d.x=S/t,d.y=M/(e.length-1),o.push(d.x,d.y);let x=l[3*M+0]*R,y=l[3*M+1],U=l[3*M+0]*A;c.push(x,y,U)}}for(let S=0;S<t;S++)for(let C=0;C<e.length-1;C++){let R=C+S*e.length,A=R,M=R+e.length,x=R+e.length+1,y=R+1;a.push(A,M,y),a.push(x,y,M)}this.setIndex(a),this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var dn=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let S=m*d-r;for(let C=0;C<c;C++){let R=C*u-a;p.push(R,-S,0),_.push(0,0,1),g.push(C/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let C=S+c*m,R=S+c*(m+1),A=S+1+c*(m+1),M=S+1+c*m;f.push(C,R,M),f.push(R,A,M)}this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cn=class i extends $t{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),c=0,h=[],u=new k,d=new k,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let S=[],C=m/n,R=r+C*o,A=e*Math.cos(R),M=Math.sqrt(e*e-A*A),x=0;m===0&&r===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let U=y/t,P=s+U*a;u.x=-M*Math.cos(P),u.y=A,u.z=M*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(U+x,1-C),S.push(c++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let C=h[m][S+1],R=h[m][S],A=h[m+1][S],M=h[m+1][S+1];(m!==0||r>0)&&f.push(C,R,M),(m!==n-1||l<Math.PI)&&f.push(R,A,M)}this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class i extends $t{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new k,f=new k,p=new k;for(let _=0;_<=n;_++){let g=r+_/n*o;for(let m=0;m<=s;m++){let S=m/s*a;f.x=(e+t*Math.cos(g))*Math.cos(S),f.y=(e+t*Math.cos(g))*Math.sin(S),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,S=(s+1)*(_-1)+g-1,C=(s+1)*(_-1)+g,R=(s+1)*_+g;l.push(m,S,R),l.push(S,C,R)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var pa=class i extends $t{constructor(e=new so(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:a};let r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new k,l=new k,c=new ue,h=new k,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function _(){for(let C=0;C<t;C++)g(C);g(a===!1?t:0),S(),m()}function g(C){h=e.getPointAt(C/t,h);let R=r.normals[C],A=r.binormals[C];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,y=Math.sin(x),U=-Math.cos(x);l.x=U*R.x+y*A.x,l.y=U*R.y+y*A.y,l.z=U*R.z+y*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let C=1;C<=t;C++)for(let R=1;R<=s;R++){let A=(s+1)*(C-1)+(R-1),M=(s+1)*C+(R-1),x=(s+1)*C+R,y=(s+1)*(C-1)+R;p.push(A,M,y),p.push(M,x,y)}}function S(){for(let C=0;C<=t;C++)for(let R=0;R<=s;R++)c.x=C/t,c.y=R/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ya(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(df(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=ya(i[t]);for(let s in n)e[s]=n[s]}return e}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Im(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $u(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var Vi={clone:ya,merge:On},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ya(e.uniforms),this.uniformsGroups=Im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new St().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rr=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},or=class extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zl=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},lo=class extends Hi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Xe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ha(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function El(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case xu:a=e,o=2*t-n;break;case vu:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:r=e,l=2*n-t;break;case vu:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,C=(-1-f)*g+(1.5+f)*_+.5*p,R=f*g-f*_;for(let A=0;A!==o;++A)a[A]=m*r[h+A]+S*r[c+A]+C*r[l+A]+R*r[u+A];return a}},Kl=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*u+r[l+d]*h;return a}},Ql=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ec=class extends Ws{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==o;++g)a[g]=r[c+g]*_+r[l+g]*p;return a}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=r[c+p],g=r[l+p],m=f*d+p*2,S=u[m],C=u[m+1],R=e*d+p*2,A=h[R],M=h[R+1],x=Um(n,t,S,A,s);a[p]=cp(x,_,C,M,g)}return a}};function cp(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function zm(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function Um(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let o=cp(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=zm(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),El(e.settings)&&(n.settings={inTangents:Ha(e.settings.inTangents,Array),outTangents:Ha(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Nl:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break;case mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;El(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;El(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){ft("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&N0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let u=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,El(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ff(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Nl;var qs=class extends mi{constructor(e,t,n){super(e,t,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=kr;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};tc.prototype.ValueTypeName="color";var nc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};nc.prototype.ValueTypeName="number";var ic=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(a,0,r,c-o,r,c,l);return a}},co=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends mi{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=kr;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new ac,rc=class{constructor(e){this.manager=e!==void 0?e:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ss=class extends lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fu=new St,mf=new k,gf=new k,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Ya||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tl=new k,wl=new Nn,Yi=new k,uo=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tl,wl,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,wl,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tl,wl,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,wl,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hs=new k,xf=new ue,vf=new ue,Rn=class extends uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ol*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,xf,vf),t.subVectors(vf,xf)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Su=class extends ho{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},ni=class extends lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ma=class extends uo{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eu=class extends ho{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ka=-90,Ga=1,cr=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(ka,Ga,e,t);s.layers=this.layers,this.add(s);let a=new Rn(ka,Ga,e,t);a.layers=this.layers,this.add(a);let r=new Rn(ka,Ga,e,t);r.layers=this.layers,this.add(r);let o=new Rn(ka,Ga,e,t);o.layers=this.layers,this.add(o);let l=new Rn(ka,Ga,e,t);l.layers=this.layers,this.add(l);let c=new Rn(ka,Ga,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oc=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Fm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Fm(){this._document.hidden===!1&&this.reset()}var Zu="\\[\\]\\.:\\/",Nm=new RegExp("["+Zu+"]","g"),ju="[^"+Zu+"]",Om="[^"+Zu.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",ju),Hm=/(WCOD+)?/.source.replace("WCOD",Om),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),Vm=new RegExp("^"+Bm+Hm+km+Gm+"$"),Wm=["material","materials","bones","map"],Al=["__proto__","constructor","prototype"],Tu=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=Vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Wm.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Al.includes(n)||Al.includes(t.objectIndex)||Al.includes(s)||Al.includes(a)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Tu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);var wu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};function Ju(i,e,t,n){let s=qm(n);switch(t){case Bu:return i*e;case ku:return i*e/s.components*s.byteLength;case fc:return i*e/s.components*s.byteLength;case Zs:return i*e*2/s.components*s.byteLength;case pc:return i*e*2/s.components*s.byteLength;case Hu:return i*e*3/s.components*s.byteLength;case Ti:return i*e*4/s.components*s.byteLength;case mc:return i*e*4/s.components*s.byteLength;case bo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case _c:return Math.max(i,16)*Math.max(e,8)/4;case gc:case vc:return Math.max(i,8)*Math.max(e,8)/2;case yc:case Mc:case Sc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bc:case wo:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hc:case kc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qm(i){switch(i){case ii:case Uu:return{byteLength:1,components:1};case dr:case Fu:case mn:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case Gi:case hc:case $n:return{byteLength:4,components:1};case Nu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lp(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Km(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Jg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,a1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,r1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,o1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,f1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,x1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wt={alphahash_fragment:Qm,alphahash_pars_fragment:eg,alphamap_fragment:tg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:ag,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:lg,begin_vertex:cg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:fg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:xg,color_fragment:vg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:Mg,common:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Tg,emissivemap_fragment:wg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:zg,fog_vertex:Ug,fog_pars_vertex:Fg,fog_fragment:Ng,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:Hg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Vg,lights_toon_fragment:qg,lights_toon_pars_fragment:Xg,lights_phong_fragment:Yg,lights_phong_pars_fragment:$g,lights_physical_fragment:Zg,lights_physical_pars_fragment:jg,lights_fragment_begin:Jg,lights_fragment_maps:Kg,lights_fragment_end:Qg,lightprobes_pars_fragment:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:ax,map_pars_fragment:rx,map_particle_fragment:ox,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:dx,morphnormal_vertex:fx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:Tx,opaque_fragment:wx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Fx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:Hx,skinnormal_vertex:kx,specularmap_fragment:Gx,specularmap_pars_fragment:Vx,tonemapping_fragment:Wx,tonemapping_pars_fragment:qx,transmission_fragment:Xx,transmission_pars_fragment:Yx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:jx,worldpos_vertex:Jx,background_vert:Kx,background_frag:Qx,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:a1,distance_vert:r1,distance_frag:o1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:h1,linedashed_frag:u1,meshbasic_vert:d1,meshbasic_frag:f1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:x1,meshnormal_vert:v1,meshnormal_frag:_1,meshphong_vert:y1,meshphong_frag:M1,meshphysical_vert:b1,meshphysical_frag:S1,meshtoon_vert:E1,meshtoon_frag:T1,points_vert:w1,points_frag:A1,shadow_vert:R1,shadow_frag:C1,sprite_vert:P1,sprite_frag:I1},Io=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new jt(5,5,5),a=new Zt({name:"CubemapFromEquirect",uniforms:ya(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Ts});a.uniforms.tEquirect.value=t;let r=new je(s,a),o=t.minFilter;return t.minFilter===va&&(t.minFilter=qn),new cr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},jc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cr(1,10,null),this._boxMesh=new je(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===As||e.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jc(i,e,t){return new Io(i,{minFilter:va,generateMipmaps:e,type:mn,colorSpace:Gr,depthBuffer:t})}function mr(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:Ln,blending:Ts,depthTest:!1,depthWrite:!1})}function up(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dp(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L1=256,fp=256,D1=512,ed=class{constructor(e){this._cubeMapGenerator=new jc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Xc(6/a),16),L1),o=Math.min(2*r,fp),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Jc(r,!1,!1),n.texture.minFilter=qn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=z1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===As||e.mapping===$s?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Xc(s),fp),D1);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function z1(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},ns={basic:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:On([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:On([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Xe(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:On([ke.points,ke.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:On([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:On([ke.common,ke.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:On([ke.sprite,ke.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:On([ke.common,ke.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:On([ke.lights,ke.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};ns.physical={uniforms:On([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var $c={r:0,b:0,g:0},U1=new St,Dp=new vt;Dp.set(-1,0,0,0,1,0,0,0,1);function F1(i,e,t,n,s,a){let r=new Xe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let x=M.mapping;(x===As||x===$s||x===yo||x===Mo)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let y=A.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==y){let U=M.image;if(!(U&&(M.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new ed(i)),x.renderTarget=p.fromTexture(M,y,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(A){let M=!1,x=_(A);x===null?C(r,o):x&&x.isColor&&(C(x,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new je(new jt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ya(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dp),c.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Ot,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new je(new dn(2,2),new Zt({name:"BackgroundMaterial",uniforms:ya(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(x.colorSpace)!==Ot,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function C(A,M){A.getRGB($c,$u(i)),t.buffers.color.setClear($c.r,$c.g,$c.b,M,a)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(A,M=1){r.set(A),o=M,C(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,C(r,o)},render:m,addToRenderList:S,dispose:R}}function N1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),a=s,r=!1;function o(v,E,b,z,N){let G=!1,L=u(v,z,b,E);a!==L&&(a=L,c(a.object)),G=f(v,z,b,N),G&&p(v,z,b,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,R(v,E,b,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,E,b,z){let N=z.wireframe===!0,G=n[E.id];G===void 0&&(G={},n[E.id]=G);let L=v.isInstancedMesh===!0?v.id:0,$=G[L];$===void 0&&($={},G[L]=$);let Z=$[b.id];Z===void 0&&(Z={},$[b.id]=Z);let ie=Z[N];return ie===void 0&&(ie=d(l()),Z[N]=ie),ie}function d(v){let E=[],b=[],z=[];for(let N=0;N<t;N++)E[N]=0,b[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:b,attributeDivisors:z,object:v,attributes:{},index:null}}function f(v,E,b,z){let N=a.attributes,G=E.attributes,L=0,$=b.getAttributes();for(let Z in $)if($[Z].location>=0){let ye=N[Z],De=G[Z];if(De===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(De=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(De=v.instanceColor)),ye===void 0||ye.attribute!==De||De&&ye.data!==De.data)return!0;L++}return a.attributesNum!==L||a.index!==z}function p(v,E,b,z){let N={},G=E.attributes,L=0,$=b.getAttributes();for(let Z in $)if($[Z].location>=0){let ye=G[Z];ye===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(ye=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(ye=v.instanceColor));let De={};De.attribute=ye,ye&&ye.data&&(De.data=ye.data),N[Z]=De,L++}a.attributes=N,a.attributesNum=L,a.index=z}function _(){let v=a.newAttributes;for(let E=0,b=v.length;E<b;E++)v[E]=0}function g(v){m(v,0)}function m(v,E){let b=a.newAttributes,z=a.enabledAttributes,N=a.attributeDivisors;b[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),N[v]!==E&&(i.vertexAttribDivisor(v,E),N[v]=E)}function S(){let v=a.newAttributes,E=a.enabledAttributes;for(let b=0,z=E.length;b<z;b++)E[b]!==v[b]&&(i.disableVertexAttribArray(b),E[b]=0)}function C(v,E,b,z,N,G,L){L===!0?i.vertexAttribIPointer(v,E,b,N,G):i.vertexAttribPointer(v,E,b,z,N,G)}function R(v,E,b,z){_();let N=z.attributes,G=b.getAttributes(),L=E.defaultAttributeValues;for(let $ in G){let Z=G[$];if(Z.location>=0){let ie=N[$];if(ie===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ie!==void 0){let ye=ie.normalized,De=ie.itemSize,it=e.get(ie);if(it===void 0)continue;let oe=it.buffer,Pe=it.type,Ae=it.bytesPerElement,Be=Pe===i.INT||Pe===i.UNSIGNED_INT||ie.gpuType===hc;if(ie.isInterleavedBufferAttribute){let Re=ie.data,Qe=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,At=ie.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let qe=0;qe<Z.locationSize;qe++)m(Z.location+qe,Re.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let qe=0;qe<Z.locationSize;qe++)g(Z.location+qe);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let qe=0;qe<Z.locationSize;qe++)C(Z.location+qe,De/Z.locationSize,Pe,ye,Qe*Ae,(At+De/Z.locationSize*qe)*Ae,Be)}else{if(ie.isInstancedBufferAttribute){for(let Re=0;Re<Z.locationSize;Re++)m(Z.location+Re,ie.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<Z.locationSize;Re++)g(Z.location+Re);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Re=0;Re<Z.locationSize;Re++)C(Z.location+Re,De/Z.locationSize,Pe,ye,De*Ae,De/Z.locationSize*Re*Ae,Be)}}else if(L!==void 0){let ye=L[$];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(Z.location,ye);break;case 3:i.vertexAttrib3fv(Z.location,ye);break;case 4:i.vertexAttrib4fv(Z.location,ye);break;default:i.vertexAttrib1fv(Z.location,ye)}}}}S()}function A(){U();for(let v in n){let E=n[v];for(let b in E){let z=E[b];for(let N in z){let G=z[N];for(let L in G)h(G[L].object),delete G[L];delete z[N]}}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let b in E){let z=E[b];for(let N in z){let G=z[N];for(let L in G)h(G[L].object),delete G[L];delete z[N]}}delete n[v.id]}function x(v){for(let E in n){let b=n[E];for(let z in b){let N=b[z];if(N[v.id]===void 0)continue;let G=N[v.id];for(let L in G)h(G[L].object),delete G[L];delete N[v.id]}}}function y(v){for(let E in n){let b=n[E],z=v.isInstancedMesh===!0?v.id:0,N=b[z];if(N!==void 0){for(let G in N){let L=N[G];for(let $ in L)h(L[$].object),delete L[$];delete N[G]}delete b[z],Object.keys(b).length===0&&delete n[E]}}}function U(){P(),r=!0,a!==s&&(a=s,c(a.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function O1(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function B1(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(x){return!(x!==Ti&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ii&&x!==$n&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:R,maxSamples:A,samples:M}}function H1(i){let e=this,t=null,n=0,s=!1,a=!1,r=new di,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||a&&!g)a?h(null):c();else{let S=a?0:n,C=S*4,R=m.clippingState||null;l.value=R,R=h(p,d,C,f);for(let A=0;A!==C;++A)R[A]=t[A];m.clippingState=R,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,R=f;C!==_;++C,R+=4)r.copy(u[C]).applyMatrix4(S,o),r.normal.toArray(g,R),g[R+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var pp=256,k1=3,G1=20,zp=256,Up=16,V1=3,W1=new k,q1=new Xe,Kc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=W1}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(q1));let g=new cr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pp,Xc(e))}_fromTexture(e,t){e.mapping===As||e.mapping===$s?this._setSize(e.image.length===0?pp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jc(e,!1,!1),n=Math.log2(e)-k1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X1(),this._integrationMaterial=Y1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Up);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-V1)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$1());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}};function X1(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Y1(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $1(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Z1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){let f=d.mapping;if(f===yo||f===Mo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Io(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===yo||f===Mo,_=f===As||f===$s;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Kc(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new Kc(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===yo?d.mapping=As:f===Mo&&(d.mapping=$s),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function j1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ei("WebGLRenderer: "+n+" extension not supported."),s}}}function J1(i,e,t,n){let s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);let _=a.get(p);_&&(e.remove(_),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=_!==null?_.count:g.count-1,C=g.count>=65535?Qa:Ka,R=new C(Math.ceil(S/3)*6,1),A=R.array;if(_!==null){let x=_.array;m=_.version;for(let y=0,U=0;y<S;y+=3){let P=x[y+0],v=x[y+1],E=x[y+2];A[U++]=P,A[U++]=v,A[U++]=v,A[U++]=E,A[U++]=E,A[U++]=P}}else{m=g.version;for(let x=0,y=0;x<S;x+=3){let U=x+0,P=x+1,v=x+2;A[y++]=U,A[y++]=P,A[y++]=P,A[y++]=v,A[y++]=v,A[y++]=U}}R.version=m;let M=a.get(p);M&&e.remove(M),a.set(p,R)}function d(p){let _=a.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return a.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function K1(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,a,u*r,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Q1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:ft("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ev(i,e,t){let n=new WeakMap,s=new zt;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),_===!0&&(C=3);let R=o.attributes.position.count*C,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let M=new Float32Array(R*A*4*u),x=new Xr(M,R,A,u);x.type=$n,x.needsUpdate=!0;let y=C*4;for(let P=0;P<u;P++){let v=g[P],E=m[P],b=S[P],z=R*A*4*P;for(let N=0;N<v.count;N++){let G=N*y;f===!0&&(s.fromBufferAttribute(v,N),M[z+G+0]=s.x,M[z+G+1]=s.y,M[z+G+2]=s.z,M[z+G+3]=0),p===!0&&(s.fromBufferAttribute(E,N),M[z+G+4]=s.x,M[z+G+5]=s.y,M[z+G+6]=s.z,M[z+G+7]=0),_===!0&&(s.fromBufferAttribute(b,N),M[z+G+8]=s.x,M[z+G+9]=s.y,M[z+G+10]=s.z,M[z+G+11]=b.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ue(R,A)},n.set(o,d),o.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function tv(i,e,t,n,s){let a=new WeakMap;function r(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var nv={[po]:"LINEAR_TONE_MAPPING",[mo]:"REINHARD_TONE_MAPPING",[go]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[vo]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[xo]:"CUSTOM_TONE_MAPPING"};function iv(i,e,t,n,s,a){let r=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $t;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,u),f=new ma(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,S=null,C=[],R=!1,A=performance.now();this.setSize=function(M,x){r.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let y=0;y<C.length;y++){let U=C[y];U.setSize&&U.setSize(M,x)}},this.setEffects=function(M){C=M,R=C.length>0&&C[0].isRenderPass===!0;let x=r.width,y=r.height;C.length>0&&o===null&&(o=new ln(x,y,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(x,y,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&C.some(P=>P.needsDepthTexture===!0);U!==(r.depthTexture!==null)&&(U===!0&&c===null&&(c=new Ms(x,y),a===!0&&(c.format=es,c.type=_a)),r.dispose(),r.depthTexture=U?c:null,r.resolveDepthBuffer=U,r.storeMultisampledDepthBuffer=U);for(let P=0;P<C.length;P++){let v=C[P];v.setSize&&v.setSize(x,y),U&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===Qi&&C.length===0)return!1;if(S=x,x!==null){let y=x.width,U=x.height;(r.width!==y||r.height!==U)&&this.setSize(y,U)}return R===!1&&M.setRenderTarget(r),m=M.toneMapping,M.toneMapping=Qi,!0},this.hasRenderPass=function(){return R},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),y=(x-A)/1e3;A=x;let U=r,P=o;for(let v=0;v<C.length;v++){let E=C[v];E.enabled!==!1&&(E.render(M,P,U,y),E.needsSwap!==!1&&(U=P,P=P===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},Ct.getTransfer(p)===Ot&&(u.defines.SRGB_TRANSFER="");let v=nv[_];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,M.setRenderTarget(S),M.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Fp=new Xn,Np=new Ms(1,1),Op=new Qr(1),Bp=new Xr,Hp=new kl,kp=new Kr,mp=[],gp=[],xp=new Float32Array(16),vp=new Float32Array(9),_p=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=mp[s];if(a===void 0&&(a=new Float32Array(s),mp[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qc(i,e){let t=gp[e];t===void 0&&(t=new Int32Array(e),gp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,n))return;_p.set(n),i.uniformMatrix2fv(this.addr,!1,_p),En(t,n)}}function cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,n))return;vp.set(n),i.uniformMatrix3fv(this.addr,!1,vp),En(t,n)}}function hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),En(t,n)}}function uv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function eh(i){return i.version===0&&(i.compareFunction=Wu,i.needsUpdate=!0),i}function _v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=eh(Np):a=Fp,t.setTexture2D(e||a,s)}function yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hp,s)}function Mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=eh(Op):a=kp,t.setTextureCube(e||a,s)}function bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bp,s)}function Sv(i){switch(i){case 5126:return sv;case 35664:return av;case 35665:return rv;case 35666:return ov;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}function Ev(i,e){i.uniform1fv(this.addr,e)}function Tv(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function wv(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function Av(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function Rv(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cv(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Pv(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Iv(i,e){i.uniform1iv(this.addr,e)}function Lv(i,e){i.uniform2iv(this.addr,e)}function Dv(i,e){i.uniform3iv(this.addr,e)}function zv(i,e){i.uniform4iv(this.addr,e)}function Uv(i,e){i.uniform1uiv(this.addr,e)}function Fv(i,e){i.uniform2uiv(this.addr,e)}function Nv(i,e){i.uniform3uiv(this.addr,e)}function Ov(i,e){i.uniform4uiv(this.addr,e)}function Bv(i,e,t){let n=this.cache,s=e.length,a=Qc(t,s);Sn(n,a)||(i.uniform1iv(this.addr,a),En(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=eh(Np):r=Fp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Hv(i,e,t){let n=this.cache,s=e.length,a=Qc(t,s);Sn(n,a)||(i.uniform1iv(this.addr,a),En(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Hp,a[r])}function kv(i,e,t){let n=this.cache,s=e.length,a=Qc(t,s);Sn(n,a)||(i.uniform1iv(this.addr,a),En(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=eh(Op):r=kp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function Gv(i,e,t){let n=this.cache,s=e.length,a=Qc(t,s);Sn(n,a)||(i.uniform1iv(this.addr,a),En(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Bp,a[r])}function Vv(i){switch(i){case 5126:return Ev;case 35664:return Tv;case 35665:return wv;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return zv;case 5125:return Uv;case 36294:return Fv;case 36295:return Nv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Gv}}var td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sv(t.type)}},nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vv(t.type)}},id=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function yp(i,e){i.seq.push(e),i.map[e.id]=e}function Wv(i,e,t){let n=i.name,s=n.length;for(Ku.lastIndex=0;;){let a=Ku.exec(n),r=Ku.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){yp(t,c===void 0?new td(o,i,e):new nd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new id(o),yp(t,u)),t=u}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Wv(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Mp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qv=37297,Xv=0;function Yv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var bp=new vt;function $v(i){Ct._getMatrix(bp,Ct.workingColorSpace,i);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Yv(i.getShaderSource(e),o)}else return a}function Zv(i,e){let t=$v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jv={[po]:"Linear",[mo]:"Reinhard",[go]:"Cineon",[ws]:"ACESFilmic",[vo]:"AgX",[_o]:"Neutral",[xo]:"Custom"};function Jv(i,e){let t=jv[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new k;function Kv(){Ct.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function e_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function Po(i){return i!==""}function Ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(i){return i.replace(n_,i_)}function i_(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sd(t)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(s_,a_)}function a_(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ap(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var r_={[Es]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function o_(i){return r_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l_={[$s]:"ENVMAP_MODE_REFRACTION"};function c_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var h_={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function u_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":h_[i.combine]||"ENVMAP_BLENDING_NONE"}function d_(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=o_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c_(t),u=u_(t),d=Qv(t),f=e_(a),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),g.length>0&&(g+=`
`)):(_=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),g=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?Jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),Kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),r=sd(r),r=Ep(r,t),r=Tp(r,t),o=sd(o),o=Ep(o,t),o=Tp(o,t),r=wp(r),o=wp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+_+r,C=m+g+o,R=Mp(s,s.VERTEX_SHADER,S),A=Mp(s,s.FRAGMENT_SHADER,C);s.attachShader(p,R),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(p)||"",E=s.getShaderInfoLog(R)||"",b=s.getShaderInfoLog(A)||"",z=v.trim(),N=E.trim(),G=b.trim(),L=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,R,A);else{let Z=Sp(s,R,"vertex"),ie=Sp(s,A,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+Z+`
`+ie)}else z!==""?ut("WebGLProgram: Program Info Log:",z):(N===""||G==="")&&($=!1);$&&(P.diagnostics={runnable:L,programLog:z,vertexShader:{log:N,prefix:_},fragmentShader:{log:G,prefix:g}})}s.deleteShader(R),s.deleteShader(A),x=new fr(s,p),y=t_(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,qv)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=A,this}var f_=0,ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rd(e),t.set(e,n)),n}},rd=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function p_(i){return i===Zs||i===wo||i===Ao}function m_(i,e,t,n,s,a){let r=new Yr,o=new ad,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,U,P,v,E){let b=P.fog,z=v.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||N,G),$=d[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&ut("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let ie=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ye=ie!==void 0?ie.length:0,De=0;z.morphAttributes.position!==void 0&&(De=1),z.morphAttributes.normal!==void 0&&(De=2),z.morphAttributes.color!==void 0&&(De=3);let it,oe,Pe,Ae;if($){let ze=ns[$];it=ze.vertexShader,oe=ze.fragmentShader}else{it=x.vertexShader,oe=x.fragmentShader;let ze=o.getVertexShaderStage(x),xt=o.getFragmentShaderStage(x);o.update(x,ze,xt),Pe=ze.id,Ae=xt.id}let Be=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Qe=v.isInstancedMesh===!0,At=v.isBatchedMesh===!0,qe=!!x.map,tt=!!x.matcap,dt=!!L,le=dt&&L.isPMREMTexture===!0,ae=!!x.aoMap,Ee=!!x.lightMap,He=!!x.bumpMap&&x.wireframe===!1,Ie=!!x.normalMap,ht=!!x.displacementMap,pe=!!x.emissiveMap,pt=!!x.metalnessMap,mt=!!x.roughnessMap,Rt=x.anisotropy>0,W=x.clearcoat>0,Yt=x.diffuseRoughness>0,gt=x.dispersion>0,ve=x.retroreflectivity>0,de=x.iridescence>0,ct=x.sheen>0,q=x.transmission>0,Ve=Rt&&!!x.anisotropyMap,D=W&&!!x.clearcoatMap,w=W&&!!x.clearcoatNormalMap,Q=W&&!!x.clearcoatRoughnessMap,ge=Yt&&!!x.diffuseRoughnessMap,ne=de&&!!x.iridescenceMap,Me=de&&!!x.iridescenceThicknessMap,be=ct&&!!x.sheenColorMap,te=ct&&!!x.sheenRoughnessMap,re=!!x.specularMap,xe=!!x.specularColorMap,Ue=!!x.specularIntensityMap,O=q&&!!x.transmissionMap,ee=q&&!!x.thicknessMap,ce=!!x.gradientMap,Se=!!x.alphaMap,Le=x.alphaTest>0,Fe=!!x.alphaHash,at=!!x.extensions,me=Qi;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(me=i.toneMapping);let st=le?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Te={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:oe,defines:x.defines,customVertexShaderID:Pe,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:At,batchingColor:At&&v._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&v.instanceColor!==null,instancingMorph:Qe&&v.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:tt,envMap:dt,envMapMode:dt&&L.mapping,envMapPMREM:le,envMapMaxLod:le?st.length-1:null,envMapSize:le?st[0].width:null,aoMap:ae,lightMap:Ee,bumpMap:He,normalMap:Ie,displacementMap:ht,emissiveMap:pe,normalMapObjectSpace:Ie&&x.normalMapType===Wf,normalMapTangentSpace:Ie&&x.normalMapType===Ro,packedNormalMap:Ie&&x.normalMapType===Ro&&p_(x.normalMap.format),metalnessMap:pt,roughnessMap:mt,anisotropy:Rt,anisotropyMap:Ve,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:Yt,diffuseRoughnessMap:ge,dispersion:gt,retroreflection:ve,iridescence:de,iridescenceMap:ne,iridescenceThicknessMap:Me,sheen:ct,sheenColorMap:be,sheenRoughnessMap:te,specularMap:re,specularColorMap:xe,specularIntensityMap:Ue,transmission:q,transmissionMap:O,thicknessMap:ee,gradientMap:ce,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Le,alphaHash:Fe,combine:x.combine,mapUv:qe&&f(x.map.channel),aoMapUv:ae&&f(x.aoMap.channel),lightMapUv:Ee&&f(x.lightMap.channel),bumpMapUv:He&&f(x.bumpMap.channel),normalMapUv:Ie&&f(x.normalMap.channel),displacementMapUv:ht&&f(x.displacementMap.channel),emissiveMapUv:pe&&f(x.emissiveMap.channel),metalnessMapUv:pt&&f(x.metalnessMap.channel),roughnessMapUv:mt&&f(x.roughnessMap.channel),anisotropyMapUv:Ve&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(x.sheenRoughnessMap.channel),specularMapUv:re&&f(x.specularMap.channel),specularColorMapUv:xe&&f(x.specularColorMap.channel),specularIntensityMapUv:Ue&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:ee&&f(x.thicknessMap.channel),alphaMapUv:Se&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ie||Rt),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!z.attributes.uv&&(qe||Se),fog:!!b,useFog:x.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&Ie===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:De,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(ze=>ze.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&Ct.getTransfer(x.map.colorSpace)===Ot,decodeVideoTextureEmissive:pe&&x.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(x.emissiveMap.colorSpace)===Ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)y.push(U),y.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(g(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function S(x){let y=d[x.type],U;if(y){let P=ns[y];U=Vi.clone(P.uniforms)}else U=x.uniforms;return U}function C(x,y){let U=h.get(y);return U!==void 0?++U.usedTimes:(U=new d_(i,y,x,s),c.push(U),h.set(y,U)),U}function R(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:c,dispose:M}}function g_(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function x_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cp(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=r(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=g,S.group=m),e++,S}function l(d,f,p,_,g,m,S){S.reversedDepth===!0&&(g=-g);let C=o(d,f,p,_,g,m);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):t.push(C)}function c(d,f,p,_,g,m){let S=o(d,f,p,_,g,m);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||x_),n.length>1&&n.sort(f||Rp),s.length>1&&s.sort(f||Rp)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function v_(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Cp,i.set(n,[r])):s>=a.length?(r=new Cp,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function __(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Xe};break;case"SpotLight":t={position:new k,direction:new k,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var M_=0;function b_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function S_(i){let e=new __,t=y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,a=new St,r=new St;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,S=0,C=0,R=0,A=0,M=0,x=0,y=0,U=0;c.sort(b_);for(let v=0,E=c.length;v<E;v++){let b=c[v],z=b.color,N=b.intensity,G=b.distance,L=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Zs?L=b.shadow.map.texture:L=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=z.r*N,u+=z.g*N,d+=z.b*N;else if(b.isSunLight){let $=e.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Z=b.shadow,ie=t.get(b);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=ie,n.sunShadowMap[p]=L;let ye=Z.getViewportCount();for(let De=0;De<ye;De++)n.sunShadowMatrix[_+De]=Z.getMatrix(De),n.sunShadowCascade[_+De]=Z._cascadeData[De];_+=ye,p++}n.sun[f]=$,f++}else if(b.isDirectionalLight){let $=e.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let Z=b.shadow,ie=t.get(b);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=L,n.directionalShadowMatrix[g]=b.shadow.matrix,A++}n.directional[g]=$,g++}else if(b.isSpotLight){let $=e.get(b);$.position.setFromMatrixPosition(b.matrixWorld),$.color.copy(z).multiplyScalar(N),$.distance=G,$.coneCos=Math.cos(b.angle),$.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),$.decay=b.decay,n.spot[S]=$;let Z=b.shadow;if(b.map&&(n.spotLightMap[y]=b.map,y++,Z.updateMatrices(b),b.castShadow&&U++),n.spotLightMatrix[S]=Z.matrix,b.castShadow){let ie=t.get(b);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,n.spotShadow[S]=ie,n.spotShadowMap[S]=L,x++}S++}else if(b.isRectAreaLight){let $=e.get(b);$.color.copy(z).multiplyScalar(N),$.halfWidth.set(b.width*.5,0,0),$.halfHeight.set(0,b.height*.5,0),n.rectArea[C]=$,C++}else if(b.isPointLight){let $=e.get(b);if($.color.copy(b.color).multiplyScalar(b.intensity),$.distance=b.distance,$.decay=b.decay,b.castShadow){let Z=b.shadow,ie=t.get(b);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,n.pointShadow[m]=ie,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=b.shadow.matrix,M++}n.point[m]=$,m++}else if(b.isHemisphereLight){let $=e.get(b);$.skyColor.copy(b.color).multiplyScalar(N),$.groundColor.copy(b.groundColor).multiplyScalar(N),n.hemi[R]=$,R++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==S||P.rectAreaLength!==C||P.hemiLength!==R||P.numSunShadows!==p||P.numDirectionalShadows!==A||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=C,n.point.length=m,n.hemi.length=R,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-U,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=U,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=S,P.rectAreaLength=C,P.hemiLength=R,P.numSunShadows=p,P.numDirectionalShadows=A,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=y,n.version=M_++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let R=c[S];if(R.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(m),u++}else if(R.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(R.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(R.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(m),r.identity(),a.copy(R.matrixWorld),a.premultiply(m),r.extractRotation(a),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),_++}else if(R.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(m),f++}else if(R.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Pp(i){let e=new S_(i),t=[],n=[],s=[];function a(u){h.camera=u,t.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function E_(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Pp(i),e.set(s,[o])):a>=r.length?(o=new Pp(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,A_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],R_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ip=new St,Co=new k,Qu=new k;function C_(i,e,t){let n=new ks,s=new ue,a=new ue,r=new zt,o=new Zl,l=new jl,c={},h=t.maxTextureSize,u={[Ys]:Ln,[Ln]:Ys,[hn]:hn},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:T_,fragmentShader:w_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new $t;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let m=this.type;this.render=function(M,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Mf&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Ts),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let b=m!==this.type;b&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(N=>N.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,N=M.length;z<N;z++){let G=M[z],L=G.shadow;if(L===void 0){ut("WebGLShadowMap:",G,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let $=L.getFrameExtents();s.multiply($),a.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/$.x),s.x=a.x*$.x,L.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/$.y),s.y=a.y*$.y,L.mapSize.y=a.y));let Z=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=Z,L.map===null||b===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===hr){if(G.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ln(s.x,s.y,{format:Zs,type:mn,minFilter:qn,magFilter:qn,generateMipmaps:!1}),L.map.texture.name=G.name+".shadowMap",L.map.depthTexture=new Ms(s.x,s.y,$n),L.map.depthTexture.name=G.name+".shadowMapDepth",L.map.depthTexture.format=Zi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=on,L.map.depthTexture.magFilter=on}else G.isPointLight?(L.map=new Io(s.x),L.map.depthTexture=new Qr(s.x,Gi)):(L.map=new ln(s.x,s.y),L.map.depthTexture=new Ms(s.x,s.y,Gi)),L.map.depthTexture.name=G.name+".shadowMap",L.map.depthTexture.format=Zi,this.type===Es?(L.map.depthTexture.compareFunction=Z?Vu:Gu,L.map.depthTexture.minFilter=qn,L.map.depthTexture.magFilter=qn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=on,L.map.depthTexture.magFilter=on);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let ie=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();G.isPointLight!==!0&&L.updateMatrices(G,y);let ye=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:y.layers;for(let De=0;De<ie;De++){let it=L.getCamera(De);if(G.isPointLight){let oe=L.camera,Pe=L.matrix,Ae=G.distance||oe.far;Ae!==oe.far&&(oe.far=Ae,oe.updateProjectionMatrix()),Co.setFromMatrixPosition(G.matrixWorld),oe.position.copy(Co),Qu.copy(oe.position),Qu.add(A_[De]),oe.up.copy(R_[De]),oe.lookAt(Qu),oe.updateMatrixWorld(),Pe.makeTranslation(-Co.x,-Co.y,-Co.z),Ip.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Ip,oe.coordinateSystem,oe.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,De),i.clear();else{De===0&&(i.setRenderTarget(L.map),i.clear());let oe=L.getViewport(De);r.set(a.x*oe.x,a.y*oe.y,a.x*oe.z,a.y*oe.w),E.viewport(r)}n=L.getFrustum(De),R(x,y,it,G,ye,this.type)}L.isPointLightShadow!==!0&&this.type===hr&&S(L,y),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(U,P,v)};function S(M,x){let y=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new ln(s.x,s.y,{format:Zs,type:mn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function C(M,x,y,U){let P=null,v=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(v!==void 0)P=v;else if(P=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let E=P.uuid,b=x.uuid,z=c[E];z===void 0&&(z={},c[E]=z);let N=z[b];N===void 0&&(N=P.clone(),z[b]=N,x.addEventListener("dispose",A)),P=N}if(P.visible=x.visible,P.wireframe=x.wireframe,U===hr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let E=i.properties.get(P);E.light=y}return P}function R(M,x,y,U,P,v){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===hr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let z=e.update(M),N=M.material;if(Array.isArray(N)){let G=z.groups;for(let L=0,$=G.length;L<$;L++){let Z=G[L],ie=N[Z.materialIndex];if(ie&&ie.visible){let ye=C(M,ie,U,v);M.onBeforeShadow(i,M,x,y,z,ye,Z),i.renderBufferDirect(y,null,z,ye,M,Z),M.onAfterShadow(i,M,x,y,z,ye,Z)}}}else if(N.visible){let G=C(M,N,U,v);M.onBeforeShadow(i,M,x,y,z,G,null),i.renderBufferDirect(y,null,z,G,M,null),M.onAfterShadow(i,M,x,y,z,G,null)}}let b=M.children;for(let z=0,N=b.length;z<N;z++)R(b[z],x,y,U,P,v)}function A(M){M.target.removeEventListener("dispose",A);for(let y in c){let U=c[y],P=M.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function P_(i,e){function t(){let O=!1,ee=new zt,ce=null,Se=new zt(0,0,0,0);return{setMask:function(Le){ce!==Le&&!O&&(i.colorMask(Le,Le,Le,Le),ce=Le)},setLocked:function(Le){O=Le},setClear:function(Le,Fe,at,me,st){st===!0&&(Le*=me,Fe*=me,at*=me),ee.set(Le,Fe,at,me),Se.equals(ee)===!1&&(i.clearColor(Le,Fe,at,me),Se.copy(ee))},reset:function(){O=!1,ce=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,ee=!1,ce=null,Se=null,Le=null;return{setReversed:function(Fe){if(ee!==Fe){let at=e.get("EXT_clip_control");Fe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ee=Fe;let me=Le;Le=null,this.setClear(me)}},getReversed:function(){return ee},setTest:function(Fe){Fe?Re(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(Fe){ce!==Fe&&!O&&(i.depthMask(Fe),ce=Fe)},setFunc:function(Fe){if(ee&&(Fe=ep[Fe]),Se!==Fe){switch(Fe){case Pl:i.depthFunc(i.NEVER);break;case Il:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case Wa:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Fe}},setLocked:function(Fe){O=Fe},setClear:function(Fe){Le!==Fe&&(Le=Fe,ee&&(Fe=1-Fe),i.clearDepth(Fe))},reset:function(){O=!1,ce=null,Se=null,Le=null,ee=!1}}}function s(){let O=!1,ee=null,ce=null,Se=null,Le=null,Fe=null,at=null,me=null,st=null;return{setTest:function(Te){O||(Te?Re(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(Te){ee!==Te&&!O&&(i.stencilMask(Te),ee=Te)},setFunc:function(Te,ze,xt){(ce!==Te||Se!==ze||Le!==xt)&&(i.stencilFunc(Te,ze,xt),ce=Te,Se=ze,Le=xt)},setOp:function(Te,ze,xt){(Fe!==Te||at!==ze||me!==xt)&&(i.stencilOp(Te,ze,xt),Fe=Te,at=ze,me=xt)},setLocked:function(Te){O=Te},setClear:function(Te){st!==Te&&(i.clearStencil(Te),st=Te)},reset:function(){O=!1,ee=null,ce=null,Se=null,Le=null,Fe=null,at=null,me=null,st=null}}}let a=new t,r=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,S=null,C=null,R=null,A=null,M=null,x=null,y=new Xe(0,0,0),U=0,P=!1,v=null,E=null,b=null,z=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,$=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Z)[1]),L=$>=1):Z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),L=$>=2);let ie=null,ye={},De=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),oe=new zt().fromArray(De),Pe=new zt().fromArray(it);function Ae(O,ee,ce,Se){let Le=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(O,Fe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<ce;at++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ee+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Fe}let Be={};Be[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),r.setFunc(Wa),Ie(!1),ht(Au),Re(i.CULL_FACE),Ee(Ts);function Re(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Qe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function At(O,ee){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ee&&d[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),d[i.DRAW_FRAMEBUFFER]=ee,d[i.READ_FRAMEBUFFER]=ee,!0):d[O]===ee?!1:(i.bindFramebuffer(O,ee),d[O]=ee,!0)}function qe(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function tt(O,ee){let ce=p,Se=!1;if(O){ce=f.get(ee),ce===void 0&&(ce=[],f.set(ee,ce));let Le=O.textures;if(ce.length!==Le.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,at=Le.length;Fe<at;Fe++)ce[Fe]=i.COLOR_ATTACHMENT0+Fe;ce.length=Le.length,Se=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ce)}function dt(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let le={[xa]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};le[Tf]=i.MIN,le[wf]=i.MAX;let ae={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Pu]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[If]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Iu]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Nf]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(O,ee,ce,Se,Le,Fe,at,me,st,Te){if(O===Ts){g===!0&&(Qe(i.BLEND),g=!1);return}if(g===!1&&(Re(i.BLEND),g=!0),O!==bf){if(O!==m||Te!==P){if((S!==xa||A!==xa)&&(i.blendEquation(i.FUNC_ADD),S=xa,A=xa),Te)switch(O){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yn:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",O);break}else switch(O){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",O);break}C=null,R=null,M=null,x=null,y.set(0,0,0),U=0,m=O,P=Te}return}Le=Le||ee,Fe=Fe||ce,at=at||Se,(ee!==S||Le!==A)&&(i.blendEquationSeparate(le[ee],le[Le]),S=ee,A=Le),(ce!==C||Se!==R||Fe!==M||at!==x)&&(i.blendFuncSeparate(ae[ce],ae[Se],ae[Fe],ae[at]),C=ce,R=Se,M=Fe,x=at),(me.equals(y)===!1||st!==U)&&(i.blendColor(me.r,me.g,me.b,st),y.copy(me),U=st),m=O,P=!1}function He(O,ee){O.side===hn?Qe(i.CULL_FACE):Re(i.CULL_FACE);let ce=O.side===Ln;ee&&(ce=!ce),Ie(ce),O.blending===ur&&O.transparent===!1?Ee(Ts):Ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);let Se=O.stencilWrite;o.setTest(Se),Se&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(O){v!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),v=O)}function ht(O){O!==_f?(Re(i.CULL_FACE),O!==E&&(O===Au?i.cullFace(i.BACK):O===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),E=O}function pe(O){O!==b&&(L&&i.lineWidth(O),b=O)}function pt(O,ee,ce){O?(Re(i.POLYGON_OFFSET_FILL),(z!==ee||N!==ce)&&(z=ee,N=ce,r.getReversed()&&(ee=-ee,ce=-ce),i.polygonOffset(ee,ce))):Qe(i.POLYGON_OFFSET_FILL)}function mt(O){O?Re(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function Rt(O){O===void 0&&(O=i.TEXTURE0+G-1),ie!==O&&(i.activeTexture(O),ie=O)}function W(O,ee,ce){ce===void 0&&(ie===null?ce=i.TEXTURE0+G-1:ce=ie);let Se=ye[ce];Se===void 0&&(Se={type:void 0,texture:void 0},ye[ce]=Se),(Se.type!==O||Se.texture!==ee)&&(ie!==ce&&(i.activeTexture(ce),ie=ce),i.bindTexture(O,ee||Be[O]),Se.type=O,Se.texture=ee)}function Yt(){let O=ye[ie];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function de(){try{i.texSubImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function ct(){try{i.texSubImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function D(){try{i.texStorage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function Q(){try{i.texImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function ge(){try{i.texImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function ne(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function Me(O,ee){u[O]!==ee&&(i.pixelStorei(O,ee),u[O]=ee)}function be(O){oe.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),oe.copy(O))}function te(O){Pe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Pe.copy(O))}function re(O,ee){let ce=c.get(ee);ce===void 0&&(ce=new WeakMap,c.set(ee,ce));let Se=ce.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(ee,O.name),i.uniformBlockBinding(ee,Se,Se),ce.set(O,Se))}function xe(O,ee,ce){let Le=c.get(ee).get(O);l[Le]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,ce),l[Le]=ce)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,ye={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,S=null,C=null,R=null,A=null,M=null,x=null,y=new Xe(0,0,0),U=0,P=!1,v=null,E=null,b=null,z=null,N=null,oe.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Re,disable:Qe,bindFramebuffer:At,getBoundFramebuffer:qe,drawBuffers:tt,useProgram:dt,setBlending:Ee,setMaterial:He,setFlipSided:Ie,setCullFace:ht,setLineWidth:pe,setPolygonOffset:pt,setScissorTest:mt,activeTexture:Rt,bindTexture:W,unbindTexture:Yt,compressedTexImage2D:gt,compressedTexImage3D:ve,texImage2D:Q,texImage3D:ge,pixelStorei:Me,getParameter:ne,updateUBOMapping:re,uniformBlockBinding:xe,texStorage2D:D,texStorage3D:w,texSubImage2D:de,texSubImage3D:ct,compressedTexSubImage2D:q,compressedTexSubImage3D:Ve,scissor:be,viewport:te,reset:Ue}}function I_(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return g?new OffscreenCanvas(D,w):Wr("canvas")}function S(D,w,Q){let ge=1,ne=Ve(D);if((ne.width>Q||ne.height>Q)&&(ge=Q/Math.max(ne.width,ne.height)),ge<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Me=Math.floor(ge*ne.width),be=Math.floor(ge*ne.height);d===void 0&&(d=m(Me,be));let te=w?m(Me,be):d;return te.width=Me,te.height=be,te.getContext("2d").drawImage(D,0,0,Me,be),ut("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Me+"x"+be+")."),te}else return"data"in D&&ut("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),D;return D}function C(D){return D.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function R(D){i.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,w,Q,ge,ne,Me=!1){if(D!==null){if(i[D]!==void 0)return i[D];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let be;ge&&(be=e.get("EXT_texture_norm16"),be||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===i.RED&&(Q===i.FLOAT&&(te=i.R32F),Q===i.HALF_FLOAT&&(te=i.R16F),Q===i.UNSIGNED_BYTE&&(te=i.R8),Q===i.UNSIGNED_SHORT&&be&&(te=be.R16_EXT),Q===i.SHORT&&be&&(te=be.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(te=i.R8UI),Q===i.UNSIGNED_SHORT&&(te=i.R16UI),Q===i.UNSIGNED_INT&&(te=i.R32UI),Q===i.BYTE&&(te=i.R8I),Q===i.SHORT&&(te=i.R16I),Q===i.INT&&(te=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(te=i.RG32F),Q===i.HALF_FLOAT&&(te=i.RG16F),Q===i.UNSIGNED_BYTE&&(te=i.RG8),Q===i.UNSIGNED_SHORT&&be&&(te=be.RG16_EXT),Q===i.SHORT&&be&&(te=be.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(te=i.RG8UI),Q===i.UNSIGNED_SHORT&&(te=i.RG16UI),Q===i.UNSIGNED_INT&&(te=i.RG32UI),Q===i.BYTE&&(te=i.RG8I),Q===i.SHORT&&(te=i.RG16I),Q===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(te=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(te=i.RGB16UI),Q===i.UNSIGNED_INT&&(te=i.RGB32UI),Q===i.BYTE&&(te=i.RGB8I),Q===i.SHORT&&(te=i.RGB16I),Q===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),Q===i.UNSIGNED_INT&&(te=i.RGBA32UI),Q===i.BYTE&&(te=i.RGBA8I),Q===i.SHORT&&(te=i.RGBA16I),Q===i.INT&&(te=i.RGBA32I)),w===i.RGB&&(Q===i.UNSIGNED_SHORT&&be&&(te=be.RGB16_EXT),Q===i.SHORT&&be&&(te=be.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),w===i.RGBA){let re=Me?Vr:Ct.getTransfer(ne);Q===i.FLOAT&&(te=i.RGBA32F),Q===i.HALF_FLOAT&&(te=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(te=re===Ot?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&be&&(te=be.RGBA16_EXT),Q===i.SHORT&&be&&(te=be.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(D,w){let Q;return D?w===null||w===Gi||w===_a?Q=i.DEPTH24_STENCIL8:w===$n?Q=i.DEPTH32F_STENCIL8:w===dr&&(Q=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===_a?Q=i.DEPTH_COMPONENT24:w===$n?Q=i.DEPTH_COMPONENT32F:w===dr&&(Q=i.DEPTH_COMPONENT16),Q}function y(D,w){return C(D)===!0||D.isFramebufferTexture&&D.minFilter!==on&&D.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function U(D){let w=new WeakRef(D);n.get(D).__ref=w,p.add(w),_.register(D,w,w)}function P(D){let w=n.get(D).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function v(D){b(D.target)}function E(D){z(D.target)}function b(D){D.removeEventListener("dispose",v),P(D),G(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function z(D){D.removeEventListener("dispose",E),P(D),$(D)}function N(){for(let D of p){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):b(w))}p.clear(),u.clear()}function G(D){let w=n.get(D);if(w.__webglInit===void 0)return;let Q=D.source,ge=f.get(Q);if(ge){let ne=ge[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&L(D),Object.keys(ge).length===0&&f.delete(Q)}n.remove(D)}function L(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let Q=D.source,ge=f.get(Q);delete ge[w.__cacheKey],r.memory.textures--}function $(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&b(Q),D.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let Me=0;Me<w.__webglFramebuffer[ne].length;Me++)i.deleteFramebuffer(w.__webglFramebuffer[ne][Me]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ge=D.textures;for(let ne=0,Me=ge.length;ne<Me;ne++){let be=n.get(ge[ne]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),r.memory.textures--),n.remove(ge[ne])}n.remove(D)}let Z=0;function ie(){Z=0}function ye(){return Z}function De(D){Z=D}function it(){let D=Z;return D>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,D}function oe(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function Pe(D,w){let Q=n.get(D);if(D.isVideoTexture&&ct(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let ge=D.image;if(ge===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(Q,D,w);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function Ae(D,w){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Ee(Q,D,w);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function Be(D,w){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){Ee(Q,D,w);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function Re(D,w){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){He(Q,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let Qe={[qa]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},At={[on]:i.NEAREST,[cc]:i.NEAREST_MIPMAP_NEAREST,[zu]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Gf]:i.LINEAR_MIPMAP_NEAREST,[va]:i.LINEAR_MIPMAP_LINEAR},qe={[Xf]:i.NEVER,[Wu]:i.ALWAYS,[Yf]:i.LESS,[Gu]:i.LEQUAL,[$f]:i.EQUAL,[Vu]:i.GEQUAL,[Zf]:i.GREATER,[jf]:i.NOTEQUAL};function tt(D,w){let Q=w.magFilter,ge=w.minFilter;if(w.type===$n&&w.format!==Zi&&w.format!==es&&e.has("OES_texture_float_linear")===!1&&((Q!==on||ge!==on&&ge!==cc)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=on,ge=ge!==on&&ge!==qn&&w.mipmaps.length>0?cc:on),i.texParameteri(D,i.TEXTURE_WRAP_S,Qe[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Qe[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Qe[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,At[Q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,At[ge]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,qe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==zu&&w.minFilter!==va||w.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function dt(D,w){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",v),U(w));let ge=w.source,ne=f.get(ge);ne===void 0&&(ne={},f.set(ge,ne));let Me=oe(w);if(Me!==D.__cacheKey){ne[Me]===void 0&&(ne[Me]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Q=!0),ne[Me].usedTimes++;let be=ne[D.__cacheKey];be!==void 0&&(ne[D.__cacheKey].usedTimes--,be.usedTimes===0&&L(w)),D.__cacheKey=Me,D.__webglTexture=ne[Me].texture}return Q}function le(D,w,Q){return Math.floor(Math.floor(D/Q)/w)}function ae(D,w,Q,ge){let Me=D.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Q,ge,w.data);else{Me.sort((Ue,O)=>Ue.start-O.start);let be=0;for(let Ue=1;Ue<Me.length;Ue++){let O=Me[be],ee=Me[Ue],ce=O.start+O.count,Se=le(ee.start,w.width,4),Le=le(O.start,w.width,4);ee.start<=ce+1&&Se===Le&&le(ee.start+ee.count-1,w.width,4)===Se?O.count=Math.max(O.count,ee.start+ee.count-O.start):(++be,Me[be]=ee)}Me.length=be+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ue=0,O=Me.length;Ue<O;Ue++){let ee=Me[Ue],ce=Math.floor(ee.start/4),Se=Math.ceil(ee.count/4),Le=ce%w.width,Fe=Math.floor(ce/w.width),at=Se,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,Le,Fe,at,me,Q,ge,w.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Ee(D,w,Q){let ge=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ge=i.TEXTURE_3D);let ne=dt(D,w),Me=w.source;t.bindTexture(ge,D.__webglTexture,i.TEXTURE0+Q);let be=n.get(Me);if(Me.version!==be.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let me=Ct.getPrimaries(Ct.workingColorSpace),st=w.colorSpace===Rs?null:Ct.getPrimaries(w.colorSpace),Te=w.colorSpace===Rs||me===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let re=S(w.image,!1,s.maxTextureSize);re=q(w,re);let xe=a.convert(w.format,w.colorSpace),Ue=a.convert(w.type),O=M(w.internalFormat,xe,Ue,w.normalized,w.colorSpace,w.isVideoTexture);tt(ge,w);let ee,ce=w.mipmaps,Se=w.isVideoTexture!==!0,Le=be.__version===void 0||ne===!0,Fe=Me.dataReady,at=y(w,re);if(w.isDepthTexture)O=x(w.format===es,w.type),Le&&(Se?t.texStorage2D(i.TEXTURE_2D,1,O,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,O,re.width,re.height,0,xe,Ue,null));else if(w.isDataTexture)if(ce.length>0){Se&&Le&&t.texStorage2D(i.TEXTURE_2D,at,O,ce[0].width,ce[0].height);for(let me=0,st=ce.length;me<st;me++)ee=ce[me],Se?Fe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ee.width,ee.height,xe,Ue,ee.data):t.texImage2D(i.TEXTURE_2D,me,O,ee.width,ee.height,0,xe,Ue,ee.data);w.generateMipmaps=!1}else Se?(Le&&t.texStorage2D(i.TEXTURE_2D,at,O,re.width,re.height),Fe&&ae(w,re,xe,Ue)):t.texImage2D(i.TEXTURE_2D,0,O,re.width,re.height,0,xe,Ue,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,O,ce[0].width,ce[0].height,re.depth);for(let me=0,st=ce.length;me<st;me++)if(ee=ce[me],w.format!==Ti)if(xe!==null)if(Se){if(Fe)if(w.layerUpdates.size>0){let Te=Ju(ee.width,ee.height,w.format,w.type);for(let ze of w.layerUpdates){let xt=ee.data.subarray(ze*Te/ee.data.BYTES_PER_ELEMENT,(ze+1)*Te/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,ze,ee.width,ee.height,1,xe,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ee.width,ee.height,re.depth,xe,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,O,ee.width,ee.height,re.depth,0,ee.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ee.width,ee.height,re.depth,xe,Ue,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,O,ee.width,ee.height,re.depth,0,xe,Ue,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Se&&Le&&t.texStorage2D(i.TEXTURE_2D,at,O,ce[0].width,ce[0].height);for(let me=0,st=ce.length;me<st;me++)ee=ce[me],w.format!==Ti?xe!==null?Se?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ee.width,ee.height,xe,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,me,O,ee.width,ee.height,0,ee.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Fe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ee.width,ee.height,xe,Ue,ee.data):t.texImage2D(i.TEXTURE_2D,me,O,ee.width,ee.height,0,xe,Ue,ee.data)}else if(w.isDataArrayTexture)if(Se){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,O,re.width,re.height,re.depth),Fe)if(w.layerUpdates.size>0){let me=Ju(re.width,re.height,w.format,w.type);for(let st of w.layerUpdates){let Te=re.data.subarray(st*me/re.data.BYTES_PER_ELEMENT,(st+1)*me/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,re.width,re.height,1,xe,Ue,Te)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,Ue,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,re.width,re.height,re.depth,0,xe,Ue,re.data);else if(w.isData3DTexture)Se?(Le&&t.texStorage3D(i.TEXTURE_3D,at,O,re.width,re.height,re.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,Ue,re.data)):t.texImage3D(i.TEXTURE_3D,0,O,re.width,re.height,re.depth,0,xe,Ue,re.data);else if(w.isFramebufferTexture){if(Le)if(Se)t.texStorage2D(i.TEXTURE_2D,at,O,re.width,re.height);else{let me=re.width,st=re.height;for(let Te=0;Te<at;Te++)t.texImage2D(i.TEXTURE_2D,Te,O,me,st,0,xe,Ue,null),me>>=1,st>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==me){me.appendChild(re),u.add(w),me.onpaint=xt=>{let Gt=xt.changedElements;for(let un of u)Gt.includes(un.image)&&(un.needsUpdate=!0)},me.requestPaint();return}let st;try{st=me.getElementImageDefaultSize(re)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;me.requestPaint();return}let Te=Math.ceil(st.width),ze=Math.ceil(st.height);if(Te===0||ze===0)return;(Le||D.__width!==Te||D.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Te,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Te,D.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Te,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(Se&&Le){let me=Ve(ce[0]);t.texStorage2D(i.TEXTURE_2D,at,O,me.width,me.height)}for(let me=0,st=ce.length;me<st;me++)ee=ce[me],Se?Fe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,xe,Ue,ee):t.texImage2D(i.TEXTURE_2D,me,O,xe,Ue,ee);w.generateMipmaps=!1}else if(Se){if(Le){let me=Ve(re);t.texStorage2D(i.TEXTURE_2D,at,O,me.width,me.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Ue,re)}else t.texImage2D(i.TEXTURE_2D,0,O,xe,Ue,re);C(w)&&w.mipmapsAutoUpdate===!0&&R(ge),be.__version=Me.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function He(D,w,Q){if(w.image.length!==6)return;let ge=dt(D,w),ne=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let Me=n.get(ne);if(ne.version!==Me.__version||ge===!0){t.activeTexture(i.TEXTURE0+Q);let be=Ct.getPrimaries(Ct.workingColorSpace),te=w.colorSpace===Rs?null:Ct.getPrimaries(w.colorSpace),re=w.colorSpace===Rs||be===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let xe=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,O=[];for(let ze=0;ze<6;ze++)!xe&&!Ue?O[ze]=S(w.image[ze],!0,s.maxCubemapSize):O[ze]=Ue?w.image[ze].image:w.image[ze],O[ze]=q(w,O[ze]);let ee=O[0],ce=a.convert(w.format,w.colorSpace),Se=a.convert(w.type),Le=M(w.internalFormat,ce,Se,w.normalized,w.colorSpace),Fe=w.isVideoTexture!==!0,at=Me.__version===void 0||ge===!0,me=ne.dataReady,st=y(w,ee);tt(i.TEXTURE_CUBE_MAP,w);let Te;if(w.isDepthTexture){if(Le=x(w.format===es,w.type),at)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,ee.width,ee.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,ee.width,ee.height,0,ce,Se,null)}else if(xe){Fe&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Le,ee.width,ee.height);for(let ze=0;ze<6;ze++){Te=O[ze].mipmaps;for(let xt=0;xt<Te.length;xt++){let Gt=Te[xt];w.format!==Ti?ce!==null?Fe?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,0,0,Gt.width,Gt.height,ce,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,Le,Gt.width,Gt.height,0,Gt.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,0,0,Gt.width,Gt.height,ce,Se,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt,Le,Gt.width,Gt.height,0,ce,Se,Gt.data)}}}else{if(Te=w.mipmaps,Fe&&at){Te.length>0&&st++;let ze=Ve(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Le,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Ue){Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,O[ze].width,O[ze].height,ce,Se,O[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,O[ze].width,O[ze].height,0,ce,Se,O[ze].data);for(let xt=0;xt<Te.length;xt++){let un=Te[xt].image[ze].image;Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,0,0,un.width,un.height,ce,Se,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,Le,un.width,un.height,0,ce,Se,un.data)}}else{Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,ce,Se,O[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Le,ce,Se,O[ze]);for(let xt=0;xt<Te.length;xt++){let Gt=Te[xt];Fe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,0,0,ce,Se,Gt.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,xt+1,Le,ce,Se,Gt.image[ze])}}}C(w)&&w.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Me.__version=ne.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ie(D,w,Q,ge,ne,Me){let be=a.convert(Q.format,Q.colorSpace),te=a.convert(Q.type),re=M(Q.internalFormat,be,te,Q.normalized,Q.colorSpace),xe=n.get(w),Ue=n.get(Q);if(Ue.__renderTarget=w,!xe.__hasExternalTextures){let O=Math.max(1,w.width>>Me),ee=Math.max(1,w.height>>Me);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Me,re,O,ee,w.depth,0,be,te,null):t.texImage2D(ne,Me,re,O,ee,0,be,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ne,Ue.__webglTexture,0,ve(w)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ne,Ue.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(D,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let ge=w.depthTexture,ne=ge&&ge.isDepthTexture?ge.type:null,Me=x(w.stencilBuffer,ne),be=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(w),Me,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(w),Me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,D)}else{let ge=w.textures;for(let ne=0;ne<ge.length;ne++){let Me=ge[ne],be=a.convert(Me.format,Me.colorSpace),te=a.convert(Me.type),re=M(Me.internalFormat,be,te,Me.normalized,Me.colorSpace);de(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(w),re,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(w),re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(D,w,Q){let ge=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(w.depthTexture);ne.__renderTarget=w;let Me=ge?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||Me.width!==w.width||Me.height!==w.height)&&(Me.width=w.width,Me.height=w.height,w.depthTexture.needsUpdate=!0),ge?Re(w.depthTexture,0):Pe(w.depthTexture,0);let be=ne.__webglTexture,te=ve(w),re=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,xe=w.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Zi)de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,re,be,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,xe,re,be,0);else if(w.depthTexture.format===es)de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,re,be,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,xe,re,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(D){let w=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ge=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ge){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ge.removeEventListener("dispose",ne)};ge.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=ge}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let ge=0;ge<6;ge++)pe(w.__webglFramebuffer[ge],D,ge);else D.texture.mipmaps.length>0?pe(w.__webglFramebuffer[0],D,0):pe(w.__webglFramebuffer,D,0);else if(Q){w.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ge]),w.__webglDepthbuffer[ge]===void 0)w.__webglDepthbuffer[ge]=i.createRenderbuffer(),ht(w.__webglDepthbuffer[ge],D,!1);else{let ne=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Me)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ht(w.__webglDepthbuffer,D,!1);else{let ne=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(D,w,Q){let ge=n.get(D);w!==void 0&&Ie(ge.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&pt(D)}function Rt(D){let w=D.texture,Q=n.get(D),ge=n.get(w);D.addEventListener("dispose",E),U(D);let ne=D.textures,Me=D.isWebGLCubeRenderTarget===!0,be=ne.length>1;if(be||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=w.version,r.memory.textures++),Me){Q.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){Q.__webglFramebuffer[te]=[];for(let re=0;re<w.mipmaps.length;re++)Q.__webglFramebuffer[te][re]=i.createFramebuffer()}else Q.__webglFramebuffer[te]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)Q.__webglFramebuffer[te]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(be)for(let te=0,re=ne.length;te<re;te++){let xe=n.get(ne[te]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&de(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let te=0;te<ne.length;te++){let re=ne[te];Q.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[te]);let xe=a.convert(re.format,re.colorSpace),Ue=a.convert(re.type),O=M(re.internalFormat,xe,Ue,re.normalized,re.colorSpace,D.isXRRenderTarget===!0),ee=ve(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,O,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,Q.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),tt(i.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)Ie(Q.__webglFramebuffer[te][re],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else Ie(Q.__webglFramebuffer[te],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);C(w)?R(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let te=0,re=ne.length;te<re;te++){let xe=ne[te],Ue=n.get(xe),O=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ue.__webglTexture),tt(O,xe),Ie(Q.__webglFramebuffer,D,xe,i.COLOR_ATTACHMENT0+te,O,0),C(xe)&&R(O)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ge.__webglTexture),tt(te,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)Ie(Q.__webglFramebuffer[re],D,w,i.COLOR_ATTACHMENT0,te,re);else Ie(Q.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,te,0);C(w)?R(te):w.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&pt(D)}function W(D){let w=D.textures;for(let Q=0,ge=w.length;Q<ge;Q++){let ne=w[Q];if(C(ne)&&ne.mipmapsAutoUpdate===!0){let Me=A(D),be=n.get(ne).__webglTexture;t.bindTexture(Me,be),R(Me),t.unbindTexture()}}}let Yt=[];function gt(D){if(D.samples>0){if(de(D)===!1){let w=D.textures,Q=D.width,ge=D.height,ne=i.COLOR_BUFFER_BIT,Me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(D),te=w.length>1;if(te)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let Ue=n.get(w[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,Q,ge,0,0,Q,ge,ne,i.NEAREST),l===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+xe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Yt.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let Ue=n.get(w[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ve(D){return Math.min(s.maxSamples,D.samples)}function de(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ct(D){let w=r.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function q(D,w){let Q=D.colorSpace,ge=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==Gr&&Q!==Rs&&(Ct.getTransfer(Q)===Ot?(ge!==Ti||ne!==ii)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",Q)),w}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=ie,this.getTextureUnits=ye,this.setTextureUnits=De,this.setTexture2D=Pe,this.setTexture2DArray=Ae,this.setTexture3D=Be,this.setTextureCube=Re,this.rebindTextures=mt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=de,this.dispose=N}function L_(i,e){function t(n,s=Rs){let a,r=Ct.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uu)return i.BYTE;if(n===Fu)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===Hu)return i.RGB;if(n===Ti)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===ku)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===bo||n===So||n===Eo||n===To)if(r===Ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===bo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===bo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===xc||n===vc||n===_c)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===gc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Mc||n===bc||n===Sc||n===Ec||n===wo||n===Tc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===yc||n===Mc)return r===Ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===bc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return a.COMPRESSED_R11_EAC;if(n===Ec)return a.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return a.COMPRESSED_RG11_EAC;if(n===Tc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===zc||n===Uc||n===Fc||n===Nc||n===Oc||n===Bc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===wc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hc||n===kc||n===Gc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Hc)return r===Ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Wc||n===Ao||n===qc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Vc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_a?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:D_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends ji{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new od,m={},S=t.getContextAttributes(),C=null,R=null,A=[],M=[],x=new ue,y=null,U=null,P=new Rn;P.viewport=new zt;let v=new Rn;v.viewport=new zt;let E=[P,v],b=new oc,z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Pe=A[oe];return Pe===void 0&&(Pe=new ja,A[oe]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(oe){let Pe=A[oe];return Pe===void 0&&(Pe=new ja,A[oe]=Pe),Pe.getGripSpace()},this.getHand=function(oe){let Pe=A[oe];return Pe===void 0&&(Pe=new ja,A[oe]=Pe),Pe.getHandSpace()};function G(oe){let Pe=M.indexOf(oe.inputSource);if(Pe===-1)return;let Ae=A[Pe];Ae!==void 0&&(Ae.update(oe.inputSource,oe.frame,c||r),Ae.dispatchEvent({type:oe.type,data:oe.inputSource}))}function L(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",$);for(let oe=0;oe<A.length;oe++){let Pe=M[oe];Pe!==null&&(M[oe]=null,A[oe].disconnect(Pe))}z=null,N=null,g.reset();for(let oe in m)delete m[oe];if(e.setRenderTarget(C),f=null,d=null,u=null,s=null,R=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),U!==null){let oe=U.camera;oe.fov=U.fov,oe.zoom=U.zoom,oe.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){a=oe,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",L),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Be=null,Re=null;S.depth&&(Re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=S.stencil?es:Zi,Be=S.stencil?_a:Gi);let Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),R=new ln(d.textureWidth,d.textureHeight,{format:Ti,type:ii,depthTexture:new Ms(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new ln(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(oe){for(let Pe=0;Pe<oe.removed.length;Pe++){let Ae=oe.removed[Pe],Be=M.indexOf(Ae);Be>=0&&(M[Be]=null,A[Be].disconnect(Ae))}for(let Pe=0;Pe<oe.added.length;Pe++){let Ae=oe.added[Pe],Be=M.indexOf(Ae);if(Be===-1){for(let Qe=0;Qe<A.length;Qe++)if(Qe>=M.length){M.push(Ae),Be=Qe;break}else if(M[Qe]===null){M[Qe]=Ae,Be=Qe;break}if(Be===-1)break}let Re=A[Be];Re&&Re.connect(Ae)}}function Z(oe,Pe){Pe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Pe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Pe=oe.near,Ae=oe.far;g.texture!==null&&(g.depthNear>0&&(Pe=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),b.near=v.near=P.near=Pe,b.far=v.far=P.far=Ae,(z!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,N=b.far),b.layers.mask=oe.layers.mask|6,P.layers.mask=b.layers.mask&-5,v.layers.mask=b.layers.mask&-3;let Be=oe.parent,Re=b.cameras;Z(b,Be);for(let Qe=0;Qe<Re.length;Qe++)Z(Re[Qe],Be);b.projectionMatrix.copy(P.projectionMatrix),b.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&oe.isPerspectiveCamera&&(U={camera:oe,fov:oe.fov,zoom:oe.zoom}),ie(oe,b,Be)};function ie(oe,Pe,Ae){Ae===null?oe.matrix.copy(Pe.matrixWorld):(oe.matrix.copy(Ae.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Pe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Pe.projectionMatrix),oe.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Ol*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(oe){l=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)},this.getCameraTexture=function(oe){return m[oe]};let ye=null;function De(oe,Pe){if(h=Pe.getViewerPose(c||r),p=Pe,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(R,f.framebuffer),e.setRenderTarget(R));let Be=!1;Ae.length!==b.cameras.length&&(b.cameras.length=0,Be=!0);for(let qe=0;qe<Ae.length;qe++){let tt=Ae[qe],dt=null;if(f!==null)dt=f.getViewport(tt);else{let ae=u.getViewSubImage(d,tt);dt=ae.viewport,qe===0&&(e.setRenderTargetTextures(R,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(R))}let le=E[qe];le===void 0&&(le=new Rn,le.layers.enable(qe),le.viewport=new zt,E[qe]=le),le.matrix.fromArray(tt.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(tt.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(dt.x,dt.y,dt.width,dt.height),qe===0&&(b.matrix.copy(le.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Be===!0&&b.cameras.push(le)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let qe=u.getDepthInformation(Ae[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,s.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let qe=0;qe<Ae.length;qe++){let tt=Ae[qe].camera;if(tt){let dt=m[tt];dt||(dt=new eo,m[tt]=dt);let le=u.getCameraImage(tt);dt.sourceTexture=le}}}}for(let Ae=0;Ae<A.length;Ae++){let Be=M[Ae],Re=A[Ae];Be!==null&&Re!==void 0&&Re.update(Be,Pe,c||r)}ye&&ye(oe,Pe),Pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pe}),p=null}let it=new Lp;it.setAnimationLoop(De),this.setAnimationLoop=function(oe){ye=oe},this.dispose=function(){}}},U_=new St,Gp=new vt;Gp.set(-1,0,0,0,1,0,0,0,1);function F_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,$u(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,C,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,R)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),_(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,C):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=e.get(m),C=S.envMap,R=S.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=C*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,e,t,n){let s={},a={};function r(S,C){let R=C.program;n.uniformBlockBinding(S,R,s[S.id])}function o(S,C){let R=s[S.id];R===void 0&&(p(S),R=l(S),s[S.id]=R,S.addEventListener("dispose",g));let A=C.program;n.updateUBOMapping(S,A);let M=e.render.frame;a[S.id]!==M&&(c(S),a[S.id]=M)}function l(S){let C=i.createBuffer(),R=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],R=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let M=0,x=R.length;M<x;M++){let y=R[M];if(Array.isArray(y))for(let U=0,P=y.length;U<P;U++)h(y[U],M,U,A);else h(y,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,C,R,A){if(d(S,C,R,A)===!0){let M=S.__offset,x=S.value;if(Array.isArray(x)){let y=0;for(let U=0;U<x.length;U++){let P=x[U],v=_(P,!0);u(P,S.__data,y),y+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,S.__data)}}function u(S,C,R){typeof S=="number"||typeof S=="boolean"?C[R]=S:S.isMatrix3?(C[R]=S.elements[0],C[R+1]=S.elements[1],C[R+2]=S.elements[2],C[R+3]=0,C[R+4]=S.elements[3],C[R+5]=S.elements[4],C[R+6]=S.elements[5],C[R+7]=0,C[R+8]=S.elements[6],C[R+9]=S.elements[7],C[R+10]=S.elements[8],C[R+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-R),R):S.toArray(C,R)}function d(S,C,R,A){let M=S.value,x=C+"_"+R;if(Array.isArray(M)){A[x]===void 0&&(A[x]=[]);let y=A[x],U=!1;for(let P=0;P<M.length;P++)f(M[P],y,P)===!0&&(U=!0);return U}return f(M,A,x)}function f(S,C,R){if(C[R]===void 0)return typeof S=="number"||typeof S=="boolean"?C[R]=S:ArrayBuffer.isView(S)?C[R]=S.slice():C[R]=S.clone(),!0;{let A=C[R];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return C[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function p(S){let C=S.uniforms,R=0,A=16;for(let x=0,y=C.length;x<y;x++){let U=Array.isArray(C[x])?C[x]:[C[x]];for(let P=0,v=U.length;P<v;P++){let E=U[P],b=Array.isArray(E.value)?E.value:[E.value],z=Array.isArray(C[x])||Array.isArray(E.value),N=R;for(let L=0,$=b.length;L<$;L++){let Z=b[L],ie=_(Z,z),ye=R%A,De=ye%ie.boundary,it=ye+De;R+=De,it!==0&&A-it<ie.storage&&(R+=A-it),L===0&&(N=R),R+=ie.storage}let G=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new G((R-N)/Float32Array.BYTES_PER_ELEMENT),E.__offset=N}}let M=R%A;return M>0&&(R+=A-M),S.__size=R,S.__cache={},this}function _(S,C){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=16,R.storage=48):S.isMatrix4?(R.boundary=16,R.storage=64):S.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function g(S){let C=S.target;C.removeEventListener("dispose",g),i.deleteBuffer(s[C.id]),delete s[C.id],delete a[C.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},a={}}return{bind:r,update:o,dispose:m}}var O_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function B_(){return ts===null&&(ts=new Zr(O_,16,16,Zs,mn),ts.name="DFG_LUT",ts.minFilter=qn,ts.magFilter=qn,ts.wrapS=$i,ts.wrapT=$i,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var pr=class{constructor(e={}){let{canvas:t=Jf(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ii}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let _=f,g=new Set([mc,pc,fc]),m=new Set([ii,Gi,dr,_a,uc,dc]),S=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,x=[],y=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,v=!1,E=null,b=null,z=null,N=null;this._outputColorSpace=Bt;let G=0,L=0,$=null,Z=-1,ie=null,ye=new zt,De=new zt,it=null,oe=new Xe(0),Pe=0,Ae=t.width,Be=t.height,Re=1,Qe=null,At=null,qe=new zt(0,0,Ae,Be),tt=new zt(0,0,Ae,Be),dt=!1,le=new ks,ae=new Gl,Ee=!1,He=!1,Ie=new St,ht=new k,pe=new zt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Rt(){return $===null?Re:1}let W=n;function Yt(T,H){return t.getContext(T,H)}let gt,ve,de,ct,q,Ve,D,w,Q,ge,ne,Me,be,te,re,xe,Ue,O,ee,ce,Se,Le,Fe;try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ze,!1),W===null){let H="webgl2";if(W=Yt(H,T),W===null)throw Yt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(T){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ft("WebGLRenderer: "+T.message),T}function at(){gt=new j1(W),gt.init(),Se=new L_(W,gt),ve=new B1(W,gt,e,Se),de=new P_(W,gt),ve.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),b=W.createFramebuffer(),z=W.createFramebuffer(),N=W.createFramebuffer(),ct=new Q1(W),q=new g_,Ve=new I_(W,gt,de,q,ve,Se,ct),D=new Z1(P),w=new Km(W),Le=new N1(W,w),Q=new J1(W,w,ct,Le),ge=new tv(W,Q,w,Le,ct),O=new ev(W,ve,Ve),re=new H1(q),ne=new m_(P,D,gt,ve,Le,re),Me=new F_(P,q),be=new v_,te=new E_(gt),Ue=new F1(P,D,de,ge,p,l),xe=new C_(P,ge,ve),Fe=new N_(W,ct,ve,de),ee=new O1(W,gt,ct),ce=new K1(W,gt,ct),ct.programs=ne.programs,P.capabilities=ve,P.extensions=gt,P.properties=q,P.renderLists=be,P.shadowMap=xe,P.state=de,P.info=ct}_!==ii&&(U=new iv(_,t.width,t.height,o,s,a));let me=new ld(P,W);this.xr=me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(T){T===void 0||T===Re||(Re=T,this.setSize(Ae,Be,!1))},this.getSize=function(T){return T.set(Ae,Be)},this.setSize=function(T,H,K=!0){if(me.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=T,Be=H,t.width=Math.floor(T*Re),t.height=Math.floor(H*Re),K===!0&&(t.style.width=T+"px",t.style.height=H+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Ae*Re,Be*Re).floor()},this.setDrawingBufferSize=function(T,H,K){Ae=T,Be=H,Re=K,t.width=Math.floor(T*K),t.height=Math.floor(H*K),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(_===ii){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ye)},this.getViewport=function(T){return T.copy(qe)},this.setViewport=function(T,H,K,V){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,H,K,V),de.viewport(ye.copy(qe).multiplyScalar(Rt()).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,H,K,V){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,H,K,V),de.scissor(De.copy(tt).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){de.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Qe=T},this.setTransparentSort=function(T){At=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,K=!0){let V=0;if(T){let Y=!1;if($!==null){let _e=$.texture.format;Y=g.has(_e)}if(Y){let _e=$.texture.type,Oe=m.has(_e),we=Ue.getClearColor(),Ce=Ue.getClearAlpha(),Ze=we.r,nt=we.g,yt=we.b;Oe?(S[0]=Ze,S[1]=nt,S[2]=yt,S[3]=Ce,W.clearBufferuiv(W.COLOR,0,S)):(C[0]=Ze,C[1]=nt,C[2]=yt,C[3]=Ce,W.clearBufferiv(W.COLOR,0,C))}else V|=W.COLOR_BUFFER_BIT}H&&(V|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&W.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),E=T},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),U!==null&&U.dispose(),Ue.dispose(),be.dispose(),te.dispose(),Ve.dispose(),q.dispose(),D.dispose(),ge.dispose(),Q.dispose(),Le.dispose(),Fe.dispose(),ne.dispose(),me.dispose(),me.removeEventListener("sessionstart",kn),me.removeEventListener("sessionend",yi),Jn.stop()};function st(T){T.preventDefault(),qr("WebGLRenderer: Context Lost."),v=!0}function Te(){qr("WebGLRenderer: Context Restored."),v=!1;let T=ct.autoReset,H=xe.enabled,K=xe.autoUpdate,V=xe.needsUpdate,Y=xe.type;at(),ct.autoReset=T,xe.enabled=H,xe.autoUpdate=K,xe.needsUpdate=V,xe.type=Y}function ze(T){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){let H=T.target;H.removeEventListener("dispose",xt),Gt(H)}function Gt(T){un(T),q.remove(T)}function un(T){let H=q.get(T).programs;H!==void 0&&(H.forEach(function(K){ne.releaseProgram(K)}),(T.isShaderMaterial||T.isNodeMaterial)&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,K,V,Y,_e){H===null&&(H=pt);let Oe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,we=rt(T,H,K,V,Y);de.setMaterial(V,Oe);let Ce=K.index,Ze=1;if(V.wireframe===!0){if(Ce=Q.getWireframeAttribute(K),Ce===void 0)return;Ze=2}let nt=K.drawRange,yt=K.attributes.position,$e=nt.start*Ze,Et=(nt.start+nt.count)*Ze;_e!==null&&($e=Math.max($e,_e.start*Ze),Et=Math.min(Et,(_e.start+_e.count)*Ze)),Ce!==null?($e=Math.max($e,0),Et=Math.min(Et,Ce.count)):yt!=null&&($e=Math.max($e,0),Et=Math.min(Et,yt.count));let Wt=Et-$e;if(Wt<0||Wt===1/0)return;Le.setup(Y,V,we,K,Ce);let Lt,Nt=ee;if(Ce!==null&&(Lt=w.get(Ce),Nt=ce,Nt.setIndex(Lt)),Y.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*Rt()),Nt.setMode(W.LINES)):Nt.setMode(W.TRIANGLES);else if(Y.isLine){let xn=V.linewidth;xn===void 0&&(xn=1),de.setLineWidth(xn*Rt()),Y.isLineSegments?Nt.setMode(W.LINES):Y.isLineLoop?Nt.setMode(W.LINE_LOOP):Nt.setMode(W.LINE_STRIP)}else Y.isPoints?Nt.setMode(W.POINTS):Y.isSprite&&Nt.setMode(W.TRIANGLES);if(Y.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let xn=Y._multiDrawStarts,Ye=Y._multiDrawCounts,Pn=Y._multiDrawCount,Ft=Ce?w.get(Ce).bytesPerElement:1,Ii=q.get(V).currentProgram.getUniforms();for(let An=0;An<Pn;An++)Ii.setValue(W,"_gl_DrawID",An),Nt.render(xn[An]/Ft,Ye[An])}else if(Y.isInstancedMesh)Nt.renderInstances($e,Wt,Y.count);else if(K.isInstancedBufferGeometry){let xn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ye=Math.min(K.instanceCount,xn);Nt.renderInstances($e,Wt,Ye)}else Nt.render($e,Wt)};function cs(T,H,K,V){E!==null&&T.isNodeMaterial&&E.setObject(V,T),Ee===!0&&re.setState(T,K,!1),T.transparent===!0&&T.side===hn&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,J(T,H,V),T.side=Ys,T.needsUpdate=!0,J(T,H,V),T.side=hn):J(T,H,V)}this.compile=function(T,H,K=null){K===null&&(K=T),E!==null&&E.renderStart(T,H,K),M=te.get(K),M.init(H),y.push(M),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),T!==K&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),E!==null&&E.updateLights(M.state.lightsArray),He=this.localClippingEnabled,Ee=re.init(this.clippingPlanes,He),Ee===!0&&re.setGlobalState(this.clippingPlanes,H),E!==null&&xe.render(M.state.shadowsArray,K,H);let V=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _e=Y.material;if(_e)if(Array.isArray(_e))for(let Oe=0;Oe<_e.length;Oe++){let we=_e[Oe];cs(we,K,H,Y),V.add(we)}else cs(_e,K,H,Y),V.add(_e)}),M=y.pop(),E!==null&&E.renderEnd(),V},this.compileAsync=function(T,H,K=null){let V=this.compile(T,H,K);return new Promise(Y=>{function _e(){if(V.forEach(function(Oe){let Ce=q.get(Oe).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Oe)}),V.size===0){Y(T);return}setTimeout(_e,10)}gt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let oi=null;function jn(T){oi&&oi(T)}function kn(){Jn.stop()}function yi(){Jn.start()}let Jn=new Lp;Jn.setAnimationLoop(jn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(T){oi=T,me.setAnimationLoop(T),T===null?Jn.stop():Jn.start()},me.addEventListener("sessionstart",kn),me.addEventListener("sessionend",yi),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;E!==null&&E.renderStart(T,H);let K=me.enabled===!0&&me.isPresenting===!0,V=U!==null&&($===null||K)&&U.begin(P,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,H,$),M=te.get(T,y.length),M.init(H),M.state.textureUnits=Ve.getTextureUnits(),y.push(M),Ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ae.setFromArrayCamera(H):le.setFromProjectionMatrix(Ie,Si,H.reversedDepth),He=this.localClippingEnabled,Ee=re.init(this.clippingPlanes,He),A=be.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Oe=P.xr.getDepthSensingMesh();Oe!==null&&Us(Oe,H,-1/0,P.sortObjects)}Us(T,H,0,P.sortObjects),A.finish(),E!==null&&E.updateLights(M.state.lightsArray),P.sortObjects===!0&&A.sort(Qe,At),mt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,mt&&Ue.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&re.beginShadows();let Y=M.state.shadowsArray;if(xe.render(Y,T,H),Ee===!0&&re.endShadows(),(V&&U.hasRenderPass())===!1){let Oe=A.opaque,we=A.transmissive;if(M.setupLights(),H.isArrayCamera){let Ce=H.cameras;if(we.length>0)for(let Ze=0,nt=Ce.length;Ze<nt;Ze++){let yt=Ce[Ze];wn(Oe,we,T,yt)}mt&&Ue.render(T);for(let Ze=0,nt=Ce.length;Ze<nt;Ze++){let yt=Ce[Ze];hs(A,T,yt,yt.viewport)}}else we.length>0&&wn(Oe,we,T,H),mt&&Ue.render(T),hs(A,T,H)}$!==null&&L===0&&(Ve.updateMultisampleRenderTarget($),Ve.updateRenderTargetMipmap($)),V&&U.end(P),T.isScene===!0&&T.onAfterRender(P,T,H),Le.resetDefaultState(),Z=-1,ie=null,y.pop(),y.length>0?(M=y[y.length-1],Ve.setTextureUnits(M.state.textureUnits),Ee===!0&&re.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,E!==null&&E.renderEnd()};function Us(T,H,K,V){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Oe=H.isArrayCamera?ae:le;if(!T.frustumCulled||T.intersectsFrustum(Oe)){V&&pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ie);let we=ge.update(T),Ce=T.material;Ce.visible&&A.push(T,we,Ce,K,pe.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Oe=H.isArrayCamera?ae:le;if(!T.frustumCulled||T.intersectsFrustum(Oe)){let we=ge.update(T),Ce=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),pe.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),pe.copy(we.boundingSphere.center)),pe.applyMatrix4(T.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ce)){let Ze=we.groups;for(let nt=0,yt=Ze.length;nt<yt;nt++){let $e=Ze[nt],Et=Ce[$e.materialIndex];Et&&Et.visible&&A.push(T,we,Et,K,pe.z,$e,H)}}else Ce.visible&&A.push(T,we,Ce,K,pe.z,null,H)}}}let _e=T.children;for(let Oe=0,we=_e.length;Oe<we;Oe++)Us(_e[Oe],H,K,V)}function hs(T,H,K,V){let{opaque:Y,transmissive:_e,transparent:Oe}=T;M.setupLightsView(K),Ee===!0&&re.setGlobalState(P.clippingPlanes,K),V&&de.viewport(ye.copy(V)),Y.length>0&&us(Y,H,K),_e.length>0&&us(_e,H,K),Oe.length>0&&us(Oe,H,K),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function wn(T,H,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let $e=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new ln(1,1,{generateMipmaps:!0,type:$e?mn:ii,minFilter:va,samples:Math.max(4,ve.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let _e=M.state.transmissionRenderTarget[V.id],Oe=V.viewport||ye;_e.setSize(Oe.z*P.transmissionResolutionScale,Oe.w*P.transmissionResolutionScale);let we=P.getRenderTarget(),Ce=P.getActiveCubeFace(),Ze=P.getActiveMipmapLevel();P.setRenderTarget(_e),P.getClearColor(oe),Pe=P.getClearAlpha(),Pe<1&&P.setClearColor(16777215,.5),P.clear(),mt&&Ue.render(K);let nt=P.toneMapping;P.toneMapping=Qi;let yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Ee===!0&&re.setGlobalState(P.clippingPlanes,V),us(T,K,V),Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e),gt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Et=0,Wt=H.length;Et<Wt;Et++){let Lt=H[Et],{object:Nt,geometry:xn,material:Ye,group:Pn}=Lt;if(Ye.side===hn&&Nt.layers.test(V.layers)){let Ft=Ye.side;Ye.side=Ln,Ye.needsUpdate=!0,li(Nt,K,V,xn,Ye,Pn),Ye.side=Ft,Ye.needsUpdate=!0,$e=!0}}$e===!0&&(Ve.updateMultisampleRenderTarget(_e),Ve.updateRenderTargetMipmap(_e))}P.setRenderTarget(we,Ce,Ze),P.setClearColor(oe,Pe),yt!==void 0&&(V.viewport=yt),P.toneMapping=nt}function us(T,H,K){let V=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,_e=T.length;Y<_e;Y++){let Oe=T[Y],{object:we,geometry:Ce,group:Ze}=Oe,nt=Oe.material;nt.allowOverride===!0&&V!==null&&(nt=V),we.layers.test(K.layers)&&li(we,H,K,Ce,nt,Ze)}}function li(T,H,K,V,Y,_e){E!==null&&Y.isNodeMaterial&&E.setObject(T,Y),T.onBeforeRender(P,H,K,V,Y,_e),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(P,H,K,V,T,_e),Y.transparent===!0&&Y.side===hn&&Y.forceSinglePass===!1?(Y.side=Ln,Y.needsUpdate=!0,P.renderBufferDirect(K,H,V,Y,T,_e),Y.side=Ys,Y.needsUpdate=!0,P.renderBufferDirect(K,H,V,Y,T,_e),Y.side=hn):P.renderBufferDirect(K,H,V,Y,T,_e),T.onAfterRender(P,H,K,V,Y,_e)}function j(T){let H=0;for(let K of T)K.texture!==null&&H++;return H}function J(T,H,K){H.isScene!==!0&&(H=pt);let V=q.get(T),Y=M.state.lights,_e=M.state.shadowsArray,Oe=Y.state.version,we=ne.getParameters(T,Y.state,_e,H,K,M.state.lightProbeGridArray),Ce=ne.getProgramCacheKey(we),Ze=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,V.fog=H.fog;let nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=D.get(T.envMap||V.environment,nt),V.envMapRotation=V.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ze===void 0&&(T.addEventListener("dispose",xt),Ze=new Map,V.programs=Ze,V.programVariants=new Map);let yt=Ze.get(Ce);if(yt!==void 0){if(V.currentProgram===yt&&V.lightsStateVersion===Oe)return We(T,we),yt}else we.uniforms=ne.getUniforms(T),E!==null&&T.isNodeMaterial&&E.build(T,K,we),T.onBeforeCompile(we,P),yt=ne.acquireProgram(we,Ce),Ze.set(Ce,yt),V.uniforms=we.uniforms;let $e=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($e.clippingPlanes=re.uniform),We(T,we),V.needsLights=Pt(T),V.lightsStateVersion=Oe,V.needsLights&&($e.ambientLightColor.value=Y.state.ambient,$e.sunLights.value=Y.state.sun,$e.sunLightShadows.value=Y.state.sunShadow,$e.directionalLights.value=Y.state.directional,$e.directionalLightShadows.value=Y.state.directionalShadow,$e.spotLights.value=Y.state.spot,$e.spotLightShadows.value=Y.state.spotShadow,$e.rectAreaLights.value=Y.state.rectArea,$e.ltc_1.value=Y.state.rectAreaLTC1,$e.ltc_2.value=Y.state.rectAreaLTC2,$e.pointLights.value=Y.state.point,$e.pointLightShadows.value=Y.state.pointShadow,$e.hemisphereLights.value=Y.state.hemi,$e.sunShadowMatrix.value=Y.state.sunShadowMatrix,$e.sunShadowCascade.value=Y.state.sunShadowCascade,$e.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$e.spotLightMatrix.value=Y.state.spotLightMatrix,$e.spotLightMap.value=Y.state.spotLightMap,$e.pointShadowMatrix.value=Y.state.pointShadowMatrix),V.numLightProbeGrids=j(M.state.lightProbeGridArray),V.currentProgram=yt,V.uniformsList=null,yt}function he(T,H,K,V,Y){let _e=q.get(T),Oe=_e.currentProgram.id+","+V+","+Y,we=_e.programVariants.get(Oe);return we===void 0?(we=J(T,H,K),_e.programVariants.set(Oe,we)):(_e.currentProgram=we,_e.uniformsList=null,_e.outputColorSpace=V,_e.toneMapping=Y),we}function Ne(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=fr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function We(T,H){let K=q.get(T);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function rt(T,H,K,V,Y){H.isScene!==!0&&(H=pt),Ve.resetTextureUnits();let _e=H.fog,Oe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?H.environment:null,we=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ct.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ze=D.get(V.envMap||Oe,Ce),nt=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,yt=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),$e=!!K.morphAttributes.position,Et=!!K.morphAttributes.normal,Wt=!!K.morphAttributes.color,Lt=Qi;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Lt=P.toneMapping);let Nt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xn=Nt!==void 0?Nt.length:0,Ye=q.get(V),Pn=M.state.lights;if(Ee===!0&&(He===!0||T!==ie)){let qt=T===ie&&V.id===Z;re.setState(V,T,qt)}let Ft=!1,Ii=!1;V.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Pn.state.version||Y.isBatchedMesh&&Ye.batching===!1||!Y.isBatchedMesh&&Ye.batching===!0||Y.isBatchedMesh&&Ye.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ye.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ye.instancing===!1||!Y.isInstancedMesh&&Ye.instancing===!0||Y.isSkinnedMesh&&Ye.skinning===!1||!Y.isSkinnedMesh&&Ye.skinning===!0||Y.isInstancedMesh&&Ye.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ye.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ye.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ye.instancingMorph===!1&&Y.morphTexture!==null||Ye.envMap!==Ze||V.fog===!0&&Ye.fog!==_e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==re.numPlanes||Ye.numIntersection!==re.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==yt||Ye.morphTargets!==$e||Ye.morphNormals!==Et||Ye.morphColors!==Wt||Ye.morphTargetsCount!==xn||Ye.numLightProbeGrids!==j(M.state.lightProbeGridArray)?Ft=!0:(Ye.outputColorSpace!==we||Ye.toneMapping!==Lt)&&(Ii=!0):(Ft=!0,Ye.__version=V.version);let An=Ye.currentProgram;(Ft===!0||Ii===!0)&&(An=Ii===!0?he(V,H,Y,we,Lt):J(V,H,Y),E&&V.isNodeMaterial&&E.onUpdateProgram(V,An,Ye));let Ta=!1,Li=!1,ci=!1,Dt=An.getUniforms(),pn=Ye.uniforms;if(de.useProgram(An.program)&&(Ta=!0,Li=!0,ci=!0),V.id!==Z&&(Z=V.id,Li=!0),Ta||ie!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Dt.setValue(W,"projectionMatrix",T.projectionMatrix),Dt.setValue(W,"viewMatrix",T.matrixWorldInverse);let an=Dt.map.cameraPosition;an!==void 0&&an.setValue(W,ht.setFromMatrixPosition(T.matrixWorld)),ve.logarithmicDepthBuffer&&Dt.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Dt.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),ie!==T&&(ie=T,Li=!0,ci=!0)}if(Ye.needsLights&&(Pn.state.sunShadowMap.length>0&&Dt.setValue(W,"sunShadowMap",Pn.state.sunShadowMap,Ve),Pn.state.directionalShadowMap.length>0&&Dt.setValue(W,"directionalShadowMap",Pn.state.directionalShadowMap,Ve),Pn.state.spotShadowMap.length>0&&Dt.setValue(W,"spotShadowMap",Pn.state.spotShadowMap,Ve),Pn.state.pointShadowMap.length>0&&Dt.setValue(W,"pointShadowMap",Pn.state.pointShadowMap,Ve)),Y.isSkinnedMesh){Dt.setOptional(W,Y,"bindMatrix"),Dt.setOptional(W,Y,"bindMatrixInverse");let qt=Y.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Dt.setValue(W,"boneTexture",qt.boneTexture,Ve))}Y.isBatchedMesh&&(Dt.setOptional(W,Y,"batchingTexture"),Dt.setValue(W,"batchingTexture",Y._matricesTexture,Ve),Dt.setOptional(W,Y,"batchingIdTexture"),Dt.setValue(W,"batchingIdTexture",Y._indirectTexture,Ve),Dt.setOptional(W,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Dt.setValue(W,"batchingColorTexture",Y._colorsTexture,Ve));let Kn=K.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&O.update(Y,K,An),(Li||Ye.receiveShadow!==Y.receiveShadow)&&(Ye.receiveShadow=Y.receiveShadow,Dt.setValue(W,"receiveShadow",Y.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&H.environment!==null&&(pn.envMapIntensity.value=H.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=B_()),Li){if(Dt.setValue(W,"toneMappingExposure",P.toneMappingExposure),Ye.needsLights&&It(pn,ci),_e&&V.fog===!0&&Me.refreshFogUniforms(pn,_e),Me.refreshMaterialUniforms(pn,V,Re,Be,M.state.transmissionRenderTarget[T.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let qt=R,an=0;for(let Qn of M.state.lightProbeGridArray)Qn.texture!==null&&(qt.textures[an]=Qn.texture,qt.min[an]=Qn.boundingBox.min,qt.max[an]=Qn.boundingBox.max,qt.resolution[an]=Qn.resolution,qt.intensity[an]=Qn.intensity,an++);for(let Qn in qt)qt[Qn].length=an;pn.probesSH.value=qt.textures,pn.probesMin.value=qt.min,pn.probesMax.value=qt.max,pn.probesResolution.value=qt.resolution,pn.probesIntensity.value=qt.intensity}fr.upload(W,Ne(Ye),pn,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(fr.upload(W,Ne(Ye),pn,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Dt.setValue(W,"center",Y.center),Dt.setValue(W,"modelViewMatrix",Y.modelViewMatrix),Dt.setValue(W,"normalMatrix",Y.normalMatrix),Dt.setValue(W,"modelMatrix",Y.matrixWorld),V.uniformsGroups!==void 0){let qt=V.uniformsGroups;for(let an=0,Qn=qt.length;an<Qn;an++){let ei=qt[an];Fe.update(ei,An),Fe.bind(ei,An)}}return An}function It(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Pt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,H,K){let V=q.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),q.get(T.texture).__webglTexture=H,q.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let K=q.get(T);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,K=0){$=T,G=H,L=K;let V=null,Y=!1,_e=!1;if(T){let we=q.get(T);if(we.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(W.FRAMEBUFFER,we.__webglFramebuffer),ye.copy(T.viewport),De.copy(T.scissor),it=T.scissorTest,de.viewport(ye),de.scissor(De),de.setScissorTest(it),Z=-1;return}else if(we.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(we.__hasExternalTextures)Ve.rebindTextures(T,q.get(T.texture).__webglTexture,q.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let nt=T.depthTexture;if(we.__boundDepthTexture!==nt){if(nt!==null&&q.has(nt)&&(T.width!==nt.image.width||T.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let Ce=T.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(_e=!0);let Ze=q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ze[H])?V=Ze[H][K]:V=Ze[H],Y=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?V=q.get(T).__webglMultisampledFramebuffer:Array.isArray(Ze)?V=Ze[K]:V=Ze,ye.copy(T.viewport),De.copy(T.scissor),it=T.scissorTest}else ye.copy(qe).multiplyScalar(Re).round(),De.copy(tt).multiplyScalar(Re).round(),it=dt;if(K!==0&&(V=b),de.bindFramebuffer(W.FRAMEBUFFER,V)&&de.drawBuffers(T,V),de.viewport(ye),de.scissor(De),de.setScissorTest(it),Y){let we=q.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,we.__webglTexture,K)}else if(_e){let we=H;for(let Ce=0;Ce<T.textures.length;Ce++){let Ze=q.get(T.textures[Ce]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ce,Ze.__webglTexture,K,we)}}else if(T!==null&&K!==0){let we=q.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,we.__webglTexture,K)}Z=-1};function Vt(T){let H=q.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=ve.textureFormatReadable(T.format),H.__typeReadable=ve.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,K,V,Y,_e,Oe,we=0){if(!(T&&T.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Ze=de.getBoundFramebuffer(W.READ_FRAMEBUFFER);de.bindFramebuffer(W.READ_FRAMEBUFFER,Ce);try{let nt=T.textures[we],yt=nt.format,$e=nt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);let Et=Vt(nt);if(Et.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-V&&K>=0&&K<=T.height-Y&&W.readPixels(H,K,V,Y,Se.convert(yt),Se.convert($e),_e)}finally{de.bindFramebuffer(W.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(T,H,K,V,Y,_e,Oe,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(H>=0&&H<=T.width-V&&K>=0&&K<=T.height-Y){let Ze=de.getBoundFramebuffer(W.READ_FRAMEBUFFER);de.bindFramebuffer(W.READ_FRAMEBUFFER,Ce);let nt=T.textures[we],yt=nt.format,$e=nt.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);let Et=Vt(nt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Wt),W.bufferData(W.PIXEL_PACK_BUFFER,_e.byteLength,W.STREAM_READ),W.readPixels(H,K,V,Y,Se.convert(yt),Se.convert($e),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(W.READ_FRAMEBUFFER,Ze);let Lt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Qf(W,Lt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Wt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,_e),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Wt),W.deleteSync(Lt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,K=0){let V=Math.pow(2,-K),Y=Math.floor(T.image.width*V),_e=Math.floor(T.image.height*V),Oe=H!==null?H.x:0,we=H!==null?H.y:0;Ve.setTexture2D(T,0),de.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,K,0,0,Oe,we,Y,_e),de.unbindTexture()},this.copyTextureToTexture=function(T,H,K=null,V=null,Y=0,_e=0){let Oe,we,Ce,Ze,nt,yt,$e,Et,Wt,Lt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(K!==null)Oe=K.max.x-K.min.x,we=K.max.y-K.min.y,Ce=K.isBox3?K.max.z-K.min.z:1,Ze=K.min.x,nt=K.min.y,yt=K.isBox3?K.min.z:0;else{let Dt=Math.pow(2,-Y);Oe=Math.floor(T.width*Dt),we=Math.floor(T.height*Dt),T.isDataArrayTexture?Ce=Lt.depth:T.isData3DTexture?Ce=Math.floor(Lt.depth*Dt):Ce=1,Ze=0,nt=0,yt=0}V!==null?($e=V.x,Et=V.y,Wt=V.z):($e=0,Et=0,Wt=0);let Nt=Se.convert(H.format),xn=Se.convert(H.type),Ye;H.isData3DTexture?(Ve.setTexture3D(H,0),Ye=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ve.setTexture2DArray(H,0),Ye=W.TEXTURE_2D_ARRAY):(Ve.setTexture2D(H,0),Ye=W.TEXTURE_2D),de.activeTexture(W.TEXTURE0),de.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),de.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),de.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let Pn=de.getParameter(W.UNPACK_ROW_LENGTH),Ft=de.getParameter(W.UNPACK_IMAGE_HEIGHT),Ii=de.getParameter(W.UNPACK_SKIP_PIXELS),An=de.getParameter(W.UNPACK_SKIP_ROWS),Ta=de.getParameter(W.UNPACK_SKIP_IMAGES);de.pixelStorei(W.UNPACK_ROW_LENGTH,Lt.width),de.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt.height),de.pixelStorei(W.UNPACK_SKIP_PIXELS,Ze),de.pixelStorei(W.UNPACK_SKIP_ROWS,nt),de.pixelStorei(W.UNPACK_SKIP_IMAGES,yt);let Li=T.isDataArrayTexture||T.isData3DTexture,ci=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Dt=q.get(T),pn=q.get(H),Kn=q.get(Dt.__renderTarget),qt=q.get(pn.__renderTarget);de.bindFramebuffer(W.READ_FRAMEBUFFER,Kn.__webglFramebuffer),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let an=0;an<Ce;an++)Li&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,q.get(T).__webglTexture,Y,yt+an),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,q.get(H).__webglTexture,_e,Wt+an)),W.blitFramebuffer(Ze,nt,Ze+Oe,nt+we,$e,Et,$e+Oe,Et+we,W.DEPTH_BUFFER_BIT,W.NEAREST);de.bindFramebuffer(W.READ_FRAMEBUFFER,null),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||q.has(T)){let Dt=q.get(T),pn=q.get(H);de.bindFramebuffer(W.READ_FRAMEBUFFER,z),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let Kn=0;Kn<Ce;Kn++)Li?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dt.__webglTexture,Y,yt+Kn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dt.__webglTexture,Y),ci?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pn.__webglTexture,_e,Wt+Kn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pn.__webglTexture,_e),Y!==0?W.blitFramebuffer(Ze,nt,Ze+Oe,nt+we,$e,Et,$e+Oe,Et+we,W.COLOR_BUFFER_BIT,W.NEAREST):ci?W.copyTexSubImage3D(Ye,_e,$e,Et,Wt+Kn,Ze,nt,Oe,we):W.copyTexSubImage2D(Ye,_e,$e,Et,Ze,nt,Oe,we);de.bindFramebuffer(W.READ_FRAMEBUFFER,null),de.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ci?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Ye,_e,$e,Et,Wt,Oe,we,Ce,Nt,xn,Lt.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Ye,_e,$e,Et,Wt,Lt.width,Lt.height,Ce,Nt,Lt.data):W.texSubImage3D(Ye,_e,$e,Et,Wt,Oe,we,Ce,Nt,xn,Lt):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,_e,$e,Et,Oe,we,Nt,xn,Lt.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,_e,$e,Et,Lt.width,Lt.height,Nt,Lt.data):W.texSubImage2D(W.TEXTURE_2D,_e,$e,Et,Oe,we,Nt,xn,Lt);de.pixelStorei(W.UNPACK_ROW_LENGTH,Pn),de.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ft),de.pixelStorei(W.UNPACK_SKIP_PIXELS,Ii),de.pixelStorei(W.UNPACK_SKIP_ROWS,An),de.pixelStorei(W.UNPACK_SKIP_IMAGES,Ta),_e===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Ye),de.unbindTexture()},this.initRenderTarget=function(T){q.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){G=0,L=0,$=null,de.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Lo=class i extends je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Xe(t.color):new Xe(8355711),a=t.textureWidth||512,r=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new di,u=new k,d=new k,f=new k,p=new St,_=new k(0,0,-1),g=new zt,m=new k,S=new k,C=new zt,R=new St,A=new ln(a,r,{samples:c,type:mn}),M=new Zt({name:l.name!==void 0?l.name:"unspecified",uniforms:Vi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});M.uniforms.tDiffuse.value=A.texture,M.uniforms.color.value=s,M.uniforms.textureMatrix.value=R,this.material=M,this.onBeforeRender=function(x,y,U){let P=this.getReflectionCamera(U);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(U.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(d,f),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(d),p.extractRotation(U.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(f),S.subVectors(d,_),S.reflect(u).negate(),S.add(d),P.position.copy(m),P.up.set(0,1,0),P.up.applyMatrix4(p),P.up.reflect(u),P.lookAt(S),P.far=U.far,P.updateMatrixWorld(),P.projectionMatrix.copy(U.projectionMatrix),P.projectionMatrix.elements[8]*=-1,P.projectionMatrix.elements[12]*=-1,R.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),R.multiply(P.projectionMatrix),R.multiply(P.matrixWorldInverse),R.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(P.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=P.projectionMatrix;P.isOrthographicCamera?(C.x=(Math.sign(g.x)+E.elements[8])/E.elements[0],C.y=(Math.sign(g.y)+E.elements[9])/E.elements[5],C.z=-U.far,C.w=1):(C.x=(Math.sign(g.x)+E.elements[8])/E.elements[0],C.y=(Math.sign(g.y)+E.elements[9])/E.elements[5],C.z=-1,C.w=(1+E.elements[10])/E.elements[14]),g.multiplyScalar(2/g.dot(C)),E.elements[2]=g.x,E.elements[6]=g.y,P.isOrthographicCamera?(E.elements[10]=g.z-o,E.elements[14]=g.w-1):(E.elements[10]=g.z+1-o,E.elements[14]=g.w),n.visible=!1;let b=x.getRenderTarget(),z=x.xr.enabled,N=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(A),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(y,P),x.xr.enabled=z,x.shadowMap.autoUpdate=N,x.setRenderTarget(b);let G=U.viewport;G!==void 0&&x.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let y=this._reflectionCameras.get(x);return y===void 0&&(y=x.clone(),this._reflectionCameras.set(x,y)),y}}};Lo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var nh=7,_n=i=>{nh=i},F=(i=1,e)=>{nh=nh*16807%2147483647;let t=(nh-1)/2147483646;return e===void 0?t*i:i+t*(e-i)},Je=(i,e,t)=>new k(i,e,t),gn=(i,e,t)=>Math.min(t,Math.max(e,i)),wi=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Ma=i=>Math.atan2(Math.sin(i),Math.cos(i)),th=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},H_=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,a=e-n,r=s*s*(3-2*s),o=a*a*(3-2*a);return(th(t,n)*(1-r)+th(t+1,n)*r)*(1-o)+(th(t,n+1)*(1-r)+th(t+1,n+1)*r)*o},Ps=(i,e,t=5)=>{let n=.5,s=0;for(let a=0;a<t;a++)s+=n*H_(i,e),i=i*2.03+7,e=e*2.03+3,n*=.5;return s},bt=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d",{willReadFrequently:!0}),i,e),n},Do=i=>{let e=new tn(i);return e.wrapS=e.wrapT=qa,e.anisotropy=8,e.colorSpace=Bt,e},Dn=(i,e,t,n,s)=>{let a=i.getImageData(0,0,e,t),r=a.data,o=3,l=Math.ceil(e/o),c=new Float32Array(l*Math.ceil(t/o));for(let h=0;h<c.length;h++)c[h]=1-s+s*2*Ps(h%l*o/n,Math.floor(h/l)*o/n,4);for(let h=0;h<t;h++)for(let u=0;u<e;u++){let d=c[(h/o|0)*l+(u/o|0)]+(Math.random()-.5)*.08,f=(h*e+u)*4;r[f]*=d,r[f+1]*=d,r[f+2]*=d}i.putImageData(a,0,0)};var k_={atelier:{x0:-4,x1:4,z0:.3,z1:7,alto:3.5},galeria:{x0:-2.6,x1:2.6,z0:-32,z1:0,alto:5.2},biblioteca:{x0:3,x1:10.6,z0:-9.8,z1:-2,alto:4.2},corredor:{x0:7,x1:9,z0:-17.8,z1:-10.2,alto:2.7},musica:{x0:3,x1:10.6,z0:-28,z1:-18.2,alto:4.4},jantar:{x0:11,x1:19,z0:-12,z1:-2,alto:4},quarto:{x0:11,x1:19,z0:-22,z1:-12.4,alto:3.5},espelhos:{x0:11,x1:19,z0:-32,z1:-22.4,alto:4.2},estufa:{x0:19.4,x1:29,z0:-12,z1:-2,alto:4.6},rouparia:{x0:19.4,x1:29,z0:-22,z1:-12.4,alto:3.2},arquivo:{x0:19.4,x1:29,z0:-32,z1:-22.4,alto:3.6}},G_=[{x0:-.8,x1:.8,z0:0,z1:.3,eixo:"z",alto:2.4},{x0:2.6,x1:3,z0:-6.7,z1:-5.3,eixo:"x",alto:2.5},{x0:2.6,x1:3,z0:-22.7,z1:-21.3,eixo:"x",alto:2.5},{x0:7.3,x1:8.7,z0:-10.2,z1:-9.8,eixo:"z",alto:2.4},{x0:7.3,x1:8.7,z0:-18.2,z1:-17.8,eixo:"z",alto:2.4},{x0:10.6,x1:11,z0:-6.7,z1:-5.4,eixo:"x",alto:2.4},{x0:10.6,x1:11,z0:-24.7,z1:-23.3,eixo:"x",alto:2.4},{x0:14,x1:15.4,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:14,x1:15.4,z0:-22.4,z1:-22,eixo:"z",alto:2.4},{x0:19,x1:19.4,z0:-6.3,z1:-4.9,eixo:"x",alto:2.4},{x0:23.5,x1:24.9,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:23.5,x1:24.9,z0:-22.4,z1:-22,eixo:"z",alto:2.4},{x0:19,x1:19.4,z0:-27.9,z1:-26.5,eixo:"x",alto:2.4}],is=[],lt=(i,e,t,n,s=!0)=>is.push({x0:i,x1:e,z0:t,z1:n,alto:s}),V_=[{id:"quarto",chave:"bronze",x:14.7,z:-12.2,x0:14,x1:15.4,z0:-12.35,z1:-12.05,eixo:"z"},{id:"espelhosN",chave:"prata",x:14.7,z:-22.2,x0:14,x1:15.4,z0:-22.35,z1:-22.05,eixo:"z"},{id:"espelhosO",chave:"prata",x:10.8,z:-24,x0:10.65,x1:10.95,z0:-24.7,z1:-23.3,eixo:"x"},{id:"espelhosE",chave:"prata",x:19.2,z:-27.2,x0:19.05,x1:19.35,z0:-27.9,z1:-26.5,eixo:"x"},{id:"arquivo",chave:"ferro",x:24.2,z:-22.2,x0:23.5,x1:24.9,z0:-22.35,z1:-22.05,eixo:"z"}],vr={salas:k_,portas:G_,trancadas:V_,limites:[-4.2,-32.4,97,113]},Qt=vr.salas,Ai=vr.portas,gi=vr.trancadas,[ih,sh,Kt,Ls]=vr.limites,ah=i=>{Qt=i.salas,Ai=i.portas,gi=i.trancadas??[],[ih,sh,Kt,Ls]=i.limites,is.length=0},zo=i=>{i.bloco={x0:i.x0,x1:i.x1,z0:i.z0,z1:i.z1,alto:!0},is.push(i.bloco)},rh=i=>{let e=is.indexOf(i.bloco);e>=0&&is.splice(e,1)},Tn=(i,e)=>Object.keys(Qt).find(t=>{let n=Qt[t];return i>=n.x0&&i<=n.x1&&e>=n.z0&&e<=n.z1})??null,Vp=(i,e,t)=>{for(let n in Qt){let s=Qt[n];if(i>=s.x0+t&&i<=s.x1-t&&e>=s.z0+t&&e<=s.z1-t)return!0}for(let n of Ai){let s=t+.02;if(n.eixo==="z"?i>=n.x0+t&&i<=n.x1-t&&e>=n.z0-s&&e<=n.z1+s:e>=n.z0+t&&e<=n.z1-t&&i>=n.x0-s&&i<=n.x1+s)return!0}return!1},ai=(i,e,t)=>{if(!Vp(i,e,t))return!1;for(let n of is)if(i>n.x0-t&&i<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!1;return!0},ss=(i,e,t,n)=>{let s=Math.hypot(t-i,n-e),a=Math.ceil(s/.08);for(let r=1;r<a;r++){let o=i+(t-i)*r/a,l=e+(n-e)*r/a;if(!Vp(o,l,0))return!1;for(let c of is)if(c.alto&&o>c.x0&&o<c.x1&&l>c.z0&&l<c.z1)return!1}return!0},Is=.35,xr=class{static get NX(){return Kt}constructor(e,t=()=>!0){this.ok=new Uint8Array(Kt*Ls),this.d=new Uint16Array(Kt*Ls),this.fila=new Int32Array(Kt*Ls),this.raio=e,this.pode=t,this.refazer()}refazer(){let{raio:e,pode:t}=this;for(let n=0;n<Ls;n++)for(let s=0;s<Kt;s++){let[a,r]=this.centro(s,n);this.ok[n*Kt+s]=ai(a,r,e)&&t(a,r)?1:0}}centro(e,t){return[ih+(e+.5)*Is,sh+(t+.5)*Is]}celula(e,t){let n=Math.floor((e-ih)/Is),s=Math.floor((t-sh)/Is),a=-1,r=1e9;for(let o=0;o<=4&&a<0;o++)for(let l=s-o;l<=s+o;l++)for(let c=n-o;c<=n+o;c++){if(c<0||l<0||c>=Kt||l>=Ls||!this.ok[l*Kt+c])continue;let[h,u]=this.centro(c,l),d=Math.hypot(h-e,u-t);d<r&&(r=d,a=l*Kt+c)}return a}apontar(e,t){this.d.fill(65535);let n=this.celula(e,t);if(n<0)return;let s=0,a=0;for(this.fila[a++]=n,this.d[n]=0;s<a;){let r=this.fila[s++],o=r%Kt,l=this.d[r]+1;for(let c of[o>0?r-1:-1,o<Kt-1?r+1:-1,r-Kt,r+Kt])c>=0&&c<Kt*Ls&&this.ok[c]&&this.d[c]===65535&&(this.d[c]=l,this.fila[a++]=c)}}seguinte(e,t){let n=this.celula(e,t);if(n<0)return null;let s=n,a=n%Kt,r=n/Kt|0;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=a+l,h=r+o;if(c<0||h<0||c>=Kt||h>=Ls)continue;let u=h*Kt+c;!this.ok[u]||l&&o&&(!this.ok[r*Kt+c]||!this.ok[h*Kt+a])||this.d[u]<this.d[s]&&(s=u)}return this.centro(s%Kt,s/Kt|0)}sitio(e,t,n){let s=[];for(let a=0;a<Kt*Ls;a++)if(this.ok[a]&&this.d[a]!==65535&&this.d[a]*Is>=e&&this.d[a]*Is<=t){let r=this.centro(a%Kt,a/Kt|0);n(...r)&&s.push(r)}return s.length?s[Math.floor(Math.random()*s.length)]:null}livreAqui(e,t){let n=Math.floor((e-ih)/Is),s=Math.floor((t-sh)/Is);return!!this.ok[s*Kt+n]}distancia(e,t){let n=this.celula(e,t);return n<0?1/0:this.d[n]*Is}};var Bn=(i,e,t={})=>{let n=Do(i);t.espelhar&&(n.wrapS=n.wrapT=Xa),delete t.espelhar;let s=new Jt({map:n,bumpMap:n,bumpScale:2,roughness:.85,shadowSide:hn,...t});return s.userData.metros=e,s},zn=(i,e={})=>{let t=new Jt({color:i,roughness:.6,...e});return t.userData.metros=1,t},oh=()=>{_n(97);let i=bt(512,512,l=>{l.fillStyle="#a39d90",l.fillRect(0,0,512,512);for(let c=0;c<9;c++){l.strokeStyle="rgba(50,44,36,.5)",l.lineWidth=F(.6,1.8);let h=F(512),u=F(512);l.beginPath(),l.moveTo(h,u);for(let d=0;d<9;d++)l.lineTo(h+=F(-26,26),u+=F(4,34));l.stroke()}Dn(l,512,512,130,.42)}),e=(l,c)=>bt(512,512,h=>{for(let u=0;u<8;u++){h.fillStyle=`hsl(${l} 32% ${F(c,c+6)}%)`,h.fillRect(u*64,0,62,512),h.globalAlpha=.35;for(let d=0;d<26;d++){h.strokeStyle=F()<.5?"#000":"#8a6238",h.lineWidth=F(.4,1.4);let f=u*64+F(62);h.beginPath(),h.moveTo(f,0),h.bezierCurveTo(f+F(-6,6),170,f+F(-6,6),340,f,512),h.stroke()}h.globalAlpha=1}Dn(h,512,512,60,.35)}),t=bt(512,512,l=>{l.fillStyle="#a89f8d",l.fillRect(0,0,512,512),Dn(l,512,512,60,.28)}),n=bt(1024,1024,l=>{for(let c=0;c<4;c++)for(let h=0;h<4;h++){let u=(c+h)%2;l.fillStyle=u?"#121318":"#bdb7a9",l.fillRect(c*256,h*256,256,256),l.save(),l.beginPath(),l.rect(c*256,h*256,256,256),l.clip();for(let d=0;d<7;d++){l.strokeStyle=u?"rgba(190,190,205,.16)":"rgba(70,64,60,.2)",l.lineWidth=F(.5,3);let f=c*256+F(256),p=h*256+F(256);l.beginPath(),l.moveTo(f,p);for(let _=0;_<6;_++)l.lineTo(f+=F(-50,50),p+=F(-50,50));l.stroke()}l.restore(),l.strokeStyle="#26241f",l.lineWidth=3,l.strokeRect(c*256,h*256,256,256)}Dn(l,1024,1024,90,.35)}),s=bt(1024,512,l=>{l.fillStyle="#0a0705",l.fillRect(0,0,1024,512);for(let c=0;c<2;c++){let h=4;for(;h<1016;){let u=F(16,46),d=F(165,226),f=c*256+240-d;if(F()<.05){h+=u;continue}l.fillStyle=`hsl(${[14,28,4,40,130,210][F(6)|0]} ${F(18,38)}% ${F(11,25)}%)`,l.fillRect(h,f,u-2,d),l.fillStyle="rgba(200,160,80,.55)";for(let p of[.14,.2,.8])l.fillRect(h+2,f+d*p,u-6,2.5);h+=u}l.fillStyle="#2a1a0f",l.fillRect(0,c*256+240,1024,16)}Dn(l,1024,512,40,.4)}),a=bt(512,512,l=>{for(let c=0;c<4;c++)for(let h=0;h<4;h++){let u=c*128,d=h*128;l.fillStyle=`hsl(210 14% ${F(80,89)}%)`,l.fillRect(u,d,128,128),l.strokeStyle="#1b3f91",l.lineWidth=7;for(let[f,p,_]of[[0,0,0],[128,0,1],[128,128,2],[0,128,3]])for(let g of[26,48])l.beginPath(),l.arc(u+f,d+p,g,_*Math.PI/2,(_+1)*Math.PI/2),l.stroke();l.fillStyle="#c99a2e",l.beginPath(),l.moveTo(u+64,d+46),l.lineTo(u+82,d+64),l.lineTo(u+64,d+82),l.lineTo(u+46,d+64),l.fill(),F()<.12&&(l.fillStyle="#8d8069",l.fillRect(u,d,128,128)),l.strokeStyle="rgba(50,50,60,.7)",l.lineWidth=3,l.strokeRect(u,d,128,128)}Dn(l,512,512,60,.3)}),r=bt(512,512,l=>{l.fillStyle="#5d6b5c",l.fillRect(0,0,512,512);for(let c=0;c<8;c++){l.fillStyle="rgba(20,28,22,.35)",l.fillRect(c*64,0,26,512);for(let h=0;h<8;h++)l.fillStyle="rgba(190,180,140,.4)",l.beginPath(),l.ellipse(c*64+45,h*64+32,6,12,.5,0,7),l.fill()}Dn(l,512,512,90,.7)}),o=bt(256,256,l=>{l.fillStyle="#b9b4a6",l.fillRect(0,0,256,256),Dn(l,256,256,40,.4)});return{gesso:Bn(i,3.4,{espelhar:!0}),madeira:Bn(e(24,13),1.3,{roughness:.6}),soalho:Bn(e(28,24),1.7,{roughness:.5}),movel:Bn(e(18,16),.8,{roughness:.42}),pedra:Bn(t,1.6,{roughness:.75,espelhar:!0}),xadrez:Bn(n,2.6,{roughness:.32,bumpScale:.5}),livros:Bn(s,1,{roughness:.8}),padrao:Bn(a,.6,{roughness:.3,bumpScale:.6}),parede:Bn(r,1.4,{roughness:1}),pano:Bn(o,.8,{roughness:1,side:hn}),ouro:zn("#a07a35",{metalness:.85,roughness:.38}),vidro:zn("#0b0f14",{roughness:.12,metalness:.6}),loica:zn("#d9dad2",{roughness:.25}),vermelho:zn("#4a0d0d",{roughness:.9}),preto:zn("#070606",{roughness:.9}),ferro:zn("#25252a",{metalness:.7,roughness:.5}),barro:zn("#8a5136",{roughness:.95}),papel:zn("#d8cba8",{roughness:.95,emissive:"#3a3222",emissiveIntensity:.55}),cera:zn("#efe3c4",{emissive:"#7a4a18",emissiveIntensity:.55}),tela:zn("#14100c",{roughness:.55}),ramo:zn("#2a2b1c",{roughness:.95})}},Wp=()=>{_n(211);let i=bt(512,512,r=>{r.fillStyle="#2b2622",r.fillRect(0,0,512,512);for(let o=0;o<16;o++)for(let l=-1;l<8;l++)r.fillStyle=`hsl(${F(8,22)} ${F(16,34)}% ${F(15,27)}%)`,r.fillRect(l*64+o%2*32+2,o*32+2,60,28);Dn(r,512,512,80,.6)}),e=bt(1024,1024,r=>{r.fillStyle="#15151a",r.fillRect(0,0,1024,1024);for(let o=0;o<6;o++){let l=-F(120);for(;l<1024;){let c=F(130,250);r.fillStyle=`hsl(${F(200,235)} 6% ${F(22,34)}%)`,r.fillRect(l+3,o*171+3,c-6,165),l+=c}}for(let o=0;o<14;o++){r.strokeStyle="rgba(8,8,10,.8)",r.lineWidth=F(1,3);let l=F(1024),c=F(1024);r.beginPath(),r.moveTo(l,c);for(let h=0;h<7;h++)r.lineTo(l+=F(-40,40),c+=F(-40,40));r.stroke()}Dn(r,1024,1024,110,.6)}),t=bt(1024,1024,r=>{r.fillStyle="#23261a",r.fillRect(0,0,1024,1024);for(let o=0;o<9e3;o++){r.strokeStyle=`hsl(${F(50,95)} ${F(12,32)}% ${F(8,25)}%)`,r.lineWidth=F(.8,2.4);let l=F(1024),c=F(1024);r.beginPath(),r.moveTo(l,c),r.lineTo(l+F(-7,7),c-F(4,16)),r.stroke()}for(let o=0;o<260;o++)r.fillStyle=`hsl(${F(18,38)} 34% ${F(12,24)}%)`,r.beginPath(),r.ellipse(F(1024),F(1024),F(3,8),F(2,5),F(3),0,7),r.fill();Dn(r,1024,1024,150,.8)}),n=bt(512,512,r=>{r.fillStyle="#4c4840",r.fillRect(0,0,512,512);for(let o=0;o<5200;o++)r.fillStyle=`hsl(36 ${F(4,14)}% ${F(18,46)}%)`,r.beginPath(),r.ellipse(F(512),F(512),F(1,4),F(1,3),F(3),0,7),r.fill();Dn(r,512,512,90,.5)}),s=bt(512,512,r=>{r.fillStyle="#070a06",r.fillRect(0,0,512,512);for(let o=0;o<6500;o++)r.fillStyle=`hsl(${F(80,125)} ${F(16,34)}% ${F(5,21)}%)`,r.beginPath(),r.ellipse(F(512),F(512),F(2,6),F(1.5,4),F(3),0,7),r.fill()}),a=bt(512,512,r=>{r.fillStyle="#8b8b86",r.fillRect(0,0,512,512);for(let o=0;o<1500;o++)r.fillStyle=F()<.6?"rgba(52,62,40,.16)":"rgba(205,205,196,.14)",r.beginPath(),r.arc(F(512),F(512),F(1,7),0,7),r.fill();for(let o=0;o<26;o++){let l=F(512),c=F(80,400),h=r.createLinearGradient(0,0,0,c);h.addColorStop(0,"rgba(20,24,18,.35)"),h.addColorStop(1,"rgba(20,24,18,0)"),r.fillStyle=h,r.fillRect(l,0,F(4,26),c)}Dn(r,512,512,90,.4)});return{tijolo:Bn(i,1.5,{roughness:.92,bumpScale:4}),laje:Bn(e,3.4,{roughness:.34,bumpScale:2}),terra:Bn(t,3,{roughness:1,bumpScale:5}),saibro:Bn(n,1.6,{roughness:1,bumpScale:4}),buxo:Bn(s,1.3,{roughness:1,bumpScale:9}),lapide:Bn(a,1.2,{roughness:.85,bumpScale:3}),cobre:zn("#8a4a26",{metalness:.8,roughness:.36}),agua:zn("#020406",{roughness:.04,metalness:.5}),carvao:zn("#08080a",{roughness:.75}),brasa:zn("#1a0500",{emissive:"#ff4a10",emissiveIntensity:2.4}),garrafa:zn("#0f1f14",{roughness:.12}),osso:zn("#a99c80",{roughness:.8})}};function lh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,l=new $t;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in a){let u=qp(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][d]);let p=qp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function qp(i){let e,t,n,s=-1,a=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?$n:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let r=new e(a),o=new Xt(r,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var W_=new Float64Array(1),$2=new Int32Array(W_.buffer);var Uo=new k;function Ri(i,e,t,n,s,a){let r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;Uo.copy(e),Uo[n]=0,Uo.normalize();let c=.5*r/(r+o),h=1-Uo.angleTo(i)/l;return Math.sign(Uo[t])===1?h*c:o/(r+o)+c+c*(1-h)}var ch=class i extends jt{constructor(e=1,t=1,n=1,s=2,a=.1){let r=s*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:a},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,h=new k(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new k,g=.5/r;for(let m=0,S=0;m<u.length;m+=3,S+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*a,u[m+1]=h.y*Math.sign(l.y)+c.y*a,u[m+2]=h.z*Math.sign(l.z)+c.z*a,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[S+0]=Ri(_,c,"z","y",a,n),f[S+1]=1-Ri(_,c,"y","z",a,t);break;case 1:_.set(-1,0,0),f[S+0]=1-Ri(_,c,"z","y",a,n),f[S+1]=1-Ri(_,c,"y","z",a,t);break;case 2:_.set(0,1,0),f[S+0]=1-Ri(_,c,"x","z",a,e),f[S+1]=Ri(_,c,"z","x",a,n);break;case 3:_.set(0,-1,0),f[S+0]=1-Ri(_,c,"x","z",a,e),f[S+1]=1-Ri(_,c,"z","x",a,n);break;case 4:_.set(0,0,1),f[S+0]=1-Ri(_,c,"x","y",a,e),f[S+1]=1-Ri(_,c,"y","x",a,t);break;case 5:_.set(0,0,-1),f[S+0]=Ri(_,c,"x","y",a,e),f[S+1]=1-Ri(_,c,"y","x",a,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var js=class{constructor(){this.lotes=new Map}por(e,t,n){let s=e+t.uuid;this.lotes.has(s)||this.lotes.set(s,{zona:e,mat:t,geos:[]}),this.lotes.get(s).geos.push(n.index?n.toNonIndexed():n)}caixa(e,t,n,s,a,r,o,l,c={}){let h=c.redondo?new ch(n,s,a,2,c.redondo):new jt(n,s,a),u=h.attributes.uv,d=t.userData.metros;if(!c.redondo){let f=[[a,s],[a,s],[n,a],[n,a],[n,s],[n,s]];for(let p=0;p<u.count;p++){let _=f[p/4|0];u.setXY(p,u.getX(p)*_[0]/d+r*.13,u.getY(p)*_[1]/d)}}c.rx&&h.rotateX(c.rx),c.rz&&h.rotateZ(c.rz),c.ry&&h.rotateY(c.ry),h.translate(r,o,l),this.por(e,t,h)}forma(e,t,n,s,a,r,o=0){o&&n.rotateY(o),n.translate(s,a,r),this.por(e,t,n)}fechar(e){let t={};for(let{zona:n,mat:s,geos:a}of this.lotes.values()){let r=new je(lh(a),s);r.castShadow=n!=="chao",r.receiveShadow=!0,(t[n]??=new Ht).add(r)}for(let n of Object.values(t))e.add(n);return t}},Ds=(i,e,t,n,s,a,r,o,l,c=[])=>{let u=[a,r,...c.flatMap(f=>[f.a0,f.a1])].sort((f,p)=>f-p),d=(f,p,_,g)=>{if(p-f<.001||g-_<.001)return;let m=(f+p)/2,S=p-f,C=g-_,R=s+l*.14/2;n==="x"?i.caixa(e,t,S,C,.14,m,_+C/2,R):i.caixa(e,t,.14,C,S,R,_+C/2,m)};for(let f=0;f<u.length-1;f++){let p=u[f],_=u[f+1],g=c.find(m=>m.a0<=p+.001&&m.a1>=_-.001);g?(d(p,_,0,g.y0),d(p,_,g.y1,o)):d(p,_,0,o)}},hh=(i,e)=>Ai.flatMap(t=>{let n=Qt[i],s=(a,r)=>Math.abs(a-r)<.45;return t.eixo==="z"&&(e==="n"||e==="s")&&t.x0>=n.x0&&t.x1<=n.x1&&s(e==="n"?n.z0:n.z1,(t.z0+t.z1)/2)?[{a0:t.x0,a1:t.x1,y0:0,y1:t.alto}]:t.eixo==="x"&&(e==="e"||e==="o")&&t.z0>=n.z0&&t.z1<=n.z1&&s(e==="o"?n.x0:n.x1,(t.x0+t.x1)/2)?[{a0:t.z0,a1:t.z1,y0:0,y1:t.alto}]:[]}),uh=(i,e,t)=>{let n=i.caixa.bind(i);for(let s in Qt){let a=Qt[s],r=t(s);if(!r)continue;let o=a.x1-a.x0,l=a.z1-a.z0,c=(a.x0+a.x1)/2,h=(a.z0+a.z1)/2;if(Ds(i,"casa",r.parede,"x",a.z0,a.x0-.14,a.x1+.14,a.alto,-1,hh(s,"n")),Ds(i,"casa",r.parede,"x",a.z1,a.x0-.14,a.x1+.14,a.alto,1,hh(s,"s")),Ds(i,"casa",r.parede,"z",a.x0,a.z0,a.z1,a.alto,-1,hh(s,"o")),Ds(i,"casa",r.parede,"z",a.x1,a.z0,a.z1,a.alto,1,hh(s,"e")),n("casa",r.teto,o+.3,.14,l+.3,c,a.alto+.07,h),n("chao",r.chao,o,.1,l,c,-.05,h),r.arcos)for(let u=a.z0+1.6;u<a.z1-.8;u+=3.1){let d=Math.min(1.3,o*.3,a.alto-2.2),f=new Ki;f.moveTo(-o/2,0),f.lineTo(o/2,0),f.lineTo(o/2,-d-.25),f.lineTo(o/2-.22,-d-.25),f.absellipse(0,-d-.25,o/2-.22,d,0,Math.PI,!1),f.lineTo(-o/2,-d-.25),f.closePath();let p=new bs(f,{depth:.34,bevelEnabled:!1,curveSegments:26}),_=p.attributes.uv;for(let g=0;g<_.count;g++)_.setXY(g,_.getX(g)/1.6,_.getY(g)/1.6);p.translate(0,0,-.17),i.forma("casa",r.arcos,p,c,a.alto,u)}}for(let s of Ai){let a=s.x1-s.x0,r=s.z1-s.z0,o=(s.x0+s.x1)/2,l=(s.z0+s.z1)/2,c=s.eixo==="z";n("chao",e.pedra,a+(c?0:.02),.1,r+(c?.02:0),o,-.047,l);for(let h of[-1,1])c?n("casa",e.pedra,.2,s.alto+.16,r+.16,o+h*(a/2+.09),s.alto/2+.08,l):n("casa",e.pedra,a+.16,s.alto+.16,.2,o,s.alto/2+.08,l+h*(r/2+.09));c?n("casa",e.pedra,a+.38,.24,r+.18,o,s.alto+.12,l):n("casa",e.pedra,a+.18,.24,r+.38,o,s.alto+.12,l)}},Fo=(i,e,t,n,s,a,r)=>{i.caixa("casa",e,s,.07,a,t,r-.035,n);for(let o of[-1,1])for(let l of[-1,1])i.caixa("casa",e,.1,r-.07,.1,t+o*(s/2-.09),(r-.07)/2,n+l*(a/2-.09));i.caixa("casa",e,s-.16,.12,a-.16,t,r-.13,n),lt(t-s/2,t+s/2,n-a/2,n+a/2,!1)},Zn=(i,e,t,n,s,a,r,o,l=18)=>i.forma("casa",e,new kt(n,t,s,l),a,r+s/2,o);var yn=["#0d2a6b","#1b3f91","#3d66b4","#7c9cd1","#b7c9e6"],Mn=2048,Wi=1024,q_=868,Hn=Mn/28,nn={colunas:4,linhas:5,peca:Hn*2,x:Hn*10,y:Hn*2.5},X_=(i,e)=>{let t=(s,a,r,o,l,c=26)=>{i.fillStyle=o;for(let h=0;h<c;h++){i.globalAlpha=l*F(.4,1);let u=F(6.28),d=r*Math.sqrt(F());i.beginPath(),i.ellipse(s+Math.cos(u)*d,a+Math.sin(u)*d*.7,F(r*.12,r*.34),F(r*.07,r*.2),F(3),0,7),i.fill()}i.globalAlpha=1};i.fillStyle="#eceee9",i.fillRect(0,0,Mn,Wi);for(let s=0;s<46;s++)t(F(150,Mn-150),F(140,390),F(40,110),yn[4],.18,8);for(let s=0;s<3;s++){i.fillStyle=yn[4-s],i.globalAlpha=.55,i.beginPath(),i.moveTo(130,Wi);for(let a=130;a<=Mn-130;a+=14)i.lineTo(a,470+s*90+230*(Ps(a/260+s*9+e*3,s,4)-.5));i.lineTo(Mn-130,Wi),i.fill()}i.globalAlpha=1;let n=e%2?360:1430;if(e%3){i.fillStyle=yn[3],i.fillRect(n,410,260,110),i.fillStyle=yn[2];for(let s=0;s<9;s++)i.fillRect(n+15+s*27,430,12,28),i.fillRect(n+15+s*27,475,12,28);i.beginPath(),i.moveTo(n-10,410),i.lineTo(n+130,352),i.lineTo(n+270,410),i.fill()}else i.fillStyle=yn[3],i.fillRect(n+90,330,70,200),i.beginPath(),i.moveTo(n+80,330),i.lineTo(n+125,260),i.lineTo(n+170,330),i.fill();for(let s of[240,1800,e%2?1500:560]){i.strokeStyle=yn[0];for(let a=0;a<9;a++)i.lineWidth=F(5,20),i.globalAlpha=.7,i.beginPath(),i.moveTo(s+F(-14,14),850),i.quadraticCurveTo(s+F(-40,40),560,s+F(-110,110),F(220,400)),i.stroke();i.globalAlpha=1;for(let a=0;a<30;a++)t(s+F(-160,160),F(170,450),F(30,75),yn[F(4)|0],.42,14)}for(let s=0;s<700;s++){i.strokeStyle=yn[F(3)|0],i.globalAlpha=.4,i.lineWidth=F(1,4);let a=F(140,Mn-140),r=F(740,885);i.beginPath(),i.moveTo(a,r),i.lineTo(a+F(-9,9),r-F(8,34)),i.stroke()}i.globalAlpha=1},Y_=i=>{i.fillStyle="#dfe6ee",i.fillRect(0,0,Mn,128),i.fillRect(0,Wi-128,Mn,128),i.fillRect(0,0,128,Wi),i.fillRect(Mn-128,0,128,Wi);let e=(t,n,s)=>{for(let a=0;a<3;a++){i.strokeStyle=yn[a],i.lineWidth=13-a*4,i.beginPath();for(let r=0;r<9;r+=.15){let o=42*(1-r/10)-a*4;i.lineTo(t+s*Math.cos(r)*o,n+Math.sin(r)*o)}i.stroke()}for(let a=0;a<5;a++)i.fillStyle=yn[1],i.globalAlpha=.5,i.beginPath(),i.ellipse(t+62+F(-10,10),n+F(-16,16),F(4,9),F(3,6),F(3),0,7),i.fill(),i.globalAlpha=1};for(let t=64;t<Mn;t+=128)for(let n of[64,Wi-64])e(t,n,(t/128|0)%2?1:-1);for(let t=192;t<Wi-128;t+=128)for(let n of[64,Mn-64])e(n,t,(t/128|0)%2?1:-1);i.strokeStyle=yn[0],i.lineWidth=8,i.strokeRect(122,122,Mn-244,Wi-244),i.lineWidth=5,i.strokeRect(6,6,Mn-12,Wi-12)},$_=(i,e)=>t=>{let n=new Path2D;n.moveTo(i(t[0][0]),e(t[0][1]));for(let s=1;s<t.length;s++){let a=t[s],r=t[s+1]||a;n.quadraticCurveTo(i(a[0]),e(a[1]),i((a[0]+r[0])/2),e((a[1]+r[1])/2))}return n.closePath(),n},dh=[[[-6,190],[-34,190],[-30,95],[-22,20],[-48,4],[-46,0],[-8,0],[-10,90],[-4,190]],[[4,190],[34,190],[32,95],[26,20],[50,4],[46,0],[10,0],[10,90],[4,190]],[[-20,410],[-58,396],[-52,300],[-46,260],[-88,120],[-60,112],[0,150],[60,112],[90,120],[46,260],[52,300],[58,396],[20,410]],[[42,398],[68,388],[92,300],[126,264],[120,246],[78,276],[46,330]],[[-42,398],[-68,380],[-78,290],[-50,240],[-40,262],[-54,300],[-44,350]],[[-26,470],[-34,430],[-24,408],[24,408],[34,430],[26,470]]],Z_=[[-74,474],[-30,484],[-26,516],[0,524],[26,516],[30,484],[74,474],[40,464],[-40,464]],j_=[[[-26,258],[-96,226],[-150,150],[-164,40],[-172,0],[172,0],[164,40],[150,150],[96,226],[26,258]],[[-18,408],[-50,392],[-44,330],[-24,256],[24,256],[44,330],[50,392],[18,408]],[[42,394],[66,384],[92,306],[126,268],[120,250],[78,274],[44,330]],[[-42,394],[-62,376],[-74,312],[-88,262],[-52,238],[-20,246],[-44,276],[-50,330]]],J_=[[-30,462],[-36,430],[-22,404],[22,404],[36,430],[30,462],[34,520],[18,556],[-18,556],[-34,520]],K_=[[-34,470],[-40,430],[-24,408],[24,408],[40,430],[34,470],[18,494],[-18,494]],Q_=[[[-18,408],[-56,392],[-62,200],[-84,0],[84,0],[62,200],[56,392],[18,408]],dh[3],dh[4],dh[5]],ey={bengala:[[[118,300],[126,300],[124,0],[118,0]]],bordao:[[[116,420],[126,420],[128,0],[118,0]]],gaiola:[[[88,236],[160,236],[166,130],[82,130]],[[104,236],[124,268],[144,236]]],jarro:[[[104,250],[142,250],[134,222],[156,180],[138,130],[108,130],[90,180],[112,222]]],rosa:[[[118,200],[124,200],[126,300],[120,300]],[[104,312],[112,336],[130,340],[146,324],[138,302],[118,298]]],livro:[[[84,300],[146,306],[150,232],[88,226]]],leque:[[[118,252],[52,318],[74,356],[122,372],[170,356],[192,318],[126,252]]],boneca:[[[108,250],[136,250],[150,180],[94,180]],[[112,276],[132,276],[134,252],[110,252]]],alaude:[[[40,220],[90,200],[112,240],[84,290],[44,280]],[[98,256],[176,330],[184,320],[108,240]]],espingarda:[[[112,60],[126,60],[134,440],[126,440]]],colher:[[[118,240],[126,240],[130,360],[122,360]],[[112,356],[110,392],[126,404],[142,392],[140,356]]],pincel:[[[118,240],[124,240],[152,330],[146,332]],[[144,328],[154,326],[164,364],[150,350]]]},cd=[null,{nome:"Fern\xE3o",m:1,objeto:"bengala",texto:"O fidalgo da bengala. O verniz do rosto est\xE1 gasto, como se muita gente lhe tivesse tocado."},{nome:"D. Constan\xE7a",objeto:"gaiola",texto:"Uma senhora com uma gaiola na m\xE3o. A gaiola est\xE1 vazia."},{nome:"Joaquina",criada:1,objeto:"jarro",texto:"A criada do jarro. Est\xE1 virada para a porta, n\xE3o para quem a pintou."},{nome:"Baltasar",m:1,venda:1,objeto:"bordao",texto:"Um homem vendado, com um bord\xE3o. Tem a cabe\xE7a inclinada. Est\xE1 a ouvir."},{nome:"D. Mariana",objeto:"rosa",texto:"Uma senhora com uma rosa. As p\xE9talas do ch\xE3o foram pintadas depois."},{nome:"Padre In\xE1cio",padre:1,objeto:"livro",texto:"Um padre com o livro fechado. Tem o dedo a marcar uma p\xE1gina."},{nome:"D. Leonor",objeto:"leque",texto:"Uma senhora com um leque aberto. \xC9 a \xFAnica que olha a direito para ti."},{nome:"Rosa",crianca:1,objeto:"boneca",texto:"Uma crian\xE7a com uma boneca. A boneca tem a cara mais acabada do que ela."},{nome:"Lu\xEDs",m:1,objeto:"alaude",texto:"Um m\xFAsico com um ala\xFAde. Faltam-lhe as cordas."},{nome:"Tom\xE9",m:1,objeto:"espingarda",texto:"Um ca\xE7ador. N\xE3o h\xE1 ca\xE7a nenhuma no painel."},{nome:"Benta",criada:1,objeto:"colher",texto:"Uma cozinheira com uma colher de pau. Tem a boca aberta."},{nome:"Gaspar Teles",m:1,objeto:"pincel",texto:"O mestre pintor, com o pincel na m\xE3o. A assinatura continua para fora do azulejo."}],ty=i=>{let e=i.padre?Q_:i.m?dh:j_,t=i.padre?[]:i.m?[Z_]:[i.criada||i.crianca?K_:J_];return[...e,...t,...ey[i.objeto]]},ny=(i,e,t)=>{let n=e.crianca?.92:1.26,s=Mn/2,a=c=>s+c*n,r=c=>q_-c*n,o=$_(a,r),l=ty(e).map(o);if(t){i.save(),i.fillStyle="#f6f5ec",i.shadowColor="#fff",i.shadowBlur=14;for(let c of l)i.fill(c);i.beginPath(),i.ellipse(a(0),r(438),22*n,30*n,0,0,7),i.fill(),i.restore(),i.save(),i.globalAlpha=.55,i.strokeStyle=yn[1],i.lineWidth=5,i.setLineDash([46,16,14,12]);for(let c of l.slice(0,e.m?5:2))i.stroke(c);i.restore();return}for(let c of l){i.fillStyle="#d3deeb",i.fill(c),i.save(),i.clip(c);for(let h=0;h<40;h++){i.strokeStyle=yn[F(4)|0],i.globalAlpha=F(.2,.6),i.lineWidth=F(3,14)*n;let u=F(-1,1),d=F(0,500);i.beginPath(),i.moveTo(a(u*40),r(d+130)),i.quadraticCurveTo(a(u*70+F(-14,14)),r(d+50),a(u*(e.m?90:150)),r(d-60)),i.stroke()}i.globalAlpha=.45,i.fillStyle=yn[0],i.fillRect(a(-200),r(570),186*n,600*n),i.restore(),i.globalAlpha=.9,i.strokeStyle=yn[0],i.lineWidth=F(2.4,4.2)*n,i.stroke(c)}if(i.globalAlpha=1,i.fillStyle="#f0f3f4",i.beginPath(),i.ellipse(a(1),r(440),20*n,28*n,0,0,7),i.fill(),i.strokeStyle=yn[1],i.lineWidth=2.5,i.stroke(),i.fillStyle=yn[0],i.strokeStyle=yn[0],e.venda)i.fillRect(a(-20),r(454),42*n,13*n);else for(let c of[-1,1])i.beginPath(),i.ellipse(a(c*8+1),r(446),4.4*n,2.8*n,0,0,7),i.fill(),i.lineWidth=2,i.beginPath(),i.moveTo(a(c*13+1),r(455)),i.lineTo(a(c*4+1),r(454)),i.stroke();if(i.lineWidth=2.4,i.beginPath(),i.moveTo(a(1),r(446)),i.lineTo(a(5),r(434)),i.lineTo(a(0),r(432)),i.stroke(),i.fillRect(a(-5),r(424),11*n,3*n),e.objeto==="leque"){i.lineWidth=3;for(let c=0;c<9;c++){let h=.55+c/8*2.04;i.beginPath(),i.moveTo(a(122),r(254)),i.lineTo(a(122+Math.cos(h)*96),r(254+Math.sin(h)*112)),i.stroke()}}if(e.objeto==="gaiola"){i.lineWidth=3;for(let c=1;c<7;c++)i.beginPath(),i.moveTo(a(88+c*11),r(234)),i.lineTo(a(84+c*12),r(132)),i.stroke()}},iy=i=>{for(let e=0;e<28;e++)for(let t=0;t<14;t++){let n=e*Hn,s=t*Hn;i.fillStyle=`rgba(${F()<.5?"20,30,60":"255,250,225"},${F(.09)})`,i.fillRect(n,s,Hn,Hn),F()<.045&&(i.strokeStyle="#3a3a44",i.lineWidth=1.8,i.beginPath(),i.moveTo(n+F(Hn),s),i.lineTo(n+F(Hn),s+Hn/2),i.lineTo(n+F(Hn),s+Hn),i.stroke())}i.strokeStyle="rgba(60,60,70,.55)",i.lineWidth=2.6,i.beginPath();for(let e=0;e<=28;e++)i.moveTo(e*Hn,0),i.lineTo(e*Hn,Wi);for(let e=0;e<=14;e++)i.moveTo(0,e*Hn),i.lineTo(Mn,e*Hn);i.stroke()},sy=(i,e,t,n)=>{i.save(),i.fillStyle="#7a6b54",i.fillRect(e,t,n,n),i.beginPath(),i.rect(e,t,n,n),i.clip();for(let s=0;s<40;s++)i.fillStyle=F()<.5?"rgba(40,30,20,.3)":"rgba(190,175,145,.3)",i.fillRect(e+F(n),t+F(n),F(3,16),F(2,7));i.strokeStyle="rgba(20,14,8,.8)",i.lineWidth=7,i.strokeRect(e,t,n,n),i.restore()},as=class{constructor(e,t=1280){this.n=e,this.figura=cd[e],this.buracos=new Set,this.vazio=!1,this.canvas=document.createElement("canvas"),this.canvas.width=t,this.canvas.height=t/2,this.desenhar()}inteira(e,t=!1){return bt(e,e/2,n=>{n.scale(e/Mn,e/Mn),n.lineCap="round",_n(1e3+this.n*77),X_(n,this.n),this.figura&&ny(n,this.figura,t),_n(500+this.n),Y_(n),iy(n)})}desenhar(){let e=this.canvas.getContext("2d"),t=this.canvas.width,n=this.vazio?"cv":"cc";this[n]??=this.inteira(t,this.vazio),e.setTransform(1,0,0,1,0,0),e.drawImage(this[n],0,0),e.scale(t/Mn,t/Mn),_n(33+this.n);for(let s of this.buracos)sy(e,nn.x+s%nn.colunas*nn.peca,nn.y+Math.floor(s/nn.colunas)*nn.peca,nn.peca);this.textura&&(this.textura.needsUpdate=!0)}peca(e,t=180){return this.grande??=this.inteira(Mn),bt(t,t,n=>n.drawImage(this.grande,nn.x+e%nn.colunas*nn.peca,nn.y+Math.floor(e/nn.colunas)*nn.peca,nn.peca,nn.peca,0,0,t,t))}};var zs=(i,e,t,n,s,a)=>Math.exp(-(((i-t)/s)**2+((e-n)/a)**2)),Xp=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},_r=({boca:i=0,buraco:e=0,oca:t=!1,lagrimas:n=0,malha:s=120}={})=>{let a=new cn(1,s,s),r=a.attributes.position,o=[];for(let l=0;l<r.count;l++){let c=r.getX(l),h=r.getY(l),u=r.getZ(l),d=1,f=0;if(u>0){let _=c,g=h,m=zs(Math.abs(c),h,.34,.1,.18,.16),S=zs(c,h,0,-.5-i*.12,.15+i*.17,.05+i*.3),C=zs(c,h,0,-.13,.09,.24),R=zs(Math.abs(c),h,.5,-.32,.17,.27),A=zs(Math.abs(c),h,.3,.32,.26,.08),M=zs(Math.abs(c),h,.1,-.27,.07,.05),x=zs(c,h,0,-.66-i*.34,.2,.07);if(u+=u*(-m*.5-S*(.1+i*.85)+C*.25-R*.24+A*.12+M*.07+x*.05),d=1-Math.min(.985,m*1.7+Xp(.24,.42,S)*Math.min(1,.55+i)+R*.35),f=Math.min(1,zs(c,h,0,-.55-i*.12,.27+i*.1,.16+i*.34)*1.1+zs(Math.abs(c),h,.34,.06,.26,.22)*.55),n)for(let P of[-.36,-.27,.3,.38])g<.08&&(d*=1-n*.9*Math.exp(-(((_-P-Math.sin(g*9+P*20)*.02)/.028)**2))*Xp(-.5-Math.abs(P),-.2,g));let y=!t&&!e?1:1+.32*(Ps(_*5+3,g*5,2)-.4)+.12*Math.sign(Math.sin(Math.atan2(g,_)*9)),U=t?Math.hypot(_/.62,(g+.12)/.78)/y:e?Math.hypot(_-.36,g-.2)/(e*y):9;U<1?(u=u*.15-.25,d=.012):U<1.1?d=1.25:U<1.45&&(f=Math.max(f,(1.45-U)*2.6))}let p=h<0?1+h*.42:1;c*=.72*p,h*=h<0?1.2+i*.22:1,u*=.9,r.setXYZ(l,c,h,u),o.push(d,d*(1-f*.68),d*(1-f*.72))}return a.setAttribute("color",new _t(o,3)),a.computeVertexNormals(),a},fh=()=>{_n(63);let i=bt(1024,1024,n=>{n.fillStyle="#c9cbc4",n.fillRect(0,0,1024,1024);for(let s=0;s<520;s++){n.strokeStyle=yn[F(4)|0],n.globalAlpha=F(.2,.6),n.lineWidth=F(2,13);let a=F(1024),r=F(1024);n.beginPath(),n.moveTo(a,r),n.quadraticCurveTo(a+F(-30,30),r+90,a+F(-16,16),r+F(80,260)),n.stroke()}n.globalAlpha=.9,n.strokeStyle="#07080d";for(let s=0;s<34;s++){let a=F(1024),r=F(1024),o=F(6.3);for(let l=0;l<12;l++)n.lineWidth=Math.max(.8,5-l*.4),n.beginPath(),n.moveTo(a,r),o+=F(-.7,.7),n.lineTo(a+=Math.cos(o)*26,r+=Math.sin(o)*26),n.stroke()}for(let s=0;s<40;s++){let a=F(1024),r=F(700),o=F(80,320),l=n.createLinearGradient(0,r,0,r+o);l.addColorStop(0,"rgba(4,6,16,.8)"),l.addColorStop(1,"rgba(4,6,16,0)"),n.fillStyle=l,n.fillRect(a,r,F(3,11),o)}for(let s=0;s<46;s++){let a=F(1024),r=F(1024),o=F(120,420),l=n.createLinearGradient(0,r,0,r+o);l.addColorStop(0,"rgba(58,6,6,.75)"),l.addColorStop(1,"rgba(40,4,4,0)"),n.fillStyle=l,n.fillRect(a,r,F(4,22),o)}n.globalAlpha=1,n.strokeStyle="#2f323c",n.lineWidth=3,n.beginPath();for(let s=0;s<=1024;s+=128)n.moveTo(s,0),n.lineTo(s,1024),n.moveTo(0,s),n.lineTo(1024,s);n.stroke(),Dn(n,1024,1024,150,.75)}),e=bt(1024,1024,n=>{n.fillStyle="#dcdcd4",n.fillRect(0,0,1024,1024),n.strokeStyle="#0a0b10";for(let s=0;s<46;s++){let a=F(1024),r=F(1024),o=F(6.3);for(let l=0;l<9;l++)n.lineWidth=F(.6,3),n.beginPath(),n.moveTo(a,r),o+=F(-.8,.8),n.lineTo(a+=Math.cos(o)*30,r+=Math.sin(o)*30),n.stroke()}Dn(n,1024,1024,120,.45)}),t=new bn({color:new Xe(2.2,2.1,1.8),fog:!1});return{pano:new Jt({map:Do(i),roughness:.3,side:hn,vertexColors:!0}),pele:new Jt({map:Do(e),roughness:.24,vertexColors:!0,side:hn}),cabelo:new Jt({color:"#11131a",roughness:.45}),dente:new Jt({vertexColors:!0,roughness:.3}),ferro:new Jt({color:"#3a2c1c",metalness:.8,roughness:.45}),ponto:t}},ay=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new Xt(n,3)),i},ry=i=>lh(i.map(e=>{let t=e.index?e.toNonIndexed():e;return t.attributes.color?t:ay(t,[1,1,1])})),Yp=(i,e,t,n)=>new pa(new Vs(i),e,t,n),hd=(i,e)=>new cn(i,14,12).translate(e.x,e.y,e.z),ph=i=>{_n(29);let e=new Ht;for(let t of[-1,1]){let n=[],s=Je(t*.27,-.07,-.34),a=Je(t*.5,-.42,-.12);n.push(Yp([a,Je(t*.43,-.24,-.24),s],14,.021,10),hd(.031,s));for(let o=0;o<5;o++){let l=-.35+o*.33,c=Math.cos(l),h=Math.sin(l),u=s.clone().add(Je(0,o*.012-.02,0)),d=u.clone().add(Je(-t*.035*c,.12*h+.045,-.02)),f=d.clone().add(Je(-t*.085*c,.035*h,.02)),p=f.clone().add(Je(-t*.075,-.012,.05));n.push(Yp([u,d,f],12,.0085,7),hd(.0125,d),hd(.0105,f),new kt(8e-4,.0078,f.distanceTo(p),7).applyQuaternion(new Nn().setFromUnitVectors(Je(0,1,0),p.clone().sub(f).normalize())).translate((f.x+p.x)/2,(f.y+p.y)/2,(f.z+p.z)/2))}let r=new je(ry(n),i.pele);r.userData.q=t,e.add(r)}return e};var ud=Je(-1,.56,.22).normalize(),$p=[[12.6,-25.4,0],[15.4,-24.6,0],[17.4,-25.8,1],[13.2,-27.6,1],[15.4,-27.2,0],[17.4,-28.4,1],[12.4,-29.8,0],[15,-29.6,1],[16.8,-30.6,0]],Zp=$p.flatMap(([i,e,t])=>[[i,e,t,1],[i,e,t,-1]]),yr={},jp=[1,5];{let i=1;for(let e=0;e<8;e++)for(let t of[-1,1]){if(t>0&&jp.includes(e))continue;let n=e===7?t<0?"tapado":"vazio":null;yr[n??i++]={lado:t,x:t*2.58,z:-2-4*e}}}var oy=(i,e,t,n,s,a)=>{let r=i.distanceTo(e),o=new kt(n,t,r,24,1,!0);o.translate(0,r/2,0);let l=new Zt({transparent:!0,depthWrite:!1,side:hn,blending:Yn,uniforms:{c:{value:new Xe(s)},o:{value:a},L:{value:r}},vertexShader:"varying vec3 n,v;varying float h;uniform float L;void main(){h=position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v;varying float h;uniform vec3 c;uniform float o;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.8);float a=e*pow(clamp(1.-h,0.,1.),1.1)*o*smoothstep(.3,1.6,length(v));gl_FragColor=vec4(c*a,a);}"}),c=new je(o,l);return c.position.copy(i),c.quaternion.setFromUnitVectors(Je(0,1,0),e.clone().sub(i).normalize()),c},ly=()=>new Promise(i=>setTimeout(i)),Jp=async(i,e,t,n)=>{_n(41);let s=new js,a=s.caixa.bind(s),r=(v,E)=>Ai.flatMap(b=>{let z=Qt[v],N=(G,L)=>Math.abs(G-L)<.45;return b.eixo==="z"&&(E==="n"||E==="s")&&b.x0>=z.x0&&b.x1<=z.x1&&N(E==="n"?z.z0:z.z1,(b.z0+b.z1)/2)?[{a0:b.x0,a1:b.x1,y0:0,y1:b.alto}]:b.eixo==="x"&&(E==="e"||E==="o")&&b.z0>=z.z0&&b.z1<=z.z1&&N(E==="o"?z.x0:z.x1,(b.x0+b.x1)/2)?[{a0:b.z0,a1:b.z1,y0:0,y1:b.alto}]:[]});for(let v in Qt){let E=Qt[v],b=v==="galeria"?"galeria":"casa",z=v==="corredor"?e.padrao:v==="quarto"||v==="jantar"||v==="arquivo"?e.parede:e.gesso,N=v==="galeria"?Array.from({length:8},(ie,ye)=>({a0:-2-4*ye-.7,a1:-2-4*ye+.7,y0:2.65,y1:4.75})):[];Ds(s,b,z,"x",E.z0,E.x0-.14,E.x1+.14,E.alto,-1,r(v,"n")),Ds(s,b,z,"x",E.z1,E.x0-.14,E.x1+.14,E.alto,1,r(v,"s")),Ds(s,b,z,"z",E.x0,E.z0,E.z1,E.alto,-1,[...r(v,"o"),...N]),Ds(s,b,z,"z",E.x1,E.z0,E.z1,E.alto,1,r(v,"e"));let G=E.x1-E.x0,L=E.z1-E.z0,$=(E.x0+E.x1)/2,Z=(E.z0+E.z1)/2;if(v==="estufa"){for(let ie=E.x0;ie<=E.x1+.1;ie+=1.2)a(b,e.ferro,.05,.1,L+.2,ie,E.alto+.05,Z);for(let ie=E.z0;ie<=E.z1+.1;ie+=1)a(b,e.ferro,G+.2,.08,.04,$,E.alto+.05,ie);a("chao",e.pedra,G,.1,L,$,-.05,Z);continue}if(a(b,v==="corredor"?e.gesso:e.madeira,G+.3,.14,L+.3,$,E.alto+.07,Z),v!=="galeria"&&a("chao",v==="corredor"?e.pedra:e.soalho,G,.1,L,$,-.05,Z),v!=="corredor")for(let ie=E.z0+1.3;ie<E.z1;ie+=2)a(b,e.madeira,G,.18,.2,$,E.alto-.09,ie);if(v!=="galeria"&&v!=="corredor")for(let[ie,ye,De,it]of[[G,.04,$,E.z0+.02],[.04,L,E.x1-.02,Z]])a("casa",e.madeira,ie,.16,ye,De,.08,it)}for(let v of Ai){let E=v.x1-v.x0,b=v.z1-v.z0,z=(v.x0+v.x1)/2,N=(v.z0+v.z1)/2;if(a("chao",e.pedra,E+(v.eixo==="x"?.02:0),.1,b+(v.eixo==="z"?.02:0),z,-.047,N),v.eixo==="z"){for(let G of[-1,1])a("casa",e.pedra,.16,v.alto+.16,b+.1,z+G*(E/2+.07),v.alto/2+.08,N);a("casa",e.pedra,E+.3,.2,b+.12,z,v.alto+.1,N)}else{for(let G of[-1,1])a("casa",e.pedra,E+.1,v.alto+.16,.16,z,v.alto/2+.08,N+G*(b/2+.07));a("casa",e.pedra,E+.12,.2,b+.3,z,v.alto+.1,N)}}for(let v=0;v<8;v++){let E=-2-4*v;for(let b of[-1,1])v&&a("galeria",e.pedra,.12,5.2,.3,b*2.56,2.6,E+2),!(b>0&&jp.includes(v))&&(a("galeria",e.pedra,.08,.28,3.7,b*2.57,.14,E),a("galeria",e.pedra,.1,.1,3.7,b*2.56,2.24,E));for(let b of[-.35,0,.35])a("galeria",e.madeira,.05,2.1,.045,-2.68,3.7,E+b);for(let b=1;b<4;b++)a("galeria",e.madeira,.05,.045,1.4,-2.68,2.65+b*.52,E);a("galeria",e.ouro,.07,1.7,1.3,2.57,3.6,E),a("galeria",e.tela,.08,1.46,1.06,2.56,3.6,E)}for(let[v,E,b]of[[-32,1,"galeria"],[7,-1,"casa"]]){a(b,e.pedra,2.3,3,.1,0,1.5,v+E*.03);for(let z of[-1,1]){a(b,e.movel,.86,2.6,.1,z*.45,1.3,v+E*.09);for(let N of[.7,1.85])a(b,e.madeira,.58,.8,.04,z*.45,N,v+E*.15)}s.forma(b,e.ouro,new cn(.05,14,10),.12,1.15,v+E*.2)}let o=new dn(3.7,2.5,90,12),l=o.attributes.position;for(let v=0;v<l.count;v++)l.setZ(v,.06+.035*Math.sin(l.getX(v)*9)+.02*Math.sin(l.getX(v)*23));o.computeVertexNormals();let c=new je(o,e.pano);c.position.set(-2.58,1.25,yr.tapado.z),c.rotation.y=Math.PI/2,c.receiveShadow=!0,i.add(c);let h=(v,E,b,z,N,G=e.movel)=>{a("casa",G,b,.06,z,v,N-.03,E);for(let L of[-1,1])for(let $ of[-1,1])a("casa",G,.08,N-.06,.08,v+L*(b/2-.08),(N-.06)/2,E+$*(z/2-.08));a("casa",G,b-.16,.1,z-.16,v,N-.12,E),lt(v-b/2,v+b/2,E-z/2,E+z/2,!1)};h(-1.9,3.4,1.8,.95,.86),h(3.35,4.2,.95,2.4,.86);for(let v=0;v<16;v++)a("casa",F()<.3?e.barro:e.padrao,.145,.016,.145,3.35+F(-.3,.3),.87+v%3*.017,4.2+F(-1,1),{ry:F(3)});let u=(v,E,b,z,N,G,L)=>s.forma("casa",v,new kt(b,E,z,20),N,G+z/2,L);for(let v=0;v<7;v++)u(v%2?e.barro:e.gesso,.05,.065,.13,-3.75,1.36,1.4+v*.36),u(e.barro,.07,.05,.2,-3.75,1.86,1.5+v*.42);for(let v of[1.33,1.83])a("casa",e.movel,.34,.04,3,-3.82,v,2.6);a("casa",e.movel,.7,1.95,1.5,3.62,.98,1.6),lt(3.2,4,.8,2.4),a("casa",e.movel,1,.5,2,-3.4,.25,5.6),a("casa",e.pano,.98,.16,1.96,-3.4,.56,5.6,{redondo:.07}),lt(-4,-2.85,4.5,6.7,!1);let d=(v,E,b,z)=>{let N=z>b;a("casa",e.movel,b,.1,z,v,.05,E),a("casa",e.movel,b,.08,z,v,2.96,E);for(let G=0;G<3;G++)a("casa",e.livros,N?b*.8:b-.08,.9,N?z-.08:z*.8,v,.55+G*.96,E);for(let G=1;G<3;G++)a("casa",e.movel,b,.05,z,v,.06+G*.96,E);for(let G of[-1,1])a("casa",e.movel,N?b:.06,3,N?.06:z,v+(N?0:G*b/2),1.5,E+(N?G*z/2:0));lt(v-b/2,v+b/2,E-z/2,E+z/2)};d(10.38,-3.75,.42,2.7),d(10.38,-8.35,.42,2.4),d(5.2,-2.22,3.4,.42),d(8.6,-2.22,2.6,.42),d(4.9,-9.58,3,.42),d(8.05,-5.7,.5,2.6),h(5.7,-6.1,2.1,1.05,.8),a("casa",e.movel,.5,.06,.5,5.6,.46,-7.1),a("casa",e.movel,.5,.65,.06,5.6,.8,-7.34),lt(5.35,5.85,-7.38,-6.85,!1);for(let[v,E,b]of[[8.72,-12,.5],[8.68,-12.55,.42],[7.3,-15.4,.55]])a("casa",e.madeira,b,b,b,v,b/2,E,{ry:F(.3)}),lt(v-b/2,v+b/2,E-b/2,E+b/2,!1);for(let v=0;v<6;v++)a("casa",e.ferro,.05,.05,.08,7.05,1.8,-11.4-v*.5),v%2&&a("casa",e.pano,.05,.9,.3,7.06,1.35,-11.4-v*.5,{redondo:.02});let f=new Ki([[0,0],[2.3,0],[2.2,.45],[1.2,.62],[.7,.95],[0,1]].map(v=>new ue(...v))),p=new bs(f,{depth:.24,bevelEnabled:!1});p.rotateX(-Math.PI/2),s.forma("casa",e.movel,p,6,.68,-24.6);for(let[v,E]of[[6.12,-24.72],[6.12,-25.45],[8.1,-24.75]])a("casa",e.movel,.08,.7,.08,v,.35,E);a("casa",e.cera,.18,.03,.84,5.9,.82,-25.1);for(let v=0;v<17;v++)a("casa",e.preto,.1,.03,.022,5.94,.845,-24.72-v*.046);lt(5.75,8.35,-25.65,-24.55,!1),a("casa",e.movel,.4,.5,.75,5.2,.25,-25.1),lt(5,5.4,-25.5,-24.7,!1);let _=(v,E,b,z)=>{let N=new pi(new ki([[z*1.35,0],[z*1.12,b*.3],[z,b*.62],[z*.9,b*.76],[z*.36,b*.86],[z*.34,b*.95],[.001,b]].map(L=>new ue(...L))).getPoints(40),64),G=N.attributes.position;for(let L=0;L<G.count;L++){let $=Math.atan2(G.getX(L),G.getZ(L)),Z=1+Math.max(0,1-G.getY(L)/b)*(.1*Math.sin($*7)+.05*Math.sin($*15+1));G.setX(L,G.getX(L)*Z),G.setZ(L,G.getZ(L)*Z*.86)}N.computeVertexNormals(),s.forma("casa",e.pano,N,v,0,E,F(3)),lt(v-z,v+z,E-z,E+z)};_(4,-27.2,1.1,.5),_(18.2,-11.2,1.2,.55),a("casa",e.ouro,1.5,2.3,.08,6.4,1.6,-27.95),a("casa",e.preto,1.3,2.1,.1,6.4,1.6,-27.94);for(let[v,E,b]of[[4.2,-19.2,.3],[5.2,-19,-.2],[6.2,-19.3,.5]]){a("casa",e.movel,.46,.06,.46,v,.46,E,{ry:b}),a("casa",e.movel,.46,.6,.05,v,.78,E+.2);for(let z of[-1,1])for(let N of[-1,1])a("casa",e.movel,.05,.44,.05,v+z*.18,.22,E+N*.18);lt(v-.25,v+.25,E-.25,E+.27,!1)}h(15,-6.6,1.35,5.4,.78);let g=(v,E,b)=>{let z=(L,$)=>[v+L*Math.cos(b)+$*Math.sin(b),E-L*Math.sin(b)+$*Math.cos(b)];a("casa",e.movel,.44,.05,.44,v,.46,E,{ry:b});let[N,G]=z(0,.2);a("casa",e.movel,.44,.72,.05,N,.84,G,{ry:b});for(let L of[-1,1])for(let $ of[-1,1]){let[Z,ie]=z(L*.18,$*.18);a("casa",e.movel,.045,.45,.045,Z,.22,ie)}lt(v-.22,v+.22,E-.22,E+.22,!1)};for(let v=0;v<6;v++)for(let E of[-1,1]){let b=-4.45-v*.86;v===3&&E>0||g(15+E*(.95+F(.12)),b,E*Math.PI/2+F(-.15,.15)),u(e.loica,.07,.13,.02,15+E*.42,.78,b),F()<.6&&u(e.vidro,.03,.035,.13,15+E*.2,.78,b+.13)}g(15,-9.75,Math.PI),a("casa",e.vermelho,.42,.004,5,15,.783,-6.6);for(let v of[2.5,2.75])s.forma("casa",e.ferro,new Cn(v>2.6?.3:.6,.02,8,30).rotateX(1.57),15,v,-6.6);a("casa",e.ferro,.02,1.5,.02,15,3.25,-6.6);for(let v=0;v<8;v++)u(e.cera,.016,.014,.12,15+Math.cos(v*.785)*.6,2.5,-6.6+Math.sin(v*.785)*.6);a("casa",e.movel,.42,1.5,.55,18.74,.75,-4),a("casa",e.movel,.46,.75,.62,18.74,1.86,-4),a("casa",e.vidro,.02,1,.3,18.52,.85,-4),s.forma("casa",e.loica,new kt(.23,.23,.02,32).rotateZ(1.57),18.5,1.88,-4),a("casa",e.preto,.01,.17,.02,18.485,1.95,-4,{rx:.4}),a("casa",e.preto,.01,.12,.025,18.485,1.86,-4.05,{rx:1.2}),lt(18.45,19,-4.35,-3.65),a("casa",e.pedra,.4,1.35,.3,18.8,.67,-7.2),a("casa",e.pedra,.4,1.35,.3,18.8,.67,-9),a("casa",e.pedra,.5,.25,2.3,18.75,1.45,-8.1),a("casa",e.preto,.1,1.3,1.5,18.94,.65,-8.1),lt(18.5,19,-9.2,-7,!1),a("casa",e.movel,1.9,.95,.5,12.4,.48,-11.7),lt(11.45,13.35,-11.95,-11.45,!1);for(let v=0;v<5;v++)u(e.loica,.05,.075,.13,11.8+v*.3,.955,-11.75);for(let v of[12.2,17.8]){a("casa",e.pano,.85,.2,1.8,v,.5,-20.7,{redondo:.07});for(let E of[-19.75,-21.65]){for(let b of[-.45,-.22,0,.22,.45])a("casa",e.ferro,.025,1.05,.025,v+b,.52,E);a("casa",e.ferro,.95,.035,.035,v,1.05,E)}a("casa",e.ferro,.9,.05,1.9,v,.36,-20.7),lt(v-.5,v+.5,-21.75,-19.65,!1)}a("casa",e.movel,.4,.05,4.2,18.78,1.3,-16),a("casa",e.movel,.4,.05,4.2,18.78,.7,-16),lt(18.55,19,-18.1,-13.9,!1);for(let v=0;v<11;v++){let E=-14.2-v*.37,b=v%2?1.33:.73,z=F(.2,.3);s.forma("casa",v%3?e.pano:e.vermelho,new ua(z*.42,z,16),18.76,b+z/2,E);let N=_r({malha:44,boca:v%4?0:.4,buraco:v===6?.6:0});N.deleteAttribute("color"),N.scale(.075,.075,.075),N.rotateZ(F(-.4,.4)),s.forma("casa",e.loica,N,18.74,b+z+.05,E,-Math.PI/2+F(-.2,.2))}a("casa",e.movel,1.1,.7,.6,11.9,.35,-16),a("casa",e.gesso,.95,.8,.45,11.9,1.1,-16);for(let v of[-1,1])a("casa",e.vermelho,.62,.04,.55,11.9+v*.25,1.66,-16,{rz:-v*.62});for(let v=0;v<6;v++)a("casa",e.preto,.14,.18,.02,11.6+v%3*.3,.92+(v/3|0)*.34,-15.77);lt(11.35,12.45,-16.3,-15.7),h(15.8,-16.6,1,.7,.55);for(let[v,E]of[[15.2,-15.8],[16.5,-15.9]])a("casa",e.movel,.32,.05,.32,v,.32,E),a("casa",e.movel,.28,.3,.28,v,.15,E),lt(v-.16,v+.16,E-.16,E+.16,!1);for(let[v,E,b]of $p)a("casa",e.movel,b?.1:1.7,2.5,b?1.7:.1,v,1.25,E),a("casa",e.vidro,b?.12:1.7-.2,2.2,b?1.7-.2:.12,v,1.27,E),lt(v-(b?.08:1.7/2),v+(b?.08:1.7/2),E-(b?1.7/2:.08),E+(b?1.7/2:.08));for(let v of[-1,1])a("casa",e.pedra,2.2,.62,.22,24.2,.31,-7+v*.99),a("casa",e.pedra,.22,.62,2.2,24.2+v*.99,.31,-7);a("casa",e.preto,1.8,.02,1.8,24.2,.3,-7),u(e.pedra,.16,.12,1.25,24.2,.3,-7),u(e.pedra,.12,.42,.14,24.2,1.5,-7),lt(23.1,25.3,-8.1,-5.9,!1);for(let v of[23.75,24.2,24.65])a("casa",e.ferro,.04,.22,.04,v,.73,-5.98),s.forma("casa",e.ferro,new Cn(.075,.012,8,20).rotateX(Math.PI/2),v,.85,-5.98);a("casa",e.pedra,3.4,.5,.7,27.2,.25,-11.62),a("casa",e.barro,3.2,.04,.52,27.2,.51,-11.62),lt(25.5,28.9,-11.97,-11.27,!1),a("casa",e.pedra,.7,.5,5,28.62,.25,-7.2),a("casa",e.barro,.52,.04,4.8,28.62,.51,-7.2),lt(28.27,28.97,-9.7,-4.7,!1),h(21.4,-2.5,2.4,.75,.85);for(let v=0;v<6;v++)u(e.barro,.05,.075,.14,20.5+v*.32,.86,-2.45+F(-.12,.12));u(e.pedra,.42,.38,.3,20.2,0,-11.2);{let v=new pi(new ki([[.36,0],[.27,.5],[.14,.95],[.2,1.3],[.07,1.45],[.06,1.52],[.001,1.5]].map(b=>new ue(...b))).getPoints(40),60),E=v.attributes.position;for(let b=0;b<E.count;b++){let z=Math.atan2(E.getX(b),E.getZ(b)),N=1+.08*Math.max(0,1-E.getY(b))*Math.sin(z*13);E.setX(b,E.getX(b)*N),E.setZ(b,E.getZ(b)*N*.8)}v.computeVertexNormals(),s.forma("casa",e.pedra,v,20.2,.3,-11.2)}lt(19.78,20.62,-11.62,-10.78);let m=(v,E,b=1)=>{s.forma("casa",e.barro,new pi(new ki([[.001,0],[.17,0],[.24,.22],[.25,.42],[.17,.6],[.23,.68],[.2,.68],[.14,.6]].map(z=>new ue(z[0]*b,z[1]*b))).getPoints(36),28),v,0,E),lt(v-.24*b,v+.24*b,E-.24*b,E+.24*b,!1)};m(28.4,-2.8,1.15),m(20,-4,1),m(26.6,-2.5,.8),m(2.32,-12),m(-2.32,-24);let S=(v,E,b,z,N)=>{let G=new Vs([Je(v,E,b),Je(v+N*.3,E-z*.3,b+F(-.15,.15)),Je(v-N*.2,E-z*.65,b+F(-.2,.2)),Je(v+N*.4,E-z,b)]);s.por("casa",e.ramo,new pa(G,18,.013,5));for(let L=0;L<z*7;L++){let $=G.getPoint(F(.08,1));s.por("casa",e.ramo,new cn(.06,6,5).scale(1,.12,.55).rotateZ(F(-1.2,1.2)).rotateY(F(6)).translate($.x+F(-.05,.05),$.y,$.z+F(-.05,.05)))}};for(let v=0;v<24;v++)S(F(19.9,28.6),4.6,F(-11.6,-2.4),F(.7,2.1),F(-.7,.7));for(let v=0;v<13;v++){let E=v<6,b=E?25.8+v*.55:28.65,z=E?-11.65:-9.3+(v-6)*.72;S(b,.5+F(.7,1.5),z,F(.5,1),F(-.5,.5))}let C=(v,E,b,z)=>{let N=new dn(b,1.95,36,14),G=N.attributes.position;for(let L=0;L<G.count;L++){let $=1-(G.getY(L)+.975)/1.95;G.setZ(L,Math.sin(G.getX(L)*7+z*2)*.05*(.3+$)+Math.sin(G.getX(L)*17+z)*.015)}N.computeVertexNormals(),s.forma("casa",e.pano,N,v,1.14,E),lt(v-b/2,v+b/2,E-.05,E+.05)};[[20.7,-14.7],[23.3,-14.7],[25.9,-14.7],[28.2,-14.7],[22,-17],[24.6,-17],[27.2,-17],[20.7,-19.4],[23.3,-19.4],[25.9,-19.4]].forEach(([v,E],b)=>C(v,E,b===3?1.3:1.6,b));for(let v of[-14.7,-17,-19.4])a("casa",e.ferro,9.6,.012,.012,24.2,2.13,v);a("casa",e.movel,.6,2.1,1.5,28.68,1.05,-20.8),a("casa",e.madeira,.03,1.8,.65,28.37,1.1,-20.45),a("casa",e.madeira,.03,1.8,.65,28.37,1.1,-21.15),lt(28.38,29,-21.55,-20.05),s.forma("casa",e.soalho,new kt(.42,.32,.55,22,1,!0),20,.28,-21.35),a("casa",e.pano,.6,.25,.6,20,.45,-21.35,{redondo:.1}),lt(19.6,20.4,-21.75,-20.95,!1),h(20,-15.8,.55,1.5,.82),a("casa",e.pano,.5,.04,1.4,20,.83,-15.8),a("casa",e.ferro,.13,.1,.24,20,.9,-15.5),a("casa",e.ferro,.03,.03,.2,20,1,-15.5),a("casa",e.movel,1.3,.55,.65,28.2,.28,-12.9),a("casa",e.madeira,1.36,.08,.7,28.2,.59,-12.9);for(let v of[-.45,.45])a("casa",e.ferro,.05,.57,.67,28.2+v,.29,-12.9);lt(27.5,28.9,-13.25,-12.5,!1);for(let v of[21.9,24.25,26.6])d(v,-28.4,.5,4.6);d(19.62,-30.2,.42,3);for(let v=0;v<4;v++){a("casa",e.ferro,.45,1.4,.6,28.75,.7,-27.6-v*.64);for(let E=0;E<4;E++)a("casa",e.preto,.015,.29,.5,28.52,.2+E*.34,-27.6-v*.64),a("casa",e.ouro,.03,.03,.12,28.505,.24+E*.34,-27.6-v*.64)}lt(28.5,29,-29.85,-27.28,!1),h(28.1,-24.3,.85,1.7,.8),a("casa",e.movel,.45,.06,.45,27.1,.46,-24.3),a("casa",e.movel,.05,.65,.45,26.9,.8,-24.3),lt(26.86,27.34,-24.54,-24.06,!1),a("casa",e.madeira,1.1,.5,.6,20.2,.25,-22.9),a("casa",e.movel,1.14,.1,.64,20.2,.55,-22.9),lt(19.6,20.8,-23.25,-22.5,!1);for(let v=0;v<34;v++)a("chao",e.papel,.21,.004,.29,F(20,28.3),.004+v*4e-4,F(-31.5,-23),{ry:F(6)});a("casa",e.movel,.5,.95,1.1,11.28,.48,-26.6);for(let v=0;v<3;v++)for(let E of[-.25,.25])a("casa",e.ouro,.03,.03,.1,11.55,.22+v*.28,-26.6+E);lt(11,11.55,-27.17,-26.03,!1),a("casa",e.movel,.75,.02,.16,11.5,.012,-31.4,{ry:.12});let R=(v,E,b,z=3)=>{for(let N=0;N<z;N++){let G=(N-(z-1)/2)*.13,L=.16+N%2*.05;u(e.ouro,.03,.02,.1,v+G,E+.02,b),u(e.cera,.018,.016,L,v+G,E+.12,b)}a("casa",e.ouro,z*.13,.025,.08,v,E+.012,b)};R(-2.4,.86,3.25),R(6.35,.8,-6.3);let A=s.fechar(i),M=new je(new dn(5.2,32),e.xadrez),x=M.geometry.attributes.uv;for(let v=0;v<x.count;v++)x.setXY(v,x.getX(v)*2,x.getY(v)*(32/2.6));M.rotation.x=-Math.PI/2,M.position.set(0,0,-16),M.receiveShadow=!0,i.add(M);let y={};for(let v of gi){let E=new Ht,b=v.eixo==="z",z=new je(new jt(b?1.4:.09,2.4,b?.09:1.4),e.movel);z.castShadow=z.receiveShadow=!0,E.add(z);for(let G of[-.55,.55]){let L=new je(new jt(b?1.05:.13,.8,b?.13:1.05),e.madeira);L.position.y=G,L.receiveShadow=!0,E.add(L)}let N=new je(new cn(.05,14,10).scale(1,1,1),e.ouro);for(let G of[-1,1]){let L=N.clone();L.position.set(b?.55:G*.09,-.1,b?G*.09:.55),E.add(L)}E.position.set(v.x,1.2,v.z),i.add(E),zo(v),y[v.id]=E}let U={},P=Object.keys(yr);for(let[v,E]of P.entries()){let b=yr[E],z=new as(+E||0,t==="baixa"?768:1280);z.textura=new tn(z.canvas),z.textura.colorSpace=Bt,z.textura.anisotropy=8;let N=new je(new dn(3.68,1.84),new Jt({map:z.textura,bumpMap:z.textura,bumpScale:.5,roughness:.27}));N.position.set(b.x,1.24,b.z),N.rotation.y=-b.lado*Math.PI/2,N.receiveShadow=!0,i.add(N),U[E]={painel:z,mesh:N,...b},n((v+1)/P.length),await ly()}if(t!=="baixa"){e.xadrez.transparent=!0,e.xadrez.opacity=.8;let v=new Ht;v.scale.y=-1,v.add(A.galeria.clone(),...Object.values(U).map(E=>E.mesh.clone())),v.traverse(E=>{E.castShadow=!1}),i.add(v),i.userData.espelho=v}for(let v=0;v<8;v++){let E=-2-4*v,b=Je(-2.62,3.7,E);i.add(oy(b,b.clone().addScaledVector(ud,-5.9),.62,.8,"#7f9fee",.15))}return{paineis:U,panoMesh:c,grupos:A,portas:y}};var cy=i=>new k(...i),hy={loica:{roughness:.2,clearcoat:1,clearcoatRoughness:.08,side:hn},pele:{roughness:.42,clearcoat:.45,clearcoatRoughness:.35},molhado:{roughness:.16,clearcoat:1,clearcoatRoughness:.2},pano:{roughness:.95,side:hn},cabelo:{roughness:.36}},uy=(i,e)=>{let t=new tn(bt(256,128,n=>{n.fillStyle="#cfc3ae",n.fillRect(0,0,256,128),n.strokeStyle="rgba(120,20,14,.55)";for(let s=0;s<40;s++){n.lineWidth=F(.4,1.4);let a=64+F(-55,55),r=64+F(-55,55);n.beginPath(),n.moveTo(a,r);for(let o=0;o<4;o++)n.lineTo(a+=(64-a)*.18+F(-3.5,3.5),r+=(64-r)*.18+F(-3.5,3.5));n.stroke()}n.fillStyle=i,n.beginPath(),n.arc(64,64,15,0,7),n.fill(),n.strokeStyle="#1c2426",n.lineWidth=2,n.stroke(),n.fillStyle="#020202",n.beginPath(),n.arc(64,64,15*e,0,7),n.fill()}));return t.colorSpace=Bt,t},Oo=async i=>{let e=await fetch(`/jogo/monstros/${i}.bin`);if(!e.ok)throw new Error(`Falta o modelo ${i}`);let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),a=4+n,r=(o,l)=>{let c=new o(t,a,l);return a+=c.byteLength,a+=(4-a%4)%4,c};return s.geos=s.lotes.map(({mat:o,n:l,i:c,min:h,max:u})=>{let d=r(Int32Array,c),f=r(Uint16Array,l*3),p=r(Int8Array,l*3),_=r(Uint8Array,l*3),g=r(Uint8Array,l*4),m=r(Uint8Array,l*4),S=new Uint32Array(c),C=new Float32Array(l*3),R=new Float32Array(l*3),A=new Float32Array(l*3),M=0;for(let y=0;y<c;y++)S[y]=M+=d[y];for(let y=0;y<3;y++){M=0;for(let U=0;U<l;U++)M=M+f[y*l+U]&65535,C[U*3+y]=h[y]+M/65535*(u[y]-h[y]),R[U*3+y]=p[y*l+U]/127,A[U*3+y]=(_[y*l+U]/255)**2}let x=new $t;return x.setIndex(new Xt(S,1)),x.setAttribute("position",new Xt(C,3)),x.setAttribute("normal",new Xt(R,3)),x.setAttribute("color",new Xt(A,3)),x.setAttribute("skinIndex",new Xt(g,4)),x.setAttribute("skinWeight",new Xt(m,4,!0)),{g:x,mat:o}}),s},dd=(i,e)=>{let t=i.attributes.position.count,n=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e,s[a*4]=255;return i.setAttribute("skinIndex",new Xt(n,4)),i.setAttribute("skinWeight",new Xt(s,4,!0)),i},Kp={noiva:()=>{let i=new kt(.1,.36,1.35,60,30,!0,Math.PI*.56,Math.PI*.88),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=Math.atan2(e.getX(n),e.getZ(n)),a=1-(e.getY(n)+.675)/1.35,r=1+.09*a*Math.sin(s*17);e.setX(n,e.getX(n)*r),e.setZ(n,e.getZ(n)*r)}i.computeVertexNormals(),i.translate(-.01,1.22,-.02);let t=bt(256,512,n=>{n.fillStyle="#ddd",n.fillRect(0,0,256,512),n.fillStyle="#000";for(let s=0;s<46;s++)n.beginPath(),n.ellipse(F(256),F(140,512),F(2,13),F(6,48),F(-.5,.5),0,7),n.fill();for(let s=0;s<256;s+=7)n.fillRect(s,512-F(150),7,150)});return[i,new Jt({color:"#9d9a8d",roughness:1,side:hn,transparent:!0,opacity:.62,alphaMap:new tn(t),alphaTest:.12}),"tronco"]},viuva:()=>{let i=new pi(new ki([[.001,.215],[.08,.2],[.125,.12],[.15,0],[.185,-.25],[.25,-.62],[.31,-1]].map(n=>new ue(...n))).getPoints(36),90,Math.PI*.2,Math.PI*1.6),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=Math.atan2(e.getX(n),e.getZ(n)),a=Math.max(0,(.2-e.getY(n))/1.2),r=1+.13*a*Math.sin(s*13)+.05*a*Math.sin(s*31);e.setX(n,e.getX(n)*r),e.setZ(n,e.getZ(n)*r*.95)}i.computeVertexNormals(),i.rotateX(.08),i.translate(0,2.3,.05);let t=bt(1024,1024,n=>{n.fillStyle="#8a8a8a",n.fillRect(0,0,1024,1024),n.strokeStyle="#fff",n.lineWidth=1.2;for(let s=-1024;s<1024;s+=11)n.beginPath(),n.moveTo(s,0),n.lineTo(s+1024,1024),n.moveTo(s+1024,0),n.lineTo(s,1024),n.stroke();n.fillStyle="#000";for(let s=0;s<60;s++)n.beginPath(),n.ellipse(F(1024),F(420,1020),F(4,26),F(12,102),F(-.5,.5),0,7),n.fill();for(let s=0;s<1024;s+=9)n.fillRect(s,1024-F()**2*330,9,330)});return[i,new Jt({color:"#0b0a0e",roughness:.9,side:hn,alphaMap:new tn(t),alphaTest:.3,transparent:!0,opacity:.96}),"cabelo"]}},No=class{constructor(e,t,n,s=!1){n.pecas||_n(77),this.nome=t,this.corpo=new Ht,this.o={},this.base={};let a=[],r={};for(let[l,c,h]of n.ossos){let u=new ir;u.name=l,r[l]=h,u.position.set(...c?h.map((d,f)=>d-r[c][f]):h),(c?this.o[c]:this.corpo).add(u),this.o[l]=u,this.base[l]=u.position.clone(),a.push(u)}this.corpo.updateMatrixWorld(!0),this.esqueleto=new jr(a);let o=n.ossos.map(l=>l[0]);if(this.malhas=(n.pecas??=this.vestir(t,n,o)).map(([l,c])=>{let h=new nr(l,c);return h.castShadow=h.receiveShadow=!0,h.boundingSphere=new Bi(new k(0,1.1,0),1.75),this.corpo.add(h),h.bind(this.esqueleto,new St),h}),e.add(this.corpo),s){this.reflexo=new Ht,this.reflexo.scale.y=-1;for(let l of this.malhas){let c=new nr(l.geometry,l.material);c.bindMode=lc,c.bind(this.esqueleto,new St),c.frustumCulled=!1,this.reflexo.add(c)}this.reflexo.visible=!1,e.add(this.reflexo)}this.t=0,this.fase=0,this.abre=0,this.corpo.visible=!1}vestir(e,t,n){let s=t.geos.map(({g:a,mat:r})=>[a,new or({vertexColors:!0,...hy[r],...r==="loica"?t.loica:null})]);for(let a of t.olhos){let r=uy(a.cor,a.pup);s.push([dd(new cn(a.r,24,18).applyQuaternion(new Nn(...a.q)).translate(...a.p),n.indexOf(a.osso)),new or({map:r,roughness:.12,clearcoat:1,emissive:"#2c241d",emissiveMap:r})])}for(let a of t.luzes)s.push([dd(new cn(a.r*1.3,10,8).translate(...a.p),n.indexOf(a.osso)),new bn({color:new Xe(2.2,1.9,1.5)})]);if(Kp[e]){let[a,r,o]=Kp[e]();s.push([dd(a,n.indexOf(o)),r])}return s}rodar(e,t=0,n=0,s=0){this.o[e]?.rotation.set(t,n,s)}alturaCara(){return this.corpo.updateMatrixWorld(!0),this.o.cabeca.getWorldPosition(new k).y-this.corpo.position.y+({noiva:.1,viuva:.05,avesso:-.1}[this.nome]??0)}olharPara(e,t){this.corpo.rotation.y=Math.atan2(e-this.x,t-this.z)}refletir(e){this.reflexo&&(this.reflexo.visible=e&&this.corpo.visible)}},ba=class extends No{constructor(e,t,n,s){super(e,"noiva",t,n),Object.assign(this,{copia:!1,jeito:0,tipo:"noiva",painel:2,zona:null,casa:[17,-10.6],x:17,z:-10.6,veloz:1,ativa:!1,mexe:!1,vista:!1,graca:1,desde:0,espera:0,olhada:0,fora:0,susto:0,cara:1.74,...s}),this.pose(0),this.expressao(0)}pose(e){this.atual=e;let t=[{tronco:[0,0,0],bracoE:[0,0,0],anteE:[0,0,0],bracoD:[.5,0,0],anteD:[.5,0,0],cab:[.1,0,.12]},{tronco:[.13,.12,.05],bracoE:[-.75,0,-.1],anteE:[-.35,0,.1],bracoD:[.25,0,.1],anteD:[.2,0,0],cab:[-.05,.1,-.35]},{tronco:[.24,0,0],bracoE:[-1.25,.1,.12],anteE:[-.5,0,.1],bracoD:[-.55,0,-.1],anteD:[-.4,0,0],cab:[-.22,0,.3]}][e];for(let n of["tronco","bracoE","anteE","bracoD","anteD"])this.rodar(n,...t[n]);this.cab=[t.cab[0],t.cab[1]+this.jeito*.3,t.cab[2]+this.jeito*.35],this.expressao(this.abre,this.tomba??0,this.ergue??0)}expressao(e,t=0,n=0){this.abre=e,this.tomba=t,this.ergue=n;let s=.03+e*.42,a=this.cab??[0,0,0];this.rodar("cabeca",a[0]+n,a[1],a[2]+t);for(let[r,o]of[["metadeE",-1],["metadeD",1]])this.rodar(r,0,o*s,-o*s*.55),this.o[r].position.copy(this.base[r]).add(cy([o*(.003+e*.034),0,0]))}por(e,t){this.x=e,this.z=t,this.desde=0,this.olhada=0,this.corpo.position.set(e,0,t)}acordar(e=this.casa[0],t=this.casa[1],n=1.5){this.ativa=!0,this.espera=n,this.por(e,t),this.pose(0),this.corpo.visible=!0}adormecer(){this.ativa=!1,this.mexe=!1,this.corpo.visible=!1}},mh=class extends No{constructor(e,t){super(e,"avesso",t),this.x=this.z=0,this.anda=0}animar(e,t,n){this.t+=e,this.anda+=(Math.min(1,t/1.2)-this.anda)*Math.min(1,e*7),this.fase+=e*(2.2+t*4.6)*(t>.05?1:0);let s=this.anda,a=this.t;[["bracoE","anteE","maoE",0,1],["pernaD",null,null,0,0],["bracoD","anteD","maoD",Math.PI,1],["coxaE","pernaE","peE",Math.PI+.5,-1],["coxaD","pernaD","peD",.5,-1]].forEach(([l,c,h,u,d])=>{if(!c)return;let f=this.fase+u,p=Math.sin(f)*.34*s,_=Math.max(0,Math.cos(f))*s,g=l.endsWith("E")?-1:1;this.rodar(l,-p*.9,0,g*_*.32),this.rodar(c,p*.35-_*.22*d,0,-g*_*.2),this.rodar(h,p*.5,0,-g*_*.1)}),this.o.tronco.position.y=this.base.tronco.y+Math.sin(this.fase*2)*.025*s+Math.sin(a*1.7)*.008-n*.05,this.rodar("tronco",Math.sin(this.fase*2)*.03*s,Math.sin(this.fase)*.07*s,Math.sin(this.fase)*.05*s);let r=Math.floor(a*1.6),o=Math.sin(r*12.9898)*43758.5453%1*(1-s*.7);this.vira=(this.vira??0)+(o-(this.vira??0))*Math.min(1,e*16),this.rodar("pescoco",Math.sin(a*1.3)*.08-n*.25,this.vira*.9,this.vira*.4),this.rodar("cabeca",n*.2+Math.sin(a*23)*.03*n,this.vira*.5,this.vira*.5)}},gh=class extends No{constructor(e,t){super(e,"viuva",t),this.x=this.z=0,this.alcance=0,this.u={value:0};for(let n of this.malhas)n.material.roughness>.8&&(n.material.onBeforeCompile=s=>{s.uniforms.uT=this.u,s.vertexShader=`uniform float uT;
${s.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
 float hv=clamp((1.5-position.y)/1.5,0.,1.);transformed.x+=sin(uT*1.6+position.y*4.+position.z*5.)*.05*hv*hv;transformed.z+=cos(uT*1.3+position.y*3.+position.x*5.)*.06*hv*hv-.1*hv*hv;`)})}animar(e,t,n){this.t+=e,this.u.value=this.t;let s=this.t;this.alcance+=(n-this.alcance)*Math.min(1,e*2.6);let a=this.alcance,r=Math.sin(s*.9)*.05;this.o.raiz.position.y=.03+Math.sin(s*1.4)*.025,this.rodar("tronco",.04+a*.2+Math.min(.12,t*.05),0,r*.5),this.rodar("bracoE",-a*1.1+r,0,a*.05),this.rodar("anteE",-a*.35,0,0),this.rodar("maoE",-a*.5+Math.sin(s*2.3)*.1,0,0),this.rodar("bracoD",.75-a*.85-r,0,0),this.rodar("anteD",.45-a*.5,0,0),this.rodar("maoD",Math.sin(s*2.1+1)*.12,0,0);let o=-.2+Math.sin(s*.7)*.16;this.rodar("cabeca",-a*.12,Math.sin(s*.5)*.25*(1-a),o+(a>.8?Math.sin(s*31)*.02:0)),this.rodar("cabelo",0,0,o*.25)}};var dy=[["galeria",.3,-21],["biblioteca",9.6,-5.9],["musica",9.6,-20.4],["musica",4.2,-23.6],["jantar",12,-9.6],["espelhos",14.2,-31],["espelhos",18.2,-26],["rouparia",22.1,-20.7],["rouparia",26.2,-15.9],["estufa",26.4,-9.6],["arquivo",23.1,-25.2]],Qp=(i,e,t)=>(e.loica={color:"#d6d0c6",roughness:.27,clearcoat:.8},dy.map(([n,s,a],r)=>{let o=new ba(i,e,t,{tipo:"copia",copia:!0,painel:0,zona:n,casa:[s,a],x:s,z:a,veloz:.75,jeito:r*7%11/5-1}),l=.95+r*5%11*.008;return o.corpo.scale.setScalar(l),o.pose(0),o}));var Ci={contrato:{titulo:"Contrato de restauro",pos:[-2.05,.875,3.68],texto:["Pal\xE1cio Avelar, 9 de novembro de 1987.","A senhora In\xEAs Valadas fica encarregada de recuperar os doze pain\xE9is da galeria em sete noites. Trabalhar\xE1 sozinha.","Todas as manh\xE3s contar\xE1 as figuras e escrever\xE1 o n\xFAmero no caderno. Se o n\xFAmero n\xE3o for doze, n\xE3o sair\xE1 do atelier at\xE9 anoitecer.","Comece pelo painel 3. Os azulejos ca\xEDdos est\xE3o no ch\xE3o, em frente.","H\xE1 noivas de loi\xE7a espalhadas pela casa. N\xE3o s\xE3o decora\xE7\xE3o. N\xE3o lhes vire as costas."]},avo:{titulo:"Postal da av\xF3",pos:[3.2,.93,3.3],memoria:!0,texto:["In\xEAs, disseste ao telefone que ias trabalhar para o Norte, para uma casa grande com azulejos.","N\xE3o me disseste o nome da casa. Diz-me o nome da casa."]},razao:{titulo:"Livro de contas da casa, 1761",pos:[5.25,.815,-6.2],texto:["Pago ao mestre Gaspar Teles, pelas senhoras da galeria:","A que traz a gaiola: D. Constan\xE7a.","A que traz a rosa e a que traz o leque: os nomes foram raspados do papel.","\xC0 margem, noutra letra: \xABEnquanto ningu\xE9m as chamar, n\xE3o descansam. Enquanto as olharem, n\xE3o andam.\xBB"]},leilao:{titulo:"Recorte de jornal",pos:[5.6,.505,-7.05],memoria:!0,texto:["\xABRestaurador desaparece no Pal\xE1cio Avelar.\xBB Fevereiro de 1954.","Algu\xE9m sublinhou uma frase: \xABOs pain\xE9is, segundo a fam\xEDlia, foram encontrados em perfeito estado.\xBB"]},criada:{titulo:"Bilhete da criada",pos:[8.72,.515,-12],memoria:!0,texto:["N\xE3o \xE9 preciso correr delas. \xC9 preciso n\xE3o lhes virar as costas.","Se ficar uma no caminho, olha para ela at\xE9 a chama tremer. Quando a luz volta, j\xE1 n\xE3o est\xE1 l\xE1. Est\xE1 noutro s\xEDtio."]},ementa:{titulo:"Ementa da ceia",pos:[15.3,.795,-8.9],texto:["Ceia de 2 de novembro de 1761. Treze lugares.","\xC0s dez para as tr\xEAs, o mestre veio buscar a \xFAltima senhora para posar. Ela n\xE3o acabou o vinho.","O lugar dela fica posto. Ordem da casa."]},relojoeiro:{titulo:"Recado do relojoeiro",pos:[6.75,.935,-24.85],texto:["O rel\xF3gio da sala de jantar n\xE3o est\xE1 avariado. Algu\xE9m o parou de prop\xF3sito.","A caixa s\xF3 abre com os ponteiros na hora em que a \xFAltima senhora se levantou da mesa. L\xE1 dentro est\xE1 a chave do quarto das crian\xE7as.","N\xE3o volto a esta casa. Mande-me o dinheiro pelo correio."]},menina:{titulo:"P\xE1gina de um caderno escolar",pos:[15.65,.565,-16.75],texto:["A senhora da rosa vem \xE0 noite ver se eu durmo. Chama-se Mariana, foi ela que me disse, antes de o mestre lhe acabar a cara.","Agora j\xE1 n\xE3o diz nada. J\xE1 n\xE3o tem com qu\xEA.","A minha caixa de m\xFAsica toca a mesma cantiga que o cravo. Se eu a tocar igual, o cravo abre a gaveta."]},pauta:{titulo:"Verso de uma pauta",pos:[5.2,.505,-19],memoria:!0,texto:["Treze lugares na parede. Doze encomendas.","Perguntei ao mestre para quem era o \xFAltimo. Respondeu que essa pessoa ainda n\xE3o tinha nascido."]},jardineiro:{titulo:"Caderno do jardineiro",pos:[20.9,.87,-2.55],texto:["O menino atirou a chave do arquivo ao tanque. Para o esvaziar \xE9 preciso acertar as tr\xEAs torneiras.","Ao todo s\xE3o cinco voltas. A do meio n\xE3o se abre nunca.","A do nascente leva mais uma volta do que a do poente.","\xC0 noite n\xE3o venho c\xE1. H\xE1 uma rosa que muda de vaso."]},registo:{titulo:"Livro de registos do arquivo",pos:[27.95,.82,-23.9],memoria:!0,texto:["Restauradores contratados pela casa: 1887, 1921, 1954, 1987.","\xC0 frente de cada ano h\xE1 um nome. \xC0 frente de cada nome h\xE1 um painel.","O \xFAltimo nome est\xE1 escrito a tinta fresca. \xC9 o teu."]},irma:{titulo:"Carta por acabar",pos:[18.4,.01,-31.2],texto:["Minha irm\xE3 Leonor,","Guarda o leque que te dei e abre-o no retrato, para eu saber que \xE9s tu.","O mestre diz que o quadro est\xE1 quase pronto. Diz tamb\xE9m que s\xF3 lhe falta partir um azulejo. N\xE3o percebi porqu\xEA.","N\xE3o v\xE1s sozinha \xE0 \xFAltima prova."]}},fn={3:[{id:"a0",celula:5,giro:1,pos:[-1.95,.02,-5.2]},{id:"a1",celula:10,giro:2,pos:[-1.7,.02,-6.9]},{id:"a2",celula:12,giro:3,pos:[-2.1,.02,-6.2]}],2:[["c0p",1,2],["c1p",6,1],["c2p",11,3],["c3p",14,1],["c4p",9,2]].map(([i,e,t])=>({id:i,celula:e,giro:t})),5:[["m0",5,3],["m1",7,1],["m2",10,2],["m3",13,1],["m4",2,1]].map(([i,e,t])=>({id:i,celula:e,giro:t})),7:[["l0",1,2],["l1",6,1],["l2",9,3],["l3",11,1],["l4",14,2],["l5",18,3]].map(([i,e,t])=>({id:i,celula:e,giro:t}))},xh={c0:[4.95,.81,-5.8],c1:[7.3,.01,-13.6],c2:[4.2,.5,-19.2],c3:[-2.1,.01,-26],c4:[2.1,.01,-18.4],c5:[11.9,.965,-11.6],c6:[15.95,.56,-16.4],c7:[18.4,.01,-23.2],c8:[11.6,.01,-28.4],c9:[22.2,.87,-2.5],c10:[25.6,.01,-9.8],c11:[22.4,.01,-21.2],c12:[28.1,.82,-24.8],c13:[23.1,.01,-31.4]},e0=["D. Mariana","D. Violante","D. Leonor","D. Constan\xE7a","D. In\xE1cia"],t0={2:"D. Constan\xE7a",5:"D. Mariana",7:"D. Leonor"},n0={2:"Quem \xE9 a senhora da gaiola?",5:"Quem \xE9 a senhora da rosa?",7:"Quem \xE9 a senhora do leque?"},i0={2:"\xABConstan\xE7a.\xBB A porta da gaiola abre-se sozinha. Ela voltou ao painel.",5:"\xABMariana.\xBB As p\xE9talas caem todas de uma vez. Ela voltou ao painel.",7:"\xABLeonor.\xBB O leque fecha-se devagar. Ela voltou ao painel."},fd={h:2,m:50},s0=[2,0,3],Sa=["mi","sol","f\xE1","r\xE9","d\xF3"],a0=["Voltas a contar as figuras antes de descer.","Doze.","Escreves o n\xFAmero no caderno. A p\xE1gina de hoje j\xE1 estava preenchida."];var Js={bibEstante:{sala:"biblioteca",pos:[10.08,1.2,-3.75],acao:"Procurar atr\xE1s dos livros",charada:"Encostado ao nascente, atr\xE1s do que ningu\xE9m l\xEA."},bibMeio:{sala:"biblioteca",pos:[7.72,1.1,-5.7],acao:"Procurar entre os livros",charada:"No m\xF3vel que corta uma sala ao meio."},bibMesa:{sala:"biblioteca",pos:[5.7,.68,-5.52],acao:"Abrir a gaveta",charada:"Na gaveta de quem fazia as contas."},corCaixote:{sala:"corredor",pos:[7.32,.5,-15.4],acao:"Procurar no caixote",charada:"Num caixote, no caminho mais estreito da casa."},corAvental:{sala:"corredor",pos:[7.2,1.2,-12.4],acao:"Revistar os aventais",charada:"No bolso de quem servia \xE0 mesa."},musBanco:{sala:"musica",pos:[5.2,.45,-25.1],acao:"Levantar o tampo do banco",charada:"Debaixo de quem toca."},musLencol:{sala:"musica",pos:[4.6,.6,-26.6],acao:"Levantar o len\xE7ol",charada:"Debaixo de um len\xE7ol que n\xE3o anda, ao p\xE9 da m\xFAsica."},janAparador:{sala:"jantar",pos:[12.4,.75,-11.4],acao:"Abrir o aparador",charada:"Onde se guarda a loi\xE7a das visitas."},janLareira:{sala:"jantar",pos:[18.5,.3,-8.1],acao:"Remexer as cinzas",charada:"Onde o lume morreu."},janLencol:{sala:"jantar",pos:[17.5,.6,-10.6],acao:"Levantar o len\xE7ol",charada:"O convidado que nunca se destapou."},estCanteiro:{sala:"estufa",pos:[27.2,.5,-11.45],acao:"Remexer a terra",charada:"Enterrado, mas n\xE3o \xE9 uma campa."},estBanca:{sala:"estufa",pos:[21.4,.7,-2.95],acao:"Abrir a gaveta",charada:"Entre tesouras que j\xE1 n\xE3o cortam rosas."},estEstatua:{sala:"estufa",pos:[20.45,.25,-10.45],acao:"Procurar aos p\xE9s da est\xE1tua",charada:"Aos p\xE9s de quem perdeu a cabe\xE7a."},estVaso:{sala:"estufa",pos:[28.2,.6,-3],acao:"Meter a m\xE3o no vaso",charada:"Num vaso onde j\xE1 nada cresce, no canto do sol da manh\xE3."},rouArmario:{sala:"rouparia",pos:[28.35,1.1,-20.8],acao:"Abrir o arm\xE1rio",charada:"Fechado \xE0 chave por fora, e a chave ficou na porta."},rouCesto:{sala:"rouparia",pos:[20.1,.45,-21.2],acao:"Procurar no cesto",charada:"No fundo da roupa por lavar."},rouTabua:{sala:"rouparia",pos:[20.2,.8,-15.8],acao:"Procurar por baixo do ferro",charada:"Debaixo do que alisava os vincos."},rouArca:{sala:"rouparia",pos:[28.2,.5,-13.3],acao:"Abrir a arca",charada:"No enxoval de uma noiva que n\xE3o casou."},quaCama:{sala:"quarto",pos:[12.3,.25,-19.6],acao:"Espreitar debaixo da cama",charada:"Onde as crian\xE7as t\xEAm medo de olhar \xE0 noite."},quaBoneca:{sala:"quarto",pos:[18.5,1,-16.4],acao:"Mexer nas bonecas",charada:"Entre as que olham todas para o mesmo lado."},quaCasa:{sala:"quarto",pos:[11.9,1.1,-15.62],acao:"Abrir a casa de bonecas",charada:"Numa casa dentro da casa."},espCanto:{sala:"espelhos",pos:[11.5,.05,-31.4],acao:"Levantar a t\xE1bua solta",charada:"Debaixo do ch\xE3o, no canto onde os espelhos n\xE3o chegam."},espComoda:{sala:"espelhos",pos:[11.6,.7,-26.6],acao:"Abrir a c\xF3moda",charada:"No \xFAnico m\xF3vel que se v\xEA muitas vezes."},espCaixilho:{sala:"espelhos",pos:[16.8,.9,-30.45],acao:"Procurar atr\xE1s do caixilho",charada:"Atr\xE1s de ti, se te virasses para o \xFAltimo espelho."},arqGavetas:{sala:"arquivo",pos:[28.45,.9,-28.6],acao:"Abrir o ficheiro",charada:"Por ordem alfab\xE9tica, entre nomes que j\xE1 ningu\xE9m chama."},arqMesa:{sala:"arquivo",pos:[27.7,.7,-24.3],acao:"Abrir a gaveta",charada:"Na secret\xE1ria de quem escrevia as mortes."},arqBau:{sala:"arquivo",pos:[20.4,.45,-23.3],acao:"Abrir o ba\xFA",charada:"Num ba\xFA com cartas que nunca foram enviadas."},arqEstante:{sala:"arquivo",pos:[24.52,1.1,-30],acao:"Procurar atr\xE1s das pastas",charada:"Na fila do meio, onde a casa guarda os pap\xE9is."},galVasoA:{sala:"galeria",pos:[2.3,.7,-12],acao:"Meter a m\xE3o no vaso",charada:"Num vaso que a Lua v\xEA."},galVasoB:{sala:"galeria",pos:[-2.3,.7,-24],acao:"Meter a m\xE3o no vaso",charada:"Num vaso \xE0 sombra das janelas."}},pd=["biblioteca","corredor","musica","jantar","estufa","rouparia"],fy={2:[["biblioteca"],["estufa"],["rouparia"],["jantar","musica"],pd],5:[["quarto"],["arquivo"],["estufa","rouparia"],["musica","corredor"],pd],7:[["espelhos"],["espelhos"],["arquivo"],["galeria"],["quarto"],pd]},r0=(i,e)=>{let t=[...i];for(let n=t.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},o0=(i=Math.random)=>{let e={},t=new Set,n=[];for(let r of[2,5,7])fn[r].forEach((o,l)=>n.push({id:o.id,salas:fy[r][l]}));n.sort((r,o)=>r.salas.length-o.salas.length);for(let r of n){let[o]=r0(Object.keys(Js).filter(l=>!t.has(l)&&r.salas.includes(Js[l].sala)),i);t.add(o),e[r.id]=o}let s=r0(Object.keys(Js).filter(r=>!t.has(r)),i),a={};return s.forEach((r,o)=>{o<5?a[r]="coto":o<10&&(a[r]="susto")}),{onde:e,surpresas:a}};var Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},py=new ma(-1,1,1,-1,0,1),md=class extends $t{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}},my=new md,Ks=class{constructor(e){this._mesh=new je(my,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,py)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var br=class extends xi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vi.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ks(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bo=class extends xi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}},vh=class extends xi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var _h=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new br(Mr),this.copyPass.material.blending=Ts,this.timer=new fo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,a=this.passes.length;s<a;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Bo!==void 0&&(r instanceof Bo?n=!0:r instanceof vh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yh=class extends xi{constructor(e,t,n=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var l0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Sr=class i extends xi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(a,r,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ln(a,r,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new ln(a,r,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}let o=l0;this.highPassUniforms=Vi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vi.clone(Mr.uniforms),this.blendMaterial=new Zt({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,premultipliedAlpha:!0,blending:Yn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new bn,this._fsQuad=new Ks(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let s=[],a=[];for(let r=1;r<e;r+=2){let o=t[r],l=r+1<e?t[r+1]:0,c=o+l;s.push((r*o+(r+1)*l)/c),a.push(c)}return new Zt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Sr.BlurDirectionX=new ue(1,0);Sr.BlurDirectionY=new ue(0,1);var Ho={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Mh=class extends xi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vi.clone(Ho.uniforms),this.material=new rr({name:Ho.name,uniforms:this.uniforms,vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader}),this._fsQuad=new Ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ct.getTransfer(this._outputColorSpace)===Ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===po?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===go?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gd=(i,e,t)=>Math.max(i,Math.min(e,t)),vi=(i,e,t)=>{let n=gd(0,1,.5+.5*(e-i)/t);return e+(i-e)*n-t*n*(1-n)};var bh=(i,e,t)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2])-t;var ri=(i,e,t,n,s)=>{let a=t[0]-e[0],r=t[1]-e[1],o=t[2]-e[2],l=i[0]-e[0],c=i[1]-e[1],h=i[2]-e[2],u=gd(0,1,(l*a+c*r+h*o)/(a*a+r*r+o*o||1));return Math.hypot(l-a*u,c-r*u,h-o*u)-(n+(s-n)*u)},ko=(i,e,t,n)=>{let s=1e9;for(let a=0;a<e.length-1;a++)s=vi(s,ri(i,e[a],e[a+1],t[a],t[a+1]),n);return s},xd=(i,e,t,n,s)=>{let a=[0,1,2].map(y=>Math.ceil((t[y]-e[y])/n)+1),[r,o,l]=a,c=new Float32Array(r*o*l),h=[0,0,0],u=4;for(let y=0;y<l;y+=u)for(let U=0;U<o;U+=u)for(let P=0;P<r;P+=u){h[0]=e[0]+(P+u/2)*n,h[1]=e[1]+(U+u/2)*n,h[2]=e[2]+(y+u/2)*n;let v=i(h),E=Math.abs(v)>n*u*1.9;for(let b=y;b<Math.min(l,y+u);b++)for(let z=U;z<Math.min(o,U+u);z++)for(let N=P;N<Math.min(r,P+u);N++){if(E){c[(b*o+z)*r+N]=v;continue}h[0]=e[0]+N*n,h[1]=e[1]+z*n,h[2]=e[2]+b*n,c[(b*o+z)*r+N]=i(h)}}let d=new Int32Array(r*o*l).fill(-1),f=[],p=[],_=[1,r,r*o],g=[0,1,r,r+1,r*o,r*o+1,r*o+r,r*o+r+1],m=[];for(let y=0;y<8;y++)for(let U of[1,2,4])y&U||m.push([y,y|U]);for(let y=0;y<l-1;y++)for(let U=0;U<o-1;U++)for(let P=0;P<r-1;P++){let v=(y*o+U)*r+P,E=0;for(let L=0;L<8;L++)c[v+g[L]]<0&&(E|=1<<L);if(!E||E===255)continue;let b=0,z=0,N=0,G=0;for(let[L,$]of m){let Z=c[v+g[L]],ie=c[v+g[$]];if(Z<0==ie<0)continue;let ye=Z/(Z-ie);b+=(L&1)+(($&1)-(L&1))*ye,z+=(L>>1&1)+(($>>1&1)-(L>>1&1))*ye,N+=(L>>2)+(($>>2)-(L>>2))*ye,G++}d[v]=f.length/3,f.push(e[0]+(P+b/G)*n,e[1]+(U+z/G)*n,e[2]+(y+N/G)*n)}for(let y=1;y<l-1;y++)for(let U=1;U<o-1;U++)for(let P=1;P<r-1;P++){let v=(y*o+U)*r+P,E=c[v]<0;for(let b=0;b<3;b++)if(E!==c[v+_[b]]<0){let z=_[(b+1)%3],N=_[(b+2)%3],G=d[v],L=d[v-z],$=d[v-z-N],Z=d[v-N];E?p.push(G,L,$,G,$,Z):p.push(G,$,L,G,Z,$)}}let S=f.length/3,C=new Float32Array(S*3),R=new Float32Array(S*3),A=n*.7,M=[0,0,0];for(let y=0;y<S;y++){M[0]=f[y*3],M[1]=f[y*3+1],M[2]=f[y*3+2];let U=[0,0,0];for(let b=0;b<3;b++){let z=M[b];M[b]=z+A,U[b]=i(M),M[b]=z-A,U[b]-=i(M),M[b]=z}let P=Math.hypot(...U)||1;for(let b=0;b<3;b++)C[y*3+b]=U[b]/=P;let v=0,E=1;for(let b of[2,5,11]){let z=b*n;v+=Math.max(0,z-i([M[0]+U[0]*z,M[1]+U[1]*z,M[2]+U[2]*z]))/z*E,E*=.7}R.set(s(M,U,gd(0,1,1-v*.62)),y*3)}let x=new $t;return x.setAttribute("position",new _t(f,3)),x.setAttribute("normal",new Xt(C,3)),x.setAttribute("color",new Xt(R,3)),x.setIndex(p),x};var c0=(i,e,t,n)=>(s,a,r)=>{let o=[i[0]-s[0],i[1]-s[1],i[2]-s[2]],l=Math.hypot(...o),c=(a[0]*o[0]+a[1]*o[1]+a[2]*o[2])/l,h=t/(.35+(l/.13)**2),u=(Math.max(0,c*.85+.15)+.04)*h*r*r,d=Math.max(0,.4-Math.abs(c))*h*.28*r,f=.72+.5*Ps(s[0]*90,s[1]*90+s[2]*70,3);if(n(s)){let _=.75+.25*Math.sin((s[0]+s[1]-s[2])*1500);return[u*.1*_+.004,u*.085*_+.005,u*.09*_+.008]}let p=[.78*f,.47*f,.31*f];for(let[_,g]of e){let m=bh(s,_,g);m<0&&(p=m>-g*.22?[.22,.1,.06]:[.86,.6,.46])}return[p[0]*u+d*.75+.006,p[1]*u+d*.16+.005,p[2]*u+d*.06+.007]},h0=()=>{let i=[[[[.168,.02,0],[.156,.026,-.044],[.118,.021,-.052],[.093,.015,-.026]],[.0115,.0098,.0088,.0076]],[[[.172,-.004,.004],[.157,-.008,-.05],[.112,-.013,-.06],[.076,-.011,-.04]],[.0118,.01,.009,.0078]],[[[.174,-.027,.01],[.159,-.032,-.042],[.117,-.034,-.053],[.085,-.03,-.032]],[.0112,.0096,.0086,.0075]],[[[.174,-.048,.018],[.162,-.054,-.024],[.129,-.055,-.036],[.102,-.05,-.019]],[.0098,.0084,.0076,.0068]]],e=[[.196,-.03,.074],[.17,.022,.062],[.132,.05,.036],[.1,.052,.01]],t=[.218,-.055,.118],n=[.35,-.21,.36];return xd(r=>{let o=1e9;for(let[c]of i)o=vi(o,ri(r,t,c[0],.02,.0125),.014);o=vi(o,ri(r,t,e[1],.018,.0125),.016);for(let[c,h]of i)o=vi(o,ko(r,c,h,.004),.0045),o=vi(o,bh(r,c[1],h[1]*1.08),.004);o=vi(o,ko(r,e,[.016,.0125,.0108,.0092],.006),.009),o=vi(o,ri(r,t,n,.021,.03),.018);let l=Math.max(ri(r,[.232,-.072,.146],n,.0335,.044),-ri(r,[.215,-.05,.11],[.232,-.072,.146],.0275,.0275))+Math.sin((r[0]-r[2])*420)*7e-4;return Math.min(o,l)},[.055,-.27,-.085],[.42,.085,.4],.0036,c0([0,.2,0],[[[.0965,.0625,.008],.0075]],1.75,r=>ri(r,[.232,-.072,.146],n,.031,.0415)<.004&&ri(r,t,n,.021,.03)>.0045))},u0=()=>{let i=[[[[.03,.004,-.09],[.036,.008,-.132],[.036,-.004,-.158],[.034,-.018,-.176]],[.0112,.0095,.0085,.0074]],[[[.009,.007,-.096],[.011,.013,-.143],[.011,.001,-.172],[.01,-.014,-.192]],[.0116,.0098,.0087,.0075]],[[[-.012,.005,-.092],[-.015,.009,-.136],[-.016,-.004,-.163],[-.016,-.02,-.18]],[.011,.0094,.0084,.0073]],[[[-.031,-.001,-.082],[-.039,0,-.114],[-.042,-.012,-.134],[-.043,-.026,-.147]],[.0098,.0083,.0075,.0066]]],e=[[.022,-.008,-.022],[.053,-.012,-.058],[.066,-.022,-.09],[.066,-.032,-.114]],t=[0,0,0],n=[-.03,-.045,.26],s=o=>{let l=1e9;for(let[c]of i)l=vi(l,ri(o,t,c[0],.019,.0125),.014);for(let[c,h]of i)l=vi(l,ko(o,c,h,.004),.0045),l=vi(l,bh(o,c[1],h[1]*1.08),.004);return l=vi(l,ko(o,e,[.0165,.0125,.0105,.009],.006),.012),l=vi(l,ri(o,t,n,.0215,.03),.018),Math.min(l,Math.max(ri(o,[-.004,-.006,.036],n,.0335,.045),-ri(o,[0,0,-.02],[-.004,-.006,.036],.0275,.0275))+Math.sin(o[2]*480)*7e-4)},a=o=>o[2]>0&&ri(o,t,n,.0215,.03)>.0045,r=i.map(([o])=>{let[l,c]=[o[2],o[3]];return[[c[0],c[1]+.0085,c[2]-.003+(l[2]-c[2])*.05],.0066]});return xd(s,[-.09,-.11,-.21],[.09,.045,.3],.0036,c0([.22,.14,-.06],r,1.9,a))},d0=()=>new bn({vertexColors:!0});var Sh=i=>{let e=new Ht;e.position.set(.3,-.33,-.6),i.add(e);let t={ouro:new lo({matcap:new tn(bt(128,128,f=>{f.fillStyle="#120a03",f.fillRect(0,0,128,128);let p=f.createRadialGradient(50,26,2,60,46,74);p.addColorStop(0,"#ffe2a0"),p.addColorStop(.18,"#c08a3a"),p.addColorStop(.55,"#4a2d0e"),p.addColorStop(1,"#120a03"),f.fillStyle=p,f.fillRect(0,0,128,128)}))}),cera:new bn({color:"#ffffff",vertexColors:!0})},n=(f,p,_)=>{let g=new je(f,p);return g.position.y=_,e.add(g),g};n(new pi([[0,0],[.045,0],[.066,.008],[.076,.022],[.072,.023],[.06,.013],[0,.009]].map(f=>new ue(...f)),40),t.ouro,0),n(new kt(.022,.026,.05,18),t.ouro,.03);let s=n(new Cn(.026,.006,8,20),t.ouro,.015);s.position.x=.095;let a=new kt(.0155,.0165,.15,16,8).translate(0,.075,0);a.setAttribute("color",new _t(Array.from({length:a.attributes.position.count},(f,p)=>{let _=(a.attributes.position.getY(p)/.15)**2;return[.2+.75*_,.12+.36*_,.05+.1*_]}).flat(),3));let r=n(a,t.cera,.05),o=new tn(bt(64,128,f=>{let p=f.createRadialGradient(32,84,0,32,80,44);p.addColorStop(0,"rgba(255,250,225,1)"),p.addColorStop(.35,"rgba(255,190,90,.95)"),p.addColorStop(.7,"rgba(255,110,30,.35)"),p.addColorStop(1,"rgba(255,80,10,0)"),f.fillStyle=p,f.beginPath(),f.moveTo(32,2),f.bezierCurveTo(52,60,58,90,32,124),f.bezierCurveTo(6,90,12,60,32,2),f.fill()}));o.colorSpace=Bt;let l=(f,p=2.4)=>{let _=new ys(new Ji({map:o,color:new Xe(p,p,p),blending:Yn,depthWrite:!1,transparent:!0,fog:!1}));return _.scale.set(f/2,f,1),_},c=l(.075,1.8);e.add(c);let h=d0(),u=new je(h0(),h),d=new je(u0(),h);return e.add(u),d.visible=!1,i.add(d),{mao:e,maoDir:u,maoEsq:d,cera:r,chama:c,M_pele:h,M_mao:t,chamaDe:l}},Eh=(i,e,t,n)=>{let s=null,a=null,r=null;return n!=="baixa"&&(s=new _h(i,new ln(4,4,{type:mn,samples:n==="alta"?4:2})),r=new Sr(new ue(4,4),.28,.6,.9),a=new br({uniforms:{tDiffuse:{value:null},t:{value:0},medo:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,medo;float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=u-.5;float k=.0016+medo*.004;vec3 c=vec3(texture2D(tDiffuse,u+d*k).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*k).b);float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.92,.97,1.1),medo*.45);c*=1.-(.85+medo*.5)*smoothstep(.28,.95,length(d*vec2(1.15,1.)));c+=(H(u*vec2(1613.,911.)+fract(t))-.5)*(.035+medo*.03)*(.4+l);gl_FragColor=vec4(c,1.);}"}),s.addPass(new yh(e,t)),s.addPass(r),s.addPass(new Mh),s.addPass(a)),{composer:s,grao:a,bloom:r}},Th=()=>new tn(bt(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,240,205,.9)"),t.addColorStop(.08,"rgba(255,220,160,.4)"),t.addColorStop(.4,"rgba(255,205,130,.1)"),t.addColorStop(1,"rgba(255,200,120,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})),wh=(i,e)=>{if(document.querySelector("dialog[open]"))return;if(["Escape","KeyP","Tab"].includes(i.code)){i.preventDefault(),e();return}let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[i.code];if(!t)return;let n=[...document.querySelectorAll("#pausa button")],s=n.indexOf(document.activeElement);i.preventDefault(),n[(s+t+n.length)%n.length].focus()};var Qs=(i,e,t,n,s,a)=>{i.fillStyle=a,i.font=`${s}px Bodoni, serif`;for(let r of n)i.save(),i.translate(e+F(-3,3),t+F(-6,6)),i.rotate(F(-.12,.12)),i.fillText(r,0,0),i.restore(),F()<.35&&i.fillRect(e+s*.2,t,F(1.5,4),F(20,110)),e+=i.measureText(r).width*F(.95,1.08)},f0=(i,e,t,n,s)=>{i.save(),i.translate(e,t),i.scale(n,n),i.rotate(F(-.4,.4)),i.fillStyle="rgba(52,7,5,.8)",i.beginPath(),i.ellipse(0,0,26,32,0,0,7),i.fill();for(let r=0;r<5;r++){let o=-.75+r*.36,l=r?74-Math.abs(r-2.4)*9:48;i.save(),i.rotate(o),i.beginPath(),i.ellipse(0,-28-l/2,7.5,l/2,0,0,7),i.fill(),i.restore()}let a=i.createLinearGradient(0,0,0,s);a.addColorStop(0,"rgba(52,7,5,.7)"),a.addColorStop(1,"rgba(52,7,5,0)"),i.fillStyle=a;for(let r=-2;r<3;r++)i.fillRect(r*11-4,10,7,s*F(.6,1));i.restore()},gy=[[7.02,1.6,-15.8,Math.PI/2,1.9,1.3,i=>{for(let e=0;e<5;e++)f0(i,90+e*85,130+F(-40,60),F(.75,1.05),F(120,260))}],[8.98,1.5,-15.6,-Math.PI/2,2,1,i=>Qs(i,20,150,"n\xE3o corras",84,"rgba(48,8,6,.85)")],[3.02,1.9,-25.6,Math.PI/2,3,1.5,i=>{Qs(i,20,110,"ela canta quando",58,"rgba(20,14,12,.85)"),Qs(i,40,210,"apagas a luz",66,"rgba(48,8,6,.85)")}],[17,1.8,-11.98,0,2.6,1.3,i=>{Qs(i,20,130,"treze \xE0 mesa",78,"rgba(48,8,6,.85)"),f0(i,430,170,.7,180)}],[11.02,1.75,-17.9,Math.PI/2,2.4,1.6,i=>{i.strokeStyle="rgba(200,190,170,.75)",i.lineWidth=6;for(let e=0;e<6;e++){let t=50+e*80,n=e===4?210:95;i.beginPath(),i.arc(t,330-n,17,0,7),i.moveTo(t,347-n),i.lineTo(t,300),i.moveTo(t-26,380-n*1),i.lineTo(t+26,370-n),i.moveTo(t,300),i.lineTo(t-16,340),i.moveTo(t,300),i.lineTo(t+16,340),i.stroke(),e===4&&(i.fillStyle="rgba(48,8,6,.9)",i.beginPath(),i.arc(t,330-n,17,0,7),i.fill())}}],[-1.6,1.7,6.98,Math.PI,2.6,1.2,i=>{i.strokeStyle="rgba(20,14,12,.8)",i.lineWidth=4;for(let e=0;e<9;e++)for(let t=0;t<5;t++){let n=40+e%5*92,s=40+(e/5|0)*90;i.beginPath(),t<4?(i.moveTo(n+t*14,s),i.lineTo(n+t*14+F(-4,4),s+60)):(i.moveTo(n-8,s+48),i.lineTo(n+52,s+10)),i.stroke()}}],[28.98,1.7,-17.4,-Math.PI/2,3,1.4,i=>{Qs(i,20,130,"um deles",72,"rgba(48,8,6,.85)"),Qs(i,60,220,"respira",72,"rgba(48,8,6,.85)")}],[22.4,1.9,-31.98,0,2.8,1.5,i=>{for(let e=0;e<5;e++)Qs(i,20+F(60),60+e*52,"In\xEAs In\xEAs In\xEAs",44,e===4?"rgba(48,8,6,.9)":"rgba(20,14,12,.8)")}],[18.98,1.6,-25.2,-Math.PI/2,2.8,1.4,i=>Qs(i,20,160,"olha outra vez",78,"rgba(48,8,6,.85)")]],Ah=class{constructor(e,{lua:t,ceu:n,som:s,qualidade:a,reduzir:r,vulto:o}){Object.assign(this,{lua:t,ceu:n,som:s,reduzir:r,vulto:o,base:t.intensity,prox:14,fase:-1}),_n(91);for(let[u,d,f,p,_,g,m]of gy){let S=new tn(bt(512,Math.round(512*g/_),m));S.colorSpace=Bt;let C=new je(new dn(_,g),new Jt({map:S,transparent:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2}));C.position.set(u,d,f),C.rotation.y=p,C.translateZ(.012),C.receiveShadow=!0,e.add(C)}if(this.u={t:{value:0},vela:{value:new k},luz:{value:0},raio:{value:0}},a!=="baixa"){let u=new Zt({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 p;uniform float t,luz,raio;uniform vec3 vela;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=p.xz*.55+vec2(t*.05,t*.035)+p.y*3.;float k=n(q)*.55+n(q*2.3-t*.06)*.3+n(q*5.1)*.15;k=smoothstep(.36,.8,k);float d=distance(p,vela),perto=smoothstep(.5,2.2,distance(p,cameraPosition));vec3 c=vec3(.028,.036,.06)*(1.+raio*3.)+vec3(.5,.22,.07)*luz*exp(-d*.75);gl_FragColor=vec4(c,k*.34*perto);}"});for(let d in Qt){let f=Qt[d];if(d!=="atelier")for(let p of[.09,.2,.34]){let _=new je(new dn(f.x1-f.x0,f.z1-f.z0).rotateX(-Math.PI/2),u);_.position.set((f.x0+f.x1)/2,p,(f.z0+f.z1)/2),_.renderOrder=2,e.add(_)}}}let l=a==="baixa"?120:320,c=new Float32Array(l*3);for(let u=0;u<l*3;u++)c[u]=F(6);let h=new $t;h.setAttribute("position",new Xt(c,3)),this.uc={...this.u,centro:{value:new k}},this.po=new Jr(h,new Zt({transparent:!0,depthWrite:!1,blending:Yn,uniforms:this.uc,vertexShader:"uniform float t;uniform vec3 centro,vela;varying float k;void main(){vec3 q=position+vec3(sin(t*.13+position.y*3.)*.4,-t*.035,cos(t*.11+position.x*3.)*.4);q=mod(q-centro,6.)-3.+centro;float d=distance(q,vela);k=exp(-d*1.1);vec4 v=viewMatrix*vec4(q,1.);gl_PointSize=clamp(9./-v.z,1.,5.);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float k;uniform float luz;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.62,.3)*k*luz*.75*smoothstep(.5,.1,r),1.);}"})),this.po.frustumCulled=!1,e.add(this.po)}relampago(){this.fase=0,this.trovao=.7+Math.random()*1.8}atualizar(e,t,n,s,a,r){this.u.t.value+=e,this.u.vela.value.copy(s),this.u.luz.value=a,this.uc.centro.value.copy(n.position),r&&(this.prox-=e)<=0&&(this.prox=22+Math.random()*34,this.relampago());let o=0;if(this.fase>=0){let c=this.fase+=e;o=this.reduzir?Math.max(0,Math.sin(Math.min(1,c/1.2)*Math.PI))*.4:Math.max(0,1-Math.abs(c-.07)/.12)+Math.max(0,1-Math.max(0,c-.6)/.5)*(c>.55?1:0),this.trovao&&c>this.trovao&&(this.som.trovao(),this.trovao=0),c>3&&(this.fase=-1)}let l=Tn(t.x,t.z)==="galeria";this.vulto.visible=l&&t.z>-20&&this.fase>=0&&this.fase<.3&&o>0,this.vulto.position.set(.2,0,Math.max(-30,t.z-12)),this.lua.intensity=this.base*(1+o*4.5),this.u.raio.value=o,this.clarao=o}};var p0={atelier:"atelier",galeria:"galeria",biblioteca:"biblioteca",corredor:"corredor",musica:"sala de m\xFAsica",jantar:"sala de jantar",quarto:"quarto das crian\xE7as",espelhos:"sala dos espelhos",estufa:"estufa",rouparia:"rouparia",arquivo:"arquivo"},vd={atelier:"no atelier",galeria:"na galeria",biblioteca:"na biblioteca",corredor:"no corredor",musica:"na sala de m\xFAsica",jantar:"na sala de jantar",quarto:"no quarto das crian\xE7as",espelhos:"na sala dos espelhos",estufa:"na estufa",rouparia:"na rouparia",arquivo:"no arquivo"},xy={2:["a senhora da gaiola","razao"],5:["a senhora da rosa","menina"],7:["a senhora do leque","irma"]},vy=i=>i.length<2?i.join(""):`${i.slice(0,-1).join(", ")} e ${i.at(-1)}`,_y=([i,,e])=>Tn(i,e),Rh=(i,e)=>{if(e==="espelhos"&&!i.abertas.some(t=>t.startsWith("espelhos"))){if(i.chaves.includes("prata"))return{dica:"Tens a chave de prata. Abre a sala dos espelhos, pela sala de m\xFAsica, pelo quarto ou pelo arquivo.",salas:["espelhos"]};let t=Rh(i,"quarto");return t||{dica:"A sala dos espelhos est\xE1 trancada. D\xE1 corda \xE0 caixa de m\xFAsica do quarto das crian\xE7as e toca as mesmas notas no cravo da sala de m\xFAsica.",salas:["quarto","musica"]}}return e==="quarto"&&!i.abertas.includes("quarto")?i.chaves.includes("bronze")?{dica:"Tens a chave de bronze. Abre o quarto das crian\xE7as, ao fundo da sala de jantar.",salas:["quarto"]}:i.docs.includes("ementa")?{dica:"Acerta o rel\xF3gio da sala de jantar pela hora escrita na ementa. Podes rel\xEA-la no caderno, aqui em baixo.",salas:["jantar"]}:{dica:"O quarto das crian\xE7as est\xE1 trancado. A chave est\xE1 dentro do rel\xF3gio da sala de jantar. L\xEA a ementa que est\xE1 na mesa para saberes a hora.",salas:["jantar"]}:e==="arquivo"&&!i.abertas.includes("arquivo")&&!(i.abertas.includes("espelhosE")&&i.abertas.length>1)?i.chaves.includes("ferro")?{dica:"Tens a chave de ferro. Abre o arquivo, ao fundo da rouparia.",salas:["arquivo"]}:i.docs.includes("jardineiro")?{dica:"A chave do arquivo est\xE1 no fundo do tanque da estufa. Acerta as torneiras como diz o caderno do jardineiro.",salas:["estufa"]}:{dica:"O arquivo est\xE1 trancado. Quem tratava da estufa sabia da chave.",salas:["estufa"]}:null},_d=i=>{let e=["vela","contrato","tres","damas","pano","chave","porta"],t=e.indexOf(i.passo),n=r=>t>e.indexOf(r),s=fn[3].filter(r=>!i.pecas.includes(r.id)).length,a=[{titulo:"Pega na vela",dica:"Est\xE1 em cima da mesa do atelier.",salas:["atelier"],feita:n("vela")},{titulo:"Repara o painel 3",dica:s?`Apanha os ${s} azulejos ca\xEDdos no ch\xE3o da galeria, \xE0 esquerda.`.replace("os 1 azulejos ca\xEDdos","o azulejo ca\xEDdo"):"Tens os azulejos todos. Vai ao painel 3, na parede da esquerda da galeria.",salas:["galeria"],feita:n("tres")}];for(let r of[2,5,7]){let[o,l]=xy[r],c={titulo:`Devolve ${o} ao painel ${r}`,feita:i.nomes.includes(r)||n("damas")};if(a.push(c),c.feita)continue;let h=fn[r].filter(m=>!i.pecas.includes(m.id)),u=h.map(m=>Js[i.onde[m.id]]),d=[...new Set(u.map(m=>m.sala))],f=i.docs.includes(l),p=_y(Ci[l].pos),_=d.filter(m=>!Rh(i,m)),g=m=>`\xAB${m.charada}\xBB${i.ajuda?` (${p0[m.sala]})`:""}`;if(_.length){let m=u.filter(S=>_.includes(S.sala));Object.assign(c,{dica:`Falta${h.length>1?"m":""} ${h.length} azulejo${h.length>1?"s":""}. ${g(m[0])}`,pistas:m.slice(1).map(g).concat(u.length>m.length?[`${u.length-m.length>1?"Os outros est\xE3o":"O outro est\xE1"} atr\xE1s de uma porta trancada.`]:[]),salas:i.ajuda?_:[]})}else d.length?Object.assign(c,Rh(i,d[0])):f?Object.assign(c,{dica:`Vai ao painel ${r}, na galeria. Encaixa os azulejos e escolhe o nome que leste.`,salas:["galeria"]}):Object.assign(c,Rh(i,p)??{dica:`Tens os azulejos todos. Falta o nome dela: est\xE1 num papel ${vd[p]}.`,salas:[p]})}return a.push({titulo:"V\xEA o que estava debaixo do pano",dica:"Fica ao fundo da galeria, \xE0 esquerda.",salas:["galeria"],feita:n("pano")},{titulo:"Vai buscar a chave das caves",dica:"Est\xE1 em cima da mesa do atelier.",salas:["atelier"],feita:n("chave")},{titulo:"Foge",dica:"Atravessa a galeria at\xE9 \xE0 porta do fundo. Vai olhando para tr\xE1s.",salas:["galeria"],feita:!!i.feito}),a},m0=(i,e,t,n)=>{let s=i.getContext("2d"),a=18.2,r=l=>38+(l+4.2)*a,o=l=>14+(l+32.4)*a;s.clearRect(0,0,i.width,i.height);for(let l in Qt){let c=Qt[l],h=n?.salas?.includes(l);s.fillStyle=h?"rgba(255,190,100,.24)":"rgba(238,241,245,.07)",s.strokeStyle=h?"#ffbe64":"rgba(238,241,245,.6)",s.lineWidth=h?4:2,s.beginPath(),s.rect(r(c.x0),o(c.z0),(c.x1-c.x0)*a,(c.z1-c.z0)*a),s.fill(),s.stroke(),s.fillStyle=h?"#ffd9a0":"#dfe4ec",s.font="22px Newsreader, serif",s.textAlign="center",s.textBaseline="middle";let u=r((c.x0+c.x1)/2),d=o((c.z0+c.z1)/2),f=l==="galeria"||l==="corredor";s.save(),s.translate(u,d),f&&s.rotate(-Math.PI/2);let p=p0[l].split(/ (?=das|dos)/);p.forEach((_,g)=>s.fillText(_,0,(g-(p.length-1)/2)*23)),s.restore()}for(let l of[2,3,5,7]){let c=yr[l],h=fn[l].some(u=>t.pecas.includes(u.id)&&!t.feitas[l].includes(u.id));s.fillStyle=h?"#ffbe64":"rgba(238,241,245,.75)",s.beginPath(),s.arc(r(c.x)-Math.sign(c.x)*15,o(c.z),12,0,7),s.fill(),s.fillStyle="#0b0e16",s.font="17px Newsreader, serif",s.fillText(l,r(c.x)-Math.sign(c.x)*15,o(c.z)+1)}for(let l of Ai){let c=gi.find(u=>Math.abs(u.x-(l.x0+l.x1)/2)<.6&&Math.abs(u.z-(l.z0+l.z1)/2)<.6),h=c&&!t.abertas.includes(c.id);s.fillStyle=h?"#c9483a":"#0b0e16",s.fillRect(r(l.x0)-2,o(l.z0)-2,(l.x1-l.x0)*a+4,(l.z1-l.z0)*a+4)}s.save(),s.translate(r(e.x),o(e.z)),s.rotate(-e.yaw),s.fillStyle="#fff",s.strokeStyle="#05070d",s.lineWidth=2,s.beginPath(),s.moveTo(0,-16),s.lineTo(11,11),s.lineTo(0,5),s.lineTo(-11,11),s.closePath(),s.fill(),s.stroke(),s.restore(),i.setAttribute("aria-label",`Planta da casa. Est\xE1s ${vd[Tn(e.x,e.z)]??"numa passagem"}. ${n?.salas?.length?`Tens de ir ${vy(n.salas.map(l=>vd[l])).replace(/\bno\b/g,"ao").replace(/\bna\b/g,"\xE0")}.`:""}`)};var yd={d\u00F3:261.6,r\u00E9:293.7,mi:329.6,f\u00E1:349.2,sol:392,l\u00E1:440,si:493.9},Ut=(i,e)=>i+Math.random()*(e-i),Er=class{constructor(){this.pronto=!1,this.volume=.8}ligar(){if(this.pronto){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.geral=e.createGain(),this.geral.gain.value=this.volume;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=8,this.saida=e.createGain(),this.saida.gain.value=.55,this.geral.connect(t).connect(this.saida).connect(e.destination);let n=e.sampleRate*2;this.ruido=e.createBuffer(1,n,e.sampleRate);let s=this.ruido.getChannelData(0);for(let o=0;o<n;o++)s[o]=Math.random()*2-1;let a=e.createBuffer(2,e.sampleRate*4.5,e.sampleRate);for(let o=0;o<2;o++){let l=a.getChannelData(o),c=0;for(let h=0;h<l.length;h++){let u=h/l.length;c+=(Math.random()*2-1-c)*(1-u*.85),l[h]=c*Math.pow(1-u,2.6)}}this.eco=e.createConvolver(),this.eco.buffer=a;let r=e.createGain();r.gain.value=.7,this.eco.connect(r).connect(this.geral),this.ambiente(),this.pronto=!0,this.proximo=e.currentTime+6}definirVolume(e){this.volume=e,this.pronto&&this.geral.gain.setTargetAtTime(e,this.c.currentTime,.05)}pausar(e){this.pronto&&(e?this.c.suspend():this.c.resume())}fechar(){this.pronto&&(this.pronto=!1,this.c.close())}fonte(e=!1){let t=this.c.createBufferSource();return t.buffer=this.ruido,t.loop=e,t}filtro(e,t,n=1){let s=this.c.createBiquadFilter();return s.type=e,s.frequency.value=t,s.Q.value=n,s}ganho(e=0){let t=this.c.createGain();return t.gain.value=e,t}osc(e,t,n){let s=this.c.createOscillator();return s.type=e,s.frequency.value=t,s.connect(n),s.start(),s}onda(e,t,n){let s=this.ganho(t);this.osc("sine",e,s),s.connect(n)}ambiente(){let e=this.filtro("lowpass",210,3);this.fundo=this.ganho(.04);for(let C of[36.7,37.2,55,58.3,73.4,77.9,110.6])this.osc("sawtooth",C,e);this.onda(.043,95,e.frequency),e.connect(this.fundo).connect(this.geral),this.fundo.connect(this.eco);let t=this.fonte(!0),n=this.filtro("bandpass",340,1.3),s=this.ganho(.07),a=this.filtro("bandpass",640,26),r=this.ganho(.32);this.onda(.07,170,n.frequency),this.onda(.11,130,a.frequency),this.onda(.053,.2,r.gain),t.connect(n).connect(s).connect(this.geral),t.connect(a).connect(r).connect(this.eco),t.start();let o=this.fonte(!0),l=this.filtro("highpass",1400,.4),c=this.filtro("lowpass",5200,.4);this.chuva=this.ganho(.02),o.connect(l).connect(c).connect(this.chuva).connect(this.geral),o.start(0,.7),this.cordas=this.ganho(0);let h=this.filtro("bandpass",1500,.8),u=this.ganho(.6);this.onda(11.3,.4,u.gain);for(let C=0;C<9;C++)this.osc("sawtooth",980*2**(C/24)*(1+Math.random()*.004),h);h.connect(u).connect(this.cordas),this.cordas.connect(this.geral),this.cordas.connect(this.eco),this.folego=this.ganho(0);let d=this.fonte(!0),f=this.filtro("bandpass",900,1.6),p=this.ganho(.5);this.onda(.42,.5,p.gain),this.onda(.42,420,f.frequency),d.connect(f).connect(p).connect(this.folego).connect(this.geral),d.start(),this.pan=this.c.createPanner(),this.pan.panningModel="HRTF",this.pan.refDistance=1.8,this.pan.rolloffFactor=1,this.raspa=this.ganho(0),this.raspa1=this.filtro("bandpass",2300,6);let _=this.fonte(!0),g=this.filtro("bandpass",620,8),m=this.ganho(.6),S=this.ganho(.5);this.osc("square",6.1,S),S.connect(m.gain),_.connect(this.raspa1).connect(m),_.connect(g).connect(m),m.connect(this.raspa).connect(this.pan),this.pan.connect(this.geral),this.pan.connect(this.eco),_.start()}ouvinte(e,t){if(!this.pronto)return;let n=this.c.listener,s=this.c.currentTime;n.positionX?(n.positionX.setTargetAtTime(e.x,s,.02),n.positionY.setTargetAtTime(e.y,s,.02),n.positionZ.setTargetAtTime(e.z,s,.02),n.forwardX.setTargetAtTime(t.x,s,.02),n.forwardY.setTargetAtTime(t.y,s,.02),n.forwardZ.setTargetAtTime(t.z,s,.02)):(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,t.y,t.z,0,1,0))}figura(e,t,n){if(!this.pronto)return;let s=this.c.currentTime;this.pan.positionX.setTargetAtTime(e.x,s,.03),this.pan.positionY.setTargetAtTime(.4,s,.03),this.pan.positionZ.setTargetAtTime(e.z,s,.03),this.raspa1.frequency.setTargetAtTime(n?900:2300,s,.05),this.raspa.gain.setTargetAtTime(t?n?1.3:2.2:0,s,t?.05:.015)}perigo(e,t){if(!this.pronto)return;let n=this.c.currentTime;if(this.fundo.gain.setTargetAtTime(t?.025:.05+e*.07,n,.8),this.cordas.gain.setTargetAtTime(e*e*.085,n,.35),this.folego.gain.setTargetAtTime(Math.max(0,e-.35)*.3,n,.5),t||n<this.proximo)return;this.proximo=n+Ut(5,13)*(1-e*.4);let s=["arco","arco","pancada","gemido","vozes","emCima","range","coro","cantiga","unhas","pingos"],a;do a=s[Math.floor(Math.random()*s.length)];while(a===this.anterior);this.anterior=a,this[a]()}desliza({tipo:e="sawtooth",de:t,ate:n,vol:s,dur:a,f:r,q:o=4,lado:l=Ut(-.9,.9),treme:c=0,atraso:h=0}){if(!this.pronto)return;let u=this.c,d=u.currentTime+h,f=u.createOscillator(),p=this.filtro("bandpass",r??t*2,o),_=this.ganho(0),g=u.createStereoPanner();if(f.type=e,g.pan.value=l,f.frequency.setValueAtTime(t,d),f.frequency.exponentialRampToValueAtTime(n,d+a),c){let S=u.createOscillator(),C=this.ganho(c);S.frequency.value=Ut(4.5,6.5),S.connect(C).connect(f.frequency),S.start(d),S.stop(d+a)}_.gain.setValueAtTime(0,d),_.gain.linearRampToValueAtTime(s,d+a*.45),_.gain.linearRampToValueAtTime(0,d+a),f.connect(p).connect(_).connect(g),g.connect(this.eco);let m=this.ganho(.35);g.connect(m).connect(this.geral),f.start(d),f.stop(d+a+.05)}arco(){let e=Ut(420,980),t=Ut(-.9,.9);for(let n of[1,1.06,1.414])this.desliza({de:e*n,ate:e*n*Ut(.86,1.2),vol:.11,dur:Ut(2.6,4.6),f:1900,q:3,lado:t,treme:9})}pancada(){let e=Math.random()<.5?1:3;for(let t=0;t<e;t++)this.nota(48,.55,.7,"sine",t*.62,.004),setTimeout(()=>this.sopro("lowpass",260,2,.6,.22,.9),t*620)}gemido(){let e=Ut(190,300);for(let[t,n]of[[700,.24],[1150,.12]])this.desliza({de:e*1.1,ate:e*.68,vol:n,dur:2.8,f:t,q:7,lado:.6,treme:8})}vozes(){let e=Math.random()<.5?-1:1;for(let t=0;t<9;t++)setTimeout(()=>this.sopro("bandpass",Ut(1300,4200),5,.5,Ut(.08,.26),.25,void 0,e),t*Ut(95,150))}emCima(){for(let e=0;e<5;e++)setTimeout(()=>{this.nota(66,.2,.2),this.sopro("lowpass",190,3,.5,.16,.7,void 0,-.8+e*.4)},e*560)}range(){let e=Ut(150,260);for(let t=0;t<4;t++)this.desliza({de:e*(1+t*.07),ate:e*(1.35+t*.1),vol:.2,dur:.55,f:1100,q:9,lado:-.5,atraso:t*.4,treme:22})}coro(){for(let e of[1,1.0595,1.189,1.498])for(let t of[620,1040])this.desliza({de:220*e,ate:220*e*.985,vol:.055,dur:6,f:t,q:6,treme:3})}cantiga(){let e=Ut(-.8,.8);["mi","sol","f\xE1","r\xE9","d\xF3"].forEach((t,n)=>{let s=yd[t]*1.5*(1-n*.012);for(let[a,r]of[[820,.16],[1500,.08]])this.desliza({tipo:"triangle",de:s*.96,ate:s,vol:r,dur:.95,f:a,q:3,lado:e,treme:5,atraso:n*.8})})}unhas(){let e=Math.random()<.5?-.8:.8;for(let t=0;t<4;t++)this.desliza({de:Ut(1700,2300),ate:Ut(2600,3300),vol:.09,dur:.6,f:3100,q:12,lado:e,treme:130,atraso:t*.13})}pingos(){for(let e=0;e<5;e++)this.nota(Ut(900,1500),.05,.12,"sine",e*Ut(.7,1))}trovao(){for(let e=0;e<4;e++)setTimeout(()=>this.sopro("lowpass",Ut(90,210),.8,Ut(.9,1.6),Ut(1.2,2.8),.9,48,Ut(-.5,.5)),e*Ut(120,420));this.sopro("bandpass",900,.5,.45,.35,.9,200)}em(e,t,n,{f:s,q:a=1.4,vol:r,dur:o,tipo:l="lowpass"}){if(!this.pronto)return;let c=this.c,h=c.currentTime+n,u=this.fonte(),d=this.filtro(l,s,a),f=this.ganho(0),p=c.createPanner();p.panningModel="HRTF",p.refDistance=2.4,p.rolloffFactor=.9,p.positionX.value=e,p.positionY.value=.1,p.positionZ.value=t,f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(r,h+.006),f.gain.exponentialRampToValueAtTime(1e-4,h+o),u.connect(d).connect(f).connect(p),p.connect(this.geral);let _=this.ganho(.55);p.connect(_).connect(this.eco),u.start(h,Math.random()),u.stop(h+o+.05)}passos(e,t,n,s){for(let a=0;a<n;a++){let r=a/Math.max(1,n-1),o=e.x+(t.x-e.x)*r+(a%2?.18:-.18),l=e.z+(t.z-e.z)*r,c=s*(r*.94)+Ut(0,.02);this.em(o,l,c,{f:210,q:2.2,vol:2.6,dur:.17}),this.em(o,l,c+.012,{f:1900,q:3,vol:1.5,dur:.05,tipo:"bandpass"}),a%3===1&&this.em(o,l,c+.05,{f:3300,q:7,vol:.8,dur:.1,tipo:"bandpass"})}}bafo(e,t,n=0){this.em(e,t,n,{f:1150,q:1.6,vol:1.7,dur:.75,tipo:"bandpass"}),this.em(e,t,n+.1,{f:480,q:4,vol:1.6,dur:.6,tipo:"bandpass"})}estala(e=1){for(let t=0;t<5;t++){let n=t*Ut(.018,.05);this.nota(Ut(700,2600),.09*e,.03,"square",n,.001)}this.sopro("bandpass",1500,2,.7*e,.06,.5)}silencio(e){if(!this.pronto)return;let t=this.geral.gain,n=this.c.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(this.volume*.12,n,.03),t.setTargetAtTime(this.volume,n+e,.008)}grito(){if(!this.pronto)return;let e=this.c,t=e.currentTime,n=e.createWaveShaper(),s=new Float32Array(512);for(let r=0;r<512;r++)s[r]=Math.tanh((r/256-1)*5);n.curve=s;let a=this.ganho(0);a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.75,t+.02),a.gain.setValueAtTime(.75,t+.75),a.gain.exponentialRampToValueAtTime(.001,t+1.55),n.connect(a),a.connect(this.geral),a.connect(this.eco);for(let[r,o]of[[520,.35],[787,.3],[1130,.24],[1490,.2]]){let l=e.createOscillator(),c=this.ganho(o),h=e.createOscillator(),u=this.ganho(r*.13);l.type="sawtooth",l.frequency.setValueAtTime(r*.7,t),l.frequency.exponentialRampToValueAtTime(r*1.75,t+.16),l.frequency.exponentialRampToValueAtTime(r*.8,t+1.5),h.type="square",h.frequency.value=Ut(38,71),h.connect(u).connect(l.frequency),l.connect(c).connect(n);for(let d of[l,h])d.start(t),d.stop(t+1.6)}this.sopro("bandpass",2600,.6,1.6,1.3,.8,700),this.nota(33,1,2.2,"sine",0,.004),this.nota(41,.8,1.6,"triangle",0,.004)}arrastada(){for(let e=0;e<3;e++)setTimeout(()=>this.sopro("bandpass",420,1.2,.9,.4,.7,210),e*260);this.nota(39,.7,1.1,"sine",.02)}sopro(e,t,n,s,a,r=.3,o,l=0){if(!this.pronto)return;let c=this.c.currentTime,h=this.fonte(),u=this.filtro(e,t,n),d=this.ganho(0),f=this.c.createStereoPanner();if(f.pan.value=l,o&&u.frequency.exponentialRampToValueAtTime(o,c+a),d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(s,c+Math.min(.012,a/4)),d.gain.exponentialRampToValueAtTime(1e-4,c+a),h.connect(u).connect(d).connect(f),f.connect(this.geral),r){let p=this.ganho(r);f.connect(p).connect(this.eco)}h.start(c,Math.random()),h.stop(c+a+.05)}nota(e,t,n,s="sine",a=0,r=.005){if(!this.pronto)return;let o=this.c.currentTime+a,l=this.c.createOscillator(),c=this.ganho(0);l.type=s,l.frequency.value=e,c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(t,o+r),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.geral),c.connect(this.eco),l.start(o),l.stop(o+n+.05)}passo(e,t){let n=t?.4:.2;this.sopro("lowpass",e?260:560,1.6,n,.15,.5),this.sopro("bandpass",e?800:2300,1.5,n*.25,.05,.4),e&&Math.random()<.09&&this.desliza({de:170,ate:240,vol:.12,dur:.5,f:900,q:9,lado:0,treme:20})}papel(){for(let e=0;e<26;e++)setTimeout(()=>this.sopro("bandpass",Ut(1600,7e3),Ut(1,5),Ut(.08,.36),Ut(.012,.06),.35,void 0,Ut(-.4,.4)),e<17?Ut(0,380):Ut(450,720));for(let e of[51.9,55,77.8])this.nota(e,.3,3.6,"triangle",.12,.03);this.nota(415,.05,3,"sine",.2,.4),this.nota(440,.05,3,"sine",.2,.4),setTimeout(()=>this.vozes(),850)}azulejo(e){for(let t of e?[2100,3370,5200]:[1450,2300])this.nota(t,.06,e?.35:.12);this.sopro("highpass",3e3,1,.14,.04),e&&this.nota(61.7,.3,1.6,"triangle",.05,.02)}partir(){for(let e=0;e<16;e++)this.nota(1300+Math.random()*4600,.1,Ut(.2,.8),"sine",Math.random()*.55);this.sopro("highpass",1700,1,.8,.4,.9),this.nota(44,.5,1.2)}sino(){for(let e of[0,2.1])[[82,.4,7],[164.6,.22,5],[195,.17,4.5],[246,.12,3],[331,.1,2.2]].forEach(([t,n,s])=>this.nota(t,n,s,"sine",e));this.sopro("lowpass",500,1,.4,.1)}coracao(e){for(let[t,n]of[[0,1],[.19,.7]])this.nota(48,e*n,.2,"sine",t,.015),this.nota(96,e*n*.35,.1,"sine",t,.01)}sussurro(){this.vozes()}avistada(e=1){for(let t of[233,247,349,370,988,1046])this.nota(t,.13*e,2.2,"sawtooth",0,.012);this.nota(41,.7*e,1.8),this.sopro("bandpass",1800,.8,.5*e,.5,.9,300)}apaga(){this.sopro("bandpass",700,.8,.8,.5,.6,160),this.nota(36,.6,1.2,"sine",0,.02)}susto(){for(let e of[196,208,277,294,415,440,622,659,1244,1318])this.nota(e*2,.12,1.9,"sawtooth",0,.006);this.desliza({de:1500,ate:420,vol:.9,dur:1.5,f:1700,q:1,lado:0,treme:90}),this.sopro("bandpass",2500,.5,1.4,1.4,.9,400),this.nota(34,1,2,"sine",0,.005)}lencol(){this.sopro("lowpass",1400,.8,.9,.7,.6,200),this.avistada(.8)}acende(){this.sopro("bandpass",3e3,.8,.25,.35,.1,900)}chave(){[3100,4200,3700].forEach((e,t)=>this.nota(e,.06,.25,"sine",t*.07)),this.nota(58,.35,2,"triangle",.1)}porta(){this.range(),this.sopro("lowpass",220,4,.9,1.8,.8,90),this.nota(52,.4,1.6,"triangle",1.5,.01)}trancada(){this.sopro("lowpass",400,2,.6,.09,.6),setTimeout(()=>this.sopro("lowpass",350,2,.55,.09,.6),130)}revirar(){for(let e of[0,.22,.5,.78])setTimeout(()=>this.sopro("bandpass",500+Math.random()*900,1.4,.5,.16,.5),e*1e3);this.nota(70,.2,.5,"triangle")}tique(){this.sopro("bandpass",2600,6,.6,.03,.5),this.nota(190,.12,.08)}cravo(e,t=.12){let n=yd[e];for(let[s,a]of[[1,1],[2,.6],[3,.4],[1.004,.7]])this.nota(n*s,t*a,1.5,"sawtooth",0,.002);this.sopro("highpass",4e3,1,.1,.02)}caixinha(e,t=.7){e.forEach((n,s)=>{let a=yd[n]*4*(1-s*.006);this.nota(a,.13,2.4,"sine",s*t),this.nota(a*2.76,.035,.8,"sine",s*t),this.nota(a*1.018,.05,2,"sine",s*t+.03)})}};var Pi=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n},Md=(i,e,t)=>{let n=Pi("button",i,e);return n.append(Pi("span","tecla",` (${t})`)),n},Ch=class{constructor(e,t,n){this.raiz=e,this.som=t,this.aoFechar=n,this.aberto=!1,this.espreitar=!1}abrir(e,t,n,{aoColocar:s,aoNome:a,podeNome:r=!0}){this.podeNome=r,this.aberto=!0,this.n=e,this.feitas=n,this.giros={},this.postas={},this.sel=null,this.aoColocar=s,this.aoNome=a,this.painel=t;let o=180,l=o/nn.peca,c=bt(o*4,o*5,m=>{t.grande??=t.inteira(2048),m.drawImage(t.vazio?t.grandeVazia??=t.inteira(2048,!0):t.grande,-nn.x*l,-nn.y*l,2048*l,1024*l)});this.raiz.replaceChildren(),this.raiz.hidden=!1,this.raiz.className="restauro";let h=Pi("div","restauro-caixa");this.grelha=Pi("div","restauro-grelha");let u=fn[e];for(let m=0;m<20;m++){let S=u.find(x=>x.celula===m),C=Pi(S?"button":"div","celula"),R=m%4,A=Math.floor(m/4),M=bt(o,o,x=>x.drawImage(c,-R*o,-A*o));C.append(M),S&&(C.type="button",C.dataset.celula=m,C.setAttribute("aria-label",`Falha na linha ${A+1}, coluna ${R+1}`),n.includes(S.id)?this.fixar(C,m):(C.classList.add("falha"),C.addEventListener("click",()=>this.postas[m]?this.rodarPosta(m):this.colocar(this.sel,m)))),this.grelha.append(C)}this.lado=Pi("div","restauro-lado"),this.titulo=Pi("h2","",`Painel ${e}`),this.nota=Pi("p","restauro-nota","Arrasta a pe\xE7a para um buraco da parede."),this.nota.setAttribute("role","status"),this.tabuleiro=Pi("div","tabuleiro");let d=Pi("div","restauro-acoes"),f=Md("botao","Rodar","R");f.type="button",f.addEventListener("click",()=>this.rodar());let p=Md("botao","Olhar para tr\xE1s","Espa\xE7o");p.type="button";let _=m=>S=>{S.preventDefault(),this.espreitar=m,m&&p.setPointerCapture?.(S.pointerId)};p.addEventListener("pointerdown",_(!0)),p.addEventListener("pointerup",_(!1)),p.addEventListener("pointercancel",_(!1));let g=Md("botao fraco","Afastar-te","Esc");g.type="button",g.addEventListener("click",()=>this.fechar()),d.append(f,p,g),this.acoes=d,this.lado.append(this.titulo,this.nota,this.tabuleiro,d),h.append(this.grelha,this.lado),this.raiz.append(h),this.pecas(),this.verFim(),(this.tabuleiro.querySelector("button")??g).focus()}fixar(e,t){e.replaceChildren(this.painel.peca(t)),e.classList.remove("falha","erro","posta"),e.classList.add("certa")}pecas(){let e=fn[this.n].filter(t=>!this.feitas.includes(t.id)&&this.tenho?.includes(t.id)&&!Object.values(this.postas).includes(t.id));e.some(t=>t.id===this.sel)||(this.sel=e[0]?.id??null),this.grelha.classList.toggle("a-espera",!!this.sel),this.tabuleiro.replaceChildren(...e.map(t=>{this.giros[t.id]??=t.giro;let n=Pi("button","peca"+(this.sel===t.id?" escolhida":""));n.type="button",n.dataset.id=t.id,n.setAttribute("aria-label",`Pe\xE7a ${fn[this.n].indexOf(t)+1}`),n.setAttribute("aria-pressed",String(this.sel===t.id));let s=this.painel.peca(t.celula);return s.style.transform=`rotate(${this.giros[t.id]*90}deg)`,n.append(s),n.addEventListener("click",()=>{if(this.arrastou){this.arrastou=!1;return}this.sel=t.id,this.som.azulejo(!1),this.nota.textContent="Agora escolhe o buraco.",this.pecas(),this.tabuleiro.querySelector(".escolhida")?.focus()}),n.addEventListener("pointerdown",a=>this.arrastar(a,n,t.id)),n}))}arrastar(e,t,n){if(e.button)return;let s=e.clientX,a=e.clientY,r=!1,o=null;this.arrastou=!1;let l=u=>{t.style.pointerEvents="none";let d=document.elementFromPoint(u.clientX,u.clientY)?.closest?.(".celula");return t.style.pointerEvents="",d},c=u=>{if(u.pointerId!==e.pointerId)return;let d=u.clientX-s,f=u.clientY-a;if(!r&&Math.hypot(d,f)<6)return;r=!0,t.classList.add("no-ar"),t.style.transform=`translate(${d}px,${f}px)`;let p=l(u);p!==o&&(o?.classList.remove("por-cima"),o=p?.classList.contains("falha")?p:null,o?.classList.add("por-cima"))},h=u=>{if(u.pointerId!==e.pointerId)return;for(let[f,p]of[["pointermove",c],["pointerup",h],["pointercancel",h]])removeEventListener(f,p);if(t.classList.remove("no-ar"),t.style.transform="",o?.classList.remove("por-cima"),!r)return;this.arrastou=!0,setTimeout(()=>{this.arrastou=!1});let d=u.type==="pointerup"?l(u):null;d?.classList.contains("falha")?this.colocar(n,Number(d.dataset.celula)):this.nota.textContent="Larga a pe\xE7a em cima de um buraco."};addEventListener("pointermove",c),addEventListener("pointerup",h),addEventListener("pointercancel",h)}celula(e){return this.grelha.querySelector(`[data-celula="${e}"]`)}colocar(e,t){let n=fn[this.n].find(r=>r.id===e),s=this.celula(t);if(this.postas[t])return;if(!n){this.nota.textContent=this.feitas.length+Object.keys(this.postas).length<fn[this.n].length?"A pe\xE7a que falta aqui ainda est\xE1 na casa.":"Roda as pe\xE7as que j\xE1 puseste.";return}if(n.celula!==t){this.sel=e,this.som.azulejo(!1),this.nota.textContent="Esta pe\xE7a n\xE3o \xE9 daqui. Experimenta outro buraco.",s.classList.remove("erro"),s.offsetWidth,s.classList.add("erro"),this.pecas();return}this.postas[t]=e;let a=this.painel.peca(t);a.style.transform=`rotate(${this.giros[e]*90}deg)`,s.replaceChildren(a),s.classList.remove("erro"),s.classList.add("posta"),this.som.azulejo(!1),this.ultima=t,this.pecas(),this.giros[e]%4?(this.nota.textContent="\xC9 aqui, mas est\xE1 virada. Clica nela para a rodar.",s.setAttribute("aria-label","Pe\xE7a virada. Rodar"),s.focus()):this.assenta(t)}rodarPosta(e){let t=this.postas[e],n=this.celula(e);this.ultima=e,this.giros[t]++,n.firstChild.style.transform=`rotate(${this.giros[t]*90}deg)`,this.som.azulejo(!1),this.giros[t]%4===0&&this.assenta(e)}assenta(e){this.feitas.push(this.postas[e]),delete this.postas[e],this.ultima=null;let t=this.celula(e);this.som.azulejo(!0),this.fixar(t,e),t.disabled=!0,t.setAttribute("aria-label","Pe\xE7a encaixada"),this.nota.textContent="Encaixou.",this.pecas(),this.aoColocar([...this.feitas]),this.verFim(),(this.tabuleiro.querySelector("button")??this.grelha.querySelector(".posta"))?.focus()}rodar(){if(this.ultima!=null&&this.postas[this.ultima]){this.rodarPosta(this.ultima);return}let e=Object.keys(this.postas)[0];if(e){this.rodarPosta(Number(e));return}if(!this.sel){this.nota.textContent="N\xE3o tens pe\xE7as para rodar.";return}this.giros[this.sel]++;let t=this.tabuleiro.querySelector(`[data-id="${this.sel}"] canvas`);t&&(t.style.transform=`rotate(${this.giros[this.sel]*90}deg)`),this.som.azulejo(!1)}verFim(){if(this.feitas.length<fn[this.n].length){!this.tabuleiro.children.length&&!Object.keys(this.postas).length&&(this.nota.textContent="Ainda faltam pe\xE7as. Procura-as pela casa.");return}if(this.n!==3){if(!this.podeNome){this.nota.textContent="O painel est\xE1 inteiro. Falta reparar o painel 3.";return}[...this.grelha.children].forEach((e,t)=>e.replaceChildren(this.painel.peca(t))),this.grelha.classList.add("inteira"),this.titulo.textContent="Diz-lhe o nome",this.nota.textContent=`O retrato est\xE1 inteiro. ${n0[this.n]}`,this.tabuleiro.replaceChildren(...e0.map(e=>{let t=Pi("button","botao nome",e);return t.type="button",t.addEventListener("click",()=>{this.aoNome(e)||(t.disabled=!0,this.nota.textContent="N\xE3o \xE9 esse o nome. Atr\xE1s de ti, a loi\xE7a estala.")}),t})),this.acoes.firstChild.hidden=!0,this.tabuleiro.querySelector("button").focus()}}fechar(){this.aberto&&(this.aberto=!1,this.espreitar=!1,this.raiz.hidden=!0,this.raiz.replaceChildren(),this.aoFechar())}};var os=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n},rs=(i,e,t)=>{let n=os("button",`botao ${e}`,i);return n.type="button",n.addEventListener("click",t),n},yy=["d\xF3","r\xE9","mi","f\xE1","sol","l\xE1","si"],Ph=class{constructor(e,t,n){this.raiz=e,this.som=t,this.aoFechar=n,this.aberto=!1,this.espreitar=!1}montar(e,t,n,s){this.aberto=!0,this.raiz.hidden=!1,this.raiz.className="restauro",this.nota=os("p","restauro-nota",t),this.nota.setAttribute("role","status");let a=rs("Olhar para tr\xE1s","",()=>{});a.append(os("span","tecla"," (Espa\xE7o)"));let r=h=>u=>{u.preventDefault(),this.espreitar=h,h&&a.setPointerCapture?.(u.pointerId)};a.addEventListener("pointerdown",r(!0)),a.addEventListener("pointerup",r(!1)),a.addEventListener("pointercancel",r(!1));let o=os("div","restauro-acoes"),l=os("div","restauro-lado"),c=os("div","restauro-caixa");o.append(...s,a,rs("Afastar-te","fraco",()=>this.fechar())),l.append(os("h2","",e),this.nota,o),c.append(n,l),this.raiz.replaceChildren(c)}relogio(e){let t=11,n=25,s=bt(520,520,()=>{});s.className="relogio",s.setAttribute("role","img");let a=()=>{let o=s.getContext("2d");o.setTransform(1,0,0,1,260,260),o.clearRect(-260,-260,520,520);let l=o.createRadialGradient(-60,-80,20,0,0,260);l.addColorStop(0,"#e9e2cb"),l.addColorStop(1,"#8d8060"),o.fillStyle="#2a1a0c",o.beginPath(),o.arc(0,0,256,0,7),o.fill(),o.fillStyle=l,o.beginPath(),o.arc(0,0,236,0,7),o.fill(),o.fillStyle=o.strokeStyle="#1b1510",o.font="40px Bodoni, serif",o.textAlign="center",o.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((c,h)=>{let u=h/6*Math.PI;o.save(),o.translate(Math.sin(u)*190,-Math.cos(u)*190),o.rotate(u),o.fillText(c,0,0),o.restore()});for(let c=0;c<60;c++){let h=c/30*Math.PI;o.lineWidth=c%5?1.5:5,o.beginPath(),o.moveTo(Math.sin(h)*218,-Math.cos(h)*218),o.lineTo(Math.sin(h)*230,-Math.cos(h)*230),o.stroke()}for(let[c,h,u]of[[(t%12+n/60)/6*Math.PI,118,13],[n/30*Math.PI,182,8]])o.lineWidth=u,o.lineCap="round",o.beginPath(),o.moveTo(-Math.sin(c)*26,Math.cos(c)*26),o.lineTo(Math.sin(c)*h,-Math.cos(c)*h),o.stroke();o.beginPath(),o.arc(0,0,14,0,7),o.fill(),s.setAttribute("aria-label",`Rel\xF3gio a marcar ${t} horas e ${n} minutos`)},r=(o,l)=>{t=(t+o+11)%12+1,n=(n+l+60)%60,this.som.tique(),this.nota.textContent=`${t} h ${String(n).padStart(2,"0")}`,a()};a(),this.montar("O rel\xF3gio parado","Os ponteiros mexem-se. O p\xEAndulo n\xE3o.",s,[rs("Hora: avan\xE7ar","",()=>r(1,0)),rs("Hora: recuar","",()=>r(-1,0)),rs("Minutos: avan\xE7ar","",()=>r(0,5)),rs("Minutos: recuar","",()=>r(0,-5)),rs("Abrir a caixa","largo",()=>{t===fd.h&&n===fd.m?(this.fechar(),e()):(this.som.trancada(),this.nota.textContent="A caixa n\xE3o abre. N\xE3o \xE9 esta a hora.")})]),this.raiz.querySelector("button").focus()}cravo(e,t){let n=[],s=os("div","cravo");for(let a of yy)s.append(rs(a,"tecla-cravo",()=>{if(this.som.cravo(a),n.push(a),Sa[n.length-1]!==a){n=[],this.nota.textContent="N\xE3o \xE9 assim. Algu\xE9m na sala suspirou.",t();return}this.nota.textContent=n.join(", "),n.length===Sa.length&&(s.querySelectorAll("button").forEach(r=>{r.disabled=!0}),setTimeout(()=>{this.aberto&&(this.fechar(),e())},700))}));this.montar("O cravo","Falta-lhe a cantiga. S\xE3o cinco notas.",s,[]),s.querySelector("button").focus()}torneiras(e){let t=[1,1,1],n=os("div","torneiras"),s=["Poente","Meio","Nascente"],a=(r,o)=>{r.firstChild.style.transform=`rotate(${t[o]*90}deg)`,r.lastChild.textContent=`${s[o]}: ${t[o]}`,r.setAttribute("aria-label",`Torneira ${["do poente","do meio","do nascente"][o]}, ${t[o]} voltas`)};s.forEach((r,o)=>{let l=rs("","torneira",()=>{t[o]=(t[o]+1)%5,a(l,o),this.som.tique(),this.nota.textContent=t[o]?"A \xE1gua mexe-se l\xE1 em baixo.":"Fechada."});l.append(bt(200,200,c=>{c.translate(100,100),c.strokeStyle="#6b7078",c.lineWidth=20,c.beginPath(),c.arc(0,0,78,0,7),c.stroke(),c.strokeStyle="#868c95",c.lineWidth=14;for(let h=0;h<4;h++)c.rotate(Math.PI/2),c.beginPath(),c.moveTo(0,0),c.lineTo(0,-74),c.stroke();c.fillStyle="#b5482c",c.beginPath(),c.arc(0,-78,13,0,7),c.fill(),c.fillStyle="#3a3e45",c.beginPath(),c.arc(0,0,22,0,7),c.fill()}),os("span","")),a(l,o),n.append(l)}),this.montar("As tr\xEAs torneiras","Cada clique d\xE1 uma volta. Depois da quarta, fecha.",n,[rs("Abrir o ralo","largo",()=>{t.every((r,o)=>r===s0[o])?(this.fechar(),e()):(this.som.trancada(),this.nota.textContent="A \xE1gua sobe em vez de descer. N\xE3o s\xE3o estas as voltas.")})]),n.querySelector("button").focus()}fechar(){this.aberto&&(this.aberto=!1,this.espreitar=!1,this.raiz.hidden=!0,this.raiz.replaceChildren(),this.aoFechar())}};var Tr=class{constructor(e,t){this.tela=e,this.teclas=new Set,this.dx=this.dy=0,this.manipulo={x:0,y:0},this.correrToque=!1,this.devagarToque=!1,this.toque=t,this.sens=1,this.ativo=!1,this.aoTecla=()=>{},this.aoPrender=()=>{};let n=this.fim=new AbortController,s=(l,c,h)=>l.addEventListener(c,h,{signal:n.signal});s(window,"keydown",l=>{l.target.closest?.("input,select")||(l.repeat||this.aoTecla(l),this.ativo&&(this.teclas.add(l.code),/^(Arrow|Space)/.test(l.code)&&l.preventDefault()))}),s(window,"keyup",l=>{this.teclas.delete(l.code),this.aoLargar?.(l)}),s(window,"blur",()=>{this.teclas.clear(),this.arrasta=null}),s(document,"pointerlockchange",()=>{let l=!this.preso&&this.largado;this.largado=!1,l||this.aoPrender(this.preso)}),s(window,"mousemove",l=>{this.ativo&&(this.preso||this.arrasta==="rato")&&(this.dx+=l.movementX,this.dy+=l.movementY)}),e.addEventListener("mousedown",()=>{!this.ativo||this.toque||(this.preso?this.aoClique?.():(this.arrasta="rato",this.prender()))}),s(window,"mouseup",()=>{this.arrasta==="rato"&&(this.arrasta=null)});let a=null,r=0,o=0;e.addEventListener("pointerdown",l=>{l.pointerType==="mouse"||a!==null||(a=l.pointerId,r=l.clientX,o=l.clientY)}),s(window,"pointermove",l=>{l.pointerId===a&&(this.ativo&&(this.dx+=(l.clientX-r)*2.4,this.dy+=(l.clientY-o)*2.4),r=l.clientX,o=l.clientY)});for(let l of["pointerup","pointercancel"])s(window,l,c=>{c.pointerId===a&&(a=null)})}desligar(){this.soltar(),this.fim.abort()}get preso(){return document.pointerLockElement===this.tela}prender(){if(!this.toque)try{this.tela.requestPointerLock()?.catch?.(()=>{})}catch{}}soltar(){this.preso&&(this.largado=!0,document.exitPointerLock())}ligarManipulo(e){let t=e.firstElementChild,n=null,s=r=>{let o=e.getBoundingClientRect(),l=o.width/2,c=(r.clientX-o.left-l)/l,h=(r.clientY-o.top-l)/l,u=Math.hypot(c,h);u>1&&(c/=u,h/=u),this.manipulo={x:c,y:h},t.style.transform=`translate(${c*l*.6}px,${h*l*.6}px)`},a={signal:this.fim.signal};e.addEventListener("pointerdown",r=>{n=r.pointerId,e.setPointerCapture(n),s(r)},a),e.addEventListener("pointermove",r=>{r.pointerId===n&&s(r)},a);for(let r of["pointerup","pointercancel"])e.addEventListener(r,o=>{o.pointerId===n&&(n=null,this.manipulo={x:0,y:0},t.style.transform="")},a)}ler(e){let t=(...l)=>l.some(c=>this.teclas.has(c))?1:0,n=t("KeyD")-t("KeyA")+this.manipulo.x,s=t("KeyS","ArrowDown")-t("KeyW","ArrowUp")+this.manipulo.y,a=Math.hypot(n,s);a>1&&(n/=a,s/=a);let r=.0021*this.sens,o={x:n,z:s,correr:!!t("ShiftLeft","ShiftRight")||this.correrToque,devagar:!!t("KeyC")||this.devagarToque,yaw:-this.dx*r+(t("ArrowLeft")-t("ArrowRight"))*1.9*e*this.sens,pitch:-this.dy*r};return this.dx=this.dy=0,o}};var g0="figuras.cap1.v3",Go=[3,2,5,7],My=[2,5,7],bd={calmo:{meigos:!0,veloz:.95,graca:3,vela:600,regresso:100,apagao:[45,80]},normal:{veloz:1.6,graca:1.5,vela:420,regresso:100,apagao:[18,34]},terror:{veloz:2,graca:1,vela:240,regresso:70,apagao:[14,28],todas:!0}},by=()=>({passo:"vela",vela:100,pecas:[],feitas:{2:[],3:[],5:[],7:[]},nomes:[],chaves:[],abertas:[],docs:[],cotos:[],vistos:[],mortes:0,tempo:0,...o0()}),Ke=i=>document.querySelector(i);async function x0({novo:i,opcoes:e,progresso:t,aoSair:n,aoAcabar:s}){ah(vr);let a=Oo("noiva"),r=Oo("noiva-leve"),o=matchMedia("(prefers-reduced-motion: reduce)").matches,l=matchMedia("(pointer: coarse)").matches,c={...bd[e.dificuldade]??bd.normal},h=by();if(!i)try{h={...h,...JSON.parse(localStorage.getItem(g0))}}catch{}h.ajuda=!!c.meigos;let u=()=>{try{localStorage.setItem(g0,JSON.stringify(h))}catch{}},d=e.qualidade==="auto"?l?"baixa":"alta":e.qualidade,f=Ke("#mundo"),p=new pr({antialias:d==="baixa",powerPreference:"high-performance"}),_=Math.min(devicePixelRatio,d==="alta"?1.5:1);p.shadowMap.enabled=!0,p.shadowMap.type=Es,p.toneMapping=ws,f.replaceChildren(p.domElement);let g=new ca;g.background=new Xe("#0a1226"),g.fog=new la("#05070e",.03);let m=new Rn(66,1,.05,80);m.rotation.order="YXZ",g.add(m);let S=new Ss("#6d86c4","#1a120c",.24);g.add(S);let C=new ga("#8fb0ff",4.2);C.position.set(12.5,0,-16).addScaledVector(ud,32),C.target.position.set(12.5,0,-16),Object.assign(C.shadow.camera,{left:-21,right:21,top:13,bottom:-13,near:1,far:70}),C.castShadow=!0,C.shadow.mapSize.set(d==="baixa"?1024:3072,d==="baixa"?1024:2048),C.shadow.bias=-.0012,C.shadow.normalBias=.03,C.shadow.autoUpdate=!1,g.add(C,C.target);let R=new ni("#ffa04a",9,9,1.6);R.position.set(-2.4,1.35,3.25);let A=new ni("#ff9238",2.2,5,1.7);A.position.set(6.35,1.35,-6.3),g.add(R,A);let M=new ni("#ff8a30",5,8,1.6);M.position.set(15,1.45,-6.6);let x=new ni("#ff7a3a",4.5,7,1.6);x.position.set(15.8,1.1,-16.5),d!=="baixa"&&g.add(M,x);let y=new ni("#ff8a38",4,7,1.6);y.position.set(28.1,1.25,-23.75);let U=new ni("#ff9040",3.6,7.5,1.6);U.position.set(20,1.3,-16.3),d!=="baixa"&&g.add(y,U);let P=oh();t(.1,"A abrir o pal\xE1cio");let{paineis:v,panoMesh:E,portas:b}=await Jp(g,P,d,I=>t(.1+I*.7,"A limpar os azulejos")),z=!1,N=[];if(d!=="baixa")for(let[I,B,se,X]of Zp){let fe=new Lo(new dn(1.44,2.14),{textureWidth:512,textureHeight:760,color:"#8a9099",clipBias:.003,multisample:0});fe.position.set(I+(se?X*.066:0),1.27,B+(se?0:X*.066)),fe.rotation.y=se?X*Math.PI/2:X>0?0:Math.PI,fe.visible=!1,fe.userData.f=Je(se?X:0,0,se?0:X);let ot=fe.onBeforeRender;fe.onBeforeRender=(...Ge)=>{z||(z=!0,ot.call(fe,...Ge),z=!1)},g.add(fe),N.push(fe)}let{mao:G,maoEsq:L,cera:$,chama:Z,M_pele:ie,M_mao:ye,chamaDe:De}=Sh(m),it=0,oe=()=>{it=1},Pe=[[-2.53,1.17],[-2.4,1.22],[-2.27,1.17]].map(([I,B])=>[I,B,3.25]).concat([[6.22,1.11,-6.3],[6.35,1.16,-6.3],[6.48,1.11,-6.3],[15,.98,-6.45],[15,.94,-6.75],[15.98,.7,-16.45],[28.1,1,-23.75],[20,1.04,-16.3]]).map(I=>{let B=De(.085);return B.position.set(...I),g.add(B),B}),Ae=()=>{for(let[I,B,se]of[[28.1,.82,-23.75],[20,.86,-16.3]]){let X=new je(new kt(.018,.022,.14,14).translate(0,.07,0),P.cera);X.position.set(I,B,se),g.add(X)}},Be=new ni("#ffa04a",0,15,1.55);Be.castShadow=!0,Be.shadow.mapSize.setScalar(d==="alta"?768:384),Be.shadow.bias=-.004,Be.shadow.normalBias=.02,Be.shadow.camera.near=.12,g.add(Be),G.traverse(I=>{I.castShadow=!1}),Ae(),t(.82,"A noiva veste-se");let Re=await a,Qe=!!g.userData.espelho,At=Qp(g,await r,Qe),qe=ph(fh()),tt=new ba(g,Re,Qe),dt=[tt,...At];qe.visible=!1,qe.scale.setScalar(.55),m.add(qe);let le=new ba(g,Re),ae=le.corpo,Ee=new bn({color:"#010103"});le.pose(1),ae.traverse(I=>{I.isMesh&&(I.material=Ee,I.castShadow=!1)});let He=new Map,Ie=Th(),ht=(I,B,se)=>{let X=new Ht;B.castShadow=!0,B.receiveShadow=!0;let fe=new ys(new Ji({map:Ie,blending:Yn,depthWrite:!1,transparent:!0}));fe.position.y=.05,X.add(B,fe),X.position.set(...se),X.userData.brilho=fe,g.add(X),He.set(I,X)},pe=new Ht;for(let I of G.children.slice(0,4))pe.add(I.clone());ht("vela",pe,[-1.45,.875,3.55]);for(let[I,B]of Object.entries(Ci))ht(I,new je(new jt(.2,.006,.28).rotateY(I.length*.7),P.papel),B.pos);for(let[I,B]of Object.entries(xh))ht(I,new je(new kt(.018,.02,.09,12).rotateZ(1.57).translate(0,.02,0),P.cera),B);for(let I of Go)for(let B of fn[I].filter(se=>se.pos)){let se=new tn(v[I].painel.peca(B.celula,128));se.colorSpace=Bt;let X=new je(new jt(.2,.016,.2),[P.barro,P.barro,new Jt({map:se,roughness:.25}),P.barro,P.barro,P.barro]);X.rotation.y=B.celula,ht(B.id,X,B.pos)}ht("chaveCaves",(()=>{let I=new Ht,B=new je(new Cn(.03,.007,8,20),P.ouro),se=new je(new jt(.1,.012,.012),P.ouro),X=new je(new jt(.02,.012,.035),P.ouro);return B.rotation.x=1.57,se.position.x=.08,X.position.set(.12,0,.02),I.add(B,se,X),I})(),[-2,.885,3.3]),v.tapado.painel.figura={objeto:"pincel",criada:1},v.tapado.painel.vazio=!0,v.tapado.painel.desenhar();let{composer:mt,grao:Rt,bloom:W}=Eh(p,g,m,d),Yt=()=>{let I=innerWidth,B=innerHeight;p.setPixelRatio(_),p.setSize(I,B),m.aspect=I/B,m.fov=I<B?78:66,m.updateProjectionMatrix(),mt&&(mt.setPixelRatio(_),mt.setSize(I,B),W.setSize(I*_/2,B*_/2))},gt=new AbortController;addEventListener("resize",Yt,{signal:gt.signal}),Yt();let ve=new Er;ve.volume=e.volume,ve.ligar();let de=new Ah(g,{lua:C,ceu:S,som:ve,qualidade:d,reduzir:o,vulto:ae}),ct=new Tr(p.domElement,l);ct.sens=e.sensibilidade,p.toneMappingExposure=e.brilho*1.15;let q={x:.6,z:5.6,yaw:.35,pitch:-.05,passoD:0,bob:0,giro:0},Ve=new xr(.34,(I,B)=>B<.05),D=new Ch(Ke("#restauro"),ve,()=>jn()),w=new Ph(Ke("#restauro"),ve,()=>jn()),Q=()=>D.aberto?D:w.aberto?w:null,ge=()=>!!Q()?.espreitar,ne="jogo",Me=null,be=0,te=0,re=0,xe=0,Ue=0,O=!0,ee=0,ce=30,Se=0,Le=null,Fe=null,at=6,me=0,st=null,Te=(I,B=4.5)=>{Ke("#legenda").textContent=I,Ke("#legenda").classList.add("ver"),be=xe+B},ze=(I,B=2.5)=>{e.legendas&&xe>be-.2&&Te(`[${I}]`,B)},xt=()=>h.passo!=="vela"&&h.vela>0,Gt=()=>{let I=_d(h).find(B=>!B.feita);Ke("#objetivo").textContent=I?.titulo??"",Ke("#pecas").textContent=I?.dica??"",Ke("#vela").hidden=h.passo==="vela"},un=I=>{h.passo=I,Gt(),Ke("#objetivo").classList.remove("novo"),Ke("#objetivo").offsetWidth,Ke("#objetivo").classList.add("novo"),u(),cs(4)},cs=I=>{for(let B of dt)B.ativa&&(B.espera=Math.max(B.espera,I));ce=Math.max(ce,I+6)},oi=I=>{for(let B of["documento","pausa","morte","fim"])Ke(`#${B}`).hidden=B!==I;Ke("#hud").classList.toggle("longe",!!I)};function jn(){ne="jogo",ct.ativo=!0,oi(null),ct.prender(),ve.pausar(!1)}let kn=I=>{ne=I,ct.ativo=!1,ct.teclas.clear(),ct.soltar()},yi=()=>{ne==="jogo"&&(kn("pausa"),Ke("#legenda").classList.remove("ver"),be=0,Us(),oi("pausa"),ve.pausar(!0),u(),Ke("#continuar-jogo").focus())},Jn=I=>{let B=Ci[I];kn("documento"),ve.papel(),Ke("#documento h2").textContent=B.titulo,Ke("#documento-texto").replaceChildren(...B.texto.map(se=>Object.assign(document.createElement("p"),{textContent:se}))),oi("documento"),Ke("#fechar-documento").focus()},Us=()=>{let I=_d(h),B=I.findIndex(fe=>!fe.feita);Ke("#missoes").replaceChildren(...I.map((fe,ot)=>{let Ge=document.createElement("li");if(Ge.className=fe.feita?"feita":ot===B?"agora":"",Ge.append(Object.assign(document.createElement("strong"),{textContent:fe.titulo})),fe.feita?Ge.append(Object.assign(document.createElement("span"),{className:"so-leitor",textContent:" (feita)"})):ot===B&&Ge.append(Object.assign(document.createElement("p"),{textContent:fe.dica})),ot===B&&fe.pistas?.length){let Mt=document.createElement("ul");Mt.className="pistas",Mt.append(...fe.pistas.map(sn=>Object.assign(document.createElement("li"),{textContent:sn}))),Ge.append(Mt)}return Ge})),m0(Ke("#planta"),q,h,I[B]),Ke("#caderno").replaceChildren(...h.docs.map(fe=>{let ot=document.createElement("li"),Ge=document.createElement("button");return Ge.type="button",Ge.textContent=Ci[fe].titulo,Ge.addEventListener("click",()=>{ve.pausar(!1),Jn(fe)}),ot.append(Ge),ot}));let X=Object.entries(Ci).filter(([,fe])=>fe.memoria);Ke("#memorias").textContent=`Mem\xF3rias encontradas: ${X.filter(([fe])=>h.docs.includes(fe)).length} de ${X.length}.${h.chaves.length?` Chaves no bolso: ${h.chaves.join(" e ")}.`:""}`},hs=(I,B)=>{h.pecas.push(B),ve.azulejo(!0),he(),I===3&&h.passo==="contrato"?un("tres"):(Gt(),u());let se=fn[I].filter(X=>!h.pecas.includes(X.id)).length;Te(`Azulejo do painel ${I}. ${se?`Falta${se>1?"m":""} ${se}. `:"J\xE1 os tens todos. "}Leva-o ao painel ${I}, na parede ${v[I].lado<0?"esquerda":"direita"} da galeria.`,5)},wn=["Nada. S\xF3 p\xF3.","Nada. Algu\xE9m procurou aqui antes de ti.","Est\xE1 vazio. E morno.","Nada. Os teus dedos v\xEAm pretos.","S\xF3 cacos, e nenhum \xE9 teu."],us=I=>{h.vistos.push(I);let B=Object.keys(h.onde).find(X=>h.onde[X]===I),se=h.surpresas[I];if(B){hs(Go.find(X=>fn[X].some(fe=>fe.id===B)),B);return}if(u(),se==="coto")h.vela=Math.min(100,h.vela+35),ve.acende(),Te("Um coto de vela. A chama fica mais alta.",3);else if(se==="susto"){te=1,ee=Math.max(ee,1.1),ve.apaga();let X=q.yaw+Math.PI;ve.bafo(q.x-Math.sin(X)*1.2,q.z-Math.cos(X)*1.2),setTimeout(()=>{O&&ne==="jogo"&&(ve.avistada(.9),Te("Uma m\xE3o fria agarrou a tua. J\xE1 largou.",4))},700)}else Te(wn[h.vistos.length%wn.length],3)},li=()=>["chave","porta"].includes(h.passo),j=(I=!1)=>{tt.veloz=1+h.nomes.length*.1,["damas","chave","porta"].includes(h.passo)?(!tt.ativa||I)&&tt.acordar(...li()?[4.2,-8.6]:tt.casa,4):tt.adormecer(),At.forEach((B,se)=>{if(h.passo==="vela"||li()&&se>6){B.adormecer();return}B.zona=li()?"galeria":B.zonaInicial??=B.zona,B.veloz=li()?.95:.75,(!B.ativa||I)&&(li()?B.acordar(se%2?1.5:-1.4,-4.5-se*3.4,1):B.acordar(...B.casa,.5),B.olharPara(q.x,q.z))})},J=(I,B)=>{let se=b[I],X=gi.find(fe=>fe.id===I);rh(X),X.eixo==="z"?(se.position.set(X.x-.68,1.2,X.z-.75),se.rotation.y=Math.PI/2):(se.position.set(X.x+.8,1.2,X.z-.68),se.rotation.y=Math.PI/2),B&&(Ve.refazer(),C.shadow.needsUpdate=!0)},he=()=>{for(let[B,se]of He)se.visible=B==="vela"?h.passo==="vela":B==="chaveCaves"?h.passo==="chave":Ci[B]?!0:xh[B]?!h.cotos.includes(B):!h.pecas.includes(B);for(let B of Go){let se=v[B].painel,X=h.feitas[B];se.buracos=new Set(fn[B].filter(fe=>!X.includes(fe.id)).map(fe=>fe.celula)),se.vazio=B!==3&&h.passo==="damas"&&!h.nomes.includes(B),se.desenhar()}let I=["pano","chave","porta"].includes(h.passo);E.position.y=I?.12:1.25,E.scale.y=I?.1:1,E.position.x=I?-2.45:-2.58,C.shadow.needsUpdate=!0},Ne=()=>{un("damas"),D.fechar(),ve.sino(),ze("um rel\xF3gio bate as duas"),he(),j(),setTimeout(()=>{O&&(ve.partir(),Te("Alguma coisa se partiu. H\xE1 tr\xEAs lugares vazios na parede, e algu\xE9m de v\xE9u ao fundo da casa. Carrega em Tab para veres as miss\xF5es com calma.",8))},3e3)},We=I=>B=>{h.feitas[I]=B,u(),he(),I===3&&B.length===3&&setTimeout(Ne,900)},rt=(I,B,se)=>{Ve.apontar(q.x,q.z);let X=Ve.sitio(B,se,(fe,ot)=>!ss(q.x,q.z,fe,ot)&&(!I.zona||Tn(fe,ot)===I.zona)&&!dt.some(Ge=>Ge!==I&&Ge.ativa&&Math.hypot(Ge.x-fe,Ge.z-ot)<.9));if(X){let fe={x:I.x,z:I.z};I.por(...X),I.espera=Math.max(I.espera,4),ve.passos(fe,{x:I.x,z:I.z},7,1.3),I.olharPara(q.x,q.z),I.graca=c.graca}return!!X},It=I=>B=>B!==t0[I]?(h.vela=Math.max(6,h.vela-20),ve.partir(),tt.ativa&&rt(tt,10,20),cs(3),!1):(h.nomes.push(I),D.fechar(),ve.caixinha([...Sa,"mi"],.42),Te(i0[I],7),h.nomes.length===3?(un("pano"),setTimeout(()=>{O&&(ve.lencol(),Te("Ao fundo da galeria, o pano caiu da parede.",6))},7200)):(u(),Gt()),he(),j(),!0),Pt=null,Vt=new as(0,1024);Vt.figura={objeto:"pincel",criada:1};let T=null,H=(I,B)=>{Pt.feito.has(I)||(Pt.feito.add(I),B())},K=1,V=1.17,Y=2,_e=2.75,Oe=I=>{let B=Le,se=Ue+=I,X=Pt,fe=(Fs,ta)=>{let Mi=gn((se-Fs)/(ta-Fs),0,1);return Mi*Mi*(3-2*Mi)},ot=fe(Y,_e-.1),Ge=o?0:se>V&&se<Y?1-(se-V)*.55:0,Mt=X.yaw+X.giro*fe(0,.3);se>.42&&H("t1",()=>ve.estala(1)),se>.66&&H("t2",()=>ve.estala(1.2)),se>.84&&H("t3",()=>ve.estala(1.4)),se>K&&H("grito",()=>{B.pose(2),ve.grito(),ve.susto(),qe.visible=!0}),se>Y&&H("queda",()=>ve.arrastada());let sn=(se>.42)*.3+(se>.66)*.3+(se>.84)*.35;B.expressao(se<K?fe(.3,.95)*.6:.94+Math.sin(se*29)*.08*Ge,se<K?sn:Math.sin(se*41)*.22*Ge,se<K?0:-.1);let ti=.66,Gn=gn((se-K)/(V-K),0,1),Di=se<V?X.D0+(ti-X.D0)*Gn*Gn:ti+Math.sin(se*33)*.018*Ge+ot*.75;m.position.set(X.x-Math.sin(X.alvoYaw)*ot*.35,1.6-ot*1.33,X.z-Math.cos(X.alvoYaw)*ot*.35),m.rotation.set(X.pitch*(1-fe(0,.3))+ot*.72+Math.sin(se*61)*.018*Ge,Mt+Math.sin(se*53)*.02*Ge,(o?.15:1.1)*ot+Math.sin(se*47)*.045*Ge);let qi=B.alturaCara(),Vn=se<K?Math.min(0,1.56-qi):1.635-qi;B.corpo.position.set(X.x-Math.sin(X.alvoYaw)*Di,Vn*(1-ot)+ot*Math.min(0,Vn),X.z-Math.cos(X.alvoYaw)*Di),B.corpo.rotation.y=X.alvoYaw;let ea=fe(K,V+.06),Ar=fe(Y,Y+.35);qe.children.forEach(Fs=>{let ta=Fs.userData.q;Fs.position.set(ta*((1-ea+Ar)*.42-.03),-(1-ea+Ar)*.28+Math.sin(se*37+ta)*.006*Ge,(1-ea)*.16),Fs.rotation.z=ta*(1-ea)*-.5}),Ar>=1&&(qe.visible=!1),m.fov=(innerWidth<innerHeight?78:66)+(o?0:17*ea*(1-ot)),m.updateProjectionMatrix(),m.updateMatrixWorld(),m.getWorldDirection(Wt),Be.position.copy(m.position).addScaledVector(Wt,se<K?.16:.05),Be.position.y-=se<K?.32:.2*(1-ot),Be.intensity=se<.28?.2:se<K?3.4:.7+ot*.9,te=se>K?.8:.3,G.visible=se<.3,Z.visible&&se>.3&&(Z.visible=!1);let zi=1-.9*Math.max(0,1-Math.abs(se-.24)/.1)-.85*(o?0:Math.max(0,1-Math.abs(se-1.62)/.09));if(p.toneMappingExposure=e.brilho*1.15*Math.max(.02,zi)*(1-fe(Y+.35,_e)),se>_e){H("parede",()=>{T??=Vt.inteira(1024),oi("morte"),Ke("#morte").classList.remove("escrito");let Rr=Ke("#azulejada").getContext("2d");Rr.fillStyle="#05070d",Rr.fillRect(0,0,1024,512),X.ordem=Array.from({length:98},(Fh,Wo)=>Wo).sort(()=>Math.random()-.5),X.postos=0});let Fs=Math.min(98,Math.floor((se-_e)/1.5*98)),ta=Ke("#azulejada").getContext("2d"),Mi=1024/14;for(;X.postos<Fs;){let Rr=X.ordem[X.postos++],Fh=Rr%14,Wo=Rr/14|0;ta.drawImage(T,Fh*Mi,Wo*Mi,Mi,Mi,Fh*Mi,Wo*Mi,Mi,Mi),X.postos%5===0&&ve.azulejo(!1)}se>_e+1.7&&H("texto",()=>{Ke("#morte").classList.add("escrito"),ve.sino(),Ke("#outra-vez").focus()})}},we=()=>{ne!=="morte"||!Pt||Pt.feito.has("texto")||(h.mortes>1&&Ue>.2||Ue>Y)&&(Ue=Math.max(Ue,_e+1.6))},Ce=I=>{kn("morte"),Le=I,Ue=1e-4,ee=0,Ke("#hud").classList.add("longe"),be=0,h.mortes++,h.vela=Math.max(h.vela,c.regresso);let B=Q();B&&(B.aberto=!1,B.espreitar=!1,Ke("#restauro").hidden=!0),u();for(let fe of dt)fe!==I&&(fe.corpo.visible=!1);de.vulto.visible=!1,Ke("#legenda").classList.remove("ver");let se=Math.atan2(-(I.x-q.x),-(I.z-q.z)),X=1.75;for(;X>.85&&!ai(q.x-Math.sin(se)*X,q.z-Math.cos(se)*X,.2);)X-=.1;Pt={yaw:m.rotation.y,giro:Ma(se-m.rotation.y),pitch:m.rotation.x,D0:X,alvoYaw:se,x:m.position.x,z:m.position.z,feito:new Set},I.pose(1),ve.silencio(1.02),ve.estala(1)},Ze=I=>{h.vela=Math.max(0,h.vela-25),ve.estala(1),ve.bafo(I.x,I.z),te=1,ee=.5,Te("Uns dedos de loi\xE7a fecham-se na tua vela. Perdeste um quarto dela.",5),rt(I,9,60)||(I.por(...I.casa),I.espera=12),I.graca=c.graca,u()},nt=()=>{Object.assign(q,{x:.6,z:4.6,yaw:0,pitch:0,giro:0}),Ue=0,Le=null,Pt=null,qe.visible=!1,Yt(),j(!0),cs(8),ce=c.apagao[1],jn(),Te("Acordas no atelier. Aqui elas n\xE3o entram. Carrega em Tab para veres as miss\xF5es.",6)},yt=()=>{kn("fim"),ve.porta(),h.feito=!0,h.passo="porta",u(),oi("fim");let I=Math.max(1,Math.round(h.tempo/60));Ke("#fim-texto").replaceChildren(...a0.map((se,X)=>{let fe=Object.assign(document.createElement("p"),{textContent:se});return fe.style.animationDelay=`${.6+X*1.7}s`,fe}));let B=Object.entries(Ci).filter(([,se])=>se.memoria);Ke("#fim-titulo").textContent="Fim do primeiro n\xEDvel",Ke("#fim-nota").textContent="As escadas descem para as caves. L\xE1 em baixo, h\xE1 alguma coisa que ouve.",Ke("#fim-seguinte").hidden=!1,Ke("#fim-seguinte").textContent="Descer \xE0s caves",Yo(h.docs.filter(se=>Ci[se].memoria)),$o(2),Ke("#fim-resumo").textContent=`Demoraste ${I} min. Mem\xF3rias: ${B.filter(([se])=>h.docs.includes(se)).length} de ${B.length}.`,Ke("#fim-seguinte").focus()},$e=()=>{let I=[],B=(X,fe,ot,Ge,Mt=1.9)=>I.push({id:X,p:fe,texto:ot,acao:Ge,raio:Mt});if(h.passo==="vela")return B("vela",He.get("vela").position,"Pegar na vela",()=>{ve.acende(),un("contrato"),he(),j(),Te("Primeira noite. Sozinha, como diz o contrato.")}),I;if(h.passo!=="contrato"){for(let X in Js)if(!h.vistos.includes(X)){let fe=Js[X];B(X,Je(...fe.pos),fe.acao,()=>{st={k:X,falta:1.1},oe(),ve.revirar()},1.6)}}for(let X in Ci)B(X,He.get(X).position,`Ler: ${Ci[X].titulo.toLowerCase()}`,()=>{h.docs.includes(X)||h.docs.push(X),X==="contrato"&&h.passo==="contrato"&&un("tres"),u(),Jn(X)});for(let X in xh)h.cotos.includes(X)||B(X,He.get(X).position,"Apanhar um coto de vela",()=>{h.cotos.push(X),h.vela=Math.min(100,h.vela+35),ve.acende(),he(),u(),Te("A chama fica mais alta.",2.5)});h.vela<96&&B("castical",Je(-2.4,1.05,3.25),"Trocar a vela",()=>{h.vela=100,ve.acende(),u(),Te("Vela nova.",2)},2.1);for(let X of Go)for(let fe of fn[X])h.pecas.includes(fe.id)||fe.pos&&B(fe.id,He.get(fe.id).position,"Apanhar o azulejo",()=>{oe(),hs(X,fe.id)});for(let X=1;X<=12;X++){let fe=v[X],ot=Je(fe.x,1.35,fe.z),Ge=My.includes(X);if(X===3?["contrato","tres"].includes(h.passo):Ge&&["contrato","tres","damas"].includes(h.passo)&&!h.nomes.includes(X)){let sn=fn[X].some(Gn=>h.pecas.includes(Gn.id)),ti=fn[X].some(Gn=>h.pecas.includes(Gn.id)&&!h.feitas[X].includes(Gn.id));B(`p${X}`,ot,ti?`Colocar os azulejos no painel ${X}`:sn?`Reparar o painel ${X}`:`Ver o painel ${X}`,()=>{if(!sn){Te("Faltam azulejos. Est\xE3o escondidos pela casa. Carrega em Tab para veres as pistas.",4);return}Et(X)},2.2)}else B(`p${X}`,ot,`Ver o painel ${X}`,()=>Te(cd[X].texto,5.5),2.2)}for(let X of gi)if(!h.abertas.includes(X.id)){let fe=X.eixo==="z",ot=Je(fe?X.x:X.x+Math.sign(q.x-X.x)*.3,1.25,fe?X.z+Math.sign(q.z-X.z)*.3:X.z),Ge=h.chaves.includes(X.chave);B(X.id,ot,Ge?`Abrir com a chave de ${X.chave}`:"Abrir a porta",()=>{if(!Ge){ve.trancada(),Te(X.chave==="bronze"?"Trancada. H\xE1 um desenho de crian\xE7a colado na madeira.":X.chave==="ferro"?"Trancada. Na chapa de ferro l\xEA-se: arquivo.":"Trancada. A fechadura \xE9 de prata.",4);return}h.abertas.push(X.id),J(X.id,!0),ve.porta(),u(),j(),Te(X.id==="quarto"?"Cheira a p\xF3 e a rosas. Atr\xE1s de ti, na galeria, abriu-se um leque.":X.id==="arquivo"?"Pap\xE9is at\xE9 ao teto. L\xE1 ao fundo, algu\xE9m vira uma p\xE1gina.":"Uma sala de espelhos. N\xE3o te v\xEAs em nenhum deles.",6)},1.7)}h.chaves.includes("bronze")||B("relogio",Je(18.45,1.6,-4),"Mexer no rel\xF3gio",()=>{kn("restauro"),Ke("#hud").classList.add("longe"),be=0,w.relogio(()=>{h.chaves.push("bronze"),u(),ve.sino(),ve.chave(),Te("A caixa abre-se. L\xE1 dentro h\xE1 uma chave de bronze.",5)})},2),h.chaves.includes("ferro")||B("torneiras",Je(24.2,.86,-5.98),"Mexer nas torneiras",()=>{kn("restauro"),Ke("#hud").classList.add("longe"),be=0,w.torneiras(()=>{h.chaves.push("ferro"),u(),ve.chave(),Te("A \xE1gua desce devagar. No fundo est\xE1 uma chave de ferro, presa a uma madeixa de cabelo.",6)})},2),B("caixinha",Je(15.8,.7,-16.95),"Dar corda \xE0 caixa de m\xFAsica",()=>{ve.caixinha(Sa),Te(`A caixa toca devagar: ${Sa.join(", ")}.`,7)},1.8),h.chaves.includes("prata")||B("cravo",Je(7.1,.95,-24.55),"Tocar o cravo",()=>{kn("restauro"),Ke("#hud").classList.add("longe"),be=0,w.cravo(()=>{h.chaves.push("prata"),u(),ve.chave(),Te("Abre-se uma gaveta por baixo das teclas. Tem uma chave de prata.",5)},()=>{let X=At.find(fe=>fe.zona==="musica"&&!fe.vista);X&&ve.bafo(X.x,X.z),ve.vozes()})},2.1),h.passo==="chave"&&B("chaveCaves",He.get("chaveCaves").position,"Pegar na chave",()=>{ve.chave(),un("porta"),he(),Te("A porta fica ao fundo da galeria. Eles est\xE3o todos l\xE1.",6)},2);let se=v.tapado;return B("tapado",Je(se.x,1.35,se.z),["pano","chave","porta"].includes(h.passo)?"Ver o \xFAltimo painel":"Ver o pano",()=>{h.passo==="pano"?(un("chave"),he(),ee=.9,ve.apaga(),j(!0),At.forEach(X=>{Math.hypot(X.x-q.x,X.z-q.z)<4&&X.por(X.x,-14)}),Te("O espa\xE7o vazio tem a tua altura. Algu\xE9m riscou por baixo: \xABa chave est\xE1 onde dormes\xBB.",8)):Te(li()?"O espa\xE7o vazio tem a tua altura.":"Est\xE1 pregado com for\xE7a. O contrato n\xE3o fala deste painel.",5)},2.3),B("porta",Je(0,1.25,-31.9),h.passo==="porta"?"Descer \xE0s caves":"Abrir a porta",()=>{h.passo==="porta"?yt():(ve.trancada(),Te("Trancada. \xC9 a porta das caves.",3))},2),B("rua",Je(0,1.25,6.95),"Sair",()=>{ve.trancada(),Te("Fecharam-na por fora.",3)},1.9),I},Et=I=>{let B=v[I];kn("restauro"),be=0,q.x=B.x-B.lado*1.15,q.z=B.z,q.yaw=-B.lado*Math.PI/2,q.pitch=-.08,q.giro=0,Ke("#hud").classList.add("longe"),D.tenho=h.pecas,D.abrir(I,B.painel,[...h.feitas[I]],{aoColocar:We(I),aoNome:It(I),podeNome:h.passo==="damas"})},Wt=Je(0,0,0),Lt=Je(0,0,0),Nt=Je(0,0,0),xn=I=>{if(ee>0)return!1;let B=Math.hypot(I.x-q.x,I.z-q.z),se=Tn(I.x,I.z),X=xt()?se==="galeria"?24:9:se==="galeria"?6:2.2;if(B>X)return!1;let fe=-(I.z-q.z)/(B||1),ot=(I.x-q.x)/(B||1),Ge=!1;for(let Mt of[-.45,0,.45])for(let sn of[.1,.9,1.8])Nt.set(I.x+fe*Mt,sn,I.z+ot*Mt).project(m),Nt.z<1&&Math.abs(Nt.x)<.94&&Math.abs(Nt.y)<1.03&&(Ge=!0);return Ge&&[-.35,0,.35].some(Mt=>ss(q.x,q.z,I.x+fe*Mt,I.z+ot*Mt))},Ye=(I,B,se)=>{if(I.mexe=!1,!I.ativa)return;if(I.susto-=B,I.espera>0){I.espera-=B;return}let X=Math.hypot(I.x-q.x,I.z-q.z),fe=!I.copia||li()||!c.meigos,ot=q.z>.1;if(xn(I)){!I.vista&&I.desde>.5&&(X<4&&I.susto<=0&&(ve.avistada(I.copia?.6:1),I.susto=12,te=Math.max(te,.9)),I.desde=0),I.vista=!0,I.graca=Math.min(c.graca,I.graca+B*.8),X<5&&(I.olhada+=B,I.olhada>5&&!ee&&(I.olhada=0,ee=1.3,ve.apaga(),!rt(I,11,26)&&!rt(I,9,60)&&(ve.passos({x:I.x,z:I.z},{x:I.casa[0],z:I.casa[1]},7,1.3),I.por(...I.casa),I.espera=8)));return}if(I.vista=!1,I.copia&&Tn(q.x,q.z)!==I.zona){if(I.fora+=B,I.fora>5){I.fora=0,I.olharPara(q.x,q.z),I.pose(Math.random()<.5?0:1);let Ge=Qt[I.zona];if(Math.hypot((Ge.x0+Ge.x1)/2-q.x,(Ge.z0+Ge.z1)/2-q.z)>7){let Mt=Ge.x0+1+Math.random()*(Ge.x1-Ge.x0-2),sn=Ge.z0+1+Math.random()*(Ge.z1-Ge.z0-2);Ve.livreAqui(Mt,sn)&&!ss(q.x,q.z,Mt,sn)&&(I.por(Mt,sn),I.olharPara(q.x,q.z))}}return}if(I.fora=0,!ot&&X<1.15&&ss(q.x,q.z,I.x,I.z)){if(!I.aviso){let Ge=Ma(Math.atan2(-(I.x-q.x),-(I.z-q.z))-q.yaw);ve.bafo(I.x,I.z),Te(Math.abs(Ge)>2.2?"Est\xE1 mesmo atr\xE1s de ti. Vira-te!":Ge>0?"Est\xE1 \xE0 tua esquerda. Olha!":"Est\xE1 \xE0 tua direita. Olha!",1.8),I.aviso=!0,I.pose(2),h.avisado||(h.avisado=!0,I.graca=Math.max(I.graca,3))}if(I.graca-=B,te=1,I.graca<=0){if(fe){Ce(I);return}Ze(I)}}else{I.aviso=!1;let Ge=Ve.seguinte(I.x,I.z);if(Ge&&Ve.distancia(I.x,I.z)>.3){let Mt=X<1.6&&!ot,sn=Mt?q.x:Ge[0],ti=Mt?q.z:Ge[1],Gn=Math.hypot(sn-I.x,ti-I.z)||1,Di=Math.min(Gn,c.veloz*I.veloz*se*(!I.copia&&Ve.distancia(I.x,I.z)>12?1.5:1)*(xt()?1:1.35)*B),qi=I.x+(sn-I.x)/Gn*Di,Vn=I.z+(ti-I.z)/Gn*Di,ea=dt.some(zi=>zi!==I&&zi.ativa&&zi.copia===I.copia&&Math.hypot(zi.x-qi,zi.z-Vn)<.75&&Math.hypot(zi.x-qi,zi.z-Vn)<Math.hypot(zi.x-I.x,zi.z-I.z)),Ar=I.copia&&Tn(qi,Vn)!==I.zona;!ea&&!Ar&&(I.x=qi,I.z=Vn,I.mexe=!0,I.desde+=Di,I.desde>.5&&I.pose(X<3.4?2:X<9?1:Math.floor(I.x*3+I.z*2)&1))}}I.corpo.position.set(I.x,0,I.z),I.olharPara(q.x,q.z)},Pn=I=>{(Se-=I)<=0&&(Se=.3,q.z>.1?Ve.apontar(0,-13):Ve.apontar(q.x,q.z)),me-=I;for(let B of dt)if(B.ativa){let se=Math.hypot(B.x-q.x,B.z-q.z),X=gn(B.olhada/5,0,1),fe=B.copia?.05:.08+h.nomes.length*.12,ot=B.vista&&!ee?fe+X*.8:se<4?.85:fe;B.boca=wi(B.boca??0,ot,3,I);let Ge=!o&&X>.75?Math.sin(xe*43)*.03:0;B.expressao(B.boca,X*X*.7+Ge,-X*.12),X>.25&&B.vista&&me<=0&&(me=1.25-X*.8,ve.estala(.35+X*.6))}for(let B of dt)if(Ye(B,I,1),ne==="morte")return;if(ee>0&&(ee-=I,ee<=0&&(ee=0,dt.find(se=>xn(se)&&Math.hypot(se.x-q.x,se.z-q.z)<6)&&(ve.avistada(.8),te=1))),!xt()&&h.passo!=="vela"&&q.z<0&&(at-=I)<=0){at=3.5+Math.random()*4;let B=Math.random()*6.28,se=B+1+Math.random();ve.passos({x:q.x+Math.cos(B)*5,z:q.z+Math.sin(B)*5},{x:q.x+Math.cos(se)*2.2,z:q.z+Math.sin(se)*2.2},6,1.6),ze("passos \xE0 tua volta",1.6)}if(ne==="jogo"&&xt()&&(ce-=I)<=0){let B=dt.filter(se=>se.ativa&&se.vista&&Math.hypot(se.x-q.x,se.z-q.z)>3.6&&Math.hypot(se.x-q.x,se.z-q.z)<12)[0];if(!B)ce=1;else{ce=c.apagao[0]+Math.random()*(c.apagao[1]-c.apagao[0]),ee=1.7,ve.apaga();let se={x:B.x,z:B.z};Ve.apontar(q.x,q.z);for(let X=0;X<30&&Math.hypot(B.x-q.x,B.z-q.z)>2.7;X++){let fe=Ve.seguinte(B.x,B.z);if(!fe||B.copia&&Tn(...fe)!==B.zona||X>14)break;[B.x,B.z]=fe}B.corpo.position.set(B.x,0,B.z),B.olharPara(q.x,q.z),B.pose(2),B.espera=1.9,ve.passos(se,{x:B.x,z:B.z},9,1.35),ve.bafo(B.x,B.z,1.42),ze("passos a correr no escuro",1.6)}}},Ft=I=>{let B=ct.ler(I);q.vira=B.yaw/I,q.yaw+=B.yaw,q.pitch=gn(q.pitch+B.pitch,-1.35,1.35);let se=(st?0:B.correr?3.3:1.95)*I,X=Math.sin(q.yaw),fe=Math.cos(q.yaw),ot=(B.x*fe+B.z*X)*se,Ge=(B.z*fe-B.x*X)*se,Mt=(Di,qi)=>dt.some(Vn=>Vn.ativa&&Math.hypot(Di-Vn.x,qi-Vn.z)<.5&&Math.hypot(Di-Vn.x,qi-Vn.z)<Math.hypot(q.x-Vn.x,q.z-Vn.z)),sn=q.x,ti=q.z;ai(q.x+ot,q.z,.27)&&!Mt(q.x+ot,q.z)&&(q.x+=ot),ai(q.x,q.z+Ge,.27)&&!Mt(q.x,q.z+Ge)&&(q.z+=Ge);let Gn=Math.hypot(q.x-sn,q.z-ti);if(q.passoD+=Gn,q.bob+=Gn*4.6,q.passoD>(B.correr?1.05:.74)){q.passoD=0;let Di=Tn(q.x,q.z);ve.passo(!["galeria","corredor","estufa"].includes(Di),B.correr)}q.corre=B.correr&&Gn>.001},Ii=()=>{let I=o?0:1;m.position.set(q.x,1.6+Math.sin(q.bob)*.022*I,q.z),m.rotation.set(q.pitch*(1-q.giro),q.yaw+q.giro*Math.PI*.94,Math.cos(q.bob/2)*.004*I),m.updateMatrixWorld()},An=I=>{let B=xt()&&!ee,se=o?1:.9+.07*Math.sin(xe*9.1)+.05*Math.sin(xe*23.7)+(te>.5?.12*Math.sin(xe*31)*te:0),X=h.vela<18?.45+h.vela/18*.55:1,fe=.4;for(;fe<1.8&&ai(q.x-Math.sin(q.yaw)*fe,q.z-Math.cos(q.yaw)*fe,.05);)fe+=.1;let ot=gn(((fe-.3)/1.5)**1.5,.07,1);G.visible=h.passo!=="vela",Be.intensity=wi(Be.intensity,B?9.4*se*X*ot:0,ee?40:9,I),Lt.set(.2,-.02,-.38).applyMatrix4(m.matrixWorld),Be.position.copy(Lt),$.scale.y=.25+h.vela/100*.75,Z.position.y=.05+.15*$.scale.y+.03,Z.visible=B,Z.scale.set(.034*(.95+se*.1),.075*se*X,1),G.position.y=-.305+Math.sin(q.bob)*(o?0:.006),G.position.x=(innerWidth<innerHeight?.06:.265)+Math.cos(q.bob/2)*(o?0:.005),G.rotation.z=wi(G.rotation.z,gn(-(q.vira??0)*.05,-.14,.14),6,I);let Ge=B?.86*se*(.55+.45*X):.07;ie.color.setScalar(Ge),ye.ouro.color.setScalar(Ge),ye.cera.color.setScalar(Ge),!o&&te>.45&&(G.position.x+=Math.sin(xe*47)*.0016*te,G.position.y+=Math.sin(xe*39)*.0016*te),it=Math.max(0,it-I/1.1);let Mt=Math.sin(Math.min(1,(1-it)*1.15)*Math.PI);L.visible=it>0&&h.passo!=="vela",L.position.set((innerWidth<innerHeight?-.1:-.17)+Mt*.05,-.46+Mt*.24,-.26-Mt*.2),L.rotation.set(.35-Mt*.25,-.3,st?Math.sin(xe*13)*.09:0),Pe.forEach((sn,ti)=>{sn.scale.y=.085*(.93+.08*Math.sin(xe*8+ti*2))}),R.intensity=9*(.95+.05*Math.sin(xe*7)),Ke("#vela-nivel").style.transform=`scaleY(${h.vela/100})`,Ke("#vela").classList.toggle("fraca",h.vela<18),p.toneMappingExposure=e.brilho*1.15*(ee?.025:1),de.atualizar(I,q,m,Be.position,Be.intensity/9,ne==="jogo"&&q.z<0&&!ee),ve.chuva&&(ve.chuva.gain.value=Tn(q.x,q.z)==="galeria"?.05:.018),S.intensity=wi(S.intensity,B||h.passo==="vela"?.36:.5,2,I)},Ta=Go.flatMap(I=>fn[I].map(B=>{let{width:se,height:X}=v[I].mesh.geometry.parameters,fe=nn.peca/2048*se,ot=new je(new dn(fe,fe),new bn({color:"#ffb35c",transparent:!0,depthWrite:!1}));return ot.position.set(((nn.x+(B.celula%4+.5)*nn.peca)/2048-.5)*se,(.5-(nn.y+(Math.floor(B.celula/4)+.5)*nn.peca)/1024)*X,.02),v[I].mesh.add(ot),{m:ot,n:I,id:B.id}})),Li=()=>{for(let B of Ta)B.m.visible=h.pecas.includes(B.id)&&!h.feitas[B.n].includes(B.id)&&ne!=="morte",B.m.material.opacity=ee?0:.3+.16*Math.sin(xe*3);if(Me=null,ne!=="jogo"){Ke("#acao").hidden=!0;return}m.getWorldDirection(Wt);let I=.84;for(let B of $e()){Lt.copy(B.p).sub(m.position);let se=Lt.length();if(Math.hypot(Lt.x,Lt.z)>B.raio)continue;let X=Lt.dot(Wt)/se;X>I&&ss(q.x,q.z,B.p.x-Math.sign(Lt.x)*.05,B.p.z-Math.sign(Lt.z)*.05)&&(I=X,Me=B)}Ke("#clica").hidden=l||ct.preso,Ke("#acao").hidden=!Me,Me&&(Ke("#acao-texto").textContent=Me.texto);for(let[,B]of He){let se=B.userData.brilho,X=Math.hypot(B.position.x-q.x,B.position.z-q.z);se.scale.setScalar(.13+.03*Math.sin(xe*3+B.position.x)),se.material.opacity=gn(1.1-X/7,0,.5)}},ci=()=>{ne==="jogo"&&Me&&!st&&Me.acao()},Dt=I=>{if(xe+=I,xe>be&&Ke("#legenda").classList.remove("ver"),ne==="jogo"||ne==="restauro"){if(h.tempo+=I,st){if(ne!=="jogo")st=null;else if((st.falta-=I)<=0){let{k:Mt}=st;st=null,us(Mt)}}if(ne==="jogo"&&Ft(I),q.giro=wi(q.giro,ne==="restauro"&&ge()?1:0,13,I),Ke("#restauro").classList.toggle("espreita",ge()||q.giro>.3),Ii(),h.passo!=="vela"&&h.vela>0&&q.z<.3){let Mt=h.vela;h.vela=Math.max(0,h.vela-I/c.vela*100*(q.corre?1.7:1)),Mt>=18&&h.vela<18&&Te("A vela est\xE1 quase no fim. H\xE1 mais no atelier.",4),h.vela||(ve.apaga(),Te("A vela apagou-se. No escuro n\xE3o as v\xEAs, e elas sabem.",5))}if(Pn(I),ne==="morte")return;Li();let se=null,X=99,fe=null,ot=16;for(let Mt of dt)if(Mt.ativa){let sn=Math.hypot(Mt.x-q.x,Mt.z-q.z),ti=Mt.copia&&!li()?sn*1.5:sn;ti<X&&(!Mt.copia||Mt.zona===Tn(q.x,q.z))&&(X=ti,se=Mt),Mt.mexe&&sn<ot&&(ot=sn,fe=Mt)}q.z>.1&&(X=99),fe&&ot<7&&ze(ot<3.5?"loi\xE7a a raspar, muito perto":"loi\xE7a a raspar no ch\xE3o",1.2);let Ge=gn(1-(X-1)/8,0,1);te=wi(te,Ge*.75,1.6,I),re-=I,Ge>.25&&re<=0&&(ve.coracao(.3+Ge*.5),re=1.15-Ge*.6),m.getWorldDirection(Wt),ve.ouvinte(m.position,Wt),ve.figura(fe??{x:q.x,z:q.z},!!fe),ve.perigo(Ge,q.z>.1),Ke("#restauro").style.setProperty("--sombra",gn(1-(X-.8)/4.5,0,1).toFixed(2))}else ne==="morte"&&Ue&&Oe(I);ne!=="morte"&&An(I);let B=Tn(q.x,q.z)==="espelhos";if(B||N[0]?.userData.ligado){let se=N.map(X=>[X,Math.hypot(X.position.x-q.x,X.position.z-q.z),(q.x-X.position.x)*X.userData.f.x+(q.z-X.position.z)*X.userData.f.z]).filter(([,X,fe])=>X<7&&fe>0).sort((X,fe)=>X[1]-fe[1]).slice(0,4).map(([X])=>X);for(let X of N)X.visible=B&&se.includes(X);N[0].userData.ligado=B}for(let se of dt)se.refletir(Tn(se.x,se.z)==="galeria"&&ne!=="morte")},pn=0,Kn=0,qt=0,an=()=>{mt?(Rt.uniforms.t.value=o?0:xe,Rt.uniforms.medo.value=te,mt.render()):p.render(g,m)},Qn=I=>{if(!O)return;let B=Math.min(.05,(I-pn)/1e3||.016);if(pn=I,ne==="pausa"||ne==="documento"){requestAnimationFrame(Qn);return}Uh?.parado||Dt(B),an(),qt+=B,++Kn===90&&(qt/90>1/42&&_>.6&&(_*=.85,Yt()),Kn=qt=0),requestAnimationFrame(Qn)};ct.aoClique=ci,p.domElement.addEventListener("pointerdown",we),addEventListener("keydown",I=>{["Enter","Space","KeyE","Escape"].includes(I.code)&&ne==="morte"&&!Pt?.feito.has("texto")&&(I.preventDefault(),we())},{signal:gt.signal}),ct.aoPrender=I=>{!I&&ne==="jogo"&&!l&&yi()},ct.aoTecla=I=>{ne==="jogo"?I.code==="KeyE"||I.code==="Enter"?(I.preventDefault(),ci()):(I.code==="KeyP"||I.code==="Tab"||I.code==="Escape"&&!ct.preso)&&(I.preventDefault(),yi()):ne==="restauro"?I.code==="KeyR"&&D.aberto?D.rodar():I.code==="Space"?(I.preventDefault(),Q()&&(Q().espreitar=!0)):I.code==="Escape"&&Q()?.fechar():ne==="documento"&&(I.code==="Escape"||I.code==="KeyE")?(I.preventDefault(),jn()):ne==="pausa"&&wh(I,jn)},ct.aoLargar=I=>{I.code==="Space"&&(ne==="restauro"&&I.preventDefault(),D.espreitar=w.espreitar=!1)};let ei=(I,B,se)=>Ke(I).addEventListener(B,se,{signal:gt.signal}),wd=()=>{O=!1,gt.abort(),ct.desligar(),ve.fechar(),D.fechar?.(),p.dispose(),p.forceContextLoss(),f.replaceChildren(),Ke("#hud").hidden=!0},zh=()=>{u(),wd(),n()};ei("#fechar-documento","click",jn),ei("#continuar-jogo","click",jn),ei("#sair-jogo","click",zh),ei("#outra-vez","click",nt),ei("#morte-sair","click",zh),ei("#fim-sair","click",zh),ei("#fim-seguinte","click",()=>{wd(),s()}),ei("#botao-agir","click",ci),ei("#botao-pausa","click",yi),ei("#acao","click",ci),ei("#botao-correr","click",()=>{ct.correrToque=!ct.correrToque,Ke("#botao-correr").setAttribute("aria-pressed",ct.correrToque)}),ct.ligarManipulo(Ke("#manipulo")),Ke("#toque").hidden=!l,document.addEventListener("visibilitychange",()=>{document.hidden&&yi()},{signal:gt.signal});let z0=I=>{Object.assign(e,I),ve.definirVolume(e.volume),ct.sens=e.sensibilidade,p.toneMappingExposure=e.brilho*1.15;let B=bd[e.dificuldade];B&&Object.assign(c,{meigos:!1,todas:!1},B),h.ajuda=!!c.meigos},Uh=new URLSearchParams(location.search).has("teste")?{parado:!1,cena:g,luzVela:Be,mao:G,avancar:Dt,desenhar:an,S:h,J:q,noiva:tt,damas:{2:tt,5:tt,7:tt},copias:At,todos:dt,ctl:ct,restauro:D,enigma:w,soltar:j,renovar:he,abrirPorta:J,apanhar:Ce,chamar:rt,encenar:Oe,ambiente:de,garras:qe,som:ve,procurar:Li,get morto(){return Ue},set apagao(I){ee=I},get apagao(){return ee},set proxApagao(I){ce=I},agir:ci,renascer:nt,alvos:$e,get fase(){return ne},get alvo(){return Me?.id},veFigura:xn,r:p,cam:m,voltar:jn,camara:Ii,rotas:Ve,livre:ai}:null;Uh&&(window.__figuras=Uh),t(.86,"A acender as velas"),he(),Gt(),Ii();for(let I of h.abertas)J(I);Ve.refazer();for(let I of dt)I.corpo.visible=!0,I.por(...I.casa);qe.visible=ae.visible=!0,tt.refletir(!0),T=Vt.inteira(1024),await p.compileAsync(g,m),an();for(let I of dt)I.adormecer();return qe.visible=ae.visible=!1,j(!0),ce=c.apagao[0],Ke("#sinal").hidden=Ke("#regra").hidden=Ke("#botao-devagar").hidden=Ke("#botao-especial").hidden=!0,Ke("#bolso").textContent="",oi(null),ct.ativo=!0,Ke("#hud").hidden=!1,t(1,""),ct.prender(),Te(h.passo==="vela"?"Pal\xE1cio Avelar, novembro de 1987. Falta pouco para a meia-noite.":"A vela ficou acesa.",6),requestAnimationFrame(Qn),{aplicar:z0}}var et=i=>document.querySelector(i),_i=(i,e,t)=>{let n=document.createElement(i);return e&&(n.textContent=e),t&&(n.className=t),n},Sd={calmo:{veloz:.8,sentidos:.72,ajuda:!0},normal:{veloz:1,sentidos:1},terror:{veloz:1.1,sentidos:1.25}};async function v0(i,{novo:e,opcoes:t,progresso:n,aoSair:s,aoAcabar:a}){let r=matchMedia("(prefers-reduced-motion: reduce)").matches,o=matchMedia("(pointer: coarse)").matches,l={...Sd[t.dificuldade]??Sd.normal};ah(i.mapa);let c=Oo(i.monstro),h={docs:[],abertas:[],mortes:0,tempo:0,...i.novo()};if(!e)try{h={...h,...JSON.parse(localStorage.getItem(i.gravacao))}}catch{}let u=()=>{try{localStorage.setItem(i.gravacao,JSON.stringify(h))}catch{}},d=t.qualidade==="auto"?o?"baixa":"alta":t.qualidade,f=et("#mundo"),p=new pr({antialias:d==="baixa",powerPreference:"high-performance"}),_=Math.min(devicePixelRatio,d==="alta"?1.5:1);p.shadowMap.enabled=!0,p.shadowMap.type=Es,p.toneMapping=ws,f.replaceChildren(p.domElement);let g=new ca;g.background=new Xe(i.fundo),g.fog=new la(i.nevoa[0],i.nevoa[1]);let m=new Rn(66,1,.05,90);m.rotation.order="YXZ",g.add(m);let S={...oh(),...Wp()};n(.15,i.aAbrir),await new Promise(j=>setTimeout(j));let{mao:C,maoEsq:R,chama:A,cera:M,M_pele:x,M_mao:y,chamaDe:U}=Sh(m),P=0,v=new ni("#ffa04a",0,16,1.5);v.castShadow=!0,v.shadow.mapSize.setScalar(d==="alta"?768:384),v.shadow.bias=-.004,v.shadow.normalBias=.02,v.shadow.camera.near=.12,g.add(v);let E=Th(),b=new Map,z=[],N=(j,J,he,Ne=!0)=>{let We=new Ht;J.traverse(It=>{It.castShadow=It.receiveShadow=!0});let rt=new ys(new Ji({map:E,blending:Yn,depthWrite:!1,transparent:!0}));return rt.position.y=.05,We.add(J,rt),We.position.set(...he),We.userData.brilho=rt,We.visible=Ne,g.add(We),b.set(j,We),We},G=(j,J,he,Ne=.085)=>{let We=U(Ne);return We.position.set(j,J,he),We.userData.h=Ne,g.add(We),z.push(We),We},L={...i.inicio,pitch:0,passoD:0,bob:0,vira:0},$=new Er;$.volume=t.volume,$.ligar();let Z="jogo",ie=0,ye=0,De=0,it=0,oe=!0,Pe=null,Ae=null,Be=0,Re=null,Qe=0,At=null,qe=null,tt=(j,J=4.5)=>{et("#legenda").textContent=j,et("#legenda").classList.add("ver"),ye=ie+J},dt=(j,J=2.2)=>{t.legendas&&ie>ye-.2&&tt(`[${j}]`,J)},le=new xr(.36,i.monstroEntra??(()=>!0)),ae={S:h,J:L,D:l,M:S,q:d,cena:g,cam:m,som:$,toque:o,reduzir:r,obstaculosTodos:()=>is,objeto:N,acesa:G,objetos:b,legenda:tt,ruido:dt,gravar:u,rotas:le,livre:ai,vista:ss,salaEm:Tn,sinal:0,luzOn:!0,alcancar:()=>{P=1},get t(){return ie},get fase(){return Z},set medo(j){De=Math.max(De,j)},depois:(j,J)=>setTimeout(()=>{oe&&J()},j*1e3)},Ee={};ae.portas=Ee;for(let j of gi){let J=j.eixo==="z",he=new Ht,Ne=j.ferro?S.ferro:S.madeira,We=J?j.x1-j.x0:j.z1-j.z0;he.add(new je(new jt(J?We:.1,2.4,J?.1:We),Ne));for(let rt of[-.8,.8])he.add(new je(new jt(J?We:.14,.1,J?.14:We),S.ferro));he.traverse(rt=>{rt.castShadow=rt.receiveShadow=!0}),he.position.set(j.x,1.2,j.z),g.add(he),Ee[j.id]=he,zo(j)}ae.abrir=(j,J=!0)=>{let he=gi.find(Ne=>Ne.id===j);rh(he),Ee[j].visible=!1,h.abertas.includes(j)||h.abertas.push(j),J&&(le.refazer(),At=null,Ie(),$.porta(),u())},ae.fechar=j=>{let J=gi.find(he=>he.id===j);is.includes(J.bloco)||zo(J),Ee[j].visible=!0,h.abertas=h.abertas.filter(he=>he!==j),le.refazer(),At=null,Ie()};let He=[];ae.luzFixa=(j,J,he,Ne,We,rt)=>{let It=new ni(j,J,he,1.6);return It.position.set(Ne,We,rt),It.userData.forca=J,g.add(It),He.push(It),It};let Ie=()=>{ae.lua&&(ae.lua.shadow.needsUpdate=!0)};ae.sombras=Ie,await i.construir(ae),n(.6,"Algu\xE9m arrasta qualquer coisa l\xE1 ao fundo");for(let[j,J]of Object.entries(i.documentos))N(j,new je(new jt(.2,.006,.28).rotateY(j.length*.7),S.papel),J.pos);let ht=await c,pe=new i.Classe(g,ht);ae.m=pe;let pt=ph(fh());pt.visible=!1,pt.scale.setScalar(.55),m.add(pt),n(.8,"A acender a vela");let{composer:mt,grao:Rt,bloom:W}=Eh(p,g,m,d),Yt=new AbortController,gt={signal:Yt.signal},ve=()=>{let j=innerWidth,J=innerHeight;p.setPixelRatio(_),p.setSize(j,J),m.aspect=j/J,m.fov=j<J?78:66,m.updateProjectionMatrix(),mt&&(mt.setPixelRatio(_),mt.setSize(j,J),W.setSize(j*_/2,J*_/2))};addEventListener("resize",ve,gt),ve();let de=new Tr(p.domElement,o);de.sens=t.sensibilidade;let ct=j=>{for(let J of["documento","pausa","morte","fim","escolha"])et(`#${J}`).hidden=J!==j;et("#hud").classList.toggle("longe",!!j)},q=j=>{Z=j,de.ativo=!1,de.teclas.clear(),de.soltar()};ae.parar=q,ae.mostrar=ct;let Ve=()=>{Z="jogo",de.ativo=!0,ct(null),de.prender(),$.pausar(!1)},D=()=>i.missoes(h,ae),w=()=>{let j=D().find(J=>!J.feita);et("#objetivo").textContent=j?.titulo??"",et("#pecas").textContent=j?.dica??"",et("#bolso").textContent=i.bolso?.(h,ae)??""},Q=null;ae.novidade=()=>{w();let j=et("#objetivo");j.textContent!==Q&&(Q=j.textContent,j.classList.remove("novo"),j.offsetWidth,j.classList.add("novo")),u()};let ge=j=>{let J=i.documentos[j];h.docs.includes(j)||(h.docs.push(j),J.memoria&&Yo([j]),ae.novidade()),q("documento"),$.papel(),et("#documento h2").textContent=J.titulo,et("#documento-texto").replaceChildren(...J.texto.map(he=>_i("p",he))),ct("documento"),et("#fechar-documento").focus()},ne=()=>{let j=et("#planta"),J=j.getContext("2d"),he=Object.values(Qt),Ne=Math.min(...he.map(V=>V.x0)),We=Math.max(...he.map(V=>V.x1)),rt=Math.min(...he.map(V=>V.z0)),It=Math.max(...he.map(V=>V.z1)),Pt=Math.min(650/(We-Ne),705/(It-rt)),Vt=V=>345+(V-(Ne+We)/2)*Pt,T=V=>372+(V-(rt+It)/2)*Pt;J.clearRect(0,0,690,745),J.textAlign="center",J.textBaseline="middle";let H=D(),K=H.find(V=>!V.feita);for(let V in Qt){let Y=Qt[V],_e=K?.salas?.includes(V);J.fillStyle=_e?"rgba(255,190,100,.2)":"rgba(238,241,245,.07)",J.strokeStyle=_e?"#ffbe64":"rgba(238,241,245,.6)",J.lineWidth=_e?4:2,J.beginPath(),J.rect(Vt(Y.x0),T(Y.z0),(Y.x1-Y.x0)*Pt,(Y.z1-Y.z0)*Pt),J.fill(),J.stroke()}for(let V of i.planta?.(ae,"blocos")??[])J.fillStyle=V.cor,J.fillRect(Vt(V.x0),T(V.z0),(V.x1-V.x0)*Pt,(V.z1-V.z0)*Pt);for(let V of Ai){let Y=gi.find(_e=>Math.abs(_e.x-(V.x0+V.x1)/2)<.6&&Math.abs(_e.z-(V.z0+V.z1)/2)<.6);J.fillStyle=Y&&!h.abertas.includes(Y.id)?"#c9483a":"#0b0e16",J.fillRect(Vt(V.x0)-2,T(V.z0)-2,(V.x1-V.x0)*Pt+4,(V.z1-V.z0)*Pt+4)}for(let V in Qt){let Y=Qt[V],_e=(Y.x1-Y.x0)*Pt,Oe=(Y.z1-Y.z0)*Pt;i.semNome?.includes(V)||(J.fillStyle="#dfe4ec",J.font="21px Newsreader, serif",J.save(),J.translate(Vt((Y.x0+Y.x1)/2),T((Y.z0+Y.z1)/2)),_e<85&&Oe>_e&&J.rotate(-Math.PI/2),J.fillText(i.nomes[V],0,0),J.restore())}for(let V of i.planta?.(ae,"pontos")??[])J.fillStyle=V.cor,J.beginPath(),J.arc(Vt(V.x),T(V.z),9,0,7),J.fill(),V.texto&&(J.font="18px Newsreader, serif",J.fillText(V.texto,Vt(V.x),T(V.z)+20));J.save(),J.translate(Vt(L.x),T(L.z)),J.rotate(-L.yaw),J.fillStyle="#fff",J.strokeStyle="#05070d",J.lineWidth=2,J.beginPath(),J.moveTo(0,-16),J.lineTo(11,11),J.lineTo(0,5),J.lineTo(-11,11),J.closePath(),J.fill(),J.stroke(),J.restore(),j.setAttribute("aria-label",`Mapa. Est\xE1s em: ${i.nomes[Tn(L.x,L.z)]??"passagem"}.${K?.salas?.length?` Tens de ir a: ${K.salas.map(V=>i.nomes[V]).join(", ")}.`:""}`)},Me=()=>{if(Z!=="jogo")return;q("pausa"),et("#legenda").classList.remove("ver"),ye=0;let j=D(),J=j.findIndex(Ne=>!Ne.feita);et("#regra").textContent=i.regra,et("#regra").hidden=!1,et("#missoes").replaceChildren(...j.map((Ne,We)=>{let rt=_i("li","",Ne.feita?"feita":We===J?"agora":"");if(rt.append(_i("strong",Ne.titulo)),Ne.feita)rt.append(_i("span"," (feita)","so-leitor"));else if(Ne.dica&&(We===J||Ne.livre)&&(rt.append(_i("p",Ne.dica)),Ne.pistas?.length)){let It=_i("ul","","pistas");It.append(...Ne.pistas.map(Pt=>_i("li",Pt))),rt.append(It)}return rt})),et("#caderno").replaceChildren(...h.docs.map(Ne=>{let We=_i("li"),rt=_i("button",i.documentos[Ne].titulo);return rt.type="button",rt.addEventListener("click",()=>{$.pausar(!1),ge(Ne)}),We.append(rt),We}));let he=Object.entries(i.documentos).filter(([,Ne])=>Ne.memoria);et("#memorias").textContent=`Mem\xF3rias deste n\xEDvel: ${he.filter(([Ne])=>h.docs.includes(Ne)).length} de ${he.length}.`,ne(),ct("pausa"),$.pausar(!0),u(),et("#continuar-jogo").focus()};ae.caminhar=(j,J,he)=>{(!At||Math.hypot(At.x-j.x,At.z-j.z)>.6||(Qe-=he)<=0)&&(At={x:j.x,z:j.z},Qe=1.2,le.apontar(j.x,j.z));let Ne=le.distancia(pe.x,pe.z),We,rt;if(Ne<.75||Math.hypot(j.x-pe.x,j.z-pe.z)<.7)We=j.x,rt=j.z;else{let H=le.seguinte(pe.x,pe.z);if(!H)return Ne;[We,rt]=H;let K=le.seguinte(We,rt);K&&(We=(We+K[0])/2,rt=(rt+K[1])/2)}let It=We-pe.x,Pt=rt-pe.z,Vt=Math.hypot(It,Pt),T=Math.min(Vt,J*he);if(Vt>.01){let H=pe.x+It/Vt*T,K=pe.z+Pt/Vt*T;le.livreAqui(H,K)||!le.livreAqui(pe.x,pe.z)?(pe.x=H,pe.z=K):le.livreAqui(H,pe.z)?pe.x=H:le.livreAqui(pe.x,K)&&(pe.z=K),ae.virar(Math.atan2(It,Pt),5.5,he)}return Math.min(Ne,Math.hypot(j.x-pe.x,j.z-pe.z)+(Ne>1.5?99:0))},ae.virar=(j,J,he)=>{pe.corpo.rotation.y+=Ma(j-pe.corpo.rotation.y)*(1-Math.exp(-J*he))},ae.porMonstro=(j,J)=>{pe.x=j,pe.z=J,pe.corpo.position.set(j,0,J),pe.corpo.visible=!0,At=null},ae.longe=()=>[...i.ronda].sort((j,J)=>Math.hypot(J[0]-L.x,J[1]-L.z)-Math.hypot(j[0]-L.x,j[1]-L.z))[Math.floor(Math.random()*2)],ae.lado=()=>{let j=Ma(Math.atan2(-(pe.x-L.x),-(pe.z-L.z))-L.yaw);return Math.abs(j)>2.2?"atr\xE1s de ti":Math.abs(j)<.8?"\xE0 tua frente":j>0?"\xE0 tua esquerda":"\xE0 tua direita"};let be=(j,J)=>{Re.feito.has(j)||(Re.feito.add(j),J())};ae.apanhar=()=>{if(Z==="morte")return;Ae=null,q("morte"),Be=1e-4,h.mortes++,i.aoMorrer?.(ae),u(),et("#hud").classList.add("longe"),et("#legenda").classList.remove("ver"),ye=0;let j=Math.atan2(-(pe.x-L.x),-(pe.z-L.z)),J=1.9;for(;J>.9&&!ai(L.x-Math.sin(j)*J,L.z-Math.cos(j)*J,.15);)J-=.1;Re={yaw:m.rotation.y,giro:Ma(j-m.rotation.y),pitch:m.rotation.x,D0:J,alvoYaw:j,x:m.position.x,z:m.position.z,feito:new Set},$.silencio(1.02),$.estala(1),pe.corpo.visible=!0};let te=1,re=1.17,xe=2,Ue=2.75,O=Je(0,0,0),ee=Je(0,0,0),ce=Je(0,0,0),Se=j=>{let J=Re,he=Be+=j,Ne=(Oe,we)=>{let Ce=gn((he-Oe)/(we-Oe),0,1);return Ce*Ce*(3-2*Ce)},We=Ne(xe,Ue-.1),rt=r?0:he>re&&he<xe?1-(he-re)*.55:0;for(let[Oe,we]of[.42,.66,.84].entries())he>we&&be(`t${Oe}`,()=>$.estala(1+Oe*.2));he>te&&be("grito",()=>{$.grito(),$.susto(),pt.visible=!0}),he>xe&&be("queda",()=>$.arrastada()),m.position.set(J.x-Math.sin(J.alvoYaw)*We*.35,1.6-We*1.33,J.z-Math.cos(J.alvoYaw)*We*.35),m.rotation.set(J.pitch*(1-Ne(0,.3))+We*.72+Math.sin(he*61)*.018*rt,J.yaw+J.giro*Ne(0,.3)+Math.sin(he*53)*.02*rt,(r?.15:1.1)*We+Math.sin(he*47)*.045*rt),pe.animar(j,0,1),i.careta(pe,he<te?Ne(.3,.95)*.6:1,he,rt),pe.corpo.rotation.y=J.alvoYaw,pe.corpo.position.set(0,0,0),pe.corpo.updateMatrixWorld(!0),pe.o.cabeca.getWorldPosition(O);let[It,Pt]=i.cara,Vt=Je(Math.sin(J.alvoYaw),0,Math.cos(J.alvoYaw));O.addScaledVector(Vt,Pt),O.y+=It;let T=gn((he-te)/(re-te),0,1),H=i.perto,K=he<re?J.D0+(H-J.D0)*T*T:H+Math.sin(he*33)*.018*rt+We*.75,V=he<te?Math.min(1.5,O.y):O.y+(1.62-O.y)*T;pe.corpo.position.set(J.x-Math.sin(J.alvoYaw)*K-O.x,V-O.y,J.z-Math.cos(J.alvoYaw)*K-O.z),m.fov=(innerWidth<innerHeight?78:66)+(r?0:15*Ne(te,re+.06)*(1-We)),he<te&&(m.rotation.x+=Math.atan2(V-1.6,K)*Ne(.05,.35));let Y=Ne(te,re+.06),_e=Ne(xe,xe+.35);if(pt.children.forEach(Oe=>{let we=Oe.userData.q;Oe.position.set(we*((1-Y+_e)*.42-.03),-(1-Y+_e)*.28+Math.sin(he*37+we)*.006*rt,(1-Y)*.16),Oe.rotation.z=we*(1-Y)*-.5}),_e>=1&&(pt.visible=!1),m.updateProjectionMatrix(),m.updateMatrixWorld(),m.getWorldDirection(ee),v.position.copy(m.position).addScaledVector(ee,he<te?.16:.05),v.position.y-=he<te?.3:.2*(1-We),v.intensity=he<.28?.2:he<te?4:1+We*.9,De=he>te?.8:.3,C.visible=R.visible=!1,p.toneMappingExposure=t.brilho*1.15*Math.max(.02,1-.9*Math.max(0,1-Math.abs(he-.24)/.1)-.85*(r?0:Math.max(0,1-Math.abs(he-1.62)/.09)))*(1-Ne(xe+.35,Ue)),he>Ue){be("parede",()=>{if(!qe){let nt=new as(0,1024);nt.figura={objeto:"pincel",criada:1},qe=nt.inteira(1024)}ct("morte"),et("#morte").classList.remove("escrito");let Ze=et("#azulejada").getContext("2d");Ze.fillStyle="#05070d",Ze.fillRect(0,0,1024,512),J.ordem=Array.from({length:98},(nt,yt)=>yt).sort(()=>Math.random()-.5),J.postos=0});let Oe=Math.min(98,Math.floor((he-Ue)/1.5*98)),we=et("#azulejada").getContext("2d"),Ce=1024/14;for(;J.postos<Oe;){let Ze=J.ordem[J.postos++],nt=Ze%14,yt=Ze/14|0;we.drawImage(qe,nt*Ce,yt*Ce,Ce,Ce,nt*Ce,yt*Ce,Ce,Ce),J.postos%5===0&&$.azulejo(!1)}he>Ue+1.7&&be("texto",()=>{et("#morte").classList.add("escrito"),$.sino(),et("#outra-vez").focus()})}},Le=()=>{Z!=="morte"||!Re||Re.feito.has("texto")||(h.mortes>1&&Be>.2||Be>xe)&&(Be=Math.max(Be,Ue+1.6))},Fe=()=>{Object.assign(L,i.regresso?.(ae)??i.inicio,{pitch:0}),Be=0,Re=null,pt.visible=!1,ve(),i.renascer(ae),Ve(),ae.novidade()};ae.tarefa=j=>{Ae={...j,x:L.x,z:L.z},P=1},ae.ocupado=()=>!!Ae;let at=()=>{let j=[],J=(he,Ne,We,rt,It=1.9)=>j.push({id:he,p:Ne,texto:We,acao:rt,raio:It});if(i.preso?.(ae))return i.alvos(ae,J),j;for(let he in i.documentos)J(he,b.get(he).position,`Ler: ${i.documentos[he].titulo.toLowerCase()}`,()=>ge(he));return i.alvos(ae,J),j},me=()=>{if(Pe=null,Z!=="jogo"){et("#acao").hidden=!0;return}m.getWorldDirection(ee);let j=.83;for(let he of at()){if(!he.p){Pe=he;break}ce.copy(he.p).sub(m.position);let Ne=ce.length();if(Math.hypot(ce.x,ce.z)>he.raio)continue;let We=ce.dot(ee)/Ne;We>j&&ss(L.x,L.z,he.p.x-Math.sign(ce.x)*.05,he.p.z-Math.sign(ce.z)*.05)&&(j=We,Pe=he)}et("#clica").hidden=o||de.preso;let J=et("#acao");J.hidden=!Pe&&!Ae,J.classList.toggle("a-fazer",!!Ae),J.style.setProperty("--feito",Ae?Ae.feito():0),Ae?et("#acao-texto").textContent=Ae.texto:Pe&&(et("#acao-texto").textContent=Pe.texto);for(let[,he]of b){let Ne=he.userData.brilho,We=Math.hypot(he.position.x-L.x,he.position.z-L.z);Ne.scale.setScalar(.13+.03*Math.sin(ie*3+he.position.x)),Ne.material.opacity=gn(1.1-We/7,0,.5)}},st=()=>{if(Z==="jogo"){if(Ae){Ae=null;return}Pe?.acao()}},Te=()=>{Z==="jogo"&&i.especial?.(ae)},ze=j=>{let J=de.ler(j);if(L.vira=J.yaw/j,L.yaw+=J.yaw,L.pitch=gn(L.pitch+J.pitch,-1.35,1.35),i.preso?.(ae))return;let he=J.devagar?"devagar":J.correr?"correr":"andar",Ne={devagar:1.05,andar:1.95,correr:3.3}[he]*j,We=Math.sin(L.yaw),rt=Math.cos(L.yaw),It=(J.x*rt+J.z*We)*Ne,Pt=(J.z*rt-J.x*We)*Ne,Vt=L.x,T=L.z;ai(L.x+It,L.z,.27)&&(L.x+=It),ai(L.x,L.z+Pt,.27)&&(L.z+=Pt);let H=Math.hypot(L.x-Vt,L.z-T);L.modo=H>5e-4?he:"parado",L.alt=wi(L.alt??1.6,he==="devagar"?1.4:1.6,8,j),L.passoD+=H,L.bob+=H*4.6,Ae&&Math.hypot(L.x-Ae.x,L.z-Ae.z)>.45&&(Ae=null,tt("Largaste antes do fim.",2.5)),L.passoD>{devagar:.62,andar:.74,correr:1.05}[he]&&(L.passoD=0,$.passo(i.chaoMole?.(L)??!1,he==="correr"),i.aoPasso?.(ae,he))},xt=j=>{let J=ae.luzOn&&!i.preso?.(ae),he=r?1:.9+.07*Math.sin(ie*9.1)+.05*Math.sin(ie*23.7)+(De>.5?.1*Math.sin(ie*31)*De:0),Ne=.4;for(;Ne<1.8&&ai(L.x-Math.sin(L.yaw)*Ne,L.z-Math.cos(L.yaw)*Ne,.05);)Ne+=.1;let We=gn(((Ne-.3)/1.5)**1.5,.07,1);C.visible=!i.preso?.(ae),v.intensity=wi(v.intensity,J?i.vela*he*We:0,J?9:26,j),ce.set(.2,-.02,-.38).applyMatrix4(m.matrixWorld),v.position.copy(ce),A.position.y=.23,M.scale.y=1,A.visible=J,A.scale.set(.034*(.95+he*.1),.075*he,1),C.position.set((innerWidth<innerHeight?.06:.265)+Math.cos(L.bob/2)*(r?0:.005),-.305+Math.sin(L.bob)*(r?0:.006),-.6),C.rotation.z=wi(C.rotation.z,gn(-L.vira*.05,-.14,.14),6,j),!r&&De>.45&&(C.position.x+=Math.sin(ie*47)*.0016*De,C.position.y+=Math.sin(ie*39)*.0016*De);let rt=J?.86*he:.07;x.color.setScalar(rt),y.ouro.color.setScalar(rt),y.cera.color.setScalar(rt),Ae&&(P=Math.max(P,.55+.1*Math.sin(ie*5))),P=Math.max(0,P-j/1.1);let It=Math.sin(Math.min(1,(1-P)*1.15)*Math.PI);R.visible=P>0&&C.visible,R.position.set((innerWidth<innerHeight?-.1:-.17)+It*.05,-.46+It*.24,-.26-It*.2),R.rotation.set(.35-It*.25,-.3,Ae?Math.sin(ie*6)*.16:0),z.forEach((Vt,T)=>{Vt.scale.y=Vt.userData.h*(.93+.08*Math.sin(ie*8+T*2))}),He.forEach((Vt,T)=>{Vt.intensity=Vt.userData.forca*(r?1:.93+.07*Math.sin(ie*7+T*1.7))}),p.toneMappingExposure=t.brilho*1.15,et("#hud").classList.toggle("fresta",!!i.preso?.(ae));let Pt=et("#sinal span");Pt.style.transform=`scaleX(${gn(ae.sinal,0,1)})`,et("#sinal").classList.toggle("alto",ae.sinal>.55)},Gt=()=>{let j=r?0:1,J=i.olhos?.(ae);J?m.position.set(...J):m.position.set(L.x,(L.alt??1.6)+Math.sin(L.bob)*.022*j,L.z),m.rotation.set(L.pitch,L.yaw,Math.cos(L.bob/2)*.004*j),m.updateMatrixWorld()},un=j=>{if(ie+=j,ie>ye&&et("#legenda").classList.remove("ver"),Z==="morte"){Se(j);return}if(Z!=="jogo")return;if(h.tempo+=j,ze(j),Gt(),Ae){let Ne=Ae;Ne.passo(j),Ae===Ne&&Ne.feito()>=1&&(Ae=null,Ne.fim())}if(i.atualizar(ae,j),Z!=="jogo")return;let J=pe.corpo.visible?Math.hypot(pe.x-L.x,pe.z-L.z):99;pe.corpo.position.set(pe.x,0,pe.z);let he=gn(1-(J-1)/(i.cacando(ae)?15:8),0,1);De=wi(De,he*.8,1.6,j),it-=j,he>.25&&it<=0&&($.coracao(.3+he*.5),it=1.15-he*.6),m.getWorldDirection(ee),$.ouvinte(m.position,ee),$.perigo(he,!1),$.chuva&&($.chuva.gain.value=i.chuva),me(),xt(j),i.enfeitar?.(ae,j)},cs=0,oi=0,jn=0,kn=()=>{mt?(Rt.uniforms.t.value=r?0:ie,Rt.uniforms.medo.value=De,mt.render()):p.render(g,m)},yi=new URLSearchParams(location.search).has("teste")?{parado:!1}:null,Jn=j=>{if(!oe)return;let J=Math.min(.05,(j-cs)/1e3||.016);if(cs=j,Z==="pausa"||Z==="documento"){requestAnimationFrame(Jn);return}yi?.parado||un(J),kn(),jn+=J,++oi===90&&(jn/90>1/42&&_>.6&&(_*=.85,ve()),oi=jn=0),requestAnimationFrame(Jn)},Us=()=>{oe=!1,Yt.abort(),de.desligar(),$.fechar(),p.dispose(),p.forceContextLoss(),f.replaceChildren(),et("#hud").hidden=!0},hs=()=>{u(),Us(),s()};ae.terminar=({titulo:j,texto:J,nota:he,seguinte:Ne})=>{q("fim"),h.feito=!0,u(),Ne&&$o(i.id+1),ct("fim"),et("#fim-texto").replaceChildren(...J.map((rt,It)=>{let Pt=_i("p",rt);return Pt.style.animationDelay=`${.6+It*1.7}s`,Pt})),et("#fim-titulo").textContent=j,et("#fim-nota").textContent=he,et("#fim-resumo").textContent=`Demoraste ${Math.max(1,Math.round(h.tempo/60))} min. Foste apanhada ${h.mortes===1?"uma vez":`${h.mortes} vezes`}.`;let We=et("#fim-seguinte");We.hidden=!Ne,Ne&&(We.textContent=Ne),(Ne?We:et("#fim-sair")).focus()};let wn=(j,J,he)=>et(j).addEventListener(J,he,gt);de.aoClique=st,p.domElement.addEventListener("pointerdown",Le),de.aoPrender=j=>{!j&&Z==="jogo"&&!o&&Me()},de.aoTecla=j=>{Z==="jogo"?j.code==="KeyE"||j.code==="Enter"?(j.preventDefault(),st()):j.code===i.teclaEspecial?Te():(j.code==="KeyP"||j.code==="Tab"||j.code==="Escape"&&!de.preso)&&(j.preventDefault(),Me()):Z==="documento"&&(j.code==="Escape"||j.code==="KeyE")?(j.preventDefault(),Ve()):Z==="pausa"?wh(j,Ve):Z==="morte"&&["Enter","Space","KeyE","Escape"].includes(j.code)&&!Re?.feito.has("texto")&&(j.preventDefault(),Le())},wn("#fechar-documento","click",Ve),wn("#continuar-jogo","click",Ve),wn("#sair-jogo","click",hs),wn("#outra-vez","click",Fe),wn("#morte-sair","click",hs),wn("#fim-sair","click",hs),wn("#fim-seguinte","click",()=>{Us(),a()}),wn("#botao-agir","click",st),wn("#botao-pausa","click",Me),wn("#acao","click",st),wn("#botao-especial","click",Te);let us=(j,J,he,Ne)=>wn(j,"click",()=>{de[J]=!de[J],de[Ne]=!1,et(j).setAttribute("aria-pressed",de[J]),et(he).setAttribute("aria-pressed",!1)});us("#botao-correr","correrToque","#botao-devagar","devagarToque"),us("#botao-devagar","devagarToque","#botao-correr","correrToque"),de.ligarManipulo(et("#manipulo")),et("#toque").hidden=!o,et("#botao-devagar").hidden=!1,et("#botao-especial").hidden=!1,et("#botao-especial").textContent=i.botaoEspecial,et("#vela").hidden=!0,et("#sinal").hidden=!1,et("#sinal b").textContent=i.nomeSinal,et("#morte h2").textContent=i.morte[0],et("#morte p").textContent=i.morte[1],et("#lembrete").innerHTML="",et("#lembrete").append(_i("kbd","Tab")," Miss\xF5es e mapa   ",_i("kbd","C")," Devagar   ",_i("kbd",i.teclaEspecial.slice(3)),` ${i.botaoEspecial}`),document.addEventListener("visibilitychange",()=>{document.hidden&&Me()},gt);let li=j=>{Object.assign(t,j),$.definirVolume(t.volume),de.sens=t.sensibilidade;let J=Sd[t.dificuldade];J&&Object.assign(l,{ajuda:!1},J)};yi&&(Object.defineProperties(yi,Object.getOwnPropertyDescriptors({N:ae,S:h,J:L,m:pe,ctl:de,avancar:un,desenhar:kn,alvos:at,procurar:me,agir:st,especial:Te,voltar:Ve,camara:Gt,rotas:le,livre:ai,vista:ss,renascer:Fe,r:p,cam:m,cena:g,som:$,encenar:Se,get fase(){return Z},get alvo(){return Pe?.id},get tarefa(){return Ae},get morto(){return Be},garras:pt})),window.__figuras=yi);for(let j of h.abertas)ae.abrir(j,!1);return le.refazer(),w(),Gt(),pe.corpo.visible=pt.visible=!0,pe.corpo.position.set(L.x,0,L.z-3),await p.compileAsync(g,m),v.intensity=1,kn(),v.intensity=0,pt.visible=!1,i.renascer(ae,!0),Ie(),ct(null),de.ativo=!0,et("#hud").hidden=!1,n(1,""),de.prender(),tt(h.tempo>5?"Continuas onde ficaste.":i.abertura,7),ae.novidade(),requestAnimationFrame(Jn),{aplicar:li}}var Ey={salas:{escada:{x0:-2,x1:2,z0:0,z1:5,alto:3.2},cozinha:{x0:-6,x1:6,z0:-12,z1:-.4,alto:4.2},despensa:{x0:6.4,x1:13,z0:-12,z1:-.4,alto:3},lavandaria:{x0:-13,x1:-6.4,z0:-12,z1:-.4,alto:3.2},passagem:{x0:-1.6,x1:1.6,z0:-24,z1:-12.4,alto:2.9},adega:{x0:2,x1:16,z0:-24,z1:-12.4,alto:3.7},cisterna:{x0:-16,x1:-2,z0:-24,z1:-12.4,alto:4.6},tunel:{x0:-1.6,x1:1.6,z0:-36,z1:-24.4,alto:3},carvoaria:{x0:2,x1:13,z0:-35,z1:-24.4,alto:3.2},fornalha:{x0:-14,x1:-2,z0:-35,z1:-24.4,alto:4.4}},portas:[{x0:-.9,x1:.9,z0:-.4,z1:0,eixo:"z",alto:2.4},{x0:6,x1:6.4,z0:-7.2,z1:-5.6,eixo:"x",alto:2.4},{x0:-6.4,x1:-6,z0:-7.2,z1:-5.6,eixo:"x",alto:2.4},{x0:-.9,x1:.9,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:8.8,x1:10.4,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:-10.4,x1:-8.8,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:1.6,x1:2,z0:-18.9,z1:-17.3,eixo:"x",alto:2.4},{x0:-2,x1:-1.6,z0:-18.9,z1:-17.3,eixo:"x",alto:2.4},{x0:-.9,x1:.9,z0:-24.4,z1:-24,eixo:"z",alto:2.4},{x0:2.4,x1:4,z0:-24.4,z1:-24,eixo:"z",alto:2.4},{x0:-8.8,x1:-7.2,z0:-24.4,z1:-24,eixo:"z",alto:2.4},{x0:1.6,x1:2,z0:-30.6,z1:-29,eixo:"x",alto:2.4},{x0:-2,x1:-1.6,z0:-30.6,z1:-29,eixo:"x",alto:2.4}],trancadas:[{id:"carvoariaN",x:3.2,z:-24.2,x0:2.4,x1:4,z0:-24.35,z1:-24.05,eixo:"z"},{id:"carvoariaO",x:1.8,z:-29.8,x0:1.65,x1:1.95,z0:-30.6,z1:-29,eixo:"x"}],limites:[-16.4,-36.4,94,120]},Ty={escada:"escadas",cozinha:"cozinha",despensa:"despensa",lavandaria:"lavandaria",passagem:"passagem",adega:"adega",cisterna:"cisterna",tunel:"t\xFAnel",carvoaria:"carvoaria",fornalha:"fornalha"},y0=[[5.6,1748],[7.45,1752],[9.3,1755],[11.15,1757],[13,1761],[14.85,1770]].map(([i,e])=>({id:`pipa${e}`,ano:e,pos:[i,1,-22.05]})),wy=1757,Lh={adega:[15.75,1.2,-14.4],fornalha:[-13.75,1.2,-33],carvoaria:[12.75,1.2,-33.2]},Ea=7,Ed={tina:{pos:[-11.9,.8,-9.2],acao:"Meter a m\xE3o na tina",charada:"Onde se lavava o sangue das toalhas."},forno:{pos:[-4.6,.95,-10.75],acao:"Procurar nas cinzas do forno",charada:"Onde o p\xE3o se fazia preto."},sal:{pos:[12.5,.6,-2],acao:"Remexer a arca do sal",charada:"No meio do que n\xE3o apodrece."},carrinho:{pos:[-3.6,.55,-25.6],acao:"Procurar no carrinho",charada:"Tem uma roda e s\xF3 levava uma pessoa de cada vez."},balde:{pos:[-14.9,.35,-13.5],acao:"Procurar no balde",charada:"Desceu \xE0 \xE1gua muitas vezes. Da \xFAltima, veio pesado."}},Ih={a1:[5.62,-10.4,-1,0],a2:[12.62,-10.2,-1,0],a3:[-12.62,-3,1,0],a4:[2.42,-13.6,1,0],a5:[-2.42,-22.6,-1,0],a6:[-2.42,-33.8,-1,0],a7:[2.42,-33.8,1,0]},M0=[[-1.6,.96,-5.2],[1.4,.96,-6.6],[8,1.02,-.75],[11,1.02,-.75],[-7.2,.02,-10.8],[6.4,.02,-13.2],[-5.2,.02,-13.1],[-.9,.02,-23.2],[-9,.02,-26],[1,.02,-34.6]],b0=[[0,-9.6,1.1],[7.3,-6.4,.8],[-7.4,-6.3,.8],[.2,-15.6,1],[4.6,-18,1.1],[-3.4,-17,1],[9.6,-13.6,.9],[-8,-26,1],[0,-27.4,.9],[-9.4,-13.4,.8]],Ay={aviso:{titulo:"Recado na parede das escadas",pos:[1.6,.5,2],texto:["A quem descer:","Ele n\xE3o tem olhos que sirvam. A cabe\xE7a est\xE1 ao contr\xE1rio e ouve por tr\xEAs.","Anda devagar. N\xE3o pises a loi\xE7a partida. Se ele vier, atira um prato para longe e n\xE3o respires.","O port\xE3o do fundo tem tr\xEAs contrapesos. Cada um tem a sua roda, e as rodas chiam."]},cozinheira:{titulo:"Caderno da cozinheira",pos:[.4,.955,-5.4],texto:["A menina Rosa fez hoje quatro anos. Nasceu dois anos depois do grande tremor de terra, que foi em 1755. Aqui em baixo ainda se v\xEA a racha.","O mestre pediu-me outra vez cinza de osso para o vidrado. Eu disse que n\xE3o havia. Ele disse que se arranjava."]},tanoeiro:{titulo:"Conta do tanoeiro",pos:[3,.02,-20.6],texto:["A chave da carvoaria fica dentro de uma pipa, como o mestre mandou. \xC9 a do ano em que a menina nasceu.","Bate-se com os n\xF3s dos dedos e a certa soa a oca. Nas outras n\xE3o batas: ele ouve-as todas."]},fornadas:{titulo:"Registo das fornadas",pos:[-6.2,.02,-26.1],memoria:!0,texto:["Fornada 9: a gaiola. Boa cor. Fornada 10: a rosa. Fornada 11: o leque.","Fornada 12: o ajudante. Entrou pelo pr\xF3prio p\xE9, mas a porta emperrou e ele quis sair. Partiu-se todo por dentro e ficou virado do avesso.","N\xE3o o meti na parede. Deixei-o c\xE1 em baixo."]},baltasar:{titulo:"Papel dobrado muitas vezes",pos:[10.6,.02,-26.2],memoria:!0,texto:["Chamo-me Baltasar. Escrevo para n\xE3o me esquecer.","Chamo-me Baltasar. Fui eu que mo\xED as tintas. Chamo-me Baltasar.","O resto da folha tem s\xF3 riscos."]}},Ry={adega:"da adega",fornalha:"da fornalha",carvoaria:"da carvoaria"},Vo=i=>Object.keys(Lh).filter(e=>i.rodas[e]>=Ea).length,Cy=(i,e)=>{let t=(a,r)=>({titulo:`Roda a manivela ${Ry[a]}`,livre:!0,salas:[a],feita:i.rodas[a]>=Ea,dica:r??(i.rodas[a]?`Vai a ${Math.round(i.rodas[a]/Ea*100)}%. Podes parar, esconder-te e voltar.`:"Faz muito barulho. V\xEA primeiro onde fica o arm\xE1rio mais perto.")}),n=Ed[i.cabo],s=i.abertas.length>0;return[{titulo:"Encontra o cabo de ferro",feita:i.temCabo,dica:`As rodas n\xE3o giram sem ele. \xAB${n.charada}\xBB${e?.D.ajuda?` (${{tina:"lavandaria",forno:"cozinha",sal:"despensa",carrinho:"fornalha",balde:"cisterna"}[i.cabo]})`:""}`,salas:[]},t("adega"),t("fornalha"),{titulo:"Abre a carvoaria",livre:!0,feita:s,salas:i.chave?["carvoaria"]:["adega"],dica:i.chave?"Tens a chave. H\xE1 uma porta na adega e outra no t\xFAnel.":i.docs.includes("tanoeiro")?i.docs.includes("cozinheira")?"Bate na pipa do ano em que a menina nasceu. As contas est\xE3o no caderno da cozinheira.":"Est\xE1 na pipa do ano em que a menina nasceu. Algu\xE9m na cozinha deve saber que ano foi.":"A chave ficou escondida na adega. O tanoeiro deixou l\xE1 uma conta."},t("carvoaria",s?null:"Est\xE1 atr\xE1s da porta trancada."),{titulo:"Foge pelo port\xE3o",feita:!!i.feito,salas:["tunel"],dica:"O port\xE3o est\xE1 aberto, ao fundo do t\xFAnel. J\xE1 n\xE3o vale a pena andar devagar: corre."}]},Py=async i=>{let{cena:e,M:t}=i;_n(303);let n=new js,s=n.caixa.bind(n),a=(c,h,u,d,f)=>lt(c-u/2,c+u/2,h-d/2,h+d/2,f);uh(n,t,c=>({parede:{cozinha:t.gesso,lavandaria:t.gesso,escada:t.gesso,fornalha:t.tijolo,carvoaria:t.tijolo,adega:t.tijolo,despensa:t.gesso}[c]??t.pedra,chao:t.laje,teto:t.pedra,arcos:["adega","cisterna","passagem","tunel","fornalha"].includes(c)?t.pedra:null}));for(let c=0;c<9;c++)s("casa",t.pedra,3.6,.2*(c+1),.24,0,.1*(c+1),3.1+c*.22);lt(-2,2,3,5,!1),s("casa",t.madeira,1.6,1.5,.1,0,2.5,4.93),s("casa",t.movel,.5,.48,.5,1.6,.24,2),a(1.6,2,.5,.5,!1),Fo(n,t.movel,0,-5.9,5,1.5,.95);for(let c=0;c<9;c++)Zn(n,c%3?t.loica:t.cobre,.07,.1,.05,-2+c*.5+F(-.1,.1),.95,-6+F(-.45,.45));s("casa",t.pedra,4,.8,1.2,-4,.4,-11.4),s("casa",t.pedra,.4,2.4,1.2,-5.8,1.2,-11.4),s("casa",t.pedra,.4,2.4,1.2,-2.2,1.2,-11.4),s("casa",t.pedra,4.2,1.8,1.3,-4,3.3,-11.35),s("casa",t.preto,3.2,1.6,.06,-4,1.6,-11.95),lt(-6,-2,-12,-10.8),n.forma("casa",t.preto,new cn(.34,22,14,0,7,.9,2.3),-3.3,1.35,-11.4),s("casa",t.ferro,.02,1.4,.02,-3.3,2,-11.4);for(let c=0;c<26;c++)s("casa",c%3?t.carvao:t.brasa,.12,.07,.1,-3.3+F(-.45,.45),.84+F(.05),-11.4+F(-.25,.25),{ry:F(3)});s("casa",t.ferro,3.6,.05,.05,0,3,-5.9);for(let c of[-1.7,1.7])s("casa",t.ferro,.03,1.2,.03,c,3.6,-5.9);for(let c=0;c<9;c++){let h=-1.6+c*.4,u=F(.2,.5);s("casa",t.ferro,.014,u,.014,h,3-u/2,-5.9),c%2?Zn(n,t.cobre,F(.1,.17),.18,.16,h,2.86-u,-5.9):n.forma("casa",t.ferro,new Cn(.06,.01,6,14,4.4),h,2.95-u,-5.9)}for(let[c,h]of[[4.2,-.75],[-4.2,-.75],[8,-.75],[11,-.75]]){s("casa",t.movel,2.4,1,.6,c,.5,h),s("casa",t.movel,2.4,.05,.4,c,1.6,h+.1),s("casa",t.movel,2.4,.05,.4,c,2.1,h+.1),lt(c-1.2,c+1.2,-1.05,-.4,!1);for(let u=0;u<12;u++){let d=u%2?1.625:2.125;Zn(n,[t.barro,t.loica,t.cobre,t.garrafa][F(4)|0],F(.05,.09),F(.04,.1),F(.12,.26),c-1+u*.18,d,h+.1)}}s("casa",t.movel,.9,.55,1.8,12.5,.28,-2.2),lt(12.05,13,-3.1,-1.3,!1);for(let c of[-5,-8.2]){for(let h of[.4,1.1,1.8,2.5])s("casa",t.movel,.55,.05,2.6,12.7,h,c);for(let h of[-1.3,1.3])s("casa",t.movel,.55,2.7,.07,12.7,1.35,c+h);lt(12.4,13,c-1.35,c+1.35);for(let h=0;h<30;h++)Zn(n,[t.barro,t.garrafa,t.loica][F(3)|0],F(.05,.1),F(.04,.08),F(.15,.32),12.7,[.425,1.125,1.825][h%3],c-1.15+(h/3|0)*.25)}for(let[c,h]of[[7,-10.9],[7.6,-11.3],[6.9,-11.5]])n.forma("casa",t.pano,new cn(.42,18,12).scale(1,1.1,.9),c,.36,h);lt(6.4,8.1,-12,-10.5,!1);for(let[c,h]of[[8.6,-4.4],[10.4,-4.4],[9.5,-8.6]])s("casa",t.ferro,.02,.9,.02,c,2.55,h),n.forma("casa",t.vermelho,new cn(.26,16,20).scale(.8,2.1,.55),c,1.62,h,F(3));for(let c of[-9.2,-10.9])s("casa",t.pedra,1.7,.75,1.1,-12.1,.375,c),s("casa",t.agua,1.4,.02,.8,-12.1,.755,c);lt(-13,-11.2,-11.5,-8.6,!1);for(let[c,h,u]of[[-9.6,-3.2,2.2],[-10.6,-5.4,1.8]]){let d=new dn(u,1.9,40,8),f=d.attributes.position;for(let p=0;p<f.count;p++)f.setZ(p,.05*Math.sin(f.getX(p)*9)+.02*Math.sin(f.getY(p)*5));d.computeVertexNormals(),n.forma("casa",t.pano,d,c,1.45,h),s("casa",t.ferro,u+1,.012,.012,c,2.4,h),lt(c-u/2,c+u/2,h-.06,h+.06)}for(let c of y0){let[h,,u]=c.pos;n.forma("casa",t.madeira,new kt(.86,.86,1.5,30).rotateX(1.5708),h,1.05,-23.1);for(let p of[-.5,.45])n.forma("casa",t.ferro,new Cn(.87,.025,6,30),h,1.05,-23.1+p);s("casa",t.movel,1.5,.3,1.3,h,.15,-23.1);let d=new tn(bt(256,256,p=>{p.fillStyle="#2c1c10",p.beginPath(),p.arc(128,128,126,0,7),p.fill(),p.strokeStyle="rgba(0,0,0,.6)";for(let _=0;_<7;_++)p.lineWidth=3,p.beginPath(),p.moveTo(18+_*36,0),p.lineTo(18+_*36,256),p.stroke();p.fillStyle="#cbb68c",p.font="74px Bodoni, serif",p.textAlign="center",p.fillText(c.ano,128,118),p.fillStyle="#120a05",p.beginPath(),p.arc(128,190,15,0,7),p.fill()}));d.colorSpace=Bt;let f=new je(new Gs(.8,36),new Jt({map:d,roughness:.7}));f.position.set(h,1.05,u-.28),f.receiveShadow=!0,e.add(f)}lt(4.7,15.95,-24,-22.32);for(let[c,h]of[[6.4,-15.6],[6.4,-17],[11,-18.6],[12.3,-18.6],[11.6,-15.2],[6.6,-20]]){Zn(n,t.madeira,.4,.4,1.1,c,0,h,24);for(let u of[.2,.9])n.forma("casa",t.ferro,new Cn(.41,.018,6,26).rotateX(1.5708),c,u,h);a(c,h,.86,.86,!0)}s("casa",t.agua,7,.02,5.2,-9,-.02+.03,-18.2);for(let[c,h,u,d]of[[-9,-15.5,7.4,.3],[-9,-20.9,7.4,.3],[-12.6,-18.2,.3,5.6],[-5.4,-18.2,.3,5.6]])s("casa",t.pedra,u,.45,d,c,.225,h);lt(-12.75,-5.25,-21.05,-15.35,!1);for(let c of[-11,-7])for(let h of[-16.8,-19.6])Zn(n,t.pedra,.28,.24,4.3,c,0,h,20),s("casa",t.pedra,.8,.3,.8,c,4.35,h),a(c,h,.5,.5,!0);Zn(n,t.madeira,.2,.26,.36,-14.9,0,-13.5),a(-14.9,-13.5,.5,.5,!1),n.forma("casa",t.tijolo,new cn(2.3,34,20,0,Math.PI*2,0,Math.PI/2).scale(1,1.35,1),-9.6,0,-30.4),lt(-11.7,-7.5,-32.5,-28.3),s("casa",t.preto,.5,1.5,1.2,-7.35,.95,-30.4);for(let c of[-.72,.72])s("casa",t.pedra,.5,1.9,.26,-7.3,.95,-30.4+c);s("casa",t.pedra,.5,.26,1.8,-7.3,1.95,-30.4);for(let c=0;c<40;c++)s("casa",c%2?t.brasa:t.carvao,.13,.08,.11,-7.16+F(-.1,.12),.24+F(.09),-30.4+F(-.5,.5),{ry:F(3),rz:F(1)});Zn(n,t.tijolo,.5,.4,1.8,-9.6,2.7,-30.4);for(let c of[.9,1.5,2.1])s("casa",t.movel,3.8,.05,.4,-11.6,c,-24.65);lt(-13.5,-9.7,-24.9,-24.4,!1);let r=[_r({malha:40,boca:.5}),_r({malha:40,buraco:.6}),_r({malha:40,lagrimas:1,boca:.2})],o=t.loica.clone();o.vertexColors=!0,o.userData.metros=1;for(let c=0;c<24;c++){let h=r[c%3].clone().scale(.15,.15,.15).rotateY(Math.PI+F(-.4,.4)).rotateZ(F(-.3,.3));h.translate(-13.2+c%8*.46,[1.08,1.68,2.28][c/8|0],-24.72),n.por("caras",o,h)}s("casa",t.movel,.8,.4,1.1,-3.6,.42,-25.6),Zn(n,t.ferro,.02,.02,.5,-3.6,0,-24.9),a(-3.6,-25.6,.9,1.2,!1);for(let[c,h,u]of[[9.8,-30.4,1.9],[5.2,-27.2,1.3],[5.4,-33,1.5]]){let d=new cn(u,30,16,0,7,0,1.5708),f=d.attributes.position;for(let _=0;_<f.count;_++){let g=1+.1*Math.sin(f.getX(_)*9+f.getZ(_)*7)+.07*Math.sin(f.getZ(_)*17);f.setXYZ(_,f.getX(_)*g,f.getY(_)*g*.72,f.getZ(_)*g)}let p=d.toNonIndexed();p.computeVertexNormals(),n.forma("casa",t.carvao,p,c,0,h),a(c,h,u*1.7,u*1.7,u>1.6)}for(let c=0;c<5;c++)n.forma("casa",t.osso,new ha(.013,.09,4,8).rotateX(.5).rotateZ((c-2)*.2),8.35+c*.03,.92,-29.55+F(.03));for(let[c,h,u]of Object.values(Ih)){s("casa",t.movel,.76,2.1,1.1,c,1.05,h);for(let d of[-.27,.27]){s("casa",t.madeira,.04,1.9,.5,c+u*.4,1.05,h+d);for(let f=0;f<5;f++)s("casa",t.preto,.05,.02,.36,c+u*.405,1.42+f*.075,h+d)}n.forma("casa",t.ouro,new cn(.028,10,8),c+u*.45,1.05,h+.05),a(c,h,.8,1.14,!0)}i.rodas={};for(let[c,[h,u,d]]of Object.entries(Lh)){let f=h<0?1:-1;s("casa",t.ferro,.14,1.1,.8,h-f*.1,u,d);let p=new Ht;p.add(new je(new Cn(.4,.035,10,34),t.ferro));for(let g=0;g<3;g++){let m=new je(new jt(.78,.04,.04),t.ferro);m.rotation.z=g*Math.PI/3,p.add(m)}let _=new je(new kt(.022,.022,.26,10).rotateX(1.5708),t.ouro);_.position.set(.4,0,.12),p.add(_),p.traverse(g=>{g.castShadow=!0}),p.position.set(h+f*.1,u,d),p.rotation.y=f*Math.PI/2,e.add(p),i.rodas[c]={g:p,cabo:_};for(let g=0;g<9;g++)n.forma("casa",t.ferro,new Cn(.05,.014,6,10).rotateY(g%2*1.57),h,u+.6+g*.09*(c==="fornalha"?1.6:1),d)}let l=new Ht;for(let c=0;c<12;c++){let h=new je(new kt(.03,.03,2.9,10),t.ferro);h.position.set(-1.5+c*.272,1.45,0),l.add(h)}for(let c of[.3,1.5,2.7]){let h=new je(new jt(3.2,.08,.06),t.ferro);h.position.y=c,l.add(h)}l.traverse(c=>{c.castShadow=!0}),l.position.z=-34.9,e.add(l),i.portao=l,i.blocoPortao={x0:-1.6,x1:1.6,z0:-35,z1:-34.8,alto:!1};for(let[c,h,u]of b0)for(let d=0;d<60;d++){let f=F(6.28),p=Math.sqrt(F())*u,_=new Gs(F(.025,.075),3+(F(3)|0)).rotateX(-1.5708+F(-.35,.35));n.forma("chao",d%4?t.loica:t.padrao,_,c+Math.cos(f)*p,.02+F(.015),h+Math.sin(f)*p,F(6))}n.fechar(e),i.luzFixa("#ff6a20",7,9,-3.4,1.4,-10.5),i.luzFixa("#ff5a18",10,10,-6.3,1.2,-30.4),i.luzFixa("#ff9a48",3.4,7,1.2,1.9,1.4),i.q!=="baixa"&&(i.luzFixa("#5f7fb8",5,11,-9,3.6,-18.2),i.luzFixa("#ff8a38",6,10,9.2,2.2,-14),i.acesa(9.2,2.05,-12.75)),i.luzFixa("#ff8a38",4,9,12.3,2.1,-30.6),i.acesa(1.75,1.75,1.4),i.cena.add(new Ss("#5a6d94","#1a100a",.55));for(let[c,h]of M0.entries()){let u=new Ht;for(let d=0;d<3;d++){let f=new je(new kt(.1,.055,.018,24),t.loica);f.position.y=.012+d*.016,u.add(f)}i.objeto(`l${c}`,u,h,!i.S.loicas.includes(c))}i.prato=new je(new kt(.1,.055,.018,24),t.loica),i.prato.visible=!1,e.add(i.prato)},Iy=(i,e)=>i>e?null:i<e*.42||i<2.4?"caca":"procura",ls=(i,e,t,n,s=!0)=>{let{m:a,S:r,D:o}=i;if(s&&(i.sinal=Math.max(i.sinal,gn(n/14,.05,1))),r.passo==="fuga")return;let l=Iy(Math.hypot(a.x-e,a.z-t),n*o.sentidos);if(!l)return;let c=i.estado;c.modo==="caca"&&!s&&Math.hypot(a.x-i.J.x,a.z-i.J.z)<2.2||(l==="caca"&&s?(c.modo!=="caca"&&(i.som.avistada(.9),i.som.estala(1),i.legenda("Ouviu-te. Esconde-te ou atira loi\xE7a para longe.",3)),c.modo="caca",c.sem=0):(c.modo!=="caca"||!s)&&((c.modo==="ronda"||c.modo==="escuta")&&i.ruido("ossos a estalar: a cabe\xE7a virou-se para o barulho",2.6),c.modo="procura"),c.alvo={x:e,z:t})},_0={ronda:1.15,procura:2.25,caca:3.05,fuga:2.75},Ly=(i,e)=>{let{m:t,S:n,J:s,D:a,som:r}=i,o=i.estado,l=Math.hypot(t.x-s.x,t.z-s.z);i.sinal=Math.max(0,i.sinal-e*.7);let c=0;if(i.voo){let u=i.voo;u.vy-=9.8*e;let d=u.x+u.vx*e,f=u.z+u.vz*e;i.livre(d,f,.05)?(u.x=d,u.z=f):u.vx=u.vz=0,u.y+=u.vy*e,i.prato.position.set(u.x,u.y,u.z),i.prato.rotation.x+=e*14,u.y<.05&&(i.voo=null,i.prato.visible=!1,r.partir(),r.em(u.x,u.z,0,{f:2600,vol:2.4,dur:.4,tipo:"bandpass"}),ls(i,u.x,u.z,24,!1))}if(o.espera>0)o.espera-=e;else if(n.passo==="fuga")c=_0.fuga,i.caminhar(n.escondido?{x:n.saida[0],z:n.saida[1]}:s,c*a.veloz,e);else if(o.modo==="escuta")o.sem+=e,o.sem>3.2&&(o.modo="ronda",o.alvo=null);else{if(!o.alvo){let u=S0.filter(([f,p])=>Math.hypot(f-t.x,p-t.z)>5),d=u[Math.floor(Math.random()*u.length)];o.alvo={x:d[0],z:d[1]}}c=_0[o.modo],o.tempo=(o.tempo??0)+e,(i.caminhar(o.alvo,c*a.veloz,e)<.8||o.modo==="ronda"&&o.tempo>25)&&(o.tempo=0,o.sem=0,o.modo==="ronda"?(o.alvo=null,Math.random()<.45&&(o.modo="escuta")):(o.modo="escuta",l<9&&i.ruido("fareja, muito quieto",2.4)))}let h={ronda:.1,escuta:.5,procura:.6,caca:1}[o.modo];if(o.alerta=(o.alerta??0)+(h-(o.alerta??0))*Math.min(1,e*4),t.animar(e,c*a.veloz,n.passo==="fuga"?1:o.alerta),c>0&&(o.pata=(o.pata??0)+c*e,o.pata>.42&&(o.pata=0,r.em(t.x,t.z,0,{f:260,q:2.4,vol:1.3+c*.35,dur:.12}),r.em(t.x,t.z,.015,{f:2500,q:4,vol:.8+c*.2,dur:.04,tipo:"bandpass"}),l<8&&o.modo!=="ronda"?i.ruido(`patas a correr, ${i.lado()}`,1.3):l<6&&i.ruido(`ossos a estalar, ${i.lado()}`,1.6))),(o.bafo=(o.bafo??3)-e)<=0&&(o.bafo=2.5+Math.random()*3,l<12&&r.bafo(t.x,t.z)),!n.escondido&&l<1&&o.espera<=0&&i.vista(s.x,s.z,t.x,t.z)){i.apanhar();return}if(n.escondido&&o.arromba&&(o.arromba-=e,o.arromba<=0)){o.arromba=0,Td(i),i.apanhar();return}n.passo==="fuga"&&s.z<-35.1&&i.terminar({titulo:"Fim do segundo n\xEDvel",texto:["O port\xE3o cai atr\xE1s de ti com o peso todo.","Do outro lado, ele encosta a cabe\xE7a \xE0s grades. A boca, ao contr\xE1rio, diz um nome: Baltasar.","\xC0 tua frente h\xE1 degraus, erva molhada e a lua."],nota:"Sa\xEDste no cemit\xE9rio da fam\xEDlia. H\xE1 uma mulher muito alta a andar entre as campas.",seguinte:"Sair para o cemit\xE9rio"})},S0=[[-4,-9.4],[3.6,-9],[9.4,-6.6],[-9.4,-7.6],[0,-13.6],[0,-22.6],[4.4,-15],[13.8,-16.6],[9,-20.6],[-3.6,-14],[-14.4,-18],[-4,-22.6],[-3.4,-29],[-12.8,-27],[-6,-33.6],[0,-33],[0,-26.4]],Td=i=>{let{S:e,J:t}=i;e.escondido&&([t.x,t.z]=e.saida,e.escondido=null)},E0=(i,e=!0)=>{i.portaoAlvo=2.7;let t=i.obst.indexOf(i.blocoPortao);t>=0&&i.obst.splice(t,1),i.rotas.refazer(),e&&i.som.porta()},Dy=(i,e)=>{let{S:t,J:n,som:s}=i;if(t.escondido){e("sair",null,"Sair do arm\xE1rio",()=>{Td(i),s.range(),ls(i,n.x,n.z,2.5)});return}for(let[a,[r,o,l]]of Object.entries(Ih))e(a,Je(r+l*.4,1.25,o),"Esconder-te no arm\xE1rio",()=>{t.escondido=a,t.saida=[r+l*.95,o],n.yaw=-l*Math.PI/2,n.pitch=0,s.range(),ls(i,n.x,n.z,2);let c=i.estado;Math.hypot(i.m.x-n.x,i.m.z-n.z)<3.6&&(c.modo==="caca"||t.passo==="fuga")&&i.vista(n.x,n.z,i.m.x,i.m.z)?(c.arromba=1.6,i.legenda("Ele ouviu a porta a fechar.",2)):(c.modo==="caca"&&(c.modo="procura"),i.legenda("N\xE3o te mexas. Espera que ele se afaste.",3))},1.9);for(let[a,r]of M0.entries())t.loicas.includes(a)||e(`l${a}`,Je(...r),"Apanhar pratos",()=>{if(t.loica>=3){i.legenda("N\xE3o consegues levar mais.",2.5);return}i.alcancar(),t.loica=Math.min(3,t.loica+2),t.loicas.push(a),i.objetos.get(`l${a}`).visible=!1,s.azulejo(!0),i.novidade(),i.legenda(i.toque?"Pratos. Atira-os para longe com o bot\xE3o Atirar.":"Pratos. Carrega em Q para atirares um para longe.",4)});for(let[a,r]of Object.entries(Ed))t.vistos.includes(a)||e(a,Je(...r.pos),r.acao,()=>{let o=0;s.revirar(),ls(i,n.x,n.z,4),i.tarefa({texto:"A procurar",feito:()=>o/1.3,passo:l=>{o+=l},fim:()=>{t.vistos.push(a),t.cabo===a?(t.temCabo=!0,s.chave(),i.legenda("Um cabo de ferro, frio e pesado. Serve nas rodas.",5)):i.legenda(["Nada. Os teus dedos v\xEAm pretos.","Nada, e est\xE1 morno.","S\xF3 ossos pequenos."][t.vistos.length%3],3),i.novidade()}})},1.9);for(let[a,r]of Object.entries(Lh))t.rodas[a]<Ea&&e(`roda-${a}`,Je(...r),t.temCabo?t.rodas[a]?"Continuar a rodar":"Rodar a manivela":"Ver a roda",()=>{if(!t.temCabo){s.trancada(),i.legenda("Falta-lhe o cabo. Assim n\xE3o gira.",3.5);return}let o=0;i.tarefa({texto:"A rodar. Para parares, afasta-te",feito:()=>t.rodas[a]/Ea,passo:l=>{t.rodas[a]=Math.min(Ea,t.rodas[a]+l),i.rodas[a].g.rotation.z-=l*2.4,(o-=l)<=0&&(o=1,s.range(),s.tique(),ls(i,n.x,n.z,26),i.ruido("a roda chia pela cave toda",1.2))},fim:()=>{if(s.sino(),Vo(t)===3){t.passo="fuga";let l=i.longe();Math.hypot(i.m.x-n.x,i.m.z-n.z)<9&&i.porMonstro(...l),i.estado.espera=3,E0(i),s.grito(),i.legenda("O port\xE3o subiu. Ele j\xE1 sabe onde est\xE1s. Corre!",6)}else i.legenda(`Caiu um contrapeso. Falta${Vo(t)===2?"":"m"} ${3-Vo(t)}. Agora sai daqui.`,5);i.novidade()}})},1.9);if(!t.chave)for(let a of y0)t.batidas.includes(a.id)||e(a.id,Je(...a.pos),`Bater na pipa de ${a.ano}`,()=>{t.batidas.push(a.id),a.ano===wy?(t.chave=!0,s.pancada(),i.depois(.7,()=>s.chave()),i.legenda("Soa a oca. O tampo solta-se e l\xE1 dentro est\xE1 a chave da carvoaria.",5),ls(i,n.x,n.z,5)):(s.pancada(),i.legenda("Est\xE1 cheia. A pancada corre pela cave toda.",4),ls(i,n.x,n.z,28)),i.novidade()},2);for(let a of["carvoariaN","carvoariaO"])t.abertas.includes(a)||e(a,a==="carvoariaN"?Je(3.2,1.25,-24.2+Math.sign(n.z+24.2)*.25):Je(1.8+Math.sign(n.x-1.8)*.25,1.25,-29.8),t.chave?"Abrir a carvoaria":"Abrir a porta",()=>{if(!t.chave){s.trancada(),ls(i,n.x,n.z,6),i.legenda("Trancada. Cheira a carv\xE3o.",3);return}i.abrir(a),ls(i,n.x,n.z,8),i.novidade(),i.legenda("Est\xE1 tudo preto l\xE1 dentro. O carv\xE3o mexeu-se.",4)},1.8);t.passo!=="fuga"&&e("portao",Je(0,1.3,-34.8),"Ver o port\xE3o",()=>{s.trancada(),i.legenda(`Tr\xEAs correntes seguram-no. ${Vo(t)?`J\xE1 soltaste ${Vo(t)}.`:"Cada uma vai dar a uma roda."}`,4)},2),e("subir",Je(0,1.6,3.4),"Subir",()=>{s.trancada(),i.legenda("A porta fechou-se por cima. Algu\xE9m corre o trinco, devagar.",4)},2.2)},T0={id:2,gravacao:"figuras.n2.v1",mapa:Ey,monstro:"avesso",Classe:mh,nomes:Ty,documentos:Ay,ronda:S0,missoes:Cy,construir:Py,alvos:Dy,atualizar:Ly,vela:15,fundo:"#020203",nevoa:["#040405",.045],chuva:.004,inicio:{x:0,z:1.6,yaw:0},aAbrir:"A descer \xE0s caves",abertura:"As caves. L\xE1 ao fundo, alguma coisa parou de andar para te ouvir.",nomeSinal:"Barulho",botaoEspecial:"Atirar",teclaEspecial:"KeyQ",regra:"O Avesso \xE9 cego e ca\xE7a pelo som. Anda devagar (tecla C), foge da loi\xE7a partida e atira pratos para o enganares. A luz n\xE3o te denuncia.",morte:["Ouviu-te.","As rodas ficam onde as deixaste, e o que apanhaste continua contigo."],cara:[-.1,.13],perto:.5,careta:(i,e,t,n)=>{i.o.cabeca.rotation.z=Math.sin(t*37)*.3*n,i.o.pescoco.rotation.x=-.35*e},novo:()=>{let i=Object.keys(Ed);return{passo:"cave",cabo:i[Math.floor(Math.random()*i.length)],temCabo:!1,rodas:{adega:0,fornalha:0,carvoaria:0},chave:!1,batidas:[],vistos:[],loica:0,loicas:[],escondido:null,saida:null}},bolso:i=>i.loica?`Pratos: ${i.loica}`:"",preso:i=>!!i.S.escondido,olhos:i=>{if(!i.S.escondido)return null;let[e,t,n]=Ih[i.S.escondido];return[e+n*.47,1.5,t]},cacando:i=>i.estado.modo==="caca"||i.S.passo==="fuga",aoPasso:(i,e)=>{let{J:t,som:n}=i,s=b0.some(([a,r,o])=>Math.hypot(t.x-a,t.z-r)<o);s&&(n.azulejo(!1),n.sopro("highpass",2600,1,.35,.09),e!=="devagar"&&i.ruido("loi\xE7a a estalar debaixo dos teus p\xE9s",1.4)),ls(i,t.x,t.z,{devagar:s?4:1.1,andar:s?11:5,correr:s?17:14}[e])},especial:i=>{let{S:e,J:t,cam:n}=i;if(!e.loica||i.voo||e.escondido){e.loica||i.legenda("N\xE3o tens nada para atirar. Procura pratos.",2.5);return}e.loica--,i.alcancar();let s=8.4,a=Math.cos(t.pitch);i.voo={x:t.x,y:n.position.y-.1,z:t.z,vx:-Math.sin(t.yaw)*s*a,vz:-Math.cos(t.yaw)*s*a,vy:3+Math.sin(t.pitch)*s},i.prato.visible=!0,i.som.apaga(),i.novidade()},aoMorrer:i=>{Td(i)},regresso:i=>i.S.passo==="fuga"?{x:0,z:-13.6,yaw:0}:{x:0,z:1.6,yaw:0},renascer:(i,e)=>{let{S:t}=i;i.obst??=i.obstaculosTodos(),e&&(t.escondido=null,i.portaoY=0,t.passo!=="fuga"&&!i.obst.includes(i.blocoPortao)?(i.obst.push(i.blocoPortao),i.rotas.refazer()):t.passo==="fuga"&&E0(i,!1)),i.estado={modo:"ronda",alvo:null,espera:t.passo==="fuga"?6:3,sem:0},i.porMonstro(...t.passo==="fuga"?[-9.4,-7.6]:e?[0,-26.4]:[-14.4,-18]),e||i.legenda("Voltas a abrir os olhos. Ele anda longe, \xE0 escuta.",4)},enfeitar:(i,e)=>{i.portaoY=(i.portaoY??0)+((i.portaoAlvo??0)-(i.portaoY??0))*Math.min(1,e*1.4),i.portao.position.y=i.portaoY;for(let t in i.rodas)i.rodas[t].cabo.visible=i.S.temCabo},planta:(i,e)=>e==="blocos"?[{x0:-12.75,x1:-5.25,z0:-21.05,z1:-15.35,cor:"rgba(90,130,200,.25)"}]:Object.entries(Lh).map(([t,[n,,s]])=>({x:n-Math.sign(n)*.8,z:s,cor:i.S.rodas[t]>=Ea?"rgba(238,241,245,.35)":"#ffbe64"})).concat(Object.values(Ih).map(([t,n,s])=>({x:t+s*.3,z:n,cor:"#7fa3e0"})))};var zy={salas:{casa:{x0:-3,x1:3,z0:.4,z1:6,alto:2.8},cemiterio:{x0:-20,x1:20,z0:-40,z1:0,alto:9},capela:{x0:-5,x1:5,z0:-54,z1:-40.4,alto:7}},portas:[{x0:-.9,x1:.9,z0:0,z1:.4,eixo:"z",alto:2.4},{x0:-1,x1:1,z0:-40.4,z1:-40,eixo:"z",alto:2.6}],trancadas:[{id:"capela",x:0,z:-40.2,x0:-1,x1:1,z0:-40.35,z1:-40.05,eixo:"z"}],limites:[-20.4,-54.4,117,174]},Uy=i=>i.flatMap(([e,t,n,s])=>[[e,t,n,s],[-t,-e,n,s]]),A0=[...Uy([[7.6,8.4,-37.5,-31.6],[7.6,8.4,-29,-22.6],[7.6,8.4,-17.4,-11],[7.6,8.4,-8.6,-2.6]]),[8.4,12.4,-13.7,-12.9],[15.2,20,-13.7,-12.9],[8.4,14,-27.1,-26.3],[16.8,20,-27.1,-26.3],[-11.4,-8.4,-13.7,-12.9],[-20,-14.2,-13.7,-12.9],[-16,-8.4,-27.1,-26.3],[-20,-18.8,-27.1,-26.3],[12.6,13.4,-21.6,-17.2],[-13.4,-12.6,-23.4,-19]],R0=[[5,-5.4],[-5,-5.4],[5,-14.4],[-5,-14.4],[5,-26],[-5,-26],[5,-34.6],[-5,-34.6]],Dh=[[12,-4.6],[17,-4.4],[17,-10.2],[-12,-4.4],[-17.4,-6.8],[-11.6,-10.4],[17.6,-20],[-17.4,-20.4],[12,-31.4],[17.4,-36],[-12,-36],[-17.4,-31]],wr={duarte:{nome:"Duarte Avelar",anos:"1733 \u2013 1751",frase:"O navio voltou. Ele n\xE3o.",filho:!0},simao:{nome:"Sim\xE3o Avelar",anos:"1740 \u2013 1747",frase:"Ardeu sete noites, e l\xE1 fora nevava.",filho:!0},rita:{nome:"Rita Avelar",anos:"1744 \u2013 1749",frase:"S\xF3 queria ver o fundo.",filho:!0},menino:{nome:"Avelar",anos:"3 de mar\xE7o de 1752",frase:"Um dia inteiro.",filho:!0},alvaro:{nome:"\xC1lvaro Avelar",anos:"1701 \u2013 1760",frase:"O rio trouxe-o at\xE9 \xE0 ponte."},sebastiao:{nome:"Sebasti\xE3o Avelar",anos:"1669 \u2013 1747",frase:"Morreu de velho, no inverno grande."},josefa:{nome:"Josefa Avelar",anos:"1722 \u2013 1749",frase:"Contou mal os degraus."},gil:{nome:"Gil Avelar",anos:"1690 \u2013 1751",frase:"Cansou-se do mar e morreu na cama."},bento:{nome:"Bento, filho da cozinheira",anos:"1750 \u2013 1755",frase:"Levou-o o tremor."},leonardo:{nome:"Leonardo Avelar",anos:"1736 \u2013 1757",frase:"Febre, disseram. Foi o irm\xE3o."},teresa:{nome:"Teresa Avelar",anos:"1741 \u2013 1752",frase:"Adormeceu no baile."},gaspar:{nome:"Gaspar Teles, mestre",anos:"1709 \u2013",frase:"Campa por usar."}},C0={diario:{titulo:"Di\xE1rio de D. Violante",pos:[-2.2,.86,2.4],texto:["Tive quatro filhos e enterrei os quatro.","O primeiro deu-mo o mar e o mar mo tirou. O segundo ardeu em febre no ano da neve. A menina foi espreitar o po\xE7o. O \xFAltimo n\xE3o chegou a ter nome.","Mudaram-me as campas de s\xEDtio para eu n\xE3o as encontrar. Ando por aqui com a luz, e as lamparinas deles est\xE3o todas apagadas.","Quem as acender, deixo passar. Quem acender as dos outros, n\xE3o."]},coveiro:{titulo:"Aviso do coveiro",pos:[2.35,.86,3.2],texto:["Ela vai atr\xE1s de qualquer luz. No escuro quase n\xE3o v\xEA: apaga a vela, d\xE1 a volta por tr\xE1s de uma sebe e espera.","S\xF3 n\xE3o apagues ao p\xE9 dela. De perto n\xE3o precisa de ver."]},carta:{titulo:"Carta nunca enviada",pos:[14.6,.02,-24],memoria:!0,texto:["Senhor meu marido: paguei ao mestre para que ningu\xE9m contasse de onde vem o nosso dinheiro. Doze pessoas.","Agora ele quer a d\xE9cima terceira. Diz que pode ser uma neta. Diz que tem tempo.","Violante."]},avo2:{titulo:"Fotografia de 1931",pos:[-14.6,.02,-16.4],memoria:!0,texto:["Uma rapariga salta o muro do cemit\xE9rio, desfocada, com uma mala na m\xE3o. No verso: \xABFugi. Nunca digas o nome desta casa.\xBB","\xC9 a letra da tua av\xF3."]}},Fy={treze:{titulo:"Final: Treze",texto:["Corres sem dizer nada. A porta da rua estava aberta.","De manh\xE3, a leiloeira conta as figuras da galeria.","Treze. A \xFAltima \xE9 a pessoa que comprou o pal\xE1cio."]},nenhuma:{titulo:"Final: Nenhuma",texto:["Dizes os doze nomes, um por um, sem te enganares. Por fim dizes Violante.","O azul escorre dos azulejos at\xE9 ao ch\xE3o. A mulher alta ajoelha-se e j\xE1 n\xE3o se levanta.","De manh\xE3, a parede est\xE1 branca. A tua av\xF3 atende o telefone e, pela primeira vez, ri-se."]},restauradora:{titulo:"Final: A restauradora",texto:["\xABIn\xEAs Valadas.\xBB O teu nome fica a ecoar na capela.","O espa\xE7o vazio j\xE1 n\xE3o est\xE1 vazio. O vidrado est\xE1 frio e cheira a tinta fresca.","Um homem velho limpa um pincel, sai pela porta e conta em voz baixa: treze."]}},Ny={casa:"casa do coveiro",cemiterio:"cemit\xE9rio",capela:"capela"},P0=Object.keys(wr).filter(i=>wr[i].filho),Oy={duarte:"o que o mar levou",simao:"o que ardeu em febre no ano da neve",rita:"a menina que foi espreitar o po\xE7o",menino:"o que n\xE3o chegou a ter nome"},By=(i=Math.random)=>{let e=Object.keys(wr);for(let t=e.length-1;t>0;t--){let n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Hy=(i,e)=>{let t=P0.filter(a=>!i.acesas.includes(a)),n=t.filter(a=>i.lidas.includes(a)),s=i.passo!=="campas";return[{titulo:"L\xEA o di\xE1rio de D. Violante",feita:i.docs.includes("diario")||s,salas:["casa"],dica:"Est\xE1 em cima da mesa, na casa do coveiro."},{titulo:"Acende as lamparinas dos quatro filhos",feita:s,salas:[],dica:t.length?`Falta${t.length>1?"m":""} ${t.length}. L\xEA as campas para saberes quais s\xE3o.`:"",pistas:t.map(a=>`Procura ${Oy[a]}.${e?.D.ajuda&&n.includes(a)?" J\xE1 leste esta campa.":""}`)},{titulo:"Corre para a capela",feita:i.passo==="escolha"||!!i.feito,salas:["capela"],dica:"A porta abriu-se, ao fundo da avenida. J\xE1 n\xE3o adianta apagar a vela."},{titulo:"Enfrenta o \xFAltimo painel",feita:!!i.feito,salas:["capela"],dica:"Est\xE1 por tr\xE1s do altar."}]},ky=async i=>{let{cena:e,M:t,S:n}=i;_n(505);let s=new js,a=s.caixa.bind(s),r=(A,M,x,y,U)=>lt(A-x/2,A+x/2,M-y/2,M+y/2,U);uh(s,t,A=>A==="cemiterio"?null:{parede:A==="casa"?t.gesso:t.pedra,chao:A==="casa"?t.soalho:t.laje,teto:t.madeira,arcos:A==="capela"?t.pedra:null}),Fo(s,t.movel,-2.2,2.6,1.3,1.6,.85),Fo(s,t.movel,2.35,3.2,1,1.8,.85),a("casa",t.pano,1,.3,2,2.4,.3,5),lt(1.9,3,4,6,!1);for(let A of[-2.7,-2.45,-2.2])a("casa",t.movel,.04,1.6,.04,A,.85,5.6,{rx:-.16}),a("casa",t.ferro,.2,.28,.02,A,.16,5.4,{rx:-.16});lt(-3,-1.9,5.2,6),Zn(s,t.cera,.022,.02,.14,-2.5,.85,2.1),i.acesa(-2.5,1.04,2.1),i.luzFixa("#ff9a48",5,9,-2.4,1.35,2.2),a("chao",t.terra,40,.1,40,0,-.05,-20),a("chao",t.saibro,4,.02,40,0,.002,-20);for(let A of[-9.8,-20,-30.3])a("chao",t.saibro,34,.018,1.8,0,.001,A);let o=(A,M,x,y)=>{a("casa",t.gesso,A,2.7,M,x,1.35,y),a("casa",t.lapide,A+.12,.14,M+.12,x,2.77,y)};o(.4,40.6,-20.2,-20),o(.4,40.6,20.2,-20);for(let A of[-1,1])o(16.9,.4,A*11.6,.2),o(14.9,.4,A*12.6,-40.2);let l=new Ki;l.moveTo(-5.4,0),l.lineTo(-1,0),l.lineTo(-1,2.6),l.lineTo(1,2.6),l.lineTo(1,0),l.lineTo(5.4,0),l.lineTo(5.4,7.4),l.lineTo(3.4,7.9),l.quadraticCurveTo(2.6,10.2,0,10.8),l.quadraticCurveTo(-2.6,10.2,-3.4,7.9),l.lineTo(-5.4,7.4),l.closePath();let c=new da;c.absellipse(0,5.5,.75,.95,0,Math.PI*2,!0),l.holes.push(c);let h=new bs(l,{depth:.36,bevelEnabled:!1,curveSegments:20}),u=h.attributes.uv;for(let A=0;A<u.count;A++)u.setXY(A,u.getX(A)/3.4,u.getY(A)/3.4);s.forma("casa",t.gesso,h,0,0,-40.36);for(let A of[-1,1])a("casa",t.pedra,.5,7.4,.5,A*5.2,3.7,-40.14),a("casa",t.pedra,.34,2.8,.5,A*1.15,1.4,-40.14),a("casa",t.lapide,.3,1.3,.3,A*5.2,8.4,-40.14),a("casa",t.madeira,6.6,.24,14,A*2.75,8.4,-47.4,{rz:-A*.5});a("casa",t.pedra,11,.3,.6,0,7.45,-40.14),a("casa",t.pedra,2.9,.36,.56,0,2.86,-40.14),s.forma("casa",t.pedra,new Cn(.86,.11,8,34).scale(1,1.25,1),0,5.5,-39.98),a("casa",t.preto,1.7,2.1,.05,0,5.5,-40.3),a("casa",t.lapide,.16,1.5,.16,0,11.5,-40.14),a("casa",t.lapide,.9,.16,.16,0,11.7,-40.14);for(let[A,M,x,y]of A0){let U=M-A,P=y-x,v=new jt(U,2.5,P,Math.max(4,Math.round(U*8)),18,Math.max(4,Math.round(P*8))),E=v.attributes.position,b=v.attributes.uv,z=v.attributes.normal;for(let N=0;N<E.count;N++){let G=E.getX(N)+(A+M)/2,L=E.getY(N),$=E.getZ(N)+(x+y)/2,Z=.17*(Ps(G*3.1+$*2.3,L*3.3+$*1.7,4)-.42)+.05*Math.sin(G*1.9+$*2.4+L);b.setXY(N,(Math.abs(z.getX(N))>.5?$:G)/1.3,(Math.abs(z.getY(N))>.5?$:L)/1.3),E.setXYZ(N,E.getX(N)+Math.sign(E.getX(N))*Z*(Math.abs(E.getX(N))>U/2-.01),L+(L>1.2?Z*1.6:0),E.getZ(N)+Math.sign(E.getZ(N))*Z*(Math.abs(E.getZ(N))>P/2-.01))}v.computeVertexNormals(),s.forma("casa",t.buxo,v,(A+M)/2,1.25,(x+y)/2),lt(A-.05,M+.05,x-.05,y+.05)}for(let[A,M]of R0){let x=-Math.sign(A);a("casa",t.lapide,2.6,3,2.6,A,1.5,M),a("casa",t.pedra,3,.24,3,A,.12,M),a("casa",t.pedra,3,.22,3,A,3.1,M),s.forma("casa",t.lapide,new kt(.02,1.95,1,4).rotateY(.785),A,3.7,M),a("casa",t.preto,.05,2,1,A+x*1.3,1.2,M);for(let y=-2;y<3;y++)a("casa",t.ferro,.04,2,.03,A+x*1.34,1.2,M+y*.2);a("casa",t.lapide,.1,.8,.1,A,4.5,M),a("casa",t.lapide,.1,.1,.5,A,4.6,M),r(A,M,3,3,!0)}Zn(s,t.lapide,1.3,1.2,.4,0,0,-20,28),a("casa",t.lapide,1,1.1,1,0,.95,-20);let d=t.lapide;s.forma("casa",d,new pi([[.44,0],[.4,.3],[.27,.95],[.24,1.2],[.27,1.45],[.1,1.62],[.08,1.7]].map(A=>new ue(...A)),26),0,1.5,-20),s.forma("casa",d,new cn(.15,20,16).scale(.85,1.15,1),0,3.32,-19.96);for(let A of[-1,1]){for(let M=0;M<8;M++)a("casa",d,.13,1.5-M*.13,.035,A*(.2+M*.13),2.75+M*.05-(1.5-M*.13)/5,-20.24-M*.02,{rz:A*(.12+M*.05)});s.forma("casa",d,new ha(.055,.5,6,12).rotateZ(A*.5).rotateX(-.9),A*.2,2.75,-19.75)}r(0,-20,2.2,2.2,!0);let f=(A,M,x,y)=>{let U=M.clone().sub(A),P=new kt(y,x,U.length(),7).translate(0,U.length()/2,0);P.applyQuaternion(new Nn().setFromUnitVectors(Je(0,1,0),U.normalize())),s.forma("casa",t.ramo,P,A.x,A.y,A.z)},p=(A,M,x,y,U)=>{let P=A.clone().addScaledVector(M,x);if(f(A,P,y,y*.68),U)for(let v=0;v<3;v++)p(P,M.clone().add(Je(F(-.75,.75),F(-.15,.5),F(-.75,.75))).normalize(),x*F(.6,.82),y*.62,U-1)};for(let[A,M]of[[14.6,-7.4],[-15,-11.6],[10.4,-23.6],[-10.2,-17],[14.6,-33.4],[-14.8,-34.4],[-18.6,-2.4],[18.8,-30.4]])p(Je(A,0,M),Je(F(-.15,.15),1,F(-.15,.15)).normalize(),1.8,.2,4),r(A,M,.5,.5,!1);let _=0;for(let A=0;A<400&&_<46;A++){let M=F(-19,19),x=F(-39,-1.6);if(Math.abs(M)<9.4||!i.livre(M,x,.95)||Dh.some(([P,v])=>Math.hypot(P-M,v-x)<2.5)||Object.values(C0).some(P=>Math.hypot(P.pos[0]-M,P.pos[2]-x)<1.5)||[-9.8,-20,-30.3].some(P=>Math.abs(P-x)<1.6))continue;_++;let y=F(3)|0,U=F(-.13,.13);y===0?(a("casa",t.lapide,.13,1.1,.1,M,.5,x,{rz:U}),a("casa",t.lapide,.62,.12,.1,M,.78,x,{rz:U})):a("casa",t.lapide,.6,y===1?.7:.95,.12,M,.36,x,{rz:U,rx:F(-.12,.12),redondo:.05}),r(M,x,.5,.2,!1)}i.campas={};for(let[A,M]of n.ordem.entries()){let[x,y]=Dh[A],U=wr[M];a("casa",t.lapide,1.3,1.55,.2,x,.77,y,{redondo:.07}),a("casa",t.pedra,1.5,.2,.5,x,.1,y),a("casa",t.lapide,1.1,.16,1.9,x,.08,y+1.1),a("casa",t.terra,.86,.06,1.6,x,.17,y+1.1),r(x,y,1.4,.4,!1);let P=new tn(bt(512,560,b=>{b.fillStyle="#7d7d77",b.fillRect(0,0,512,560);for(let L=0;L<900;L++)b.fillStyle=F()<.6?"rgba(48,58,38,.16)":"rgba(190,190,180,.16)",b.beginPath(),b.arc(F(512),F(560),F(1,6),0,7),b.fill();b.fillStyle="#16140f",b.textAlign="center";let z=U.nome.split(", ");b.font="52px Bodoni, serif",z.forEach((L,$)=>b.fillText(L,256,120+$*56,470)),b.font="38px Bodoni, serif",b.fillText(U.anos,256,190+(z.length-1)*56,470),b.font="italic 36px Newsreader, serif";let N=U.frase.split(" "),G=[""];for(let L of N)(G.at(-1)+L).length>18?G.push(`${L} `):G[G.length-1]+=`${L} `;G.forEach((L,$)=>b.fillText(L.trim(),256,330+$*46))}));P.colorSpace=Bt,P.anisotropy=8;let v=new je(new dn(1.12,1.22),new Jt({map:P,bumpMap:P,bumpScale:2,roughness:.85}));v.position.set(x,.84,y+.104),v.receiveShadow=!0,e.add(v),Zn(s,t.ferro,.08,.06,.05,x+.42,.2,y+.5);for(let b of[0,1,2,3])a("casa",t.ferro,.012,.24,.012,x+.42+(b%2?.06:-.06),.36,y+.5+(b>1?.06:-.06));s.forma("casa",t.ferro,new ua(.11,.1,4).rotateY(.785),x+.42,.53,y+.5);let E=i.acesa(x+.42,.33,y+.5,.12);E.visible=!1,i.campas[M]={x,z:y,chama:E}}for(let A=0;A<5;A++)for(let M of[-1,1]){let x=-42.8-A*1.4;a("casa",t.movel,2.6,.06,.42,M*2.9,.46,x),a("casa",t.movel,2.6,.5,.06,M*2.9,.75,x+.2);for(let y of[-1.2,1.2])a("casa",t.movel,.07,.46,.4,M*2.9+y,.23,x);r(M*2.9,x,2.6,.5,!1)}a("casa",t.pedra,9.6,.16,3.4,0,.04,-52.2),a("casa",t.lapide,2.6,.95,.8,0,.5,-52),r(0,-52,2.7,.9,!1);let g=new as(0,1280);g.figura={objeto:"pincel",criada:1},g.vazio=!0,g.desenhar(),g.textura=new tn(g.canvas),g.textura.colorSpace=Bt;let m=new je(new dn(5.6,2.8),new Jt({map:g.textura,roughness:.27,bumpMap:g.textura,bumpScale:.5}));m.position.set(0,2.75,-53.93),e.add(m);for(let[A,M,x,y]of[[5.9,.16,0,1.28],[5.9,.16,0,4.22],[.16,3.1,-2.88,2.75],[.16,3.1,2.88,2.75]])a("casa",t.ouro,A,M,.12,x,y,-53.9);for(let A=0;A<9;A++){let M=-1.1+A*.275,x=F(.1,.28);Zn(s,t.cera,.022,.019,x,M,.975,-52.1),i.acesa(M,1.02+x,-52.1)}i.luzFixa("#ffa050",12,13,0,1.9,-51.5),s.fechar(e);let S=new ga("#93b0ff",1.5);S.position.set(-22,30,4),S.target.position.set(0,0,-20),Object.assign(S.shadow.camera,{left:-31,right:31,top:27,bottom:-27,near:1,far:80}),S.castShadow=!0,S.shadow.mapSize.setScalar(i.q==="baixa"?1536:4096),S.shadow.bias=-.001,S.shadow.normalBias=.05,S.shadow.autoUpdate=!1,e.add(S,S.target),i.lua=S,e.add(new Ss("#5f78b4","#12100c",.42));let C=new je(new Gs(2.4,40),new bn({map:(()=>{let A=new tn(bt(256,256,M=>{M.fillStyle="#dfe6f5",M.fillRect(0,0,256,256);for(let x=0;x<26;x++)M.fillStyle=`rgba(120,134,168,${F(.1,.34)})`,M.beginPath(),M.arc(F(256),F(256),F(8,46),0,7),M.fill()}));return A.colorSpace=Bt,A})(),fog:!1}));C.position.set(-18,27,-72),C.lookAt(0,1.6,-10),e.add(C);let R=new je(new cn(78,32,20),new Zt({transparent:!0,depthWrite:!1,side:Ln,uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float t;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec3 d=normalize(p);vec2 q=d.xz/(d.y+.32)*2.6+vec2(t*.03,t*.012);mat2 m=mat2(.8,.6,-.6,.8);float k=0.,a=.5;for(int i=0;i<5;i++){k+=a*n(q);q=m*q*2.04+3.1;a*=.5;}float lua=pow(max(0.,dot(d,normalize(vec3(-.24,.36,-.72)))),14.);k=smoothstep(.36,.76,k)*smoothstep(-.02,.2,d.y);gl_FragColor=vec4(mix(vec3(.03,.042,.08),vec3(.2,.24,.36),lua),k*.88);}"}));if(R.position.set(0,0,-20),R.renderOrder=1,e.add(R),i.nuvem=R.material.uniforms.t,i.nev={t:{value:0},vela:{value:Je(0,0,0)},luz:{value:0}},i.q!=="baixa"){let A=new Zt({transparent:!0,depthWrite:!1,uniforms:i.nev,vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 p;uniform float t,luz;uniform vec3 vela;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=p.xz*.35+vec2(t*.06,t*.03)+p.y*3.;float k=n(q)*.55+n(q*2.3)*.3+n(q*5.)*.15;k=smoothstep(.34,.8,k);gl_FragColor=vec4(vec3(.05,.066,.11)+vec3(.5,.22,.07)*luz*exp(-distance(p,vela)*.7),k*.4*smoothstep(.4,2.4,distance(p,cameraPosition)));}"});for(let M of[.12,.3,.52]){let x=new je(new dn(40,40).rotateX(-1.5708),A);x.position.set(0,M,-20),x.renderOrder=2,e.add(x)}}i.luzCampa=i.luzFixa("#ffb060",0,7,0,.7,-10),i.luzCampa.userData.forca=0},Gy=({luz:i,modo:e,claro:t})=>i?19:t?6:e==="correr"?5.5:e==="devagar"?2.2:3.4,w0={ronda:1.05,luto:1.3,chama:2.9,procura:1.7,caca:2.72,fuga:2.75},I0=[[0,-5],[0,-16.8],[0,-30.3],[0,-37],[13,-9.8],[-13,-9.8],[18.4,-15.4],[-15.4,-16],[11,-20],[-10.6,-22.6],[15.4,-30],[-13.6,-30.3],[10.4,-37.6],[-10.2,-38],[18.6,-7.6],[-14.6,-2.6]],Vy=(i,e)=>{let{m:t,S:n,J:s,D:a,som:r}=i,o=i.estado,l=s.x-t.x,c=s.z-t.z,h=Math.hypot(l,c),u=s.z<.2&&s.z>-40.2,d=0;i.nuvem.value+=e;let f=Object.values(i.campas).some(m=>m.chama.visible&&Math.hypot(m.x-s.x,m.z-s.z)<2.6),p=Gy({luz:i.luzOn,modo:s.modo,claro:f})*(i.luzOn?Math.max(.6,a.sentidos):1);i.sinal+=(p/19-i.sinal)*Math.min(1,e*6);let _=(Math.sin(t.corpo.rotation.y)*l+Math.cos(t.corpo.rotation.y)*c)/(h||1)>-.2,g=u&&o.espera<=0&&h<p*(_?1:.5)&&i.vista(t.x,t.z,s.x,s.z);if(o.ve=g,o.espera>0)o.espera-=e;else if(n.passo==="escolha")d=0;else if(n.passo==="fuga")d=w0.fuga,s.z<.2&&i.caminhar(s,d*a.veloz,e);else{if(g?(o.modo!=="caca"&&(r.avistada(1),r.gemido(),i.medo=.9,i.legenda(i.luzOn?"Ela viu a tua luz. Apaga-a e sai do caminho!":"Ela sentiu-te. Foge!",3.4)),o.modo="caca",o.sem=0,o.alvo={x:s.x,z:s.z}):o.modo==="caca"&&(o.sem+=e,o.sem<.8&&u&&(o.alvo={x:s.x,z:s.z})),!o.alvo){let m=n.acesas.map(S=>i.campas[S]);if(m.length&&Math.random()<.3){let S=m[Math.floor(Math.random()*m.length)];o.alvo={x:S.x,z:S.z+1.4}}else{let S=I0.filter(([R,A])=>Math.hypot(R-t.x,A-t.z)>6),C=S[Math.floor(Math.random()*S.length)];o.alvo={x:C[0],z:C[1]}}o.tempo=0}o.parada>0?(o.parada-=e,i.virar(t.corpo.rotation.y+Math.sin(i.t*.9)*1.2,1.4,e),o.parada<=0&&(o.modo="ronda",o.alvo=null)):(d=w0[o.modo],o.tempo=(o.tempo??0)+e,(i.caminhar(o.alvo,d*a.veloz,e)<.9||o.modo==="ronda"&&o.tempo>45)&&(o.modo==="ronda"?(o.alvo=null,Math.random()<.4&&(o.parada=2.5)):(o.modo!=="caca"||o.sem>.8)&&(h<14&&i.ruido("ela parou. Est\xE1 a procurar-te",2.4),o.modo="procura",o.parada=4.5))),g&&o.parada>0&&(o.parada=0)}if(t.animar(e,d,n.passo==="fuga"||o.modo==="caca"?1:o.modo==="ronda"?.05:.45),(o.voz=(o.voz??5)-e)<=0&&(o.voz=5+Math.random()*6,h<18&&(r.gemido(),h<12&&i.ruido(`uma mulher a chorar, ${i.lado()}`,2.4))),d>0&&(o.pano=(o.pano??0)+d*e)>.9&&(o.pano=0,r.em(t.x,t.z,0,{f:700,q:.8,vol:1.1+d*.3,dur:.5,tipo:"bandpass"})),u&&o.espera<=0&&n.passo!=="escolha"&&h<1.15&&i.vista(s.x,s.z,t.x,t.z)){i.apanhar();return}n.passo==="fuga"&&s.z<-41.4&&(n.passo="escolha",i.fechar("capela"),r.pancada(),i.porMonstro(0,-38.4),t.corpo.rotation.y=Math.PI,i.luzOn=!0,i.legenda("A porta fecha-se atr\xE1s de ti. Do outro lado, unhas na madeira.",6),r.unhas(),i.novidade())},L0=(i,e)=>{let t=i.campas[e];t.chama.visible=!0,i.luzCampa.position.set(t.x+.42,.75,t.z+.7),i.luzCampa.userData.forca=4.5},Wy=i=>{let{S:e,J:t,som:n}=i;e.passo="fuga",n.sino(),i.abrir("capela");let s=i.longe();Math.hypot(i.m.x-t.x,i.m.z-t.z)<13&&i.porMonstro(...s),i.estado.espera=4,i.depois(2,()=>{n.grito(),i.legenda("Os quatro est\xE3o acesos. Ela j\xE1 sabe onde est\xE1s, com luz ou sem ela. Corre para a capela!",6)})},qy=i=>{let e=Rd().length,t=document.querySelector("#escolha-botoes");i.parar("escolha"),i.mostrar("escolha"),i.som.vozes();let n=a=>{let r=Fy[a];a==="nenhuma"?i.som.sino():a==="treze"?i.som.porta():i.som.azulejo(!0),i.terminar({titulo:r.titulo,texto:r.texto,nota:a==="nenhuma"?"Encontraste o final que a casa escondia. Obrigado por jogares.":"H\xE1 mais dois finais. A capela fica gravada: podes voltar e escolher outra coisa."})},s=(a,r,o)=>{let l=document.createElement("button");return l.type="button",l.className="botao",l.textContent=a,l.disabled=!!o,l.dataset.final=r,l.addEventListener("click",()=>n(r)),l};document.querySelector("#escolha-nota").textContent=e>=qo?"Leste o suficiente para saberes os doze nomes.":`Para dizeres os doze nomes precisas de ${qo} mem\xF3rias. Tens ${e}, dos tr\xEAs n\xEDveis.`,t.replaceChildren(s("Fugir sem dizer nada","treze"),s("Dizer os doze nomes","nenhuma",e<qo),s("Dizer o teu nome","restauradora")),t.firstChild.focus()},Xy=(i,e)=>{let{S:t,som:n,luzOn:s}=i;if(t.passo==="campas")for(let[a,r]of Object.entries(i.campas)){let o=wr[a];if(t.acesas.includes(a)){e(`c-${a}`,Je(r.x,.8,r.z+.12),`${o.nome}: acesa`,()=>i.legenda(`${o.nome}. ${o.frase}`,4),2.3);continue}if(!s){e(`c-${a}`,Je(r.x,.8,r.z+.12),"Est\xE1 escuro demais para ler",()=>i.legenda("Precisas de luz para ler a pedra.",2.5),2.3);continue}t.lidas.includes(a)?e(`c-${a}`,Je(r.x,.8,r.z+.12),`Acender a lamparina de ${o.nome==="Avelar"?"Avelar, sem nome":o.nome.split(",")[0]}`,()=>{let l=0;i.tarefa({texto:"A acender",feito:()=>l/2.6,passo:c=>{l+=c},fim:()=>{n.acende(),L0(i,a);let c=i.estado;if(o.filho){t.acesas.push(a),n.caixinha(["mi","sol","f\xE1"],.4);let h=P0.length-t.acesas.length;h?(i.legenda(`\xC9 um dos filhos dela. Falta${h>1?"m":""} ${h}. Ela vem ver: sai daqui.`,5),c.modo!=="caca"&&(c.modo="luto",c.alvo={x:r.x,z:r.z+1.4},c.parada=0)):(i.legenda("Um sino toca sozinho na capela.",3),Wy(i))}else i.legenda("N\xE3o era filho dela. A chama apaga-se, e ela grita. Foge!",5),n.grito(),i.depois(1.2,()=>{i.campas[a].chama.visible=!1,i.luzCampa.userData.forca=0}),c.modo="chama",c.alvo={x:r.x,z:r.z+1.4},c.parada=0;i.novidade()}})},2.3):e(`c-${a}`,Je(r.x,.8,r.z+.12),"Ler a campa",()=>{t.lidas.push(a),i.novidade(),i.legenda(`${o.nome}, ${o.anos}. \xAB${o.frase}\xBB`,6)},2.3)}!t.abertas.includes("capela")&&t.passo==="campas"&&e("capela",Je(0,1.3,-39.95),"Abrir a capela",()=>{n.trancada(),i.legenda("Trancada. Na madeira est\xE3o gravadas quatro chamas.",4)},2),t.passo==="escolha"&&(e("painel",Je(0,1.7,-52),"Enfrentar o painel",()=>qy(i),3.4),e("porta",Je(0,1.3,-40.5),"Ouvir \xE0 porta",()=>{n.unhas(),i.legenda("\xABDiz os nomes\xBB, pede ela. \xABOu diz o teu.\xBB",4)},2)),e("descer",Je(0,1.2,5.9),"Voltar \xE0s caves",()=>i.legenda("As grades ca\xEDram. Por aqui j\xE1 n\xE3o se volta.",3),1.6)},D0={id:3,gravacao:"figuras.n3.v1",mapa:zy,monstro:"viuva",Classe:gh,monstroEntra:(i,e)=>e<-.3,nomes:Ny,semNome:["cemiterio"],documentos:C0,ronda:I0,missoes:Hy,construir:ky,alvos:Xy,atualizar:Vy,vela:17,fundo:"#070b18",nevoa:["#0a1020",.026],chuva:0,inicio:{x:0,z:4.4,yaw:0},aAbrir:"A sair para a noite",abertura:"O cemit\xE9rio dos Avelar. L\xE1 fora, algu\xE9m muito alto passa entre as campas.",nomeSinal:"Quanto te v\xEA",botaoEspecial:"Vela",teclaEspecial:"KeyF",regra:"A Vi\xFAva segue a luz. Acende a vela s\xF3 para ler e para acender as lamparinas. Se ela te vir, apaga-a (tecla F) e esconde-te atr\xE1s de uma sebe ou de um jazigo. Na casa do coveiro est\xE1s a salvo.",morte:["Levou-te ao colo.","As lamparinas que acendeste continuam acesas, e o que leste tamb\xE9m."],cara:[.07,.12],perto:.6,careta:(i,e,t,n)=>{i.o.cabeca.rotation.z=-.2-e*.5+Math.sin(t*41)*.2*n},novo:()=>({passo:"campas",ordem:By(),lidas:[],acesas:[]}),cacando:i=>i.estado.modo==="caca"||i.S.passo==="fuga",chaoMole:i=>i.z>.3,especial:i=>{i.luzOn=!i.luzOn,i.luzOn?i.som.acende():i.som.sopro("bandpass",700,.8,.5,.35,.4,160)},regresso:i=>i.S.passo==="escolha"?{x:0,z:-42,yaw:0}:{x:0,z:4.4,yaw:0},renascer:(i,e)=>{let{S:t,J:n}=i;if(i.luzOn=!0,e){for(let s of t.acesas)L0(i,s);t.passo==="escolha"&&(t.feito=!1,n.x=0,n.z=-42,t.abertas.includes("capela")&&i.fechar("capela"))}i.estado={modo:"ronda",alvo:null,espera:t.passo==="fuga"?7:3,sem:0,parada:0},t.passo==="escolha"?i.porMonstro(0,-38.4):i.porMonstro(...t.passo==="fuga"?[18.4,-15.4]:[0,-30.3]),e||i.legenda("Acordas na casa do coveiro. Ela n\xE3o entra aqui.",4)},enfeitar:(i,e)=>{i.nev.t.value+=e,i.nev.vela.value.set(i.J.x,1.4,i.J.z),i.nev.luz.value=i.luzOn?1:0},planta:(i,e)=>e==="blocos"?A0.map(([t,n,s,a])=>({x0:t,x1:n,z0:s,z1:a,cor:"rgba(120,170,120,.55)"})).concat(R0.map(([t,n])=>({x0:t-1.5,x1:t+1.5,z0:n-1.5,z1:n+1.5,cor:"rgba(238,241,245,.28)"})),[{x0:-1.1,x1:1.1,z0:-21.1,z1:-18.9,cor:"rgba(238,241,245,.28)"}]):i.S.ordem.map((t,n)=>({x:Dh[n][0],z:Dh[n][1],cor:i.S.acesas.includes(t)?"#ffbe64":i.S.lidas.includes(t)?"#dfe4ec":"rgba(238,241,245,.35)",texto:i.S.lidas.includes(t)?wr[t].nome.split(/[ ,]/)[0]:""}))};var _T=({nivel:i=1,...e})=>(Cd(i),i===1?x0(e):v0(i===2?T0:D0,e));export{_T as iniciar};
