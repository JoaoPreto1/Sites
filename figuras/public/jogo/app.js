var Pd="figuras.jogo";var Xo=6,Yo=()=>{try{return{nivel:1,feitos:[],memorias:[],...JSON.parse(localStorage.getItem(Pd))}}catch{return{nivel:1,feitos:[],memorias:[]}}},Hh=i=>{try{localStorage.setItem(Pd,JSON.stringify(i))}catch{}},Id=()=>Yo().memorias,$o=i=>{let e=Yo();e.memorias=[...new Set([...e.memorias,...i])],Hh(e)},Zo=i=>{let e=Yo();e.nivel=i,e.feitos=[...new Set([...e.feitos,i-1])],Hh(e)},Ld=i=>{let e=Yo();e.nivel=i,Hh(e)};var bf=0,Pu=1,Sf=2;var ws=1,Ef=2,cr=3,Ys=0,zn=1,nn=2,As=0,hr=1,Jn=2,Iu=3,Lu=4,Tf=5;var va=100,wf=101,Af=102,Rf=103,Cf=104,Pf=200,If=201,Lf=202,Df=203,Du=204,zu=205,zf=206,Uf=207,Ff=208,Nf=209,Of=210,Bf=211,Hf=212,kf=213,Gf=214,Il=0,Ll=1,Dl=2,Va=3,zl=4,Ul=5,Fl=6,Nl=7,Uu=0,Vf=1,Wf=2,ts=0,po=1,mo=2,go=3,Rs=4,xo=5,vo=6,_o=7,xu="attached",cc="detached",Fu=300,Cs=301,$s=302,yo=303,Mo=304,Wa=1e3,ji=1001,qa=1002,ln=1003,hc=1004;var Nu=1005;var $n=1006,qf=1007;var _a=1008;var ri=1009,Ou=1010,Bu=1011,ur=1012,uc=1013,ki=1014,Kn=1015,mn=1016,dc=1017,fc=1018,ya=1020,Hu=35902,ku=35899,Gu=1021,Vu=1022,wi=1023,Ji=1026,ns=1027,Wu=1028,pc=1029,Zs=1030,mc=1031;var gc=1033,bo=33776,So=33777,Eo=33778,To=33779,xc=35840,vc=35841,_c=35842,yc=35843,Mc=36196,bc=37492,Sc=37496,Ec=37488,Tc=37489,wo=37490,wc=37491,Ac=37808,Rc=37809,Cc=37810,Pc=37811,Ic=37812,Lc=37813,Dc=37814,zc=37815,Uc=37816,Fc=37817,Nc=37818,Oc=37819,Bc=37820,Hc=37821,kc=36492,Gc=36494,Vc=36495,Wc=36283,qc=36284,Ao=36285,Xc=36286;var kr=2300,Ol=2301,Cl=2302,vu=2303,_u=2400,yu=2401,Mu=2402;var Xf=3200;var Ro=0,Yf=1,Ps="",Gt="srgb",Gr="srgb-linear",Vr="linear",Bt="srgb";var Pl=7680;var $f=519,Zf=512,jf=513,Jf=514,qu=515,Kf=516,Qf=517,Xu=518,Yu=519,$u=35044;var Zu="300 es",Ei=2e3,Xa=2001;function O0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var B0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B0.Float16Array=Float16Array);function H0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ep(){let i=Wr("canvas");return i.style.display="block",i}var Dd={},Ya=null;function qr(...i){let e="THREE."+i.shift();Ya?Ya("log",e,...i):console.log(e,...i)}function tp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=tp(i);let e="THREE."+i.shift();if(Ya)Ya("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=tp(i);let e="THREE."+i.shift();if(Ya)Ya("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ti(...i){let e=i.join(" ");e in Dd||(Dd[e]=!0,ht(...i))}function np(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var ip={[Il]:Il,[Dl]:Fl,[zl]:zl,[Va]:Ul,[Ll]:Ll,[Fl]:Dl,[Nl]:Nl,[Ul]:Va},Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kh=Math.PI/180,Bl=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function k0(i,e){return(i%e+e)%e}function Gh(i,e,t){return(1-t)*i+t*e}function Yc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ap(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=$c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,l){let c=n[s+0],o=n[s+1],h=n[s+2],u=n[s+3],d=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(u!==v||c!==d||o!==f||h!==p){let m=c*d+o*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),C=Math.sin(y);g=Math.sin(g*y)/C,l=Math.sin(l*y)/C,c=c*g+d*l,o=o*g+f*l,h=h*g+p*l,u=u*g+v*l}else{c=c*g+d*l,o=o*g+f*l,h=h*g+p*l,u=u*g+v*l;let y=1/Math.sqrt(c*c+o*o+h*h+u*u);c*=y,o*=y,h*=y,u*=y}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],u=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=l*p+h*u+c*f-o*d,e[t+1]=c*p+h*d+o*u-l*f,e[t+2]=o*p+h*f+l*d-c*u,e[t+3]=h*p-l*u-c*d-o*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),u=l(a/2),d=c(n/2),f=c(s/2),p=c(a/2);switch(r){case"XYZ":this._x=d*h*u+o*f*p,this._y=o*f*u-d*h*p,this._z=o*h*p+d*f*u,this._w=o*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+o*f*p,this._y=o*f*u-d*h*p,this._z=o*h*p-d*f*u,this._w=o*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-o*f*p,this._y=o*f*u+d*h*p,this._z=o*h*p+d*f*u,this._w=o*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-o*f*p,this._y=o*f*u+d*h*p,this._z=o*h*p-d*f*u,this._w=o*h*u+d*f*p;break;case"YZX":this._x=d*h*u+o*f*p,this._y=o*f*u+d*h*p,this._z=o*h*p-d*f*u,this._w=o*h*u-d*f*p;break;case"XZY":this._x=d*h*u-o*f*p,this._y=o*f*u-d*h*p,this._z=o*h*p+d*f*u,this._w=o*h*u+d*f*p;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],l=t[5],c=t[9],o=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-o)*f,this._z=(r-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+o)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(a-o)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(r-s)/f,this._x=(a+o)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+r*l+s*o-a*c,this._y=s*h+r*c+a*l-n*o,this._z=a*h+r*o+n*c-s*l,this._w=r*h-n*l-s*c-a*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,a=-a,r=-r,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,t=Math.sin(t*o)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+a*t,this._w=this._w*c+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,l=e.z,c=e.w,o=2*(r*s-l*n),h=2*(l*t-a*s),u=2*(a*n-r*t);return this.x=t+c*o+r*u-l*h,this.y=n+c*h+l*o-a*u,this.z=s+c*u+a*h-r*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,l=t.y,c=t.z;return this.x=s*c-a*l,this.y=a*r-n*c,this.z=n*l-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vh.copy(this).projectOnVector(e),this.sub(Vh)}reflect(e){return this.sub(Vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vh=new k,zd=new Ln,gt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,a,r,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,l,c,o)}set(e,t,n,s,a,r,l,c,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],l=n[3],c=n[6],o=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],C=s[4],R=s[7],A=s[2],b=s[5],x=s[8];return a[0]=r*v+l*y+c*A,a[3]=r*m+l*C+c*b,a[6]=r*g+l*R+c*x,a[1]=o*v+h*y+u*A,a[4]=o*m+h*C+u*b,a[7]=o*g+h*R+u*x,a[2]=d*v+f*y+p*A,a[5]=d*m+f*C+p*b,a[8]=d*g+f*R+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*r*h-t*l*o-n*a*h+n*l*c+s*a*o-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=h*r-l*o,d=l*c-h*a,f=o*a-r*c,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*o-h*n)*v,e[2]=(l*n-s*r)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*a-l*t)*v,e[6]=f*v,e[7]=(n*c-o*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,l){let c=Math.cos(a),o=Math.sin(a);return this.set(n*c,n*o,-n*(c*r+o*l)+r+e,-s*o,s*c,-s*(-o*r+c*l)+l+t,0,0,1),this}scale(e,t){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wh.makeScale(e,t)),this}rotate(e){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wh.makeRotation(-e)),this}translate(e,t){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wh=new gt,Ud=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Bt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Bt&&(s.r=Ga(s.r),s.g=Ga(s.g),s.b=Ga(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var Rt=G0();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ta,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ta===void 0&&(Ta=Wr("canvas")),Ta.width=e.width,Ta.height=e.height;let s=Ta.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=_s(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,$a=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?a.push(qh(s[r].image)):a.push(qh(s[r]))}else a=qh(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function qh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var W0=0,Xh=new k,Zn=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ji,s=ji,a=$n,r=_a,l=wi,c=ri,o=i.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Is(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wa:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wa:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Fu;Zn.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,c=e.elements,o=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(o+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(o+1)/2,R=(f+1)/2,A=(g+1)/2,b=(h+d)/4,x=(u+v)/4,M=(p+m)/4;return C>R&&C>A?C<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(C),s=b/n,a=x/n):R>A?R<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(R),n=b/s,a=M/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=x/a,s=M/a),this.set(n,s,a,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((o+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Zn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let l=this.textures[a],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $a(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xr=class extends Zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends Zn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,a,r,l,c,o,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,l,c,o,h,u,d,f,p,v,m)}set(e,t,n,s,a,r,l,c,o,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=l,g[13]=c,g[2]=o,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/wa.setFromMatrixColumn(e,0).length(),a=1/wa.setFromMatrixColumn(e,1).length(),r=1/wa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=r*h,f=r*u,p=l*h,v=l*u;t[0]=c*h,t[4]=-c*u,t[8]=o,t[1]=f+p*o,t[5]=d-v*o,t[9]=-l*c,t[2]=v-d*o,t[6]=p+f*o,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=o*h,v=o*u;t[0]=d+v*l,t[4]=p*l-f,t[8]=r*o,t[1]=r*u,t[5]=r*h,t[9]=-l,t[2]=f*l-p,t[6]=v+d*l,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=o*h,v=o*u;t[0]=d-v*l,t[4]=-r*u,t[8]=p+f*l,t[1]=f+p*l,t[5]=r*h,t[9]=v-d*l,t[2]=-r*o,t[6]=l,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,f=r*u,p=l*h,v=l*u;t[0]=c*h,t[4]=p*o-f,t[8]=d*o+v,t[1]=c*u,t[5]=v*o+d,t[9]=f*o-p,t[2]=-o,t[6]=l*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,f=r*o,p=l*c,v=l*o;t[0]=c*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-l*h,t[2]=-o*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=r*c,f=r*o,p=l*c,v=l*o;t[0]=c*h,t[4]=-u,t[8]=o*h,t[1]=d*u+v,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=l*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q0,e,X0)}lookAt(e,t,n){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Fs.crossVectors(n,ui),Fs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Fs.crossVectors(n,ui)),Fs.normalize(),jo.crossVectors(ui,Fs),s[0]=Fs.x,s[4]=jo.x,s[8]=ui.x,s[1]=Fs.y,s[5]=jo.y,s[9]=ui.y,s[2]=Fs.z,s[6]=jo.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],l=n[4],c=n[8],o=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],C=n[7],R=n[11],A=n[15],b=s[0],x=s[4],M=s[8],D=s[12],P=s[1],_=s[5],E=s[9],S=s[13],z=s[2],F=s[6],V=s[10],L=s[14],X=s[3],Z=s[7],ee=s[11],Se=s[15];return a[0]=r*b+l*P+c*z+o*X,a[4]=r*x+l*_+c*F+o*Z,a[8]=r*M+l*E+c*V+o*ee,a[12]=r*D+l*S+c*L+o*Se,a[1]=h*b+u*P+d*z+f*X,a[5]=h*x+u*_+d*F+f*Z,a[9]=h*M+u*E+d*V+f*ee,a[13]=h*D+u*S+d*L+f*Se,a[2]=p*b+v*P+m*z+g*X,a[6]=p*x+v*_+m*F+g*Z,a[10]=p*M+v*E+m*V+g*ee,a[14]=p*D+v*S+m*L+g*Se,a[3]=y*b+C*P+R*z+A*X,a[7]=y*x+C*_+R*F+A*Z,a[11]=y*M+C*E+R*V+A*ee,a[15]=y*D+C*S+R*L+A*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],l=e[5],c=e[9],o=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=c*f-o*d,C=l*f-o*u,R=l*d-c*u,A=r*f-o*h,b=r*d-c*h,x=r*u-l*h;return t*(v*y-m*C+g*R)-n*(p*y-m*A+g*b)+s*(p*C-v*A+g*x)-a*(p*R-v*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],l=e[9],c=e[2],o=e[6],h=e[10];return t*(r*h-l*o)-n*(a*h-l*c)+s*(a*o-r*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],l=e[5],c=e[6],o=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*l-n*r,C=t*c-s*r,R=t*o-a*r,A=n*c-s*l,b=n*o-a*l,x=s*o-a*c,M=h*v-u*p,D=h*m-d*p,P=h*g-f*p,_=u*m-d*v,E=u*g-f*v,S=d*g-f*m,z=y*S-C*E+R*_+A*P-b*D+x*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/z;return e[0]=(l*S-c*E+o*_)*F,e[1]=(s*E-n*S-a*_)*F,e[2]=(v*x-m*b+g*A)*F,e[3]=(d*b-u*x-f*A)*F,e[4]=(c*P-r*S-o*D)*F,e[5]=(t*S-s*P+a*D)*F,e[6]=(m*R-p*x-g*C)*F,e[7]=(h*x-d*R+f*C)*F,e[8]=(r*E-l*P+o*M)*F,e[9]=(n*P-t*E-a*M)*F,e[10]=(p*b-v*R+g*y)*F,e[11]=(u*R-h*b-f*y)*F,e[12]=(l*D-r*_-c*M)*F,e[13]=(t*_-n*D+s*M)*F,e[14]=(v*C-p*A-m*y)*F,e[15]=(h*A-u*C+d*y)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,l=e.y,c=e.z,o=a*r,h=a*l;return this.set(o*r+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*r,0,o*c-s*l,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,l=t._z,c=t._w,o=a+a,h=r+r,u=l+l,d=a*o,f=a*h,p=a*u,v=r*h,m=r*u,g=l*u,y=c*o,C=c*h,R=c*u,A=n.x,b=n.y,x=n.z;return s[0]=(1-(v+g))*A,s[1]=(f+R)*A,s[2]=(p-C)*A,s[3]=0,s[4]=(f-R)*b,s[5]=(1-(d+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+C)*x,s[9]=(m-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=wa.set(s[0],s[1],s[2]).length(),l=wa.set(s[4],s[5],s[6]).length(),c=wa.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Ui.copy(this);let o=1/r,h=1/l,u=1/c;return Ui.elements[0]*=o,Ui.elements[1]*=o,Ui.elements[2]*=o,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,t.setFromRotationMatrix(Ui),n.x=r,n.y=l,n.z=c,this}makePerspective(e,t,n,s,a,r,l=Ei,c=!1){let o=this.elements,h=2*a/(t-e),u=2*a/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,v;if(c)p=a/(r-a),v=r*a/(r-a);else if(l===Ei)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(l===Xa)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=u,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,a,r,l=Ei,c=!1){let o=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,v;if(c)p=1/(r-a),v=r/(r-a);else if(l===Ei)p=-2/(r-a),v=-(r+a)/(r-a);else if(l===Xa)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=u,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=p,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wa=new k,Ui=new Et,q0=new k(0,0,0),X0=new k(1,1,1),Fs=new k,jo=new k,ui=new k,Nd=new Et,Od=new Ln,ys=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],l=s[8],c=s[1],o=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Od.setFromEuler(this),this.setFromQuaternion(Od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y0=0,Bd=new k,Aa=new Ln,ps=new Et,Jo=new k,Cr=new k,$0=new k,Z0=new Ln,Hd=new k(1,0,0),kd=new k(0,1,0),Gd=new k(0,0,1),Vd={type:"added"},j0={type:"removed"},Ra={type:"childadded",child:null},Yh={type:"childremoved",child:null},$h=!0,Zh=!0,Dn=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ys,n=new Ln,s=new k(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new gt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=$h,this.matrixWorldAutoUpdate=Zh,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Aa.setFromAxisAngle(e,t),this.quaternion.multiply(Aa),this}rotateOnWorldAxis(e,t){return Aa.setFromAxisAngle(e,t),this.quaternion.premultiply(Aa),this}rotateX(e){return this.rotateOnAxis(Hd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return Bd.copy(e).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jo.copy(e):Jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Cr,Jo,this.up):ps.lookAt(Jo,Cr,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Aa.setFromRotationMatrix(ps),this.quaternion.premultiply(Aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vd),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),Yh.child=e,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vd),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,l=a.length;r<l;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let u=c[o];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(a(e.materials,this.material[c]));s.material=l}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(a(e.animations,c))}}if(t){let l=r(e.geometries),c=r(e.materials),o=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zh=e}};Dn.DEFAULT_UP=new k(0,1,0);var Ut=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},Za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){r=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(o,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=o.joints["index-finger-tip"],u=o.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;o.inputState.pinching&&d>f+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=f-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),o!==null&&(o.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function jh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=k0(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=jh(r,a,e+1/3),this.g=jh(r,a,e),this.b=jh(r,a,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(a){a!==void 0&&parseFloat(a)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Ga(e.r),this.g=Ga(e.g),this.b=Ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Rt.workingToColorSpace(Bn.copy(this),e),Math.round(Tt(Bn.r*255,0,255))*65536+Math.round(Tt(Bn.g*255,0,255))*256+Math.round(Tt(Bn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,s=Bn.g,a=Bn.b,r=Math.max(n,s,a),l=Math.min(n,s,a),c,o,h=(l+r)/2;if(l===r)c=0,o=0;else{let u=r-l;switch(o=h<=.5?u/(r+l):u/(2-r-l),r){case n:c=(s-a)/u+(s<a?6:0);break;case s:c=(a-n)/u+2;break;case a:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Gt){Rt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,s=Bn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(sa),Fi.s===0&&(Fi.h=sa.h),sa.s===0&&(sa.h=Fi.h);let n=Gh(Fi.h,sa.h,t),s=Gh(Fi.s,sa.s,t),a=Gh(Fi.l,sa.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new $e;$e.NAMES=rp;var ha=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ua=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new k,ms=new k,Jh=new k,gs=new k,Ca=new k,Pa=new k,Wd=new k,Kh=new k,Qh=new k,eu=new k,tu=new Lt,nu=new Lt,iu=new Lt,ja=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Ni.subVectors(s,t),ms.subVectors(n,t),Jh.subVectors(e,t);let r=Ni.dot(Ni),l=Ni.dot(ms),c=Ni.dot(Jh),o=ms.dot(ms),h=ms.dot(Jh),u=r*o-l*l;if(u===0)return a.set(0,0,0),null;let d=1/u,f=(o*c-l*h)*d,p=(r*h-l*c)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,s,a,r,l,c){return this.getBarycoord(e,t,n,s,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,gs.x),c.addScaledVector(r,gs.y),c.addScaledVector(l,gs.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,n),iu.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(tu,a.x),r.addScaledVector(nu,a.y),r.addScaledVector(iu,a.z),r}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),ms.subVectors(e,t),Ni.cross(ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ni.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,l;Ca.subVectors(s,n),Pa.subVectors(a,n),Kh.subVectors(e,n);let c=Ca.dot(Kh),o=Pa.dot(Kh);if(c<=0&&o<=0)return t.copy(n);Qh.subVectors(e,s);let h=Ca.dot(Qh),u=Pa.dot(Qh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*o;if(d<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),t.copy(n).addScaledVector(Ca,r);eu.subVectors(e,a);let f=Ca.dot(eu),p=Pa.dot(eu);if(p>=0&&f<=p)return t.copy(a);let v=f*o-c*p;if(v<=0&&o>=0&&p<=0)return l=o/(o-p),t.copy(n).addScaledVector(Pa,l);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Wd.subVectors(a,s),l=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Wd,l);let g=1/(m+v+d);return r=v*g,l=d*g,t.copy(n).addScaledVector(Ca,r).addScaledVector(Pa,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ms=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,l=a.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,Oi):Oi.fromBufferAttribute(a,r),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pr),Qo.subVectors(this.max,Pr),Ia.subVectors(e.a,Pr),La.subVectors(e.b,Pr),Da.subVectors(e.c,Pr),!su(K0,Ia,La,Da,Qo)))return!1;Ns.subVectors(La,Ia),Os.subVectors(Da,La),aa.subVectors(Ia,Da);let t=[0,-Ns.z,Ns.y,0,-Os.z,Os.y,0,-aa.z,aa.y,Ns.z,0,-Ns.x,Os.z,0,-Os.x,aa.z,0,-aa.x,-Ns.y,Ns.x,0,-Os.y,Os.x,0,-aa.y,aa.x,0];return su(t,Ia,La,Da,Qo)?(el.crossVectors(Ns,Os),t=[el.x,el.y,el.z],su(t,Ia,La,Da,Qo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new k,new k,new k,new k,new k,new k,new k,new k],Oi=new k,Ko=new Ms,Ia=new k,La=new k,Da=new k,Ns=new k,Os=new k,aa=new k,Pr=new k,Qo=new k,el=new k,ra=new k,K0=[1,0,0,0,1,0,0,0,1];function su(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ra.fromArray(i,a);let l=s.x*Math.abs(ra.x)+s.y*Math.abs(ra.y)+s.z*Math.abs(ra.z),c=e.dot(ra),o=t.dot(ra),h=n.dot(ra);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var vn=new k,tl=new ue,Q0=0,Yt=class extends Ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?$c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXY(t,tl.x,tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.array)}};var Ja=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ka=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},em=new Ms,Ir=new k,au=new k,Bi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):em.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(au)),this.expandByPoint(Ir.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tm=0,Si=new Et,ru=new Dn,za=new k,di=new Ms,Lr=new Ms,$i=new k,nl=new k,il=new k,$t=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O0(e)?Ka:Ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new gt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];di.setFromBufferAttribute(a),this.morphTargetsRelative?(nl.addVectors(this.boundingBox.min,di.min),il.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(nl),this.boundingBox.expandByPoint(il)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let l=t[a];Lr.setFromBufferAttribute(l),this.morphTargetsRelative?(nl.addVectors(di.min,Lr.min),il.addVectors(di.max,Lr.max),di.expandByPoint(nl),di.expandByPoint(il)):(di.expandByPoint(Lr.min),di.expandByPoint(Lr.max))}di.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)$i.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared($i));if(t)for(let a=0,r=t.length;a<r;a++){let l=t[a],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)$i.fromBufferAttribute(l,o),c&&(za.fromBufferAttribute(e,o),$i.add(za)),s=Math.max(s,n.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let l=[],c=[],o=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new k,c[D]=new k;let h=new k,u=new k,d=new k,f=new ue,p=new ue,v=new ue,m=new k,g=new k;function y(D,P,_){o[D]=o[P]=o[_]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,_),f.fromBufferAttribute(a,D),p.fromBufferAttribute(a,P),v.fromBufferAttribute(a,_),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let E=1/(p.x*v.y-v.x*p.y);isFinite(E)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(E),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(E),l[D].add(m),l[P].add(m),l[_].add(m),c[D].add(g),c[P].add(g),c[_].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,P=C.length;D<P;++D){let _=C[D],E=_.start,S=_.count;for(let z=E,F=Math.min(e.count,E+S);z<F;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let R=new k,A=new k,b=new k,x=new k;function M(D){b.fromBufferAttribute(s,D),x.copy(b);let P=l[D];R.copy(P),R.sub(b.multiplyScalar(b.dot(P))).normalize(),R.lengthSq()===0&&(Math.abs(x.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(x,R).normalize()),A.crossVectors(x,P);let E=A.dot(c[D])<0?-1:1;r.setXYZW(D,R.x,R.y,R.z,E)}for(let D=0,P=n.count;D<P;++D)o[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,a=new k,r=new k,l=new k,c=new k,o=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.fromBufferAttribute(n,m),l.add(h),c.add(h),o.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,o.x,o.y,o.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$i.fromBufferAttribute(e,t),$i.normalize(),e.setXYZ(t,$i.x,$i.y,$i.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,u=l.normalized,d=new o.constructor(c.length*h),f=0,p=0;for(let v=0,m=c.length;v<m;v++){l.isInterleavedBufferAttribute?f=c[v]*l.data.stride+l.offset:f=c[v]*h;for(let g=0;g<h;g++)d[p++]=o[f++]}return new Yt(d,h,u)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let a=this.morphAttributes;for(let l in a){let c=[],o=a[l];for(let h=0,u=o.length;h<u;h++){let d=o[h],f=e(d,n);c.push(f)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,c=r.length;l<c;l++){let o=r[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},a=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let u=0,d=o.length;u<d;u++){let f=o[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let a=e.morphAttributes;for(let o in a){let h=[],u=a[o];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let o=0,h=r.length;o<h;o++){let u=r[o];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$u,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yn=new k,Qa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.data.array)}},ou=new k,nm=new k,im=new gt,fi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ou.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ou),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||im.getNormalMatrix(e),s=this.coplanarPoint(ou).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sm=0,Hi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=hr,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=zu,this.blendEquation=va,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let l in a){let c=a[l];delete c.metadata,r.push(c)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qi=class extends Hi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ua,Dr=new k,Fa=new k,Na=new k,Oa=new ue,zr=new ue,op=new Et,sl=new k,Ur=new k,al=new k,Xd=new ue,lu=new ue,Yd=new ue,bs=class extends Dn{constructor(e=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",Ua===void 0){Ua=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $r(t,5);Ua.setIndex([0,1,2,0,2,3]),Ua.setAttribute("position",new Qa(n,3,0,!1)),Ua.setAttribute("uv",new Qa(n,2,3,!1))}this.geometry=Ua,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&dt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fa.setFromMatrixScale(this.matrixWorld),op.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fa.multiplyScalar(-Na.z);let n=this.material.rotation,s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));let r=this.center;rl(sl.set(-.5,-.5,0),Na,r,Fa,s,a),rl(Ur.set(.5,-.5,0),Na,r,Fa,s,a),rl(al.set(.5,.5,0),Na,r,Fa,s,a),Xd.set(0,0),lu.set(1,0),Yd.set(1,1);let l=e.ray.intersectTriangle(sl,Ur,al,!1,Dr);if(l===null&&(rl(Ur.set(-.5,.5,0),Na,r,Fa,s,a),lu.set(0,1),l=e.ray.intersectTriangle(sl,al,Ur,!1,Dr),l===null))return;let c=e.ray.origin.distanceTo(Dr);c<e.near||c>e.far||t.push({distance:c,point:Dr.clone(),uv:ja.getInterpolation(Dr,sl,Ur,al,Xd,lu,Yd,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function rl(i,e,t,n,s,a){Oa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zr.x=a*Oa.x-s*Oa.y,zr.y=s*Oa.x+a*Oa.y):zr.copy(Oa),i.copy(e),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(op)}var vs=new k,cu=new k,ol=new k,ll=new k,er=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cu.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(cu);let a=e.distanceTo(t)*.5,r=-this.direction.dot(ol),l=ll.dot(this.direction),c=-ll.dot(ol),o=ll.lengthSq(),h=Math.abs(1-r*r),u,d,f,p;if(h>0)if(u=r*c-l,d=r*l-c,p=a*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+r*d+2*l)+d*(r*u+d+2*c)+o}else d=a,u=Math.max(0,-(r*d+l)),f=-u*u+d*(d+2*c)+o;else d=-a,u=Math.max(0,-(r*d+l)),f=-u*u+d*(d+2*c)+o;else d<=-p?(u=Math.max(0,-(-r*a+l)),d=u>0?-a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+o):d<=p?(u=0,d=Math.min(Math.max(-a,-c),a),f=d*(d+2*c)+o):(u=Math.max(0,-(r*a+l)),d=u>0?a:Math.min(Math.max(-a,-c),a),f=-u*u+d*(d+2*c)+o);else d=r>0?-a:a,u=Math.max(0,-(r*d+l)),f=-u*u+d*(d+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cu).addScaledVector(ol,d),f}intersectSphere(e,t){if(e.radius<0)return null;vs.subVectors(e.center,this.origin);let n=vs.dot(this.direction),s=vs.dot(vs)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),l=n-r,c=n+r;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,l,c,o=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return o>=0?(n=(e.min.x-d.x)*o,s=(e.max.x-d.x)*o):(n=(e.max.x-d.x)*o,s=(e.min.x-d.x)*o),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(l=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,v=t.y-r.y,m=t.z-r.z,g=n.x-r.x,y=n.y-r.y,C=n.z-r.z,R=Math.abs(c),A=Math.abs(o),b=Math.abs(h),x,M,D,P,_,E,S,z,F,V,L,X;if(R>=A&&R>=b?(D=c,E=u,F=p,X=g,c>=0?(x=o,M=h,P=d,_=f,S=v,z=m,V=y,L=C):(x=h,M=o,P=f,_=d,S=m,z=v,V=C,L=y)):A>=b?(D=o,E=d,F=v,X=y,o>=0?(x=h,M=c,P=f,_=u,S=m,z=p,V=C,L=g):(x=c,M=h,P=u,_=f,S=p,z=m,V=g,L=C)):(D=h,E=f,F=m,X=C,h>=0?(x=c,M=o,P=u,_=d,S=p,z=v,V=g,L=y):(x=o,M=c,P=d,_=u,S=v,z=p,V=y,L=g)),D===0)return null;let Z=x/D,ee=M/D,Se=1/D,Re=P-Z*E,ot=_-ee*E,oe=S-Z*F,Pe=z-ee*F,ve=V-Z*X,Ze=L-ee*X,Ce=ve*Pe-Ze*oe,Qe=Re*Ze-ot*ve,_t=oe*ot-Pe*Re;if(s){if(Ce<0||Qe<0||_t<0)return null}else if((Ce<0||Qe<0||_t<0)&&(Ce>0||Qe>0||_t>0))return null;let qe=Ce+Qe+_t;if(qe===0)return null;let nt=Se*(Ce*E+Qe*F+_t*X);return(qe>0?nt<0:nt>0)?null:this.at(nt/qe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$d=new Et,oa=new er,cl=new Bi,Zd=new k,hl=new k,ul=new k,dl=new k,jd=new k,Jd=new k,Kd=new k,fl=new ue,pl=new ue,ml=new ue,hu=new Lt,gl=new Lt,Qd=new k,xl=new k,Je=class extends Dn{constructor(e=new $t,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(a,t);let c=this.morphTargetInfluences;if(r&&c){gl.setScalar(0);for(let o=0,h=r.length;o<h;o++){let u=c[o];u!==0&&(hu.fromBufferAttribute(r[o],t),l?gl.addScaledVector(hu,u):gl.addScaledVector(hu.sub(n),u))}n.add(gl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(a),oa.copy(e.ray).recast(e.near),!(cl.containsPoint(oa.origin)===!1&&(oa.intersectSphere(cl,Zd)===null||oa.origin.distanceToSquared(Zd)>(e.far-e.near)**2))&&($d.copy(a).invert(),oa.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&oa.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oa)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,l=a.index,c=a.attributes.position,o=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let R=y,A=C;R<A;R+=3){let b=l.getX(R),x=l.getX(R+1),M=l.getX(R+2);s=vl(this,g,e,n,o,h,u,b,x,M),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=l.getX(m),C=l.getX(m+1),R=l.getX(m+2);s=vl(this,r,e,n,o,h,u,y,C,R),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,f.start),C=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let R=y,A=C;R<A;R+=3){let b=R,x=R+1,M=R+2;s=vl(this,g,e,n,o,h,u,b,x,M),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,C=m+1,R=m+2;s=vl(this,r,e,n,o,h,u,y,C,R),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function am(i,e,t,n,s,a,r,l){let c;if(e.side===zn?c=n.intersectTriangle(r,a,s,!0,l):c=n.intersectTriangle(s,a,r,e.side===Ys,l),c===null)return null;xl.copy(l),xl.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(xl);return o<t.near||o>t.far?null:{distance:o,point:xl.clone(),object:i}}function vl(i,e,t,n,s,a,r,l,c,o){i.getVertexAttribute("position",l,hl),i.getVertexAttribute("position",c,ul),i.getVertexAttribute("position",o,dl);let h=am(i,e,t,n,hl,ul,dl,Qd);if(h){let u=new k;ja.getBarycoord(Qd,hl,ul,dl,u),s&&(i.getVertexAttribute("uv",l,fl),i.getVertexAttribute("uv",c,pl),i.getVertexAttribute("uv",o,ml),h.uv=new ue().addScaledVector(fl,u.x).addScaledVector(pl,u.y).addScaledVector(ml,u.z)),a&&(i.getVertexAttribute("uv1",l,fl),i.getVertexAttribute("uv1",c,pl),i.getVertexAttribute("uv1",o,ml),h.uv1=new ue().addScaledVector(fl,u.x).addScaledVector(pl,u.y).addScaledVector(ml,u.z)),r&&(i.getVertexAttribute("normal",l,jd),i.getVertexAttribute("normal",c,Jd),i.getVertexAttribute("normal",o,Kd),h.normal=new k().addScaledVector(jd,u.x).addScaledVector(Jd,u.y).addScaledVector(Kd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:c,c:o,normal:new k,materialIndex:0};ja.getNormal(hl,ul,dl,d.normal),h.face=d,h.barycoord=u}return h}var Fr=new Lt,ef=new Lt,tf=new Lt,nf=new Lt,Nr=new Lt,_l=new k,uu=new Bi,sf=new Et,du=new er,tr=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xu,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ms),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_l),this.boundingSphere.expandByPoint(_l)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(s),e.ray.intersectsSphere(uu)!==!1&&(sf.copy(s).invert(),du.copy(e.ray).applyMatrix4(sf),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Nr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Nr),n.x=Nr.x,n.y=Nr.y,n.z=Nr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cc?this.bindMatrixInverse.copy(this.bindMatrix).invert():ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ef.fromBufferAttribute(s.attributes.skinIndex,e),tf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fr.copy(t),t.set(0,0,0,0)):(Fr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fr.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=tf.getComponent(a);if(r!==0){let l=ef.getComponent(a);nf.copy(Fr).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector(nf,r)}}return t.isVector4&&(t.w=Fr.w),t.applyMatrix4(this.bindMatrixInverse)}},nr=class extends Dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends Zn{constructor(e=null,t=1,n=1,s,a,r,l,c,o=ln,h=ln,u,d){super(null,r,l,c,o,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new Et,rm=new Et,jr=class i{constructor(e=[],t=[]){this.uuid=Is(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){let l=e[a]?e[a].matrixWorld:rm;af.multiplyMatrices(l,t[a]),af.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zr(t,e,e,wi,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let a=e.bones[n],r=t[a];r===void 0&&(ht("Skeleton: No bone found with UUID:",a),r=new nr),this.bones.push(r),this.boneInverses.push(new Et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){let r=t[s];e.bones.push(r.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}};var la=new Bi,om=new ue(.5,.5),yl=new k,Hs=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,a=new fi,r=new fi){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(a),l[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei,n=!1){let s=this.planes,a=e.elements,r=a[0],l=a[1],c=a[2],o=a[3],h=a[4],u=a[5],d=a[6],f=a[7],p=a[8],v=a[9],m=a[10],g=a[11],y=a[12],C=a[13],R=a[14],A=a[15];if(s[0].setComponents(o-r,f-h,g-p,A-y).normalize(),s[1].setComponents(o+r,f+h,g+p,A+y).normalize(),s[2].setComponents(o+l,f+u,g+v,A+C).normalize(),s[3].setComponents(o-l,f-u,g-v,A-C).normalize(),n)s[4].setComponents(c,d,m,R).normalize(),s[5].setComponents(o-c,f-d,g-m,A-R).normalize();else if(s[4].setComponents(o-c,f-d,g-m,A-R).normalize(),t===Ei)s[5].setComponents(o+c,f+d,g+m,A+R).normalize();else if(t===Xa)s[5].setComponents(c,d,m,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),la.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),la.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(la)}intersectsSprite(e){la.center.set(0,0,0);let t=om.distanceTo(e.center);return la.radius=.7071067811865476+t,la.applyMatrix4(e.matrixWorld),this.intersectsSphere(la)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yl.x=s.normal.x>0?e.max.x:e.min.x,yl.y=s.normal.y>0?e.max.y:e.min.y,yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rf=new Et,Vl=class i{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];rf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(rf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wl=class extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},of=new Et,bu=new er,Ml=new Bi,bl=new k,Jr=class extends Dn{constructor(e=new $t,t=new Wl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=a,e.ray.intersectsSphere(Ml)===!1)return;of.copy(s).invert(),bu.copy(e.ray).applyMatrix4(of);let l=a/s.getMaxScaleOnAxis(),c=l*l,o=n.index,u=n.attributes.position;if(o!==null){let d=Math.max(0,r.start),f=Math.min(o.count,r.start+r.count);for(let p=d,v=f;p<v;p++){let m=o.getX(p);bl.fromBufferAttribute(u,m),lf(bl,m,c,s,e,t,this)}}else{let d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,v=f;p<v;p++)bl.fromBufferAttribute(u,p),lf(bl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}};function lf(i,e,t,n,s,a,r){let l=bu.distanceSqToPoint(i);if(l<t){let c=new k;bu.closestPointToPoint(i,c),c.applyMatrix4(n);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;a.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Kr=class extends Zn{constructor(e=[],t=Cs,n,s,a,r,l,c,o,h){super(e,t,n,s,a,r,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tn=class extends Zn{constructor(e,t,n,s,a,r,l,c,o){super(e,t,n,s,a,r,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ss=class extends Zn{constructor(e,t,n=ki,s,a,r,l=ln,c=ln,o,h=Ji,u=1){if(h!==Ji&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,a,r,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qr=class extends Ss{constructor(e,t=ki,n=Cs,s,a,r=ln,l=ln,c,o=Ji){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,a,r,l,c,o),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class i extends $t{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let l=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let c=[],o=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,a,4),p("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function p(v,m,g,y,C,R,A,b,x,M,D){let P=R/x,_=A/M,E=R/2,S=A/2,z=b/2,F=x+1,V=M+1,L=0,X=0,Z=new k;for(let ee=0;ee<V;ee++){let Se=ee*_-S;for(let Re=0;Re<F;Re++){let ot=Re*P-E;Z[v]=ot*y,Z[m]=Se*C,Z[g]=z,o.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[g]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Re/x),u.push(1-ee/M),L+=1}}for(let ee=0;ee<M;ee++)for(let Se=0;Se<x;Se++){let Re=d+Se+F*ee,ot=d+Se+F*(ee+1),oe=d+(Se+1)+F*(ee+1),Pe=d+(Se+1)+F*ee;c.push(Re,ot,Pe),c.push(ot,oe,Pe),X+=6}l.addGroup(f,X,D),f+=X,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},da=class i extends $t{constructor(e=1,t=1,n=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],l=[],c=[],o=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+a,v=s+1,m=new k,g=new k;for(let y=0;y<=p;y++){let C=0,R=0,A=0,b=0;if(y<=n){let D=y/n,P=D*Math.PI/2;R=-h-e*Math.cos(P),A=e*Math.sin(P),b=-e*Math.cos(P),C=D*u}else if(y<=n+a){let D=(y-n)/a;R=-h+D*t,A=e,b=0,C=u+D*d}else{let D=(y-n-a)/n,P=D*Math.PI/2;R=h+e*Math.sin(P),A=e*Math.cos(P),b=e*Math.sin(P),C=u+d+D*u}let x=Math.max(0,Math.min(1,C/f)),M=0;y===0?M=-.5/s:y===p&&(M=.5/s);for(let D=0;D<=s;D++){let P=D/s,_=P*Math.PI*2,E=Math.sin(_),S=Math.cos(_);g.x=-A*S,g.y=R,g.z=A*E,l.push(g.x,g.y,g.z),m.set(-A*S,b,A*E),m.normalize(),c.push(m.x,m.y,m.z),o.push(P+M,x)}if(y>0){let D=(y-1)*v;for(let P=0;P<s;P++){let _=D+P,E=D+P+1,S=y*v+P,z=y*v+P+1;r.push(_,E,S),r.push(E,z,S)}}}this.setIndex(r),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ks=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let a=[],r=[],l=[],c=[],o=new k,h=new ue;r.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;o.x=e*Math.cos(f),o.y=e*Math.sin(f),r.push(o.x,o.y,o.z),l.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vt=class i extends $t{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),a=Math.floor(a);let h=[],u=[],d=[],f=[],p=0,v=[],m=n/2,g=0;y(),r===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function y(){let R=new k,A=new k,b=0,x=(t-e)/n;for(let M=0;M<=a;M++){let D=[],P=M/a,_=P*(t-e)+e;for(let E=0;E<=s;E++){let S=E/s,z=S*c+l,F=Math.sin(z),V=Math.cos(z);A.x=_*F,A.y=-P*n+m,A.z=_*V,u.push(A.x,A.y,A.z),R.set(F,x,V).normalize(),d.push(R.x,R.y,R.z),f.push(S,1-P),D.push(p++)}v.push(D)}for(let M=0;M<s;M++)for(let D=0;D<a;D++){let P=v[D][M],_=v[D+1][M],E=v[D+1][M+1],S=v[D][M+1];(e>0||D!==0)&&(h.push(P,_,S),b+=3),(t>0||D!==a-1)&&(h.push(_,E,S),b+=3)}o.addGroup(g,b,0),g+=b}function C(R){let A=p,b=new ue,x=new k,M=0,D=R===!0?e:t,P=R===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),p++;let _=p;for(let E=0;E<=s;E++){let z=E/s*c+l,F=Math.cos(z),V=Math.sin(z);x.x=D*V,x.y=m*P,x.z=D*F,u.push(x.x,x.y,x.z),d.push(0,P,0),b.x=F*.5+.5,b.y=V*.5*P+.5,f.push(b.x,b.y),p++}for(let E=0;E<s;E++){let S=A+E,z=_+E;R===!0?h.push(z,z+1,S):h.push(z+1,z,S),M+=3}o.addGroup(g,M,R===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class i extends Vt{constructor(e=1,t=1,n=32,s=1,a=!1,r=0,l=Math.PI*2){super(0,e,t,n,s,a,r,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,a=n.length,r;t?r=t:r=e*n[a-1];let l=0,c=a-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-r,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);let h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),l=this.getPoint(a),c=t||(r.isVector2?new ue:new k);return c.copy(l).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],a=[],r=[],l=new k,c=new Et;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new k)}a[0]=new k,r[0]=new k;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),u<=o&&(o=u,n.set(0,1,0)),d<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],l),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Tt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(l,p))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Tt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(l.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends pi{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let l=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=o-this.aY;c=d*h-f*u+this.aX,o=d*u+f*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends ir{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let i=0,e=0,t=0,n=0;function s(a,r,l,c){i=a,e=l,t=-3*a+3*r-2*l-c,n=2*a-2*r+l+c}return{initCatmullRom:function(a,r,l,c,o){s(r,l,o*(l-a),o*(c-r))},initNonuniformCatmullRom:function(a,r,l,c,o,h,u){let d=(r-a)/o-(l-a)/(o+h)+(l-r)/h,f=(l-r)/h-(c-r)/(h+u)+(c-l)/u;d*=h,f*=h,s(r,l,d,f)},calc:function(a){let r=a*a,l=r*a;return i+e*a+t*r+n*l}}}var cf=new k,hf=new k,fu=new ju,pu=new ju,mu=new ju,Vs=class extends pi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,l=Math.floor(r),c=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/a)+1)*a:c===0&&l===a-1&&(l=a-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%a]:(hf.subVectors(s[0],s[1]).add(s[0]),o=hf);let u=s[l%a],d=s[(l+1)%a];if(this.closed||l+2<a?h=s[(l+2)%a]:(cf.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=cf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),fu.initNonuniformCatmullRom(o.x,u.x,d.x,h.x,p,v,m),pu.initNonuniformCatmullRom(o.y,u.y,d.y,h.y,p,v,m),mu.initNonuniformCatmullRom(o.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(o.x,u.x,d.x,h.x,this.tension),pu.initCatmullRom(o.y,u.y,d.y,h.y,this.tension),mu.initCatmullRom(o.z,u.z,d.z,h.z,this.tension));return n.set(fu.calc(c),pu.calc(c),mu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uf(i,e,t,n,s){let a=(n-e)*.5,r=(s-t)*.5,l=i*i,c=i*l;return(2*t-2*n+a+r)*c+(-3*t+3*n-2*a-r)*l+a*i+t}function lm(i,e){let t=1-i;return t*t*e}function cm(i,e){return 2*(1-i)*i*e}function hm(i,e){return i*i*e}function Br(i,e,t,n){return lm(i,e)+cm(i,t)+hm(i,n)}function um(i,e){let t=1-i;return t*t*t*e}function dm(i,e){let t=1-i;return 3*t*t*i*e}function fm(i,e){return 3*(1-i)*i*i*e}function pm(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return um(i,e)+dm(i,t)+fm(i,n)+pm(i,s)}var to=class extends pi{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,a=this.v1,r=this.v2,l=this.v3;return n.set(Hr(e,s.x,a.x,r.x,l.x),Hr(e,s.y,a.y,r.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends pi{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,a=this.v1,r=this.v2,l=this.v3;return n.set(Hr(e,s.x,a.x,r.x,l.x),Hr(e,s.y,a.y,r.y,l.y),Hr(e,s.z,a.z,r.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends pi{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends pi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends pi{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Br(e,s.x,a.x,r.x),Br(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends pi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Br(e,s.x,a.x,r.x),Br(e,s.y,a.y,r.y),Br(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mi=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),l=a-r,c=s[r===0?r:r-1],o=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(uf(l,c.x,o.x,h.x,u.x),uf(l,c.y,o.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Vs,CubicBezierCurve:to,CubicBezierCurve3:Xl,EllipseCurve:ir,LineCurve:no,LineCurve3:Yl,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:mi}),Zl=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=n){let r=s[a]-n,l=this.curves[a],c=l.getLength(),o=c===0?0:1-r/c;return l.getPointAt(o,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],l=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(l);for(let o=0;o<c.length;o++){let h=c[o];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fa=class extends Zl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new no(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let a=new io(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){let l=new to(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(a,r));return this.curves.push(l),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mi(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,l,c){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+o,t+h,n,s,a,r,l,c),this}absellipse(e,t,n,s,a,r,l,c){let o=new ir(e,t,n,s,a,r,l,c);if(this.curves.length>0){let u=o.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(o);let h=o.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},es=class extends fa{constructor(e){super(e),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fa().fromJSON(s))}return this}};function mm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,a=lp(i,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let l,c,o;if(n&&(a=ym(i,e,a,t)),i.length>80*t){l=i[0],c=i[1];let h=l,u=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<l&&(l=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}o=Math.max(h-l,u-c),o=o!==0?32767/o:0}return ao(a,r,t,l,c,o,0),r}function lp(i,e,t,n,s){let a;if(s===Im(i,e,t,n)>0)for(let r=e;r<t;r+=n)a=df(r/n|0,i[r],i[r+1],a);else for(let r=t-n;r>=e;r-=n)a=df(r/n|0,i[r],i[r+1],a);return a&&sr(a,a.next)&&(oo(a),a=a.next),a}function pa(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(sr(t,t.next)||on(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(i,e,t,n,s,a,r){if(!i)return;!r&&a&&Tm(i,n,s,a);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(a?xm(i,n,s,a):gm(i)){e.push(c.i,i.i,o.i),oo(i),i=o.next,l=o.next;continue}if(i=o,i===l){r?r===1?(i=vm(pa(i),e),ao(i,e,t,n,s,a,2)):r===2&&_m(i,e,t,n,s,a):ao(pa(i),e,t,n,s,a,1);break}}}function gm(i){let e=i.prev,t=i,n=i.next;if(on(e,t,n)>=0)return!1;let s=e.x,a=t.x,r=n.x,l=e.y,c=t.y,o=n.y,h=Math.min(s,a,r),u=Math.min(l,c,o),d=Math.max(s,a,r),f=Math.max(l,c,o),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Or(s,l,a,c,r,o,p.x,p.y)&&on(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xm(i,e,t,n){let s=i.prev,a=i,r=i.next;if(on(s,a,r)>=0)return!1;let l=s.x,c=a.x,o=r.x,h=s.y,u=a.y,d=r.y,f=Math.min(l,c,o),p=Math.min(h,u,d),v=Math.max(l,c,o),m=Math.max(h,u,d),g=Su(f,p,e,t,n),y=Su(v,m,e,t,n),C=i.prevZ,R=i.nextZ;for(;C&&C.z>=g&&R&&R.z<=y;){if(C.x>=f&&C.x<=v&&C.y>=p&&C.y<=m&&C!==s&&C!==r&&Or(l,h,c,u,o,d,C.x,C.y)&&on(C.prev,C,C.next)>=0||(C=C.prevZ,R.x>=f&&R.x<=v&&R.y>=p&&R.y<=m&&R!==s&&R!==r&&Or(l,h,c,u,o,d,R.x,R.y)&&on(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;C&&C.z>=g;){if(C.x>=f&&C.x<=v&&C.y>=p&&C.y<=m&&C!==s&&C!==r&&Or(l,h,c,u,o,d,C.x,C.y)&&on(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;R&&R.z<=y;){if(R.x>=f&&R.x<=v&&R.y>=p&&R.y<=m&&R!==s&&R!==r&&Or(l,h,c,u,o,d,R.x,R.y)&&on(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function vm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!sr(n,s)&&hp(n,t,t.next,s)&&ro(n,s)&&ro(s,n)&&(e.push(n.i,t.i,s.i),oo(t),oo(t.next),t=i=s),t=t.next}while(t!==i);return pa(t)}function _m(i,e,t,n,s,a){let r=i;do{let l=r.next.next;for(;l!==r.prev;){if(r.i!==l.i&&Rm(r,l)){let c=up(r,l);r=pa(r,r.next),c=pa(c,c.next),ao(r,e,t,n,s,a,0),ao(c,e,t,n,s,a,0);return}l=l.next}r=r.next}while(r!==i)}function ym(i,e,t,n){let s=[];for(let a=0,r=e.length;a<r;a++){let l=e[a]*n,c=a<r-1?e[a+1]*n:i.length,o=lp(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(Am(o))}s.sort(Mm);for(let a=0;a<s.length;a++)t=bm(s[a],t);return t}function Mm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function bm(i,e){let t=Sm(i,e);if(!t)return e;let n=up(t,i);return pa(n,n.next),pa(t,t.next)}function Sm(i,e){let t=e,n=i.x,s=i.y,a=-1/0,r;if(sr(i,t))return t;do{if(sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let l=r,c=r.x,o=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&cp(s<o?n:a,s,c,o,s<o?a:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ro(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Em(r,t)))&&(r=t,h=u)}t=t.next}while(t!==l);return r}function Em(i,e){return on(i.prev,i,e.prev)<0&&on(e.next,i,i.next)<0}function Tm(i,e,t,n){let s=i;do s.z===0&&(s.z=Su(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wm(s)}function wm(i){let e,t=1;do{let n=i,s;i=null;let a=null;for(e=0;n;){e++;let r=n,l=0;for(let o=0;o<t&&(l++,r=r.nextZ,!!r);o++);let c=t;for(;l>0||c>0&&r;)l!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,l--):(s=r,r=r.nextZ,c--),a?a.nextZ=s:i=s,s.prevZ=a,a=s;n=r}a.nextZ=null,t*=2}while(e>1);return i}function Su(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Am(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cp(i,e,t,n,s,a,r,l){return(s-r)*(e-l)>=(i-r)*(a-l)&&(i-r)*(n-l)>=(t-r)*(e-l)&&(t-r)*(a-l)>=(s-r)*(n-l)}function Or(i,e,t,n,s,a,r,l){return!(i===r&&e===l)&&cp(i,e,t,n,s,a,r,l)}function Rm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cm(i,e)&&(ro(i,e)&&ro(e,i)&&Pm(i,e)&&(on(i.prev,i,e.prev)||on(i,e.prev,e))||sr(i,e)&&on(i.prev,i,i.next)>0&&on(e.prev,e,e.next)>0)}function on(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function sr(i,e){return i.x===e.x&&i.y===e.y}function hp(i,e,t,n){let s=El(on(i,e,t)),a=El(on(i,e,n)),r=El(on(t,n,i)),l=El(on(t,n,e));return!!(s!==a&&r!==l||s===0&&Sl(i,t,e)||a===0&&Sl(i,n,e)||r===0&&Sl(t,i,n)||l===0&&Sl(t,e,n))}function Sl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function El(i){return i>0?1:i<0?-1:0}function Cm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ro(i,e){return on(i.prev,i,i.next)<0?on(i,e,i.next)>=0&&on(i,i.prev,e)>=0:on(i,e,i.prev)<0||on(i,i.next,e)<0}function Pm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function up(i,e){let t=Eu(i.i,i.x,i.y),n=Eu(e.i,e.x,e.y),s=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function df(i,e,t,n){let s=Eu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(i,e,t,n){let s=0;for(let a=e,r=t-n;a<t;a+=n)s+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return s}var Tu=class{static triangulate(e,t,n=2){return mm(e,t,n)}},ca=class i{static area(e){let t=e.length,n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],a=[];ff(e),pf(n,e);let r=e.length;t.forEach(ff);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,pf(n,t[c]);let l=Tu.triangulate(n,s);for(let c=0;c<l.length;c+=3)a.push(l.slice(c,c+3));return a}};function ff(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Es=class i extends $t{constructor(e=new es([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],a=[];for(let l=0,c=e.length;l<c;l++){let o=e[l];r(o)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(a,2)),this.computeVertexNormals();function r(l){let c=[],o=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Lm,C,R=!1,A,b,x,M;if(g){C=g.getSpacedPoints(h),R=!0,d=!1;let le=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,le),b=new k,x=new k,M=new k}d||(m=0,f=0,p=0,v=0);let D=l.extractPoints(o),P=D.shape,_=D.holes;!ca.isClockWise(P)&&(P=P.reverse());for(let le=0,ae=_.length;le<ae;le++){let ye=_[le];ca.isClockWise(ye)&&(_[le]=ye.reverse())}function S(le){let ye=10000000000000001e-36,He=le[0];for(let Ae=1;Ae<=le.length;Ae++){let ft=Ae%le.length,xe=le[ft],rt=xe.x-He.x,xt=xe.y-He.y,Ct=rt*rt+xt*xt,W=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(He.x),Math.abs(He.y)),Wt=ye*W*W;if(Ct<=Wt){le.splice(ft,1),Ae--;continue}He=xe}}S(P),_.forEach(S);let z=_.length,F=P;for(let le=0;le<z;le++){let ae=_[le];P=P.concat(ae)}function V(le,ae,ye){return ae||dt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ae,ye)}let L=P.length;function X(le,ae,ye){let He,Ae,ft,xe=le.x-ae.x,rt=le.y-ae.y,xt=ye.x-le.x,Ct=ye.y-le.y,W=xe*xe+rt*rt,Wt=xe*Ct-rt*xt;if(Math.abs(Wt)>Number.EPSILON){let pe=Math.sqrt(W),Pt=Math.sqrt(xt*xt+Ct*Ct),ce=ae.x-rt/pe,j=ae.y+xe/pe,ke=ye.x-Ct/Pt,Ye=ye.y+xt/Pt,U=((ke-ce)*Ct-(Ye-j)*xt)/(xe*Ct-rt*xt);He=ce+xe*U-le.x,Ae=j+rt*U-le.y;let w=He*He+Ae*Ae;if(w<=2)return new ue(He,Ae);ft=Math.sqrt(w/2)}else{let pe=!1;xe>Number.EPSILON?xt>Number.EPSILON&&(pe=!0):xe<-Number.EPSILON?xt<-Number.EPSILON&&(pe=!0):Math.sign(rt)===Math.sign(Ct)&&(pe=!0),pe?(He=-rt,Ae=xe,ft=Math.sqrt(W)):(He=xe,Ae=rt,ft=Math.sqrt(W/2))}return new ue(He/ft,Ae/ft)}let Z=[];for(let le=0,ae=F.length,ye=ae-1,He=le+1;le<ae;le++,ye++,He++)ye===ae&&(ye=0),He===ae&&(He=0),Z[le]=X(F[le],F[ye],F[He]);let ee=[],Se,Re=Z.concat();for(let le=0,ae=z;le<ae;le++){let ye=_[le];Se=[];for(let He=0,Ae=ye.length,ft=Ae-1,xe=He+1;He<Ae;He++,ft++,xe++)ft===Ae&&(ft=0),xe===Ae&&(xe=0),Se[He]=X(ye[He],ye[ft],ye[xe]);ee.push(Se),Re=Re.concat(Se)}let ot;if(m===0)ot=ca.triangulateShape(F,_);else{let le=[],ae=[];for(let ye=0;ye<m;ye++){let He=ye/m,Ae=f*Math.cos(He*Math.PI/2),ft=p*Math.sin(He*Math.PI/2)+v;for(let xe=0,rt=F.length;xe<rt;xe++){let xt=V(F[xe],Z[xe],ft);Qe(xt.x,xt.y,-Ae),He===0&&le.push(xt)}for(let xe=0,rt=z;xe<rt;xe++){let xt=_[xe];Se=ee[xe];let Ct=[];for(let W=0,Wt=xt.length;W<Wt;W++){let pe=V(xt[W],Se[W],ft);Qe(pe.x,pe.y,-Ae),He===0&&Ct.push(pe)}He===0&&ae.push(Ct)}}ot=ca.triangulateShape(le,ae)}let oe=ot.length,Pe=p+v;for(let le=0;le<L;le++){let ae=d?V(P[le],Re[le],Pe):P[le];R?(x.copy(A.normals[0]).multiplyScalar(ae.x),b.copy(A.binormals[0]).multiplyScalar(ae.y),M.copy(C[0]).add(x).add(b),Qe(M.x,M.y,M.z)):Qe(ae.x,ae.y,0)}for(let le=1;le<=h;le++)for(let ae=0;ae<L;ae++){let ye=d?V(P[ae],Re[ae],Pe):P[ae];R?(x.copy(A.normals[le]).multiplyScalar(ye.x),b.copy(A.binormals[le]).multiplyScalar(ye.y),M.copy(C[le]).add(x).add(b),Qe(M.x,M.y,M.z)):Qe(ye.x,ye.y,u/h*le)}for(let le=m-1;le>=0;le--){let ae=le/m,ye=f*Math.cos(ae*Math.PI/2),He=p*Math.sin(ae*Math.PI/2)+v;for(let Ae=0,ft=F.length;Ae<ft;Ae++){let xe=V(F[Ae],Z[Ae],He);Qe(xe.x,xe.y,u+ye)}for(let Ae=0,ft=_.length;Ae<ft;Ae++){let xe=_[Ae];Se=ee[Ae];for(let rt=0,xt=xe.length;rt<xt;rt++){let Ct=V(xe[rt],Se[rt],He);R?Qe(Ct.x,Ct.y+C[h-1].y,C[h-1].x+ye):Qe(Ct.x,Ct.y,u+ye)}}}ve(),Ze();function ve(){let le=s.length/3;if(d){let ae=0,ye=L*ae;for(let He=0;He<oe;He++){let Ae=ot[He];_t(Ae[2]+ye,Ae[1]+ye,Ae[0]+ye)}ae=h+m*2,ye=L*ae;for(let He=0;He<oe;He++){let Ae=ot[He];_t(Ae[0]+ye,Ae[1]+ye,Ae[2]+ye)}}else{for(let ae=0;ae<oe;ae++){let ye=ot[ae];_t(ye[2],ye[1],ye[0])}for(let ae=0;ae<oe;ae++){let ye=ot[ae];_t(ye[0]+L*h,ye[1]+L*h,ye[2]+L*h)}}n.addGroup(le,s.length/3-le,0)}function Ze(){let le=s.length/3,ae=0;Ce(F,ae),ae+=F.length;for(let ye=0,He=_.length;ye<He;ye++){let Ae=_[ye];Ce(Ae,ae),ae+=Ae.length}n.addGroup(le,s.length/3-le,1)}function Ce(le,ae){let ye=le.length;for(;--ye>=0;){let He=ye,Ae=ye-1;Ae<0&&(Ae=le.length-1);for(let ft=0,xe=h+m*2;ft<xe;ft++){let rt=L*ft,xt=L*(ft+1),Ct=ae+He+rt,W=ae+Ae+rt,Wt=ae+Ae+xt,pe=ae+He+xt;qe(Ct,W,Wt,pe)}}}function Qe(le,ae,ye){c.push(le),c.push(ae),c.push(ye)}function _t(le,ae,ye){nt(le),nt(ae),nt(ye);let He=s.length/3,Ae=y.generateTopUV(n,s,He-3,He-2,He-1);At(Ae[0]),At(Ae[1]),At(Ae[2])}function qe(le,ae,ye,He){nt(le),nt(ae),nt(He),nt(ae),nt(ye),nt(He);let Ae=s.length/3,ft=y.generateSideWallUV(n,s,Ae-6,Ae-3,Ae-2,Ae-1);At(ft[0]),At(ft[1]),At(ft[3]),At(ft[1]),At(ft[2]),At(ft[3])}function nt(le){s.push(c[le*3+0]),s.push(c[le*3+1]),s.push(c[le*3+2])}function At(le){a.push(le.x),a.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dm(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,r=e.shapes.length;a<r;a++){let l=t[e.shapes[a]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $l[s.type]().fromJSON(s)),new i(n,e.options)}},Lm={generateTopUV:function(i,e,t,n,s){let a=e[t*3],r=e[t*3+1],l=e[n*3],c=e[n*3+1],o=e[s*3],h=e[s*3+1];return[new ue(a,r),new ue(l,c),new ue(o,h)]},generateSideWallUV:function(i,e,t,n,s,a){let r=e[t*3],l=e[t*3+1],c=e[t*3+2],o=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[a*3],m=e[a*3+1],g=e[a*3+2];return Math.abs(l-h)<Math.abs(r-o)?[new ue(r,1-c),new ue(o,1-u),new ue(d,1-p),new ue(v,1-g)]:[new ue(l,1-c),new ue(h,1-u),new ue(f,1-p),new ue(m,1-g)]}};function Dm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jn=class i extends $t{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Tt(s,0,Math.PI*2);let a=[],r=[],l=[],c=[],o=[],h=1/t,u=new k,d=new ue,f=new k,p=new k,v=new k,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=t;y++){let C=n+y*h*s,R=Math.sin(C),A=Math.cos(C);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*R,u.y=e[b].y,u.z=e[b].x*A,r.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),l.push(d.x,d.y);let x=c[3*b+0]*R,M=c[3*b+1],D=c[3*b+0]*A;o.push(x,M,D)}}for(let y=0;y<t;y++)for(let C=0;C<e.length-1;C++){let R=C+y*e.length,A=R,b=R+e.length,x=R+e.length+1,M=R+1;a.push(A,b,M),a.push(x,M,b)}this.setIndex(a),this.setAttribute("position",new mt(r,3)),this.setAttribute("uv",new mt(l,2)),this.setAttribute("normal",new mt(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var dn=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,u=e/l,d=t/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*d-r;for(let C=0;C<o;C++){let R=C*u-a;p.push(R,-y,0),v.push(0,0,1),m.push(C/l),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<l;y++){let C=y+o*g,R=y+o*(g+1),A=y+1+o*(g+1),b=y+1+o*g;f.push(C,R,b),f.push(R,A,b)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hn=class i extends $t{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+l,Math.PI),o=0,h=[],u=new k,d=new k,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],C=g/n,R=r+C*l,A=e*Math.cos(R),b=Math.sqrt(e*e-A*A),x=0;g===0&&r===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let D=M/t,P=s+D*a;u.x=-b*Math.cos(P),u.y=A,u.z=b*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(D+x,1-C),y.push(o++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let C=h[g][y+1],R=h[g][y],A=h[g+1][y],b=h[g+1][y+1];(g!==0||r>0)&&f.push(C,R,b),(g!==n-1||c<Math.PI)&&f.push(R,A,b)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class i extends $t{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2,r=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],u=[],d=new k,f=new k,p=new k;for(let v=0;v<=n;v++){let m=r+v/n*l;for(let g=0;g<=s;g++){let y=g/s*a;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,C=(s+1)*(v-1)+m,R=(s+1)*v+m;c.push(g,y,R),c.push(y,C,R)}this.setIndex(c),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ma=class i extends $t{constructor(e=new so(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:a};let r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let l=new k,c=new k,o=new ue,h=new k,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(f,2));function v(){for(let C=0;C<t;C++)m(C);m(a===!1?t:0),y(),g()}function m(C){h=e.getPointAt(C/t,h);let R=r.normals[C],A=r.binormals[C];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,M=Math.sin(x),D=-Math.cos(x);c.x=D*R.x+M*A.x,c.y=D*R.y+M*A.y,c.z=D*R.z+M*A.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,u.push(l.x,l.y,l.z)}}function g(){for(let C=1;C<=t;C++)for(let R=1;R<=s;R++){let A=(s+1)*(C-1)+(R-1),b=(s+1)*C+(R-1),x=(s+1)*C+R,M=(s+1)*(C-1)+R;p.push(A,b,M),p.push(b,x,M)}}function y(){for(let C=0;C<=t;C++)for(let R=0;R<=s;R++)o.x=C/t,o.y=R/s,f.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ma(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(mf(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(mf(s[0])){let a=[];for(let r=0,l=s.length;r<l;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=Ma(i[t]);for(let s in n)e[s]=n[s]}return e}function mf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Gi={clone:Ma,merge:Hn},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ma(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ar=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rr=class extends Jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var jl=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},lo=class extends Hi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new $e(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let l=t[1];e<l&&(n=2,a=l);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let l=n+r>>>1;e<t[l]?r=l:n=l+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,l=s[a],c=s[r];if(l===void 0)switch(this.getSettings_().endingStart){case yu:a=e,l=2*t-n;break;case Mu:a=s.length-2,l=t+s[a]-s[a+1];break;default:a=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yu:r=e,c=2*n-t;break;case Mu:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,C=(-1-f)*m+(1.5+f)*v+.5*p,R=f*m-f*v;for(let A=0;A!==l;++A)a[A]=g*r[h+A]+y*r[o+A]+C*r[c+A]+R*r[u+A];return a}},Ql=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==l;++d)a[d]=r[o+d]*u+r[c+d]*h;return a}},ec=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tc=class extends Ws{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==l;++m)a[m]=r[o+m]*v+r[c+m]*p;return a}let d=l*2,f=e-1;for(let p=0;p!==l;++p){let v=r[o+p],m=r[c+p],g=f*d+p*2,y=u[g],C=u[g+1],R=e*d+p*2,A=h[R],b=h[R+1],x=Om(n,t,y,A,s);a[p]=dp(x,v,C,b,m)}return a}};function dp(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function Nm(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function Om(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let l=dp(a,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Nm(a,e,t,n,s);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-l/c))}return a}var gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Tl(e.settings)&&(n.settings={inTangents:Ba(e.settings.inTangents,Array),outTangents:Ba(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Ol:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break;case vu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return vu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Tl(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Tl(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let l=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*l,r*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let l=0;l!==a;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(r!==null&&r>c){dt("KeyframeTrack: Out of order keys.",this,l,c,r),e=!1;break}r=c}if(s!==void 0&&H0(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){dt("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cl,a=e.length-1,r=1;for(let l=1;l<a;++l){let c=!1,o=e[l],h=e[l+1];if(o!==h&&(l!==1||o!==e[0]))if(s)c=!0;else{let u=l*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){c=!0;break}}}if(c){if(l!==r){e[r]=e[l];let u=l*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++r}}if(a>0){e[r]=e[a];for(let l=a*n,c=r*n,o=0;o!==n;++o)t[c+o]=t[l+o];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ol;var qs=class extends gi{constructor(e,t,n){super(e,t,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=kr;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};nc.prototype.ValueTypeName="color";var ic=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="number";var sc=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let h=o+l;o!==h;o+=4)Ln.slerpFlat(a,0,r,o-l,r,o,c);return a}},co=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends gi{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=kr;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};ac.prototype.ValueTypeName="vector";var rc=class{constructor(e,t,n){let s=this,a=!1,r=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,l),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,l),r===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return o.push(h,u),this},this.removeHandler=function(h){let u=o.indexOf(h);return u!==-1&&o.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=o.length;u<d;u+=2){let f=o[u],p=o[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new rc,oc=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ts=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gu=new Et,vf=new k,_f=new k,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(vf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,l=s?s.w/a.y:1,c=s?s.x/a.x:0,o=s?s.y/a.y:0;e.coordinateSystem===Xa||e.reversedDepth?t.set(.5*r,0,0,.5*r+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wl=new k,Al=new Ln,Zi=new k,uo=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,Al,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Al,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wl,Al,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Al,Zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bs=new k,yf=new ue,Mf=new ue,Rn=class extends uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,yf,Mf),t.subVectors(Mf,yf)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,o=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/o,s*=r.width/c,n*=r.height/o}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wu=class extends ho{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},ai=class extends or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ga=class extends uo{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,r=a+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Au=class extends ho{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ha=-90,ka=1,lr=class extends Dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ha,ka,e,t);s.layers=this.layers,this.add(s);let a=new Rn(Ha,ka,e,t);a.layers=this.layers,this.add(a);let r=new Rn(Ha,ka,e,t);r.layers=this.layers,this.add(r);let l=new Rn(Ha,ka,e,t);l.layers=this.layers,this.add(l);let c=new Rn(Ha,ka,e,t);c.layers=this.layers,this.add(c);let o=new Rn(Ha,ka,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,l,c]=t;for(let o of t)this.remove(o);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,l,c,o,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lc=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Bm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Bm(){this._document.hidden===!1&&this.reset()}var Ku="\\[\\]\\.:\\/",Hm=new RegExp("["+Ku+"]","g"),Qu="[^"+Ku+"]",km="[^"+Ku.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Qu),Vm=/(WCOD+)?/.source.replace("WCOD",km),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),Xm=new RegExp("^"+Gm+Vm+Wm+qm+"$"),Ym=["material","materials","bones","map"],Rl=["__proto__","constructor","prototype"],Ru=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(e){let t=Xm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Ym.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let l=a[r];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rl.includes(n)||Rl.includes(t.objectIndex)||Rl.includes(s)||Rl.includes(a)){dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let r=e[s];if(r===void 0){let o=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Ru;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jy=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};function ed(i,e,t,n){let s=$m(n);switch(t){case Gu:return i*e;case Wu:return i*e/s.components*s.byteLength;case pc:return i*e/s.components*s.byteLength;case Zs:return i*e*2/s.components*s.byteLength;case mc:return i*e*2/s.components*s.byteLength;case Vu:return i*e*3/s.components*s.byteLength;case wi:return i*e*4/s.components*s.byteLength;case gc:return i*e*4/s.components*s.byteLength;case bo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case yc:return Math.max(i,16)*Math.max(e,8)/4;case xc:case _c:return Math.max(i,8)*Math.max(e,8)/2;case Mc:case bc:case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:case wo:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kc:case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $m(i){switch(i){case ri:case Ou:return{byteLength:1,components:1};case ur:case Bu:case mn:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case ki:case uc:case Kn:return{byteLength:4,components:1};case Hu:case ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Up(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function tg(i){let e=new WeakMap;function t(c,o){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(o,f),i.bufferData(o,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,o,h){let u=o.array,d=o.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(i.deleteBuffer(o.buffer),e.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,o));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,o),h.version=c.version}}return{get:a,remove:r,update:l}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ANISOTROPY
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,ex=`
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ex=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform float backgroundBlurriness;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,E1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,R1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:ag,alphatest_fragment:rg,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:yg,color_fragment:Mg,color_pars_fragment:bg,color_pars_vertex:Sg,color_vertex:Eg,common:Tg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Lg,envmap_fragment:Dg,envmap_common_pars_fragment:zg,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:Ng,fog_vertex:Og,fog_pars_vertex:Bg,fog_fragment:Hg,fog_pars_fragment:kg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:qg,lights_pars_begin:Xg,lights_toon_fragment:$g,lights_toon_pars_fragment:Zg,lights_phong_fragment:jg,lights_phong_pars_fragment:Jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Qg,lights_fragment_begin:ex,lights_fragment_maps:tx,lights_fragment_end:nx,lightprobes_pars_fragment:ix,logdepthbuf_fragment:sx,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ox,map_fragment:lx,map_pars_fragment:cx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:dx,metalnessmap_pars_fragment:fx,morphinstance_vertex:px,morphcolor_vertex:mx,morphnormal_vertex:gx,morphtarget_pars_vertex:xx,morphtarget_vertex:vx,normal_fragment_begin:_x,normal_fragment_maps:yx,normal_pars_fragment:Mx,normal_pars_vertex:bx,normal_vertex:Sx,normalmap_pars_fragment:Ex,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Rx,opaque_fragment:Cx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Lx,dithering_fragment:Dx,dithering_pars_fragment:zx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Fx,shadowmap_pars_fragment:Nx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Bx,shadowmask_pars_fragment:Hx,skinbase_vertex:kx,skinning_pars_vertex:Gx,skinning_vertex:Vx,skinnormal_vertex:Wx,specularmap_fragment:qx,specularmap_pars_fragment:Xx,tonemapping_fragment:Yx,tonemapping_pars_fragment:$x,transmission_fragment:Zx,transmission_pars_fragment:jx,uv_pars_fragment:Jx,uv_pars_vertex:Kx,uv_vertex:Qx,worldpos_vertex:e1,background_vert:t1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:a1,cube_frag:r1,depth_vert:o1,depth_frag:l1,distance_vert:c1,distance_frag:h1,equirect_vert:u1,equirect_frag:d1,linedashed_vert:f1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:v1,meshmatcap_vert:_1,meshmatcap_frag:y1,meshnormal_vert:M1,meshnormal_frag:b1,meshphong_vert:S1,meshphong_frag:E1,meshphysical_vert:T1,meshphysical_frag:w1,meshtoon_vert:A1,meshtoon_frag:R1,points_vert:C1,points_frag:P1,shadow_vert:I1,shadow_frag:L1,sprite_vert:D1,sprite_frag:z1},Io=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jt(5,5,5),a=new Zt({name:"CubemapFromEquirect",uniforms:Ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:As});a.uniforms.tEquirect.value=t;let r=new Je(s,a),l=t.minFilter;return t.minFilter===_a&&(t.minFilter=$n),new lr(1,10,this).update(e,r),t.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},Jc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Je(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Cs||e.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kc(i,e,t){return new Io(i,{minFilter:_a,generateMipmaps:e,type:mn,colorSpace:Gr,depthBuffer:t})}function pr(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:zn,blending:As,depthTest:!1,depthWrite:!1})}function pp(i){return pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mp(i){return pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U1=256,gp=256,F1=512,id=class{constructor(e){this._cubeMapGenerator=new Jc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Yc(6/a),16),U1),l=Math.min(2*r,gp),c=2/l,o=2/r,h=Math.max(Math.sqrt(Math.max(a*a-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Kc(r,!1,!1),n.texture.minFilter=$n);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=r>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Cs||e.mapping===$s?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Yc(s),gp),F1);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kc(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function N1(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},ss={basic:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Hn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Hn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new $e(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Hn([Be.points,Be.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Hn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Hn([Be.common,Be.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Hn([Be.sprite,Be.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Hn([Be.common,Be.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Hn([Be.lights,Be.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};ss.physical={uniforms:Hn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var Zc={r:0,b:0,g:0},O1=new Et,Fp=new gt;Fp.set(-1,0,0,0,1,0,0,0,1);function B1(i,e,t,n,s,a){let r=new $e(0),l=s===!0?0:1,c,o,h=null,u=0,d=null,f=new WeakMap,p=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Cs||x===$s||x===yo||x===Mo)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(A):b=e.get(b)}return b}function m(A){let b=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let M=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new id(i)),x.renderTarget=p.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(A){let b=!1,x=v(A);x===null?C(r,l):x&&x.isColor&&(C(x,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,b){let x=v(b);x&&x.isCubeTexture?(o===void 0&&(o=new Je(new jt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Ma(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(M,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=x,o.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Fp),o.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Bt,(h!==x||u!==x.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Je(new dn(2,2),new Zt({name:"BackgroundMaterial",uniforms:Ma(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(x.colorSpace)!==Bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function C(A,b){A.getRGB(Zc,Ju(i)),t.buffers.color.setClear(Zc.r,Zc.g,Zc.b,b,a)}function R(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(A,b=1){r.set(A),l=b,C(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,C(r,l)},render:g,addToRenderList:y,dispose:R}}function H1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),a=s,r=!1;function l(_,E,S,z,F){let V=!1,L=u(_,z,S,E);a!==L&&(a=L,o(a.object)),V=f(_,z,S,F),V&&p(_,z,S,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,R(_,E,S,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function o(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,E,S,z){let F=z.wireframe===!0,V=n[E.id];V===void 0&&(V={},n[E.id]=V);let L=_.isInstancedMesh===!0?_.id:0,X=V[L];X===void 0&&(X={},V[L]=X);let Z=X[S.id];Z===void 0&&(Z={},X[S.id]=Z);let ee=Z[F];return ee===void 0&&(ee=d(c()),Z[F]=ee),ee}function d(_){let E=[],S=[],z=[];for(let F=0;F<t;F++)E[F]=0,S[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:S,attributeDivisors:z,object:_,attributes:{},index:null}}function f(_,E,S,z){let F=a.attributes,V=E.attributes,L=0,X=S.getAttributes();for(let Z in X)if(X[Z].location>=0){let Se=F[Z],Re=V[Z];if(Re===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(Re=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(Re=_.instanceColor)),Se===void 0||Se.attribute!==Re||Re&&Se.data!==Re.data)return!0;L++}return a.attributesNum!==L||a.index!==z}function p(_,E,S,z){let F={},V=E.attributes,L=0,X=S.getAttributes();for(let Z in X)if(X[Z].location>=0){let Se=V[Z];Se===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(Se=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(Se=_.instanceColor));let Re={};Re.attribute=Se,Se&&Se.data&&(Re.data=Se.data),F[Z]=Re,L++}a.attributes=F,a.attributesNum=L,a.index=z}function v(){let _=a.newAttributes;for(let E=0,S=_.length;E<S;E++)_[E]=0}function m(_){g(_,0)}function g(_,E){let S=a.newAttributes,z=a.enabledAttributes,F=a.attributeDivisors;S[_]=1,z[_]===0&&(i.enableVertexAttribArray(_),z[_]=1),F[_]!==E&&(i.vertexAttribDivisor(_,E),F[_]=E)}function y(){let _=a.newAttributes,E=a.enabledAttributes;for(let S=0,z=E.length;S<z;S++)E[S]!==_[S]&&(i.disableVertexAttribArray(S),E[S]=0)}function C(_,E,S,z,F,V,L){L===!0?i.vertexAttribIPointer(_,E,S,F,V):i.vertexAttribPointer(_,E,S,z,F,V)}function R(_,E,S,z){v();let F=z.attributes,V=S.getAttributes(),L=E.defaultAttributeValues;for(let X in V){let Z=V[X];if(Z.location>=0){let ee=F[X];if(ee===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let Se=ee.normalized,Re=ee.itemSize,ot=e.get(ee);if(ot===void 0)continue;let oe=ot.buffer,Pe=ot.type,ve=ot.bytesPerElement,Ze=Pe===i.INT||Pe===i.UNSIGNED_INT||ee.gpuType===uc;if(ee.isInterleavedBufferAttribute){let Ce=ee.data,Qe=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,_t=ee.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let qe=0;qe<Z.locationSize;qe++)g(Z.location+qe,Ce.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let qe=0;qe<Z.locationSize;qe++)m(Z.location+qe);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let qe=0;qe<Z.locationSize;qe++)C(Z.location+qe,Re/Z.locationSize,Pe,Se,Qe*ve,(_t+Re/Z.locationSize*qe)*ve,Ze)}else{if(ee.isInstancedBufferAttribute){for(let Ce=0;Ce<Z.locationSize;Ce++)g(Z.location+Ce,ee.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ce=0;Ce<Z.locationSize;Ce++)m(Z.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ce=0;Ce<Z.locationSize;Ce++)C(Z.location+Ce,Re/Z.locationSize,Pe,Se,Re*ve,Re/Z.locationSize*Ce*ve,Ze)}}else if(L!==void 0){let Se=L[X];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(Z.location,Se);break;case 3:i.vertexAttrib3fv(Z.location,Se);break;case 4:i.vertexAttrib4fv(Z.location,Se);break;default:i.vertexAttrib1fv(Z.location,Se)}}}}y()}function A(){D();for(let _ in n){let E=n[_];for(let S in E){let z=E[S];for(let F in z){let V=z[F];for(let L in V)h(V[L].object),delete V[L];delete z[F]}}delete n[_]}}function b(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let S in E){let z=E[S];for(let F in z){let V=z[F];for(let L in V)h(V[L].object),delete V[L];delete z[F]}}delete n[_.id]}function x(_){for(let E in n){let S=n[E];for(let z in S){let F=S[z];if(F[_.id]===void 0)continue;let V=F[_.id];for(let L in V)h(V[L].object),delete V[L];delete F[_.id]}}}function M(_){for(let E in n){let S=n[E],z=_.isInstancedMesh===!0?_.id:0,F=S[z];if(F!==void 0){for(let V in F){let L=F[V];for(let X in L)h(L[X].object),delete L[X];delete F[V]}delete S[z],Object.keys(S).length===0&&delete n[E]}}}function D(){P(),r=!0,a!==s&&(a=s,o(a.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function k1(i,e,t){let n;function s(c){n=c}function a(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function r(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),t.update(o,n,h))}function l(c,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let d=0;for(let f=0;f<h;f++)d+=o[f];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=l}function G1(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(x){return!(x!==wi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Kn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=c(o);h!==o&&(ht("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:R,maxSamples:A,samples:b}}function V1(i){let e=this,t=null,n=0,s=!1,a=!1,r=new fi,l=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||a&&!m)a?h(null):o();else{let y=a?0:n,C=y*4,R=g.clippingState||null;c.value=R,R=h(p,d,C,f);for(let A=0;A!==C;++A)R[A]=t[A];g.clippingState=R,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let g=f+v*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,R=f;C!==v;++C,R+=4)r.copy(u[C]).applyMatrix4(y,l),r.normal.toArray(m,R),m[R+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var xp=256,W1=3,q1=20,Np=256,Op=16,X1=3,Y1=new k,$1=new $e,Qc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:l=Y1}=a,c=this._renderer;this._setSize(r);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor($1));let m=new lr(n,s,h);return m.position.copy(l),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xp,Yc(e))}_fromTexture(e,t){e.mapping===Cs||e.mapping===$s?this._setSize(e.image.length===0?xp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kc(e,!1,!1),n=Math.log2(e)-W1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=j1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Op);for(let r=0;r<=n;r++){let l=i.lodToRoughness(r,n);if(r>n-X1)a.roughness.value=l,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(Np*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=J1());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}};function Z1(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Np}u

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
	`)}function j1(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Op}},`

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
	`)}function J1(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q1}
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
	`)}function K1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){let f=d.mapping;if(f===yo||f===Mo)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Io(p.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",o),l(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===yo||f===Mo,v=f===Cs||f===$s;if(p||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Qc(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Qc(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,f){return f===yo?d.mapping=Cs:f===Mo&&(d.mapping=$s),d}function c(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function o(d){let f=d.target;f.removeEventListener("dispose",o);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Q1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ti("WebGLRenderer: "+n+" extension not supported."),s}}}function ev(i,e,t,n){let s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],r.unregister(p);let v=a.get(p);v&&(e.remove(v),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,C=m.count>=65535?Ka:Ja,R=new C(Math.ceil(y/3)*6,1),A=R.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,D=0;M<y;M+=3){let P=x[M+0],_=x[M+1],E=x[M+2];A[D++]=P,A[D++]=_,A[D++]=_,A[D++]=E,A[D++]=E,A[D++]=P}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let D=x+0,P=x+1,_=x+2;A[M++]=D,A[M++]=P,A[M++]=P,A[M++]=_,A[M++]=_,A[M++]=D}}R.version=g;let b=a.get(p);b&&e.remove(b),a.set(p,R)}function d(p){let v=a.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return a.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:o,update:h,getWireframeAttribute:d,dispose:f}}function tv(i,e,t){let n;function s(u){n=u}let a,r;function l(u){a=u.type,r=u.bytesPerElement}function c(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function o(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,a,u*r,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function nv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,l){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=l*(a/3);break;case i.LINES:t.lines+=l*(a/2);break;case i.LINE_STRIP:t.lines+=l*(a-1);break;case i.LINE_LOOP:t.lines+=l*a;break;case i.POINTS:t.points+=l*a;break;default:dt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function iv(i,e,t){let n=new WeakMap,s=new Lt;function a(r,l,c){let o=r.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),v===!0&&(C=3);let R=l.attributes.position.count*C,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let b=new Float32Array(R*A*4*u),x=new Xr(b,R,A,u);x.type=Kn,x.needsUpdate=!0;let M=C*4;for(let P=0;P<u;P++){let _=m[P],E=g[P],S=y[P],z=R*A*4*P;for(let F=0;F<_.count;F++){let V=F*M;f===!0&&(s.fromBufferAttribute(_,F),b[z+V+0]=s.x,b[z+V+1]=s.y,b[z+V+2]=s.z,b[z+V+3]=0),p===!0&&(s.fromBufferAttribute(E,F),b[z+V+4]=s.x,b[z+V+5]=s.y,b[z+V+6]=s.z,b[z+V+7]=0),v===!0&&(s.fromBufferAttribute(S,F),b[z+V+8]=s.x,b[z+V+9]=s.y,b[z+V+10]=s.z,b[z+V+11]=S.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ue(R,A)},n.set(l,d),l.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let v=0;v<o.length;v++)f+=o[v];let p=l.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function sv(i,e,t,n,s){let a=new WeakMap;function r(o){let h=s.render.frame,u=o.geometry,d=e.get(o,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),a.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,h))),o.isSkinnedMesh){let f=o.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function l(){a=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:l}}var av={[po]:"LINEAR_TONE_MAPPING",[mo]:"REINHARD_TONE_MAPPING",[go]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[vo]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[xo]:"CUSTOM_TONE_MAPPING"};function rv(i,e,t,n,s,a){let r=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new $t;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let u=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Je(h,u),f=new ga(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,C=[],R=!1,A=performance.now();this.setSize=function(b,x){r.setSize(b,x),l!==null&&l.setSize(b,x),c!==null&&c.setSize(b,x);for(let M=0;M<C.length;M++){let D=C[M];D.setSize&&D.setSize(b,x)}},this.setEffects=function(b){C=b,R=C.length>0&&C[0].isRenderPass===!0;let x=r.width,M=r.height;C.length>0&&l===null&&(l=new cn(x,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new cn(x,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(P=>P.needsDepthTexture===!0);D!==(r.depthTexture!==null)&&(D===!0&&o===null&&(o=new Ss(x,M),a===!0&&(o.format=ns,o.type=ya)),r.dispose(),r.depthTexture=D?o:null,r.resolveDepthBuffer=D,r.storeMultisampledDepthBuffer=D);for(let P=0;P<C.length;P++){let _=C[P];_.setSize&&_.setSize(x,M),D&&_.needsDepthTexture===!0&&_.setDepthTexture&&_.setDepthTexture(o)}},this.begin=function(b,x){if(m||b.toneMapping===ts&&C.length===0)return!1;if(y=x,x!==null){let M=x.width,D=x.height;(r.width!==M||r.height!==D)&&this.setSize(M,D)}return R===!1&&b.setRenderTarget(r),g=b.toneMapping,b.toneMapping=ts,!0},this.hasRenderPass=function(){return R},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),M=(x-A)/1e3;A=x;let D=r,P=l;for(let _=0;_<C.length;_++){let E=C[_];E.enabled!==!1&&(E.render(b,P,D,M),E.needsSwap!==!1&&(D=P,P=P===l?c:l))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,u.defines={},Rt.getTransfer(p)===Bt&&(u.defines.SRGB_TRANSFER="");let _=av[v];_&&(u.defines[_]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(y),b.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}var Bp=new Zn,Hp=new Ss(1,1),kp=new Qr(1),Gp=new Xr,Vp=new Gl,Wp=new Kr,vp=[],_p=[],yp=new Float32Array(16),Mp=new Float32Array(9),bp=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=vp[s];if(a===void 0&&(a=new Float32Array(s),vp[s]=a),e!==0){n.toArray(a,0);for(let r=1,l=0;r!==e;++r)l+=t,i[r].toArray(a,l)}return a}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eh(i,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),Sn(t,n)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),Sn(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(bn(t,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),Sn(t,n)}}function pv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function th(i){return i.version===0&&(i.compareFunction=Yu,i.needsUpdate=!0),i}function bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=th(Hp):a=Bp,t.setTexture2D(e||a,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vp,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=th(kp):a=Wp,t.setTextureCube(e||a,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gp,s)}function wv(i){switch(i){case 5126:return ov;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return _v;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Av(i,e){i.uniform1fv(this.addr,e)}function Rv(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Cv(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Pv(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Iv(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lv(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dv(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zv(i,e){i.uniform1iv(this.addr,e)}function Uv(i,e){i.uniform2iv(this.addr,e)}function Fv(i,e){i.uniform3iv(this.addr,e)}function Nv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function Bv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function kv(i,e){i.uniform4uiv(this.addr,e)}function Gv(i,e,t){let n=this.cache,s=e.length,a=eh(t,s);bn(n,a)||(i.uniform1iv(this.addr,a),Sn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=th(Hp):r=Bp;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||r,a[l])}function Vv(i,e,t){let n=this.cache,s=e.length,a=eh(t,s);bn(n,a)||(i.uniform1iv(this.addr,a),Sn(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Vp,a[r])}function Wv(i,e,t){let n=this.cache,s=e.length,a=eh(t,s);bn(n,a)||(i.uniform1iv(this.addr,a),Sn(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=th(kp):r=Wp;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||r,a[l])}function qv(i,e,t){let n=this.cache,s=e.length,a=eh(t,s);bn(n,a)||(i.uniform1iv(this.addr,a),Sn(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Gp,a[r])}function Xv(i){switch(i){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return zv;case 35667:case 35671:return Uv;case 35668:case 35672:return Fv;case 35669:case 35673:return Nv;case 5125:return Ov;case 36294:return Bv;case 36295:return Hv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return qv}}var sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}},ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let l=s[a];l.setValue(e,t[l.id],n)}}},td=/(\w+)(\])?(\[|\.)?/g;function Sp(i,e){i.seq.push(e),i.map[e.id]=e}function Yv(i,e,t){let n=i.name,s=n.length;for(td.lastIndex=0;;){let a=td.exec(n),r=td.lastIndex,l=a[1],c=a[2]==="]",o=a[3];if(c&&(l=l|0),o===void 0||o==="["&&r+2===s){Sp(t,o===void 0?new sd(l,i,e):new ad(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new rd(l),Sp(t,u)),t=u}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let l=e.getActiveUniform(t,r),c=e.getUniformLocation(t,l.name);Yv(l,c,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let l=t[a],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function Ep(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $v=37297,Zv=0;function jv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let l=r+1;n.push(`${l===e?">":" "} ${l}: ${t[r]}`)}return n.join(`
`)}var Tp=new gt;function Jv(i){Rt._getMatrix(Tp,Rt.workingColorSpace,i);let e=`mat3( ${Tp.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Vr:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let l=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+jv(i.getShaderSource(e),l)}else return a}function Kv(i,e){let t=Jv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qv={[po]:"Linear",[mo]:"Reinhard",[go]:"Cineon",[Rs]:"ACESFilmic",[vo]:"AgX",[_o]:"Neutral",[xo]:"Custom"};function e_(i,e){let t=Qv[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jc=new k;function t_(){Rt.getLuminanceCoefficients(jc);let i=jc.x.toFixed(4),e=jc.y.toFixed(4),t=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function i_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:l}}return t}function Po(i){return i!==""}function Ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(i){return i.replace(a_,r_)}function r_(i,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return od(t)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(i){return i.replace(o_,l_)}function l_(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Pp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var c_={[ws]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function h_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u_={[$s]:"ENVMAP_MODE_REFRACTION"};function d_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Wf]:"ENVMAP_BLENDING_ADD"};function p_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f_[i.combine]||"ENVMAP_BLENDING_NONE"}function m_(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,l=t.fragmentShader,c=h_(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=d_(t),u=p_(t),d=n_(t),f=i_(a),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),m.length>0&&(m+=`
`)):(v=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),m=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?wt.tonemapping_pars_fragment:"",t.toneMapping!==ts?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Kv("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),r=od(r),r=Ap(r,t),r=Rp(r,t),l=od(l),l=Ap(l,t),l=Rp(l,t),r=Cp(r),l=Cp(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+r,C=g+m+l,R=Ep(s,s.VERTEX_SHADER,y),A=Ep(s,s.FRAGMENT_SHADER,C);s.attachShader(p,R),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(P){if(i.debug.checkShaderErrors){let _=s.getProgramInfoLog(p)||"",E=s.getShaderInfoLog(R)||"",S=s.getShaderInfoLog(A)||"",z=_.trim(),F=E.trim(),V=S.trim(),L=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,R,A);else{let Z=wp(s,R,"vertex"),ee=wp(s,A,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+Z+`
`+ee)}else z!==""?ht("WebGLProgram: Program Info Log:",z):(F===""||V==="")&&(X=!1);X&&(P.diagnostics={runnable:L,programLog:z,vertexShader:{log:F,prefix:v},fragmentShader:{log:V,prefix:m}})}s.deleteShader(R),s.deleteShader(A),x=new dr(s,p),M=s_(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,$v)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=A,this}var g_=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cd(e),t.set(e,n)),n}},cd=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};function x_(i){return i===Zs||i===wo||i===Ao}function v_(i,e,t,n,s,a){let r=new Yr,l=new ld,c=new Set,o=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,D,P,_,E){let S=P.fog,z=_.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||F,V),X=d[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&ht("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let ee=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Se=ee!==void 0?ee.length:0,Re=0;z.morphAttributes.position!==void 0&&(Re=1),z.morphAttributes.normal!==void 0&&(Re=2),z.morphAttributes.color!==void 0&&(Re=3);let ot,oe,Pe,ve;if(X){let Le=ss[X];ot=Le.vertexShader,oe=Le.fragmentShader}else{ot=x.vertexShader,oe=x.fragmentShader;let Le=l.getVertexShaderStage(x),pt=l.getFragmentShaderStage(x);l.update(x,Le,pt),Pe=Le.id,ve=pt.id}let Ze=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),Qe=_.isInstancedMesh===!0,_t=_.isBatchedMesh===!0,qe=!!x.map,nt=!!x.matcap,At=!!L,le=At&&L.isPMREMTexture===!0,ae=!!x.aoMap,ye=!!x.lightMap,He=!!x.bumpMap&&x.wireframe===!1,Ae=!!x.normalMap,ft=!!x.displacementMap,xe=!!x.emissiveMap,rt=!!x.metalnessMap,xt=!!x.roughnessMap,Ct=x.anisotropy>0,W=x.clearcoat>0,Wt=x.diffuseRoughness>0,pe=x.dispersion>0,Pt=x.retroreflectivity>0,ce=x.iridescence>0,j=x.sheen>0,ke=x.transmission>0,Ye=Ct&&!!x.anisotropyMap,U=W&&!!x.clearcoatMap,w=W&&!!x.clearcoatNormalMap,K=W&&!!x.clearcoatRoughnessMap,re=Wt&&!!x.diffuseRoughnessMap,he=ce&&!!x.iridescenceMap,be=ce&&!!x.iridescenceThicknessMap,_e=j&&!!x.sheenColorMap,se=j&&!!x.sheenRoughnessMap,te=!!x.specularMap,Me=!!x.specularColorMap,Oe=!!x.specularIntensityMap,O=ke&&!!x.transmissionMap,ne=ke&&!!x.thicknessMap,de=!!x.gradientMap,Te=!!x.alphaMap,De=x.alphaTest>0,ze=!!x.alphaHash,at=!!x.extensions,fe=ts;x.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ne=le?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Xe={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:ot,fragmentShader:oe,defines:x.defines,customVertexShaderID:Pe,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:_t,batchingColor:_t&&_._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&_.instanceColor!==null,instancingMorph:Qe&&_.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:nt,envMap:At,envMapMode:At&&L.mapping,envMapPMREM:le,envMapMaxLod:le?Ne.length-1:null,envMapSize:le?Ne[0].width:null,aoMap:ae,lightMap:ye,bumpMap:He,normalMap:Ae,displacementMap:ft,emissiveMap:xe,normalMapObjectSpace:Ae&&x.normalMapType===Yf,normalMapTangentSpace:Ae&&x.normalMapType===Ro,packedNormalMap:Ae&&x.normalMapType===Ro&&x_(x.normalMap.format),metalnessMap:rt,roughnessMap:xt,anisotropy:Ct,anisotropyMap:Ye,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:w,clearcoatRoughnessMap:K,diffuseRoughness:Wt,diffuseRoughnessMap:re,dispersion:pe,retroreflection:Pt,iridescence:ce,iridescenceMap:he,iridescenceThicknessMap:be,sheen:j,sheenColorMap:_e,sheenRoughnessMap:se,specularMap:te,specularColorMap:Me,specularIntensityMap:Oe,transmission:ke,transmissionMap:O,thicknessMap:ne,gradientMap:de,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:De,alphaHash:ze,combine:x.combine,mapUv:qe&&f(x.map.channel),aoMapUv:ae&&f(x.aoMap.channel),lightMapUv:ye&&f(x.lightMap.channel),bumpMapUv:He&&f(x.bumpMap.channel),normalMapUv:Ae&&f(x.normalMap.channel),displacementMapUv:ft&&f(x.displacementMap.channel),emissiveMapUv:xe&&f(x.emissiveMap.channel),metalnessMapUv:rt&&f(x.metalnessMap.channel),roughnessMapUv:xt&&f(x.roughnessMap.channel),anisotropyMapUv:Ye&&f(x.anisotropyMap.channel),clearcoatMapUv:U&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:Me&&f(x.specularColorMap.channel),specularIntensityMapUv:Oe&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:ne&&f(x.thicknessMap.channel),alphaMapUv:Te&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ae||Ct),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!z.attributes.uv&&(qe||Te),fog:!!S,useFog:x.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&Ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(Le=>Le.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&Rt.getTransfer(x.map.colorSpace)===Bt,decodeVideoTextureEmissive:xe&&x.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(x.emissiveMap.colorSpace)===Bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function y(x){let M=d[x.type],D;if(M){let P=ss[M];D=Gi.clone(P.uniforms)}else D=x.uniforms;return D}function C(x,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new m_(i,M,x,s),o.push(D),h.set(M,D)),D}function R(x){if(--x.usedTimes===0){let M=o.indexOf(x);o[M]=o[o.length-1],o.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:o,dispose:b}}function __(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let l=i.get(r);return l===void 0&&(l={},i.set(r,l)),l}function n(r){i.delete(r)}function s(r,l,c){i.get(r)[l]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lp(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,p,v,m,g){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=r(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function c(d,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let C=l(d,f,p,v,m,g);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):t.push(C)}function o(d,f,p,v,m,g){let y=l(d,f,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||y_),n.length>1&&n.sort(f||Ip),s.length>1&&s.sort(f||Ip)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:c,unshift:o,finish:u,sort:h}}function M_(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Lp,i.set(n,[r])):s>=a.length?(r=new Lp,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function b_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new $e};break;case"SpotLight":t={position:new k,direction:new k,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function S_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E_=0;function T_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w_(i){let e=new b_,t=S_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,a=new Et,r=new Et;function l(o){let h=0,u=0,d=0,f=0,p=0,v=0,m=0,g=0,y=0,C=0,R=0,A=0,b=0,x=0,M=0,D=0;o.sort(T_);for(let _=0,E=o.length;_<E;_++){let S=o[_],z=S.color,F=S.intensity,V=S.distance,L=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===Zs?L=S.shadow.map.texture:L=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=z.r*F,u+=z.g*F,d+=z.b*F;else if(S.isSunLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Z=S.shadow,ee=t.get(S);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=L;let Se=Z.getViewportCount();for(let Re=0;Re<Se;Re++)n.sunShadowMatrix[v+Re]=Z.getMatrix(Re),n.sunShadowCascade[v+Re]=Z._cascadeData[Re];v+=Se,p++}n.sun[f]=X,f++}else if(S.isDirectionalLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Z=S.shadow,ee=t.get(S);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=S.shadow.matrix,A++}n.directional[m]=X,m++}else if(S.isSpotLight){let X=e.get(S);X.position.setFromMatrixPosition(S.matrixWorld),X.color.copy(z).multiplyScalar(F),X.distance=V,X.coneCos=Math.cos(S.angle),X.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),X.decay=S.decay,n.spot[y]=X;let Z=S.shadow;if(S.map&&(n.spotLightMap[M]=S.map,M++,Z.updateMatrices(S),S.castShadow&&D++),n.spotLightMatrix[y]=Z.matrix,S.castShadow){let ee=t.get(S);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=L,x++}y++}else if(S.isRectAreaLight){let X=e.get(S);X.color.copy(z).multiplyScalar(F),X.halfWidth.set(S.width*.5,0,0),X.halfHeight.set(0,S.height*.5,0),n.rectArea[C]=X,C++}else if(S.isPointLight){let X=e.get(S);if(X.color.copy(S.color).multiplyScalar(S.intensity),X.distance=S.distance,X.decay=S.decay,S.castShadow){let Z=S.shadow,ee=t.get(S);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,ee.shadowCameraNear=Z.camera.near,ee.shadowCameraFar=Z.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=S.shadow.matrix,b++}n.point[g]=X,g++}else if(S.isHemisphereLight){let X=e.get(S);X.skyColor.copy(S.color).multiplyScalar(F),X.groundColor.copy(S.groundColor).multiplyScalar(F),n.hemi[R]=X,R++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==C||P.hemiLength!==R||P.numSunShadows!==p||P.numDirectionalShadows!==A||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=C,n.point.length=g,n.hemi.length=R,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=y,P.rectAreaLength=C,P.hemiLength=R,P.numSunShadows=p,P.numDirectionalShadows=A,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=M,n.version=E_++)}function c(o,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,C=o.length;y<C;y++){let R=o[y];if(R.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(g),u++}else if(R.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(R.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(R.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(g),r.identity(),a.copy(R.matrixWorld),a.premultiply(g),r.extractRotation(a),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(R.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(g),f++}else if(R.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:n}}function Dp(i){let e=new w_(i),t=[],n=[],s=[];function a(u){h.camera=u,t.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function o(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:o,pushLight:r,pushShadow:l}}function A_(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),l;return r===void 0?(l=new Dp(i),e.set(s,[l])):a>=r.length?(l=new Dp(i),r.push(l)):l=r[a],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`,P_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],I_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],zp=new Et,Co=new k,nd=new k;function L_(i,e,t){let n=new Hs,s=new ue,a=new ue,r=new Lt,l=new jl,c=new Jl,o={},h=t.maxTextureSize,u={[Ys]:zn,[zn]:Ys,[nn]:nn},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new $t;p.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(b,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Ef&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),E=i.state;E.setBlending(As),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let S=g!==this.type;S&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(F=>F.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,F=b.length;z<F;z++){let V=b[z],L=V.shadow;if(L===void 0){ht("WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let X=L.getFrameExtents();s.multiply(X),a.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/X.x),s.x=a.x*X.x,L.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/X.y),s.y=a.y*X.y,L.mapSize.y=a.y));let Z=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=Z,L.map===null||S===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===cr){if(V.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new cn(s.x,s.y,{format:Zs,type:mn,minFilter:$n,magFilter:$n,generateMipmaps:!1}),L.map.texture.name=V.name+".shadowMap",L.map.depthTexture=new Ss(s.x,s.y,Kn),L.map.depthTexture.name=V.name+".shadowMapDepth",L.map.depthTexture.format=Ji,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=ln,L.map.depthTexture.magFilter=ln}else V.isPointLight?(L.map=new Io(s.x),L.map.depthTexture=new Qr(s.x,ki)):(L.map=new cn(s.x,s.y),L.map.depthTexture=new Ss(s.x,s.y,ki)),L.map.depthTexture.name=V.name+".shadowMap",L.map.depthTexture.format=Ji,this.type===ws?(L.map.depthTexture.compareFunction=Z?Xu:qu,L.map.depthTexture.minFilter=$n,L.map.depthTexture.magFilter=$n):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=ln,L.map.depthTexture.magFilter=ln);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let ee=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();V.isPointLight!==!0&&L.updateMatrices(V,M);let Se=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let Re=0;Re<ee;Re++){let ot=L.getCamera(Re);if(V.isPointLight){let oe=L.camera,Pe=L.matrix,ve=V.distance||oe.far;ve!==oe.far&&(oe.far=ve,oe.updateProjectionMatrix()),Co.setFromMatrixPosition(V.matrixWorld),oe.position.copy(Co),nd.copy(oe.position),nd.add(P_[Re]),oe.up.copy(I_[Re]),oe.lookAt(nd),oe.updateMatrixWorld(),Pe.makeTranslation(-Co.x,-Co.y,-Co.z),zp.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),L._frustum.setFromProjectionMatrix(zp,oe.coordinateSystem,oe.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(L.map),i.clear());let oe=L.getViewport(Re);r.set(a.x*oe.x,a.y*oe.y,a.x*oe.z,a.y*oe.w),E.viewport(r)}n=L.getFrustum(Re),R(x,M,ot,V,Se,this.type)}L.isPointLightShadow!==!0&&this.type===cr&&y(L,M),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,_)};function y(b,x){let M=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new cn(s.x,s.y,{format:Zs,type:mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,M,f,v,null)}function C(b,x,M,D){let P=null,_=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(_!==void 0)P=_;else if(P=M.isPointLight===!0?c:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let E=P.uuid,S=x.uuid,z=o[E];z===void 0&&(z={},o[E]=z);let F=z[S];F===void 0&&(F=P.clone(),z[S]=F,x.addEventListener("dispose",A)),P=F}if(P.visible=x.visible,P.wireframe=x.wireframe,D===cr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let E=i.properties.get(P);E.light=M}return P}function R(b,x,M,D,P,_){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===cr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let z=e.update(b),F=b.material;if(Array.isArray(F)){let V=z.groups;for(let L=0,X=V.length;L<X;L++){let Z=V[L],ee=F[Z.materialIndex];if(ee&&ee.visible){let Se=C(b,ee,D,_);b.onBeforeShadow(i,b,x,M,z,Se,Z),i.renderBufferDirect(M,null,z,Se,b,Z),b.onAfterShadow(i,b,x,M,z,Se,Z)}}}else if(F.visible){let V=C(b,F,D,_);b.onBeforeShadow(i,b,x,M,z,V,null),i.renderBufferDirect(M,null,z,V,b,null),b.onAfterShadow(i,b,x,M,z,V,null)}}let S=b.children;for(let z=0,F=S.length;z<F;z++)R(S[z],x,M,D,P,_)}function A(b){b.target.removeEventListener("dispose",A);for(let M in o){let D=o[M],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function D_(i,e){function t(){let O=!1,ne=new Lt,de=null,Te=new Lt(0,0,0,0);return{setMask:function(De){de!==De&&!O&&(i.colorMask(De,De,De,De),de=De)},setLocked:function(De){O=De},setClear:function(De,ze,at,fe,Ne){Ne===!0&&(De*=fe,ze*=fe,at*=fe),ne.set(De,ze,at,fe),Te.equals(ne)===!1&&(i.clearColor(De,ze,at,fe),Te.copy(ne))},reset:function(){O=!1,de=null,Te.set(-1,0,0,0)}}}function n(){let O=!1,ne=!1,de=null,Te=null,De=null;return{setReversed:function(ze){if(ne!==ze){let at=e.get("EXT_clip_control");ze?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ne=ze;let fe=De;De=null,this.setClear(fe)}},getReversed:function(){return ne},setTest:function(ze){ze?Ce(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(ze){de!==ze&&!O&&(i.depthMask(ze),de=ze)},setFunc:function(ze){if(ne&&(ze=ip[ze]),Te!==ze){switch(ze){case Il:i.depthFunc(i.NEVER);break;case Ll:i.depthFunc(i.ALWAYS);break;case Dl:i.depthFunc(i.LESS);break;case Va:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case Ul:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=ze}},setLocked:function(ze){O=ze},setClear:function(ze){De!==ze&&(De=ze,ne&&(ze=1-ze),i.clearDepth(ze))},reset:function(){O=!1,de=null,Te=null,De=null,ne=!1}}}function s(){let O=!1,ne=null,de=null,Te=null,De=null,ze=null,at=null,fe=null,Ne=null;return{setTest:function(Xe){O||(Xe?Ce(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(Xe){ne!==Xe&&!O&&(i.stencilMask(Xe),ne=Xe)},setFunc:function(Xe,Le,pt){(de!==Xe||Te!==Le||De!==pt)&&(i.stencilFunc(Xe,Le,pt),de=Xe,Te=Le,De=pt)},setOp:function(Xe,Le,pt){(ze!==Xe||at!==Le||fe!==pt)&&(i.stencilOp(Xe,Le,pt),ze=Xe,at=Le,fe=pt)},setLocked:function(Xe){O=Xe},setClear:function(Xe){Ne!==Xe&&(i.clearStencil(Xe),Ne=Xe)},reset:function(){O=!1,ne=null,de=null,Te=null,De=null,ze=null,at=null,fe=null,Ne=null}}}let a=new t,r=new n,l=new s,c={},o=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,C=null,R=null,A=null,b=null,x=null,M=new $e(0,0,0),D=0,P=!1,_=null,E=null,S=null,z=null,F=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,X=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Z)[1]),L=X>=1):Z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),L=X>=2);let ee=null,Se={},Re=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),oe=new Lt().fromArray(Re),Pe=new Lt().fromArray(ot);function ve(O,ne,de,Te){let De=new Uint8Array(4),ze=i.createTexture();i.bindTexture(O,ze),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<de;at++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(ne+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return ze}let Ze={};Ze[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),l.setClear(0),Ce(i.DEPTH_TEST),r.setFunc(Va),Ae(!1),ft(Pu),Ce(i.CULL_FACE),ye(As);function Ce(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Qe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function _t(O,ne){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[O]===ne?!1:(i.bindFramebuffer(O,ne),d[O]=ne,!0)}function qe(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function nt(O,ne){let de=p,Te=!1;if(O){de=f.get(ne),de===void 0&&(de=[],f.set(ne,de));let De=O.textures;if(de.length!==De.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ze=0,at=De.length;ze<at;ze++)de[ze]=i.COLOR_ATTACHMENT0+ze;de.length=De.length,Te=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Te=!0);Te&&i.drawBuffers(de)}function At(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let le={[va]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};le[Rf]=i.MIN,le[Cf]=i.MAX;let ae={[Pf]:i.ZERO,[If]:i.ONE,[Lf]:i.SRC_COLOR,[Du]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Ff]:i.DST_COLOR,[zf]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[zu]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Uf]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(O,ne,de,Te,De,ze,at,fe,Ne,Xe){if(O===As){m===!0&&(Qe(i.BLEND),m=!1);return}if(m===!1&&(Ce(i.BLEND),m=!0),O!==Tf){if(O!==g||Xe!==P){if((y!==va||A!==va)&&(i.blendEquation(i.FUNC_ADD),y=va,A=va),Xe)switch(O){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",O);break}else switch(O){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Iu:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",O);break}C=null,R=null,b=null,x=null,M.set(0,0,0),D=0,g=O,P=Xe}return}De=De||ne,ze=ze||de,at=at||Te,(ne!==y||De!==A)&&(i.blendEquationSeparate(le[ne],le[De]),y=ne,A=De),(de!==C||Te!==R||ze!==b||at!==x)&&(i.blendFuncSeparate(ae[de],ae[Te],ae[ze],ae[at]),C=de,R=Te,b=ze,x=at),(fe.equals(M)===!1||Ne!==D)&&(i.blendColor(fe.r,fe.g,fe.b,Ne),M.copy(fe),D=Ne),g=O,P=!1}function He(O,ne){O.side===nn?Qe(i.CULL_FACE):Ce(i.CULL_FACE);let de=O.side===zn;ne&&(de=!de),Ae(de),O.blending===hr&&O.transparent===!1?ye(As):ye(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);let Te=O.stencilWrite;l.setTest(Te),Te&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),rt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function ft(O){O!==bf?(Ce(i.CULL_FACE),O!==E&&(O===Pu?i.cullFace(i.BACK):O===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),E=O}function xe(O){O!==S&&(L&&i.lineWidth(O),S=O)}function rt(O,ne,de){O?(Ce(i.POLYGON_OFFSET_FILL),(z!==ne||F!==de)&&(z=ne,F=de,r.getReversed()&&(ne=-ne,de=-de),i.polygonOffset(ne,de))):Qe(i.POLYGON_OFFSET_FILL)}function xt(O){O?Ce(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function Ct(O){O===void 0&&(O=i.TEXTURE0+V-1),ee!==O&&(i.activeTexture(O),ee=O)}function W(O,ne,de){de===void 0&&(ee===null?de=i.TEXTURE0+V-1:de=ee);let Te=Se[de];Te===void 0&&(Te={type:void 0,texture:void 0},Se[de]=Te),(Te.type!==O||Te.texture!==ne)&&(ee!==de&&(i.activeTexture(de),ee=de),i.bindTexture(O,ne||Ze[O]),Te.type=O,Te.texture=ne)}function Wt(){let O=Se[ee];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function ce(){try{i.texSubImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function j(){try{i.texSubImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function U(){try{i.texStorage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function K(){try{i.texImage2D(...arguments)}catch(O){dt("WebGLState:",O)}}function re(){try{i.texImage3D(...arguments)}catch(O){dt("WebGLState:",O)}}function he(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function be(O,ne){u[O]!==ne&&(i.pixelStorei(O,ne),u[O]=ne)}function _e(O){oe.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),oe.copy(O))}function se(O){Pe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Pe.copy(O))}function te(O,ne){let de=o.get(ne);de===void 0&&(de=new WeakMap,o.set(ne,de));let Te=de.get(O);Te===void 0&&(Te=i.getUniformBlockIndex(ne,O.name),i.uniformBlockBinding(ne,Te,Te),de.set(O,Te))}function Me(O,ne,de){let De=o.get(ne).get(O);c[De]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,de),c[De]=de)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,Se={},d={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,C=null,R=null,A=null,b=null,x=null,M=new $e(0,0,0),D=0,P=!1,_=null,E=null,S=null,z=null,F=null,oe.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),l.reset()}return{buffers:{color:a,depth:r,stencil:l},enable:Ce,disable:Qe,bindFramebuffer:_t,getBoundFramebuffer:qe,drawBuffers:nt,useProgram:At,setBlending:ye,setMaterial:He,setFlipSided:Ae,setCullFace:ft,setLineWidth:xe,setPolygonOffset:rt,setScissorTest:xt,activeTexture:Ct,bindTexture:W,unbindTexture:Wt,compressedTexImage2D:pe,compressedTexImage3D:Pt,texImage2D:K,texImage3D:re,pixelStorei:be,getParameter:he,updateUBOMapping:te,uniformBlockBinding:Me,texStorage2D:U,texStorage3D:w,texSubImage2D:ce,texSubImage3D:j,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ye,scissor:_e,viewport:se,reset:Oe}}function z_(i,e,t,n,s,a,r){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new ue,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,w){return m?new OffscreenCanvas(U,w):Wr("canvas")}function y(U,w,K){let re=1,he=Ye(U);if((he.width>K||he.height>K)&&(re=K/Math.max(he.width,he.height)),re<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let be=Math.floor(re*he.width),_e=Math.floor(re*he.height);d===void 0&&(d=g(be,_e));let se=w?g(be,_e):d;return se.width=be,se.height=_e,se.getContext("2d").drawImage(U,0,0,be,_e),ht("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+be+"x"+_e+")."),se}else return"data"in U&&ht("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),U;return U}function C(U){return U.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function R(U){i.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,w,K,re,he,be=!1){if(U!==null){if(i[U]!==void 0)return i[U];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let _e;re&&(_e=e.get("EXT_texture_norm16"),_e||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===i.RED&&(K===i.FLOAT&&(se=i.R32F),K===i.HALF_FLOAT&&(se=i.R16F),K===i.UNSIGNED_BYTE&&(se=i.R8),K===i.UNSIGNED_SHORT&&_e&&(se=_e.R16_EXT),K===i.SHORT&&_e&&(se=_e.R16_SNORM_EXT)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.R8UI),K===i.UNSIGNED_SHORT&&(se=i.R16UI),K===i.UNSIGNED_INT&&(se=i.R32UI),K===i.BYTE&&(se=i.R8I),K===i.SHORT&&(se=i.R16I),K===i.INT&&(se=i.R32I)),w===i.RG&&(K===i.FLOAT&&(se=i.RG32F),K===i.HALF_FLOAT&&(se=i.RG16F),K===i.UNSIGNED_BYTE&&(se=i.RG8),K===i.UNSIGNED_SHORT&&_e&&(se=_e.RG16_EXT),K===i.SHORT&&_e&&(se=_e.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RG8UI),K===i.UNSIGNED_SHORT&&(se=i.RG16UI),K===i.UNSIGNED_INT&&(se=i.RG32UI),K===i.BYTE&&(se=i.RG8I),K===i.SHORT&&(se=i.RG16I),K===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RGB8UI),K===i.UNSIGNED_SHORT&&(se=i.RGB16UI),K===i.UNSIGNED_INT&&(se=i.RGB32UI),K===i.BYTE&&(se=i.RGB8I),K===i.SHORT&&(se=i.RGB16I),K===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),K===i.UNSIGNED_INT&&(se=i.RGBA32UI),K===i.BYTE&&(se=i.RGBA8I),K===i.SHORT&&(se=i.RGBA16I),K===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(K===i.UNSIGNED_SHORT&&_e&&(se=_e.RGB16_EXT),K===i.SHORT&&_e&&(se=_e.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){let te=be?Vr:Rt.getTransfer(he);K===i.FLOAT&&(se=i.RGBA32F),K===i.HALF_FLOAT&&(se=i.RGBA16F),K===i.UNSIGNED_BYTE&&(se=te===Bt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&_e&&(se=_e.RGBA16_EXT),K===i.SHORT&&_e&&(se=_e.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(U,w){let K;return U?w===null||w===ki||w===ya?K=i.DEPTH24_STENCIL8:w===Kn?K=i.DEPTH32F_STENCIL8:w===ur&&(K=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===ya?K=i.DEPTH_COMPONENT24:w===Kn?K=i.DEPTH_COMPONENT32F:w===ur&&(K=i.DEPTH_COMPONENT16),K}function M(U,w){return C(U)===!0||U.isFramebufferTexture&&U.minFilter!==ln&&U.minFilter!==$n?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function D(U){let w=new WeakRef(U);n.get(U).__ref=w,p.add(w),v.register(U,w,w)}function P(U){let w=n.get(U).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function _(U){S(U.target)}function E(U){z(U.target)}function S(U){U.removeEventListener("dispose",_),P(U),V(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function z(U){U.removeEventListener("dispose",E),P(U),X(U)}function F(){for(let U of p){let w=U.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):S(w))}p.clear(),u.clear()}function V(U){let w=n.get(U);if(w.__webglInit===void 0)return;let K=U.source,re=f.get(K);if(re){let he=re[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&L(U),Object.keys(re).length===0&&f.delete(K)}n.remove(U)}function L(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let K=U.source,re=f.get(K);delete re[w.__cacheKey],r.memory.textures--}function X(U){let w=n.get(U);w.__depthDisposeCallback&&w.__depthDisposeCallback();let K=U.depthTexture;if(K&&K.renderTarget===U&&S(K),U.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let be=0;be<w.__webglFramebuffer[he].length;be++)i.deleteFramebuffer(w.__webglFramebuffer[he][be]);else i.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)i.deleteFramebuffer(w.__webglFramebuffer[he]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let re=U.textures;for(let he=0,be=re.length;he<be;he++){let _e=n.get(re[he]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),r.memory.textures--),n.remove(re[he])}n.remove(U)}let Z=0;function ee(){Z=0}function Se(){return Z}function Re(U){Z=U}function ot(){let U=Z;return U>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,U}function oe(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.mipmapsAutoUpdate),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function Pe(U,w){let K=n.get(U);if(U.isVideoTexture&&j(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&K.__version!==U.version){let re=U.image;if(re===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(K,U,w);return}}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function ve(U,w){let K=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){ye(K,U,w);return}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function Ze(U,w){let K=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){ye(K,U,w);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function Ce(U,w){let K=n.get(U);if(U.version>0&&K.__version!==U.version){He(K,U,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}let Qe={[Wa]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},_t={[ln]:i.NEAREST,[hc]:i.NEAREST_MIPMAP_NEAREST,[Nu]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[qf]:i.LINEAR_MIPMAP_NEAREST,[_a]:i.LINEAR_MIPMAP_LINEAR},qe={[Zf]:i.NEVER,[Yu]:i.ALWAYS,[jf]:i.LESS,[qu]:i.LEQUAL,[Jf]:i.EQUAL,[Xu]:i.GEQUAL,[Kf]:i.GREATER,[Qf]:i.NOTEQUAL};function nt(U,w){let K=w.magFilter,re=w.minFilter;if(w.type===Kn&&w.format!==Ji&&w.format!==ns&&e.has("OES_texture_float_linear")===!1&&((K!==ln||re!==ln&&re!==hc)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=ln,re=re!==ln&&re!==$n&&w.mipmaps.length>0?hc:ln),i.texParameteri(U,i.TEXTURE_WRAP_S,Qe[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Qe[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Qe[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,_t[K]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,_t[re]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,qe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ln||w.minFilter!==Nu&&w.minFilter!==_a||w.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function At(U,w){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",_),D(w));let re=w.source,he=f.get(re);he===void 0&&(he={},f.set(re,he));let be=oe(w);if(be!==U.__cacheKey){he[be]===void 0&&(he[be]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),he[be].usedTimes++;let _e=he[U.__cacheKey];_e!==void 0&&(he[U.__cacheKey].usedTimes--,_e.usedTimes===0&&L(w)),U.__cacheKey=be,U.__webglTexture=he[be].texture}return K}function le(U,w,K){return Math.floor(Math.floor(U/K)/w)}function ae(U,w,K,re){let be=U.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,K,re,w.data);else{be.sort((Oe,O)=>Oe.start-O.start);let _e=0;for(let Oe=1;Oe<be.length;Oe++){let O=be[_e],ne=be[Oe],de=O.start+O.count,Te=le(ne.start,w.width,4),De=le(O.start,w.width,4);ne.start<=de+1&&Te===De&&le(ne.start+ne.count-1,w.width,4)===Te?O.count=Math.max(O.count,ne.start+ne.count-O.start):(++_e,be[_e]=ne)}be.length=_e+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Oe=0,O=be.length;Oe<O;Oe++){let ne=be[Oe],de=Math.floor(ne.start/4),Te=Math.ceil(ne.count/4),De=de%w.width,ze=Math.floor(de/w.width),at=Te,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,De,ze,at,fe,K,re,w.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function ye(U,w,K){let re=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=i.TEXTURE_3D);let he=At(U,w),be=w.source;t.bindTexture(re,U.__webglTexture,i.TEXTURE0+K);let _e=n.get(be);if(be.version!==_e.__version||he===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=Rt.getPrimaries(Rt.workingColorSpace),Ne=w.colorSpace===Ps?null:Rt.getPrimaries(w.colorSpace),Xe=w.colorSpace===Ps||fe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let te=y(w.image,!1,s.maxTextureSize);te=ke(w,te);let Me=a.convert(w.format,w.colorSpace),Oe=a.convert(w.type),O=b(w.internalFormat,Me,Oe,w.normalized,w.colorSpace,w.isVideoTexture);nt(re,w);let ne,de=w.mipmaps,Te=w.isVideoTexture!==!0,De=_e.__version===void 0||he===!0,ze=be.dataReady,at=M(w,te);if(w.isDepthTexture)O=x(w.format===ns,w.type),De&&(Te?t.texStorage2D(i.TEXTURE_2D,1,O,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,O,te.width,te.height,0,Me,Oe,null));else if(w.isDataTexture)if(de.length>0){Te&&De&&t.texStorage2D(i.TEXTURE_2D,at,O,de[0].width,de[0].height);for(let fe=0,Ne=de.length;fe<Ne;fe++)ne=de[fe],Te?ze&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,Me,Oe,ne.data):t.texImage2D(i.TEXTURE_2D,fe,O,ne.width,ne.height,0,Me,Oe,ne.data);w.generateMipmaps=!1}else Te?(De&&t.texStorage2D(i.TEXTURE_2D,at,O,te.width,te.height),ze&&ae(w,te,Me,Oe)):t.texImage2D(i.TEXTURE_2D,0,O,te.width,te.height,0,Me,Oe,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Te&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,O,de[0].width,de[0].height,te.depth);for(let fe=0,Ne=de.length;fe<Ne;fe++)if(ne=de[fe],w.format!==wi)if(Me!==null)if(Te){if(ze)if(w.layerUpdates.size>0){let Xe=ed(ne.width,ne.height,w.format,w.type);for(let Le of w.layerUpdates){let pt=ne.data.subarray(Le*Xe/ne.data.BYTES_PER_ELEMENT,(Le+1)*Xe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Le,ne.width,ne.height,1,Me,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,te.depth,Me,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,O,ne.width,ne.height,te.depth,0,ne.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,te.depth,Me,Oe,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,O,ne.width,ne.height,te.depth,0,Me,Oe,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Te&&De&&t.texStorage2D(i.TEXTURE_2D,at,O,de[0].width,de[0].height);for(let fe=0,Ne=de.length;fe<Ne;fe++)ne=de[fe],w.format!==wi?Me!==null?Te?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,Me,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,O,ne.width,ne.height,0,ne.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?ze&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,Me,Oe,ne.data):t.texImage2D(i.TEXTURE_2D,fe,O,ne.width,ne.height,0,Me,Oe,ne.data)}else if(w.isDataArrayTexture)if(Te){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,O,te.width,te.height,te.depth),ze)if(w.layerUpdates.size>0){let fe=ed(te.width,te.height,w.format,w.type);for(let Ne of w.layerUpdates){let Xe=te.data.subarray(Ne*fe/te.data.BYTES_PER_ELEMENT,(Ne+1)*fe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,te.width,te.height,1,Me,Oe,Xe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Me,Oe,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,te.width,te.height,te.depth,0,Me,Oe,te.data);else if(w.isData3DTexture)Te?(De&&t.texStorage3D(i.TEXTURE_3D,at,O,te.width,te.height,te.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Me,Oe,te.data)):t.texImage3D(i.TEXTURE_3D,0,O,te.width,te.height,te.depth,0,Me,Oe,te.data);else if(w.isFramebufferTexture){if(De)if(Te)t.texStorage2D(i.TEXTURE_2D,at,O,te.width,te.height);else{let fe=te.width,Ne=te.height;for(let Xe=0;Xe<at;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,O,fe,Ne,0,Me,Oe,null),fe>>=1,Ne>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==fe){fe.appendChild(te),u.add(w),fe.onpaint=pt=>{let Ft=pt.changedElements;for(let Tn of u)Ft.includes(Tn.image)&&(Tn.needsUpdate=!0)},fe.requestPaint();return}let Ne;try{Ne=fe.getElementImageDefaultSize(te)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;fe.requestPaint();return}let Xe=Math.ceil(Ne.width),Le=Math.ceil(Ne.height);if(Xe===0||Le===0)return;(De||U.__width!==Xe||U.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Xe,U.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Xe,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(Te&&De){let fe=Ye(de[0]);t.texStorage2D(i.TEXTURE_2D,at,O,fe.width,fe.height)}for(let fe=0,Ne=de.length;fe<Ne;fe++)ne=de[fe],Te?ze&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Me,Oe,ne):t.texImage2D(i.TEXTURE_2D,fe,O,Me,Oe,ne);w.generateMipmaps=!1}else if(Te){if(De){let fe=Ye(te);t.texStorage2D(i.TEXTURE_2D,at,O,fe.width,fe.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Oe,te)}else t.texImage2D(i.TEXTURE_2D,0,O,Me,Oe,te);C(w)&&w.mipmapsAutoUpdate===!0&&R(re),_e.__version=be.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function He(U,w,K){if(w.image.length!==6)return;let re=At(U,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+K);let be=n.get(he);if(he.version!==be.__version||re===!0){t.activeTexture(i.TEXTURE0+K);let _e=Rt.getPrimaries(Rt.workingColorSpace),se=w.colorSpace===Ps?null:Rt.getPrimaries(w.colorSpace),te=w.colorSpace===Ps||_e===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,Oe=w.image[0]&&w.image[0].isDataTexture,O=[];for(let Le=0;Le<6;Le++)!Me&&!Oe?O[Le]=y(w.image[Le],!0,s.maxCubemapSize):O[Le]=Oe?w.image[Le].image:w.image[Le],O[Le]=ke(w,O[Le]);let ne=O[0],de=a.convert(w.format,w.colorSpace),Te=a.convert(w.type),De=b(w.internalFormat,de,Te,w.normalized,w.colorSpace),ze=w.isVideoTexture!==!0,at=be.__version===void 0||re===!0,fe=he.dataReady,Ne=M(w,ne);nt(i.TEXTURE_CUBE_MAP,w);let Xe;if(w.isDepthTexture){if(De=x(w.format===ns,w.type),at)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,ne.width,ne.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,De,ne.width,ne.height,0,de,Te,null)}else if(Me){ze&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,De,ne.width,ne.height);for(let Le=0;Le<6;Le++){Xe=O[Le].mipmaps;for(let pt=0;pt<Xe.length;pt++){let Ft=Xe[pt];w.format!==wi?de!==null?ze?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt,0,0,Ft.width,Ft.height,de,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt,De,Ft.width,Ft.height,0,Ft.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt,0,0,Ft.width,Ft.height,de,Te,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt,De,Ft.width,Ft.height,0,de,Te,Ft.data)}}}else{if(Xe=w.mipmaps,ze&&at){Xe.length>0&&Ne++;let Le=Ye(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,De,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Oe){ze?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,O[Le].width,O[Le].height,de,Te,O[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,De,O[Le].width,O[Le].height,0,de,Te,O[Le].data);for(let pt=0;pt<Xe.length;pt++){let Tn=Xe[pt].image[Le].image;ze?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt+1,0,0,Tn.width,Tn.height,de,Te,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt+1,De,Tn.width,Tn.height,0,de,Te,Tn.data)}}else{ze?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,de,Te,O[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,De,de,Te,O[Le]);for(let pt=0;pt<Xe.length;pt++){let Ft=Xe[pt];ze?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt+1,0,0,de,Te,Ft.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,pt+1,De,de,Te,Ft.image[Le])}}}C(w)&&w.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),be.__version=he.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function Ae(U,w,K,re,he,be){let _e=a.convert(K.format,K.colorSpace),se=a.convert(K.type),te=b(K.internalFormat,_e,se,K.normalized,K.colorSpace),Me=n.get(w),Oe=n.get(K);if(Oe.__renderTarget=w,!Me.__hasExternalTextures){let O=Math.max(1,w.width>>be),ne=Math.max(1,w.height>>be);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,be,te,O,ne,w.depth,0,_e,se,null):t.texImage2D(he,be,te,O,ne,0,_e,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ce(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,he,Oe.__webglTexture,0,Pt(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,he,Oe.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(U,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let re=w.depthTexture,he=re&&re.isDepthTexture?re.type:null,be=x(w.stencilBuffer,he),_e=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(w),be,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(w),be,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,be,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,U)}else{let re=w.textures;for(let he=0;he<re.length;he++){let be=re[he],_e=a.convert(be.format,be.colorSpace),se=a.convert(be.type),te=b(be.internalFormat,_e,se,be.normalized,be.colorSpace);ce(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(w),te,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(U,w,K){let re=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(w.depthTexture);he.__renderTarget=w;let be=re?w.depthTexture.image[0]:w.depthTexture.image;(!he.__webglTexture||be.width!==w.width||be.height!==w.height)&&(be.width=w.width,be.height=w.height,w.depthTexture.needsUpdate=!0),re?Ce(w.depthTexture,0):Pe(w.depthTexture,0);let _e=he.__webglTexture,se=Pt(w),te=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Me=w.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ji)ce(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,te,_e,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Me,te,_e,0);else if(w.depthTexture.format===ns)ce(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,te,_e,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Me,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(U){let w=n.get(U),K=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let re=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){let he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",he)};re.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=re}if(U.depthTexture&&!w.__autoAllocateDepthBuffer)if(K)for(let re=0;re<6;re++)xe(w.__webglFramebuffer[re],U,re);else U.texture.mipmaps.length>0?xe(w.__webglFramebuffer[0],U,0):xe(w.__webglFramebuffer,U,0);else if(K){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=i.createRenderbuffer(),ft(w.__webglDepthbuffer[re],U,!1);else{let he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,be)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ft(w.__webglDepthbuffer,U,!1);else{let he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(U,w,K){let re=n.get(U);w!==void 0&&Ae(re.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&rt(U)}function Ct(U){let w=U.texture,K=n.get(U),re=n.get(w);U.addEventListener("dispose",E),D(U);let he=U.textures,be=U.isWebGLCubeRenderTarget===!0,_e=he.length>1;if(_e||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=w.version,r.memory.textures++),be){K.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){K.__webglFramebuffer[se]=[];for(let te=0;te<w.mipmaps.length;te++)K.__webglFramebuffer[se][te]=i.createFramebuffer()}else K.__webglFramebuffer[se]=i.createFramebuffer()}else{if(w.mipmaps.length>0){K.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)K.__webglFramebuffer[se]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(_e)for(let se=0,te=he.length;se<te;se++){let Me=n.get(he[se]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),r.memory.textures++)}if(U.samples>0&&ce(U)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let se=0;se<he.length;se++){let te=he[se];K.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[se]);let Me=a.convert(te.format,te.colorSpace),Oe=a.convert(te.type),O=b(te.internalFormat,Me,Oe,te.normalized,te.colorSpace,U.isXRRenderTarget===!0),ne=Pt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,O,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,K.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(K.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),nt(i.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Ae(K.__webglFramebuffer[se][te],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,te);else Ae(K.__webglFramebuffer[se],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);C(w)?R(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let se=0,te=he.length;se<te;se++){let Me=he[se],Oe=n.get(Me),O=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(O=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Oe.__webglTexture),nt(O,Me),Ae(K.__webglFramebuffer,U,Me,i.COLOR_ATTACHMENT0+se,O,0),C(Me)&&R(O)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(se=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,re.__webglTexture),nt(se,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)Ae(K.__webglFramebuffer[te],U,w,i.COLOR_ATTACHMENT0,se,te);else Ae(K.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,se,0);C(w)?R(se):w.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&rt(U)}function W(U){let w=U.textures;for(let K=0,re=w.length;K<re;K++){let he=w[K];if(C(he)&&he.mipmapsAutoUpdate===!0){let be=A(U),_e=n.get(he).__webglTexture;t.bindTexture(be,_e),R(be),t.unbindTexture()}}}let Wt=[];function pe(U){if(U.samples>0){if(ce(U)===!1){let w=U.textures,K=U.width,re=U.height,he=i.COLOR_BUFFER_BIT,be=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(U),se=w.length>1;if(se)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);let Oe=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,K,re,0,0,K,re,he,i.NEAREST),c===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+Me),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Wt.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);let Oe=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Pt(U){return Math.min(s.maxSamples,U.samples)}function ce(U){let w=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function j(U){let w=r.render.frame;h.get(U)!==w&&(h.set(U,w),U.update())}function ke(U,w){let K=U.colorSpace,re=U.format,he=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==Gr&&K!==Ps&&(Rt.getTransfer(K)===Bt?(re!==wi||he!==ri)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",K)),w}function Ye(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(o.width=U.naturalWidth||U.width,o.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(o.width=U.displayWidth,o.height=U.displayHeight):(o.width=U.width,o.height=U.height),o}this.allocateTextureUnit=ot,this.resetTextureUnits=ee,this.getTextureUnits=Se,this.setTextureUnits=Re,this.setTexture2D=Pe,this.setTexture2DArray=ve,this.setTexture3D=Ze,this.setTextureCube=Ce,this.rebindTextures=xt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ce,this.dispose=F}function U_(i,e){function t(n,s=Ps){let a,r=Rt.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ou)return i.BYTE;if(n===Bu)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===wi)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Wu)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===Zs)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===bo||n===So||n===Eo||n===To)if(r===Bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===bo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===bo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===vc||n===_c||n===yc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===xc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===bc||n===Sc||n===Ec||n===Tc||n===wo||n===wc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Mc||n===bc)return r===Bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Sc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return a.COMPRESSED_R11_EAC;if(n===Tc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return a.COMPRESSED_RG11_EAC;if(n===wc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===zc||n===Uc||n===Fc||n===Nc||n===Oc||n===Bc||n===Hc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ac)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ic)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return r===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Gc||n===Vc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===kc)return r===Bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wc||n===qc||n===Ao||n===Xc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Wc)return a.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ya?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:F_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Ki{constructor(e,t){super();let n=this,s=null,a=1,r=null,l="local-floor",c=1,o=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new hd,g={},y=t.getContextAttributes(),C=null,R=null,A=[],b=[],x=new ue,M=null,D=null,P=new Rn;P.viewport=new Lt;let _=new Rn;_.viewport=new Lt;let E=[P,_],S=new lc,z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Pe=A[oe];return Pe===void 0&&(Pe=new Za,A[oe]=Pe),Pe.getTargetRaySpace()},this.getControllerGrip=function(oe){let Pe=A[oe];return Pe===void 0&&(Pe=new Za,A[oe]=Pe),Pe.getGripSpace()},this.getHand=function(oe){let Pe=A[oe];return Pe===void 0&&(Pe=new Za,A[oe]=Pe),Pe.getHandSpace()};function V(oe){let Pe=b.indexOf(oe.inputSource);if(Pe===-1)return;let ve=A[Pe];ve!==void 0&&(ve.update(oe.inputSource,oe.frame,o||r),ve.dispatchEvent({type:oe.type,data:oe.inputSource}))}function L(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",X);for(let oe=0;oe<A.length;oe++){let Pe=b[oe];Pe!==null&&(b[oe]=null,A[oe].disconnect(Pe))}z=null,F=null,m.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(C),f=null,d=null,u=null,s=null,R=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),D!==null){let oe=D.camera;oe.fov=D.fov,oe.zoom=D.zoom,oe.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){a=oe,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){l=oe,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||r},this.setReferenceSpace=function(oe){o=oe},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",L),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ze=null,Ce=null;y.depth&&(Ce=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?ns:Ji,Ze=y.stencil?ya:ki);let Qe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),R=new cn(d.textureWidth,d.textureHeight,{format:wi,type:ri,depthTexture:new Ss(d.textureWidth,d.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new cn(f.framebufferWidth,f.framebufferHeight,{format:wi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),o=null,r=await s.requestReferenceSpace(l),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(oe){for(let Pe=0;Pe<oe.removed.length;Pe++){let ve=oe.removed[Pe],Ze=b.indexOf(ve);Ze>=0&&(b[Ze]=null,A[Ze].disconnect(ve))}for(let Pe=0;Pe<oe.added.length;Pe++){let ve=oe.added[Pe],Ze=b.indexOf(ve);if(Ze===-1){for(let Qe=0;Qe<A.length;Qe++)if(Qe>=b.length){b.push(ve),Ze=Qe;break}else if(b[Qe]===null){b[Qe]=ve,Ze=Qe;break}if(Ze===-1)break}let Ce=A[Ze];Ce&&Ce.connect(ve)}}function Z(oe,Pe){Pe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Pe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Pe=oe.near,ve=oe.far;m.texture!==null&&(m.depthNear>0&&(Pe=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),S.near=_.near=P.near=Pe,S.far=_.far=P.far=ve,(z!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),z=S.near,F=S.far),S.layers.mask=oe.layers.mask|6,P.layers.mask=S.layers.mask&-5,_.layers.mask=S.layers.mask&-3;let Ze=oe.parent,Ce=S.cameras;Z(S,Ze);for(let Qe=0;Qe<Ce.length;Qe++)Z(Ce[Qe],Ze);S.projectionMatrix.copy(P.projectionMatrix),S.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&oe.isPerspectiveCamera&&(D={camera:oe,fov:oe.fov,zoom:oe.zoom}),ee(oe,S,Ze)};function ee(oe,Pe,ve){ve===null?oe.matrix.copy(Pe.matrixWorld):(oe.matrix.copy(ve.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Pe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Pe.projectionMatrix),oe.projectionMatrixInverse.copy(Pe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Bl*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(oe){c=oe,d!==null&&(d.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(oe){return g[oe]};let Se=null;function Re(oe,Pe){if(h=Pe.getViewerPose(o||r),p=Pe,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(R,f.framebuffer),e.setRenderTarget(R));let Ze=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,Ze=!0);for(let qe=0;qe<ve.length;qe++){let nt=ve[qe],At=null;if(f!==null)At=f.getViewport(nt);else{let ae=u.getViewSubImage(d,nt);At=ae.viewport,qe===0&&(e.setRenderTargetTextures(R,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(R))}let le=E[qe];le===void 0&&(le=new Rn,le.layers.enable(qe),le.viewport=new Lt,E[qe]=le),le.matrix.fromArray(nt.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(nt.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(At.x,At.y,At.width,At.height),qe===0&&(S.matrix.copy(le.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ze===!0&&S.cameras.push(le)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let qe=u.getDepthInformation(ve[0]);qe&&qe.isValid&&qe.texture&&m.init(qe,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let qe=0;qe<ve.length;qe++){let nt=ve[qe].camera;if(nt){let At=g[nt];At||(At=new eo,g[nt]=At);let le=u.getCameraImage(nt);At.sourceTexture=le}}}}for(let ve=0;ve<A.length;ve++){let Ze=b[ve],Ce=A[ve];Ze!==null&&Ce!==void 0&&Ce.update(Ze,Pe,o||r)}Se&&Se(oe,Pe),Pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pe}),p=null}let ot=new Up;ot.setAnimationLoop(Re),this.setAnimationLoop=function(oe){Se=oe},this.dispose=function(){}}},O_=new Et,qp=new gt;qp.set(-1,0,0,0,1,0,0,0,1);function B_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ju(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,C,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,R)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?c(m,g,y,C):g.isSpriteMaterial?o(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===zn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===zn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),C=y.envMap,R=y.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,e,t,n){let s={},a={};function r(y,C){let R=C.program;n.uniformBlockBinding(y,R,s[y.id])}function l(y,C){let R=s[y.id];R===void 0&&(p(y),R=c(y),s[y.id]=R,y.addEventListener("dispose",m));let A=C.program;n.updateUBOMapping(y,A);let b=e.render.frame;a[y.id]!==b&&(o(y),a[y.id]=b)}function c(y){let C=i.createBuffer(),R=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function o(y){let C=s[y.id],R=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,x=R.length;b<x;b++){let M=R[b];if(Array.isArray(M))for(let D=0,P=M.length;D<P;D++)h(M[D],b,D,A);else h(M,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,C,R,A){if(d(y,C,R,A)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){let P=x[D],_=v(P,!0);u(P,y.__data,M),M+=_.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,C,R){typeof y=="number"||typeof y=="boolean"?C[R]=y:y.isMatrix3?(C[R]=y.elements[0],C[R+1]=y.elements[1],C[R+2]=y.elements[2],C[R+3]=0,C[R+4]=y.elements[3],C[R+5]=y.elements[4],C[R+6]=y.elements[5],C[R+7]=0,C[R+8]=y.elements[6],C[R+9]=y.elements[7],C[R+10]=y.elements[8],C[R+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-R),R):y.toArray(C,R)}function d(y,C,R,A){let b=y.value,x=C+"_"+R;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let M=A[x],D=!1;for(let P=0;P<b.length;P++)f(b[P],M,P)===!0&&(D=!0);return D}return f(b,A,x)}function f(y,C,R){if(C[R]===void 0)return typeof y=="number"||typeof y=="boolean"?C[R]=y:ArrayBuffer.isView(y)?C[R]=y.slice():C[R]=y.clone(),!0;{let A=C[R];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return C[R]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let C=y.uniforms,R=0,A=16;for(let x=0,M=C.length;x<M;x++){let D=Array.isArray(C[x])?C[x]:[C[x]];for(let P=0,_=D.length;P<_;P++){let E=D[P],S=Array.isArray(E.value)?E.value:[E.value],z=Array.isArray(C[x])||Array.isArray(E.value),F=R;for(let L=0,X=S.length;L<X;L++){let Z=S[L],ee=v(Z,z),Se=R%A,Re=Se%ee.boundary,ot=Se+Re;R+=Re,ot!==0&&A-ot<ee.storage&&(R+=A-ot),L===0&&(F=R),R+=ee.storage}let V=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new V((R-F)/Float32Array.BYTES_PER_ELEMENT),E.__offset=F}}let b=R%A;return b>0&&(R+=A-b),y.__size=R,y.__cache={},this}function v(y,C){let R={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(R.boundary=4,R.storage=4):y.isVector2?(R.boundary=8,R.storage=8):y.isVector3||y.isColor?(R.boundary=16,R.storage=12):y.isVector4?(R.boundary=16,R.storage=16):y.isMatrix3?(R.boundary=16,R.storage=48):y.isMatrix4?(R.boundary=16,R.storage=64):y.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(R.boundary=16,R.storage=y.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function m(y){let C=y.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete a[C.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:l,dispose:g}}var k_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function G_(){return is===null&&(is=new Zr(k_,16,16,Zs,mn),is.name="DFG_LUT",is.minFilter=$n,is.magFilter=$n,is.wrapS=ji,is.wrapT=ji,is.generateMipmaps=!1,is.needsUpdate=!0),is}var fr=class{constructor(e={}){let{canvas:t=ep(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ri}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let v=f,m=new Set([gc,mc,pc]),g=new Set([ri,ki,ur,ya,dc,fc]),y=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,_=!1,E=null,S=null,z=null,F=null;this._outputColorSpace=Gt;let V=0,L=0,X=null,Z=-1,ee=null,Se=new Lt,Re=new Lt,ot=null,oe=new $e(0),Pe=0,ve=t.width,Ze=t.height,Ce=1,Qe=null,_t=null,qe=new Lt(0,0,ve,Ze),nt=new Lt(0,0,ve,Ze),At=!1,le=new Hs,ae=new Vl,ye=!1,He=!1,Ae=new Et,ft=new k,xe=new Lt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Ct(){return X===null?Ce:1}let W=n;function Wt(T,H){return t.getContext(T,H)}let pe,Pt,ce,j,ke,Ye,U,w,K,re,he,be,_e,se,te,Me,Oe,O,ne,de,Te,De,ze;try{let T={alpha:!0,depth:s,stencil:a,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),W===null){let H="webgl2";if(W=Wt(H,T),W===null)throw Wt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(T){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),dt("WebGLRenderer: "+T.message),T}function at(){pe=new Q1(W),pe.init(),Te=new U_(W,pe),Pt=new G1(W,pe,e,Te),ce=new D_(W,pe),Pt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),S=W.createFramebuffer(),z=W.createFramebuffer(),F=W.createFramebuffer(),j=new nv(W),ke=new __,Ye=new z_(W,pe,ce,ke,Pt,Te,j),U=new K1(P),w=new tg(W),De=new H1(W,w),K=new ev(W,w,j,De),re=new sv(W,K,w,De,j),O=new iv(W,Pt,Ye),te=new V1(ke),he=new v_(P,U,pe,Pt,De,te),be=new B_(P,ke),_e=new M_,se=new A_(pe),Oe=new B1(P,U,ce,re,p,c),Me=new L_(P,re,Pt),ze=new H_(W,j,Pt,ce),ne=new k1(W,pe,j),de=new tv(W,pe,j),j.programs=he.programs,P.capabilities=Pt,P.extensions=pe,P.properties=ke,P.renderLists=_e,P.shadowMap=Me,P.state=ce,P.info=j}v!==ri&&(D=new rv(v,t.width,t.height,l,s,a));let fe=new ud(P,W);this.xr=fe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(T){T===void 0||T===Ce||(Ce=T,this.setSize(ve,Ze,!1))},this.getSize=function(T){return T.set(ve,Ze)},this.setSize=function(T,H,Q=!0){if(fe.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=T,Ze=H,t.width=Math.floor(T*Ce),t.height=Math.floor(H*Ce),Q===!0&&(t.style.width=T+"px",t.style.height=H+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(ve*Ce,Ze*Ce).floor()},this.setDrawingBufferSize=function(T,H,Q){ve=T,Ze=H,Ce=Q,t.width=Math.floor(T*Q),t.height=Math.floor(H*Q),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(v===ri){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Se)},this.getViewport=function(T){return T.copy(qe)},this.setViewport=function(T,H,Q,G){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,H,Q,G),ce.viewport(Se.copy(qe).multiplyScalar(Ct()).round())},this.getScissor=function(T){return T.copy(nt)},this.setScissor=function(T,H,Q,G){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,H,Q,G),ce.scissor(Re.copy(nt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(T){ce.setScissorTest(At=T)},this.setOpaqueSort=function(T){Qe=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Q=!0){let G=0;if(T){let Y=!1;if(X!==null){let Ee=X.texture.format;Y=m.has(Ee)}if(Y){let Ee=X.texture.type,Fe=g.has(Ee),we=Oe.getClearColor(),Ie=Oe.getClearAlpha(),Ke=we.r,st=we.g,yt=we.b;Fe?(y[0]=Ke,y[1]=st,y[2]=yt,y[3]=Ie,W.clearBufferuiv(W.COLOR,0,y)):(C[0]=Ke,C[1]=st,C[2]=yt,C[3]=Ie,W.clearBufferiv(W.COLOR,0,C))}else G|=W.COLOR_BUFFER_BIT}H&&(G|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(G|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&W.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),E=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),D!==null&&D.dispose(),Oe.dispose(),_e.dispose(),se.dispose(),Ye.dispose(),ke.dispose(),U.dispose(),re.dispose(),K.dispose(),De.dispose(),ze.dispose(),he.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Li),fe.removeEventListener("sessionend",qi),ci.stop()};function Ne(T){T.preventDefault(),qr("WebGLRenderer: Context Lost."),_=!0}function Xe(){qr("WebGLRenderer: Context Restored."),_=!1;let T=j.autoReset,H=Me.enabled,Q=Me.autoUpdate,G=Me.needsUpdate,Y=Me.type;at(),j.autoReset=T,Me.enabled=H,Me.autoUpdate=Q,Me.needsUpdate=G,Me.type=Y}function Le(T){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pt(T){let H=T.target;H.removeEventListener("dispose",pt),Ft(H)}function Ft(T){Tn(T),ke.remove(T)}function Tn(T){let H=ke.get(T).programs;H!==void 0&&(H.forEach(function(Q){he.releaseProgram(Q)}),(T.isShaderMaterial||T.isNodeMaterial)&&he.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Q,G,Y,Ee){H===null&&(H=rt);let Fe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,we=ut(T,H,Q,G,Y);ce.setMaterial(G,Fe);let Ie=Q.index,Ke=1;if(G.wireframe===!0){if(Ie=K.getWireframeAttribute(Q),Ie===void 0)return;Ke=2}let st=Q.drawRange,yt=Q.attributes.position,et=st.start*Ke,vt=(st.start+st.count)*Ke;Ee!==null&&(et=Math.max(et,Ee.start*Ke),vt=Math.min(vt,(Ee.start+Ee.count)*Ke)),Ie!==null?(et=Math.max(et,0),vt=Math.min(vt,Ie.count)):yt!=null&&(et=Math.max(et,0),vt=Math.min(vt,yt.count));let Ot=vt-et;if(Ot<0||Ot===1/0)return;De.setup(Y,G,we,Q,Ie);let Ht,kt=ne;if(Ie!==null&&(Ht=w.get(Ie),kt=de,kt.setIndex(Ht)),Y.isMesh)G.wireframe===!0?(ce.setLineWidth(G.wireframeLinewidth*Ct()),kt.setMode(W.LINES)):kt.setMode(W.TRIANGLES);else if(Y.isLine){let wn=G.linewidth;wn===void 0&&(wn=1),ce.setLineWidth(wn*Ct()),Y.isLineSegments?kt.setMode(W.LINES):Y.isLineLoop?kt.setMode(W.LINE_LOOP):kt.setMode(W.LINE_STRIP)}else Y.isPoints?kt.setMode(W.POINTS):Y.isSprite&&kt.setMode(W.TRIANGLES);if(Y.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))kt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let wn=Y._multiDrawStarts,je=Y._multiDrawCounts,In=Y._multiDrawCount,Dt=Ie?w.get(Ie).bytesPerElement:1,fs=ke.get(G).currentProgram.getUniforms();for(let An=0;An<In;An++)fs.setValue(W,"_gl_DrawID",An),kt.render(wn[An]/Dt,je[An])}else if(Y.isInstancedMesh)kt.renderInstances(et,Ot,Y.count);else if(Q.isInstancedBufferGeometry){let wn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,je=Math.min(Q.instanceCount,wn);kt.renderInstances(et,Ot,je)}else kt.render(et,Ot)};function Mi(T,H,Q,G){E!==null&&T.isNodeMaterial&&E.setObject(G,T),ye===!0&&te.setState(T,Q,!1),T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=zn,T.needsUpdate=!0,$(T,H,G),T.side=Ys,T.needsUpdate=!0,$(T,H,G),T.side=nn):$(T,H,G)}this.compile=function(T,H,Q=null){Q===null&&(Q=T),E!==null&&E.renderStart(T,H,Q),b=se.get(Q),b.init(H),M.push(b),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),T!==Q&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),E!==null&&E.updateLights(b.state.lightsArray),He=this.localClippingEnabled,ye=te.init(this.clippingPlanes,He),ye===!0&&te.setGlobalState(this.clippingPlanes,H),E!==null&&Me.render(b.state.shadowsArray,Q,H);let G=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ee=Y.material;if(Ee)if(Array.isArray(Ee))for(let Fe=0;Fe<Ee.length;Fe++){let we=Ee[Fe];Mi(we,Q,H,Y),G.add(we)}else Mi(Ee,Q,H,Y),G.add(Ee)}),b=M.pop(),E!==null&&E.renderEnd(),G},this.compileAsync=function(T,H,Q=null){let G=this.compile(T,H,Q);return new Promise(Y=>{function Ee(){if(G.forEach(function(Fe){let Ie=ke.get(Fe).currentProgram;(Ie===void 0||Ie.isReady())&&G.delete(Fe)}),G.size===0){Y(T);return}setTimeout(Ee,10)}pe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Vn=null;function ni(T){Vn&&Vn(T)}function Li(){ci.stop()}function qi(){ci.start()}let ci=new Up;ci.setAnimationLoop(ni),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(T){Vn=T,fe.setAnimationLoop(T),T===null?ci.stop():ci.start()},fe.addEventListener("sessionstart",Li),fe.addEventListener("sessionend",qi),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;E!==null&&E.renderStart(T,H);let Q=fe.enabled===!0&&fe.isPresenting===!0,G=D!==null&&(X===null||Q)&&D.begin(P,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(H),H=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,H,X),b=se.get(T,M.length),b.init(H),b.state.textureUnits=Ye.getTextureUnits(),M.push(b),Ae.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ae.setFromArrayCamera(H):le.setFromProjectionMatrix(Ae,Ei,H.reversedDepth),He=this.localClippingEnabled,ye=te.init(this.clippingPlanes,He),A=_e.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&us(Fe,H,-1/0,P.sortObjects)}us(T,H,0,P.sortObjects),A.finish(),E!==null&&E.updateLights(b.state.lightsArray),P.sortObjects===!0&&A.sort(Qe,_t),xt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,xt&&Oe.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ye===!0&&te.beginShadows();let Y=b.state.shadowsArray;if(Me.render(Y,T,H),ye===!0&&te.endShadows(),(G&&D.hasRenderPass())===!1){let Fe=A.opaque,we=A.transmissive;if(b.setupLights(),H.isArrayCamera){let Ie=H.cameras;if(we.length>0)for(let Ke=0,st=Ie.length;Ke<st;Ke++){let yt=Ie[Ke];Pn(Fe,we,T,yt)}xt&&Oe.render(T);for(let Ke=0,st=Ie.length;Ke<st;Ke++){let yt=Ie[Ke];ds(A,T,yt,yt.viewport)}}else we.length>0&&Pn(Fe,we,T,H),xt&&Oe.render(T),ds(A,T,H)}X!==null&&L===0&&(Ye.updateMultisampleRenderTarget(X),Ye.updateRenderTargetMipmap(X)),G&&D.end(P),T.isScene===!0&&T.onAfterRender(P,T,H),De.resetDefaultState(),Z=-1,ee=null,M.pop(),M.length>0?(b=M[M.length-1],Ye.setTextureUnits(b.state.textureUnits),ye===!0&&te.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,E!==null&&E.renderEnd()};function us(T,H,Q,G){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Fe=H.isArrayCamera?ae:le;if(!T.frustumCulled||T.intersectsFrustum(Fe)){G&&xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);let we=re.update(T),Ie=T.material;Ie.visible&&A.push(T,we,Ie,Q,xe.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Fe=H.isArrayCamera?ae:le;if(!T.frustumCulled||T.intersectsFrustum(Fe)){let we=re.update(T),Ie=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xe.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),xe.copy(we.boundingSphere.center)),xe.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ie)){let Ke=we.groups;for(let st=0,yt=Ke.length;st<yt;st++){let et=Ke[st],vt=Ie[et.materialIndex];vt&&vt.visible&&A.push(T,we,vt,Q,xe.z,et,H)}}else Ie.visible&&A.push(T,we,Ie,Q,xe.z,null,H)}}}let Ee=T.children;for(let Fe=0,we=Ee.length;Fe<we;Fe++)us(Ee[Fe],H,Q,G)}function ds(T,H,Q,G){let{opaque:Y,transmissive:Ee,transparent:Fe}=T;b.setupLightsView(Q),ye===!0&&te.setGlobalState(P.clippingPlanes,Q),G&&ce.viewport(Se.copy(G)),Y.length>0&&Nn(Y,H,Q),Ee.length>0&&Nn(Ee,H,Q),Fe.length>0&&Nn(Fe,H,Q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Pn(T,H,Q,G){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let et=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new cn(1,1,{generateMipmaps:!0,type:et?mn:ri,minFilter:_a,samples:Math.max(4,Pt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Ee=b.state.transmissionRenderTarget[G.id],Fe=G.viewport||Se;Ee.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let we=P.getRenderTarget(),Ie=P.getActiveCubeFace(),Ke=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(oe),Pe=P.getClearAlpha(),Pe<1&&P.setClearColor(16777215,.5),P.clear(),xt&&Oe.render(Q);let st=P.toneMapping;P.toneMapping=ts;let yt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ye===!0&&te.setGlobalState(P.clippingPlanes,G),Nn(T,Q,G),Ye.updateMultisampleRenderTarget(Ee),Ye.updateRenderTargetMipmap(Ee),pe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let vt=0,Ot=H.length;vt<Ot;vt++){let Ht=H[vt],{object:kt,geometry:wn,material:je,group:In}=Ht;if(je.side===nn&&kt.layers.test(G.layers)){let Dt=je.side;je.side=zn,je.needsUpdate=!0,hi(kt,Q,G,wn,je,In),je.side=Dt,je.needsUpdate=!0,et=!0}}et===!0&&(Ye.updateMultisampleRenderTarget(Ee),Ye.updateRenderTargetMipmap(Ee))}P.setRenderTarget(we,Ie,Ke),P.setClearColor(oe,Pe),yt!==void 0&&(G.viewport=yt),P.toneMapping=st}function Nn(T,H,Q){let G=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,Ee=T.length;Y<Ee;Y++){let Fe=T[Y],{object:we,geometry:Ie,group:Ke}=Fe,st=Fe.material;st.allowOverride===!0&&G!==null&&(st=G),we.layers.test(Q.layers)&&hi(we,H,Q,Ie,st,Ke)}}function hi(T,H,Q,G,Y,Ee){E!==null&&Y.isNodeMaterial&&E.setObject(T,Y),T.onBeforeRender(P,H,Q,G,Y,Ee),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(P,H,Q,G,T,Ee),Y.transparent===!0&&Y.side===nn&&Y.forceSinglePass===!1?(Y.side=zn,Y.needsUpdate=!0,P.renderBufferDirect(Q,H,G,Y,T,Ee),Y.side=Ys,Y.needsUpdate=!0,P.renderBufferDirect(Q,H,G,Y,T,Ee),Y.side=nn):P.renderBufferDirect(Q,H,G,Y,T,Ee),T.onAfterRender(P,H,Q,G,Y,Ee)}function J(T){let H=0;for(let Q of T)Q.texture!==null&&H++;return H}function $(T,H,Q){H.isScene!==!0&&(H=rt);let G=ke.get(T),Y=b.state.lights,Ee=b.state.shadowsArray,Fe=Y.state.version,we=he.getParameters(T,Y.state,Ee,H,Q,b.state.lightProbeGridArray),Ie=he.getProgramCacheKey(we),Ke=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,G.fog=H.fog;let st=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=U.get(T.envMap||G.environment,st),G.envMapRotation=G.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ke===void 0&&(T.addEventListener("dispose",pt),Ke=new Map,G.programs=Ke,G.programVariants=new Map);let yt=Ke.get(Ie);if(yt!==void 0){if(G.currentProgram===yt&&G.lightsStateVersion===Fe)return Ge(T,we),yt}else we.uniforms=he.getUniforms(T),E!==null&&T.isNodeMaterial&&E.build(T,Q,we),T.onBeforeCompile(we,P),yt=he.acquireProgram(we,Ie),Ke.set(Ie,yt),G.uniforms=we.uniforms;let et=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(et.clippingPlanes=te.uniform),Ge(T,we),G.needsLights=Nt(T),G.lightsStateVersion=Fe,G.needsLights&&(et.ambientLightColor.value=Y.state.ambient,et.sunLights.value=Y.state.sun,et.sunLightShadows.value=Y.state.sunShadow,et.directionalLights.value=Y.state.directional,et.directionalLightShadows.value=Y.state.directionalShadow,et.spotLights.value=Y.state.spot,et.spotLightShadows.value=Y.state.spotShadow,et.rectAreaLights.value=Y.state.rectArea,et.ltc_1.value=Y.state.rectAreaLTC1,et.ltc_2.value=Y.state.rectAreaLTC2,et.pointLights.value=Y.state.point,et.pointLightShadows.value=Y.state.pointShadow,et.hemisphereLights.value=Y.state.hemi,et.sunShadowMatrix.value=Y.state.sunShadowMatrix,et.sunShadowCascade.value=Y.state.sunShadowCascade,et.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,et.spotLightMatrix.value=Y.state.spotLightMatrix,et.spotLightMap.value=Y.state.spotLightMap,et.pointShadowMatrix.value=Y.state.pointShadowMatrix),G.numLightProbeGrids=J(b.state.lightProbeGridArray),G.currentProgram=yt,G.uniformsList=null,yt}function ge(T,H,Q,G,Y){let Ee=ke.get(T),Fe=Ee.currentProgram.id+","+G+","+Y,we=Ee.programVariants.get(Fe);return we===void 0?(we=$(T,H,Q),Ee.programVariants.set(Fe,we)):(Ee.currentProgram=we,Ee.uniformsList=null,Ee.outputColorSpace=G,Ee.toneMapping=Y),we}function Ue(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=dr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Ge(T,H){let Q=ke.get(T);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function ut(T,H,Q,G,Y){H.isScene!==!0&&(H=rt),Ye.resetTextureUnits();let Ee=H.fog,Fe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?H.environment:null,we=X===null?P.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Rt.workingColorSpace,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ke=U.get(G.envMap||Fe,Ie),st=G.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,yt=!!Q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),et=!!Q.morphAttributes.position,vt=!!Q.morphAttributes.normal,Ot=!!Q.morphAttributes.color,Ht=ts;G.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ht=P.toneMapping);let kt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,wn=kt!==void 0?kt.length:0,je=ke.get(G),In=b.state.lights;if(ye===!0&&(He===!0||T!==ee)){let Xt=T===ee&&G.id===Z;te.setState(G,T,Xt)}let Dt=!1,fs=!1;G.version===je.__version?je.needsLights&&je.lightsStateVersion!==In.state.version||Y.isBatchedMesh&&je.batching===!1||!Y.isBatchedMesh&&je.batching===!0||Y.isBatchedMesh&&je.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&je.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&je.instancing===!1||!Y.isInstancedMesh&&je.instancing===!0||Y.isSkinnedMesh&&je.skinning===!1||!Y.isSkinnedMesh&&je.skinning===!0||Y.isInstancedMesh&&je.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&je.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&je.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&je.instancingMorph===!1&&Y.morphTexture!==null||je.envMap!==Ke||G.fog===!0&&je.fog!==Ee||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==te.numPlanes||je.numIntersection!==te.numIntersection)||je.vertexAlphas!==st||je.vertexTangents!==yt||je.morphTargets!==et||je.morphNormals!==vt||je.morphColors!==Ot||je.morphTargetsCount!==wn||je.numLightProbeGrids!==J(b.state.lightProbeGridArray)?Dt=!0:(je.outputColorSpace!==we||je.toneMapping!==Ht)&&(fs=!0):(Dt=!0,je.__version=G.version);let An=je.currentProgram;(Dt===!0||fs===!0)&&(An=fs===!0?ge(G,H,Y,we,Ht):$(G,H,Y),E&&G.isNodeMaterial&&E.onUpdateProgram(G,An,je));let ta=!1,ii=!1,Xi=!1,It=An.getUniforms(),pn=je.uniforms;if(ce.useProgram(An.program)&&(ta=!0,ii=!0,Xi=!0),G.id!==Z&&(Z=G.id,ii=!0),ta||ee!==T){ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),It.setValue(W,"projectionMatrix",T.projectionMatrix),It.setValue(W,"viewMatrix",T.matrixWorldInverse);let rn=It.map.cameraPosition;rn!==void 0&&rn.setValue(W,ft.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&It.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&It.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),ee!==T&&(ee=T,ii=!0,Xi=!0)}if(je.needsLights&&(In.state.sunShadowMap.length>0&&It.setValue(W,"sunShadowMap",In.state.sunShadowMap,Ye),In.state.directionalShadowMap.length>0&&It.setValue(W,"directionalShadowMap",In.state.directionalShadowMap,Ye),In.state.spotShadowMap.length>0&&It.setValue(W,"spotShadowMap",In.state.spotShadowMap,Ye),In.state.pointShadowMap.length>0&&It.setValue(W,"pointShadowMap",In.state.pointShadowMap,Ye)),Y.isSkinnedMesh){It.setOptional(W,Y,"bindMatrix"),It.setOptional(W,Y,"bindMatrixInverse");let Xt=Y.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),It.setValue(W,"boneTexture",Xt.boneTexture,Ye))}Y.isBatchedMesh&&(It.setOptional(W,Y,"batchingTexture"),It.setValue(W,"batchingTexture",Y._matricesTexture,Ye),It.setOptional(W,Y,"batchingIdTexture"),It.setValue(W,"batchingIdTexture",Y._indirectTexture,Ye),It.setOptional(W,Y,"batchingColorTexture"),Y._colorsTexture!==null&&It.setValue(W,"batchingColorTexture",Y._colorsTexture,Ye));let Wn=Q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&O.update(Y,Q,An),(ii||je.receiveShadow!==Y.receiveShadow)&&(je.receiveShadow=Y.receiveShadow,It.setValue(W,"receiveShadow",Y.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&H.environment!==null&&(pn.envMapIntensity.value=H.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=G_()),ii){if(It.setValue(W,"toneMappingExposure",P.toneMappingExposure),je.needsLights&&Mt(pn,Xi),Ee&&G.fog===!0&&be.refreshFogUniforms(pn,Ee),be.refreshMaterialUniforms(pn,G,Ce,Ze,b.state.transmissionRenderTarget[T.id]),je.needsLights&&je.numLightProbeGrids>0){let Xt=R,rn=0;for(let un of b.state.lightProbeGridArray)un.texture!==null&&(Xt.textures[rn]=un.texture,Xt.min[rn]=un.boundingBox.min,Xt.max[rn]=un.boundingBox.max,Xt.resolution[rn]=un.resolution,Xt.intensity[rn]=un.intensity,rn++);for(let un in Xt)Xt[un].length=rn;pn.probesSH.value=Xt.textures,pn.probesMin.value=Xt.min,pn.probesMax.value=Xt.max,pn.probesResolution.value=Xt.resolution,pn.probesIntensity.value=Xt.intensity}dr.upload(W,Ue(je),pn,Ye)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(dr.upload(W,Ue(je),pn,Ye),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&It.setValue(W,"center",Y.center),It.setValue(W,"modelViewMatrix",Y.modelViewMatrix),It.setValue(W,"normalMatrix",Y.normalMatrix),It.setValue(W,"modelMatrix",Y.matrixWorld),G.uniformsGroups!==void 0){let Xt=G.uniformsGroups;for(let rn=0,un=Xt.length;rn<un;rn++){let wr=Xt[rn];ze.update(wr,An),ze.bind(wr,An)}}return An}function Mt(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Nt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,H,Q){let G=ke.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ke.get(T.texture).__webglTexture=H,ke.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Q=ke.get(T);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,Q=0){X=T,V=H,L=Q;let G=null,Y=!1,Ee=!1;if(T){let we=ke.get(T);if(we.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(W.FRAMEBUFFER,we.__webglFramebuffer),Se.copy(T.viewport),Re.copy(T.scissor),ot=T.scissorTest,ce.viewport(Se),ce.scissor(Re),ce.setScissorTest(ot),Z=-1;return}else if(we.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(we.__hasExternalTextures)Ye.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let st=T.depthTexture;if(we.__boundDepthTexture!==st){if(st!==null&&ke.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ee=!0);let Ke=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ke[H])?G=Ke[H][Q]:G=Ke[H],Y=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?G=ke.get(T).__webglMultisampledFramebuffer:Array.isArray(Ke)?G=Ke[Q]:G=Ke,Se.copy(T.viewport),Re.copy(T.scissor),ot=T.scissorTest}else Se.copy(qe).multiplyScalar(Ce).round(),Re.copy(nt).multiplyScalar(Ce).round(),ot=At;if(Q!==0&&(G=S),ce.bindFramebuffer(W.FRAMEBUFFER,G)&&ce.drawBuffers(T,G),ce.viewport(Se),ce.scissor(Re),ce.setScissorTest(ot),Y){let we=ke.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,we.__webglTexture,Q)}else if(Ee){let we=H;for(let Ie=0;Ie<T.textures.length;Ie++){let Ke=ke.get(T.textures[Ie]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ie,Ke.__webglTexture,Q,we)}}else if(T!==null&&Q!==0){let we=ke.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,we.__webglTexture,Q)}Z=-1};function qt(T){let H=ke.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=Pt.textureFormatReadable(T.format),H.__typeReadable=Pt.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,Q,G,Y,Ee,Fe,we=0){if(!(T&&T.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ke=ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);ce.bindFramebuffer(W.READ_FRAMEBUFFER,Ie);try{let st=T.textures[we],yt=st.format,et=st.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);let vt=qt(st);if(vt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-G&&Q>=0&&Q<=T.height-Y&&W.readPixels(H,Q,G,Y,Te.convert(yt),Te.convert(et),Ee)}finally{ce.bindFramebuffer(W.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(T,H,Q,G,Y,Ee,Fe,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(H>=0&&H<=T.width-G&&Q>=0&&Q<=T.height-Y){let Ke=ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);ce.bindFramebuffer(W.READ_FRAMEBUFFER,Ie);let st=T.textures[we],yt=st.format,et=st.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);let vt=qt(st);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ot),W.bufferData(W.PIXEL_PACK_BUFFER,Ee.byteLength,W.STREAM_READ),W.readPixels(H,Q,G,Y,Te.convert(yt),Te.convert(et),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(W.READ_FRAMEBUFFER,Ke);let Ht=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await np(W,Ht,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ot),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ee),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ot),W.deleteSync(Ht),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Q=0){let G=Math.pow(2,-Q),Y=Math.floor(T.image.width*G),Ee=Math.floor(T.image.height*G),Fe=H!==null?H.x:0,we=H!==null?H.y:0;Ye.setTexture2D(T,0),ce.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,Q,0,0,Fe,we,Y,Ee),ce.unbindTexture()},this.copyTextureToTexture=function(T,H,Q=null,G=null,Y=0,Ee=0){let Fe,we,Ie,Ke,st,yt,et,vt,Ot,Ht=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(Q!==null)Fe=Q.max.x-Q.min.x,we=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,Ke=Q.min.x,st=Q.min.y,yt=Q.isBox3?Q.min.z:0;else{let It=Math.pow(2,-Y);Fe=Math.floor(T.width*It),we=Math.floor(T.height*It),T.isDataArrayTexture?Ie=Ht.depth:T.isData3DTexture?Ie=Math.floor(Ht.depth*It):Ie=1,Ke=0,st=0,yt=0}G!==null?(et=G.x,vt=G.y,Ot=G.z):(et=0,vt=0,Ot=0);let kt=Te.convert(H.format),wn=Te.convert(H.type),je;H.isData3DTexture?(Ye.setTexture3D(H,0),je=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ye.setTexture2DArray(H,0),je=W.TEXTURE_2D_ARRAY):(Ye.setTexture2D(H,0),je=W.TEXTURE_2D),ce.activeTexture(W.TEXTURE0),ce.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),ce.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ce.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let In=ce.getParameter(W.UNPACK_ROW_LENGTH),Dt=ce.getParameter(W.UNPACK_IMAGE_HEIGHT),fs=ce.getParameter(W.UNPACK_SKIP_PIXELS),An=ce.getParameter(W.UNPACK_SKIP_ROWS),ta=ce.getParameter(W.UNPACK_SKIP_IMAGES);ce.pixelStorei(W.UNPACK_ROW_LENGTH,Ht.width),ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ht.height),ce.pixelStorei(W.UNPACK_SKIP_PIXELS,Ke),ce.pixelStorei(W.UNPACK_SKIP_ROWS,st),ce.pixelStorei(W.UNPACK_SKIP_IMAGES,yt);let ii=T.isDataArrayTexture||T.isData3DTexture,Xi=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let It=ke.get(T),pn=ke.get(H),Wn=ke.get(It.__renderTarget),Xt=ke.get(pn.__renderTarget);ce.bindFramebuffer(W.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let rn=0;rn<Ie;rn++)ii&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.get(T).__webglTexture,Y,yt+rn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.get(H).__webglTexture,Ee,Ot+rn)),W.blitFramebuffer(Ke,st,Ke+Fe,st+we,et,vt,et+Fe,vt+we,W.DEPTH_BUFFER_BIT,W.NEAREST);ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||ke.has(T)){let It=ke.get(T),pn=ke.get(H);ce.bindFramebuffer(W.READ_FRAMEBUFFER,z),ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let Wn=0;Wn<Ie;Wn++)ii?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,It.__webglTexture,Y,yt+Wn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,Y),Xi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pn.__webglTexture,Ee,Ot+Wn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pn.__webglTexture,Ee),Y!==0?W.blitFramebuffer(Ke,st,Ke+Fe,st+we,et,vt,et+Fe,vt+we,W.COLOR_BUFFER_BIT,W.NEAREST):Xi?W.copyTexSubImage3D(je,Ee,et,vt,Ot+Wn,Ke,st,Fe,we):W.copyTexSubImage2D(je,Ee,et,vt,Ke,st,Fe,we);ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Xi?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(je,Ee,et,vt,Ot,Fe,we,Ie,kt,wn,Ht.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(je,Ee,et,vt,Ot,Ht.width,Ht.height,Ie,kt,Ht.data):W.texSubImage3D(je,Ee,et,vt,Ot,Fe,we,Ie,kt,wn,Ht):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ee,et,vt,Fe,we,kt,wn,Ht.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ee,et,vt,Ht.width,Ht.height,kt,Ht.data):W.texSubImage2D(W.TEXTURE_2D,Ee,et,vt,Fe,we,kt,wn,Ht);ce.pixelStorei(W.UNPACK_ROW_LENGTH,In),ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Dt),ce.pixelStorei(W.UNPACK_SKIP_PIXELS,fs),ce.pixelStorei(W.UNPACK_SKIP_ROWS,An),ce.pixelStorei(W.UNPACK_SKIP_IMAGES,ta),Ee===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(je),ce.unbindTexture()},this.initRenderTarget=function(T){ke.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){V=0,L=0,X=null,ce.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var Lo=class i extends Je{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new $e(t.color):new $e(8355711),a=t.textureWidth||512,r=t.textureHeight||512,l=t.clipBias||0,c=t.shader||i.ReflectorShader,o=t.multisample!==void 0?t.multisample:4,h=new fi,u=new k,d=new k,f=new k,p=new Et,v=new k(0,0,-1),m=new Lt,g=new k,y=new k,C=new Lt,R=new Et,A=new cn(a,r,{samples:o,type:mn}),b=new Zt({name:c.name!==void 0?c.name:"unspecified",uniforms:Gi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});b.uniforms.tDiffuse.value=A.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=R,this.material=b,this.onBeforeRender=function(x,M,D){let P=this.getReflectionCamera(D);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(D.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(d,f),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(d),p.extractRotation(D.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(f),y.subVectors(d,v),y.reflect(u).negate(),y.add(d),P.position.copy(g),P.up.set(0,1,0),P.up.applyMatrix4(p),P.up.reflect(u),P.lookAt(y),P.far=D.far,P.updateMatrixWorld(),P.projectionMatrix.copy(D.projectionMatrix),P.projectionMatrix.elements[8]*=-1,P.projectionMatrix.elements[12]*=-1,R.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),R.multiply(P.projectionMatrix),R.multiply(P.matrixWorldInverse),R.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(P.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=P.projectionMatrix;P.isOrthographicCamera?(C.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],C.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],C.z=-D.far,C.w=1):(C.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],C.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],C.z=-1,C.w=(1+E.elements[10])/E.elements[14]),m.multiplyScalar(2/m.dot(C)),E.elements[2]=m.x,E.elements[6]=m.y,P.isOrthographicCamera?(E.elements[10]=m.z-l,E.elements[14]=m.w-1):(E.elements[10]=m.z+1-l,E.elements[14]=m.w),n.visible=!1;let S=x.getRenderTarget(),z=x.xr.enabled,F=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(A),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(M,P),x.xr.enabled=z,x.shadowMap.autoUpdate=F,x.setRenderTarget(S);let V=D.viewport;V!==void 0&&x.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let M=this._reflectionCameras.get(x);return M===void 0&&(M=x.clone(),this._reflectionCameras.set(x,M)),M}}};Lo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var ih=7,gn=i=>{ih=i},N=(i=1,e)=>{ih=ih*16807%2147483647;let t=(ih-1)/2147483646;return e===void 0?t*i:i+t*(e-i)},Ve=(i,e,t)=>new k(i,e,t),xn=(i,e,t)=>Math.min(t,Math.max(e,i)),Ai=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),ba=i=>Math.atan2(Math.sin(i),Math.cos(i)),nh=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},V_=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,a=e-n,r=s*s*(3-2*s),l=a*a*(3-2*a);return(nh(t,n)*(1-r)+nh(t+1,n)*r)*(1-l)+(nh(t,n+1)*(1-r)+nh(t+1,n+1)*r)*l},Vi=(i,e,t=5)=>{let n=.5,s=0;for(let a=0;a<t;a++)s+=n*V_(i,e),i=i*2.03+7,e=e*2.03+3,n*=.5;return s},St=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d",{willReadFrequently:!0}),i,e),n},Do=i=>{let e=new tn(i);return e.wrapS=e.wrapT=Wa,e.anisotropy=8,e.colorSpace=Gt,e},Un=(i,e,t,n,s)=>{let a=i.getImageData(0,0,e,t),r=a.data,l=3,c=Math.ceil(e/l),o=new Float32Array(c*Math.ceil(t/l));for(let h=0;h<o.length;h++)o[h]=1-s+s*2*Vi(h%c*l/n,Math.floor(h/c)*l/n,4);for(let h=0;h<t;h++)for(let u=0;u<e;u++){let d=o[(h/l|0)*c+(u/l|0)]+(Math.random()-.5)*.08,f=(h*e+u)*4;r[f]*=d,r[f+1]*=d,r[f+2]*=d}i.putImageData(a,0,0)};var W_={atelier:{x0:-4,x1:4,z0:.3,z1:7,alto:3.5},galeria:{x0:-2.6,x1:2.6,z0:-32,z1:0,alto:5.2},biblioteca:{x0:3,x1:10.6,z0:-9.8,z1:-2,alto:4.2},corredor:{x0:7,x1:9,z0:-17.8,z1:-10.2,alto:2.7},musica:{x0:3,x1:10.6,z0:-28,z1:-18.2,alto:4.4},jantar:{x0:11,x1:19,z0:-12,z1:-2,alto:4},quarto:{x0:11,x1:19,z0:-22,z1:-12.4,alto:3.5},espelhos:{x0:11,x1:19,z0:-32,z1:-22.4,alto:4.2},estufa:{x0:19.4,x1:29,z0:-12,z1:-2,alto:4.6},rouparia:{x0:19.4,x1:29,z0:-22,z1:-12.4,alto:3.2},arquivo:{x0:19.4,x1:29,z0:-32,z1:-22.4,alto:3.6}},q_=[{x0:-.8,x1:.8,z0:0,z1:.3,eixo:"z",alto:2.4},{x0:2.6,x1:3,z0:-6.7,z1:-5.3,eixo:"x",alto:2.5},{x0:2.6,x1:3,z0:-22.7,z1:-21.3,eixo:"x",alto:2.5},{x0:7.3,x1:8.7,z0:-10.2,z1:-9.8,eixo:"z",alto:2.4},{x0:7.3,x1:8.7,z0:-18.2,z1:-17.8,eixo:"z",alto:2.4},{x0:10.6,x1:11,z0:-6.7,z1:-5.4,eixo:"x",alto:2.4},{x0:10.6,x1:11,z0:-24.7,z1:-23.3,eixo:"x",alto:2.4},{x0:14,x1:15.4,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:14,x1:15.4,z0:-22.4,z1:-22,eixo:"z",alto:2.4},{x0:19,x1:19.4,z0:-6.3,z1:-4.9,eixo:"x",alto:2.4},{x0:23.5,x1:24.9,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:23.5,x1:24.9,z0:-22.4,z1:-22,eixo:"z",alto:2.4},{x0:19,x1:19.4,z0:-27.9,z1:-26.5,eixo:"x",alto:2.4}],as=[],ct=(i,e,t,n,s=!0)=>as.push({x0:i,x1:e,z0:t,z1:n,alto:s}),X_=[{id:"quarto",chave:"bronze",x:14.7,z:-12.2,x0:14,x1:15.4,z0:-12.35,z1:-12.05,eixo:"z"},{id:"espelhosN",chave:"prata",x:14.7,z:-22.2,x0:14,x1:15.4,z0:-22.35,z1:-22.05,eixo:"z"},{id:"espelhosO",chave:"prata",x:10.8,z:-24,x0:10.65,x1:10.95,z0:-24.7,z1:-23.3,eixo:"x"},{id:"espelhosE",chave:"prata",x:19.2,z:-27.2,x0:19.05,x1:19.35,z0:-27.9,z1:-26.5,eixo:"x"},{id:"arquivo",chave:"ferro",x:24.2,z:-22.2,x0:23.5,x1:24.9,z0:-22.35,z1:-22.05,eixo:"z"}],xr={salas:W_,portas:q_,trancadas:X_,limites:[-4.2,-32.4,97,113]},Qt=xr.salas,Ri=xr.portas,xi=xr.trancadas,[sh,ah,Kt,Ds]=xr.limites,rh=i=>{Qt=i.salas,Ri=i.portas,xi=i.trancadas??[],[sh,ah,Kt,Ds]=i.limites,as.length=0},zo=i=>{i.bloco={x0:i.x0,x1:i.x1,z0:i.z0,z1:i.z1,alto:!0},as.push(i.bloco)},oh=i=>{let e=as.indexOf(i.bloco);e>=0&&as.splice(e,1)},En=(i,e)=>Object.keys(Qt).find(t=>{let n=Qt[t];return i>=n.x0&&i<=n.x1&&e>=n.z0&&e<=n.z1})??null,Xp=(i,e,t)=>{for(let n in Qt){let s=Qt[n];if(i>=s.x0+t&&i<=s.x1-t&&e>=s.z0+t&&e<=s.z1-t)return!0}for(let n of Ri){let s=t+.02;if(n.eixo==="z"?i>=n.x0+t&&i<=n.x1-t&&e>=n.z0-s&&e<=n.z1+s:e>=n.z0+t&&e<=n.z1-t&&i>=n.x0-s&&i<=n.x1+s)return!0}return!1},oi=(i,e,t)=>{if(!Xp(i,e,t))return!1;for(let n of as)if(i>n.x0-t&&i<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!1;return!0},rs=(i,e,t,n)=>{let s=Math.hypot(t-i,n-e),a=Math.ceil(s/.08);for(let r=1;r<a;r++){let l=i+(t-i)*r/a,c=e+(n-e)*r/a;if(!Xp(l,c,0))return!1;for(let o of as)if(o.alto&&l>o.x0&&l<o.x1&&c>o.z0&&c<o.z1)return!1}return!0},Ls=.35,gr=class{static get NX(){return Kt}constructor(e,t=()=>!0){this.ok=new Uint8Array(Kt*Ds),this.d=new Uint16Array(Kt*Ds),this.fila=new Int32Array(Kt*Ds),this.raio=e,this.pode=t,this.refazer()}refazer(){let{raio:e,pode:t}=this;for(let n=0;n<Ds;n++)for(let s=0;s<Kt;s++){let[a,r]=this.centro(s,n);this.ok[n*Kt+s]=oi(a,r,e)&&t(a,r)?1:0}}centro(e,t){return[sh+(e+.5)*Ls,ah+(t+.5)*Ls]}celula(e,t){let n=Math.floor((e-sh)/Ls),s=Math.floor((t-ah)/Ls),a=-1,r=1e9;for(let l=0;l<=4&&a<0;l++)for(let c=s-l;c<=s+l;c++)for(let o=n-l;o<=n+l;o++){if(o<0||c<0||o>=Kt||c>=Ds||!this.ok[c*Kt+o])continue;let[h,u]=this.centro(o,c),d=Math.hypot(h-e,u-t);d<r&&(r=d,a=c*Kt+o)}return a}apontar(e,t){this.d.fill(65535);let n=this.celula(e,t);if(n<0)return;let s=0,a=0;for(this.fila[a++]=n,this.d[n]=0;s<a;){let r=this.fila[s++],l=r%Kt,c=this.d[r]+1;for(let o of[l>0?r-1:-1,l<Kt-1?r+1:-1,r-Kt,r+Kt])o>=0&&o<Kt*Ds&&this.ok[o]&&this.d[o]===65535&&(this.d[o]=c,this.fila[a++]=o)}}seguinte(e,t){let n=this.celula(e,t);if(n<0)return null;let s=n,a=n%Kt,r=n/Kt|0;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let o=a+c,h=r+l;if(o<0||h<0||o>=Kt||h>=Ds)continue;let u=h*Kt+o;!this.ok[u]||c&&l&&(!this.ok[r*Kt+o]||!this.ok[h*Kt+a])||this.d[u]<this.d[s]&&(s=u)}return this.centro(s%Kt,s/Kt|0)}sitio(e,t,n){let s=[];for(let a=0;a<Kt*Ds;a++)if(this.ok[a]&&this.d[a]!==65535&&this.d[a]*Ls>=e&&this.d[a]*Ls<=t){let r=this.centro(a%Kt,a/Kt|0);n(...r)&&s.push(r)}return s.length?s[Math.floor(Math.random()*s.length)]:null}livreAqui(e,t){let n=Math.floor((e-sh)/Ls),s=Math.floor((t-ah)/Ls);return!!this.ok[s*Kt+n]}distancia(e,t){let n=this.celula(e,t);return n<0?1/0:this.d[n]*Ls}};var kn=(i,e,t={})=>{let n=Do(i);t.espelhar&&(n.wrapS=n.wrapT=qa),delete t.espelhar;let s=new Jt({map:n,bumpMap:n,bumpScale:2,roughness:.85,shadowSide:nn,...t});return s.userData.metros=e,s},Fn=(i,e={})=>{let t=new Jt({color:i,roughness:.6,...e});return t.userData.metros=1,t},lh=()=>{gn(97);let i=St(512,512,c=>{c.fillStyle="#a39d90",c.fillRect(0,0,512,512);for(let o=0;o<9;o++){c.strokeStyle="rgba(50,44,36,.5)",c.lineWidth=N(.6,1.8);let h=N(512),u=N(512);c.beginPath(),c.moveTo(h,u);for(let d=0;d<9;d++)c.lineTo(h+=N(-26,26),u+=N(4,34));c.stroke()}Un(c,512,512,130,.42)}),e=(c,o)=>St(512,512,h=>{for(let u=0;u<8;u++){h.fillStyle=`hsl(${c} 32% ${N(o,o+6)}%)`,h.fillRect(u*64,0,62,512),h.globalAlpha=.35;for(let d=0;d<26;d++){h.strokeStyle=N()<.5?"#000":"#8a6238",h.lineWidth=N(.4,1.4);let f=u*64+N(62);h.beginPath(),h.moveTo(f,0),h.bezierCurveTo(f+N(-6,6),170,f+N(-6,6),340,f,512),h.stroke()}h.globalAlpha=1}Un(h,512,512,60,.35)}),t=St(512,512,c=>{c.fillStyle="#a89f8d",c.fillRect(0,0,512,512),Un(c,512,512,60,.28)}),n=St(1024,1024,c=>{for(let o=0;o<4;o++)for(let h=0;h<4;h++){let u=(o+h)%2;c.fillStyle=u?"#121318":"#bdb7a9",c.fillRect(o*256,h*256,256,256),c.save(),c.beginPath(),c.rect(o*256,h*256,256,256),c.clip();for(let d=0;d<7;d++){c.strokeStyle=u?"rgba(190,190,205,.16)":"rgba(70,64,60,.2)",c.lineWidth=N(.5,3);let f=o*256+N(256),p=h*256+N(256);c.beginPath(),c.moveTo(f,p);for(let v=0;v<6;v++)c.lineTo(f+=N(-50,50),p+=N(-50,50));c.stroke()}c.restore(),c.strokeStyle="#26241f",c.lineWidth=3,c.strokeRect(o*256,h*256,256,256)}Un(c,1024,1024,90,.35)}),s=St(1024,512,c=>{c.fillStyle="#0a0705",c.fillRect(0,0,1024,512);for(let o=0;o<2;o++){let h=4;for(;h<1016;){let u=N(16,46),d=N(165,226),f=o*256+240-d;if(N()<.05){h+=u;continue}c.fillStyle=`hsl(${[14,28,4,40,130,210][N(6)|0]} ${N(18,38)}% ${N(11,25)}%)`,c.fillRect(h,f,u-2,d),c.fillStyle="rgba(200,160,80,.55)";for(let p of[.14,.2,.8])c.fillRect(h+2,f+d*p,u-6,2.5);h+=u}c.fillStyle="#2a1a0f",c.fillRect(0,o*256+240,1024,16)}Un(c,1024,512,40,.4)}),a=St(512,512,c=>{for(let o=0;o<4;o++)for(let h=0;h<4;h++){let u=o*128,d=h*128;c.fillStyle=`hsl(210 14% ${N(80,89)}%)`,c.fillRect(u,d,128,128),c.strokeStyle="#1b3f91",c.lineWidth=7;for(let[f,p,v]of[[0,0,0],[128,0,1],[128,128,2],[0,128,3]])for(let m of[26,48])c.beginPath(),c.arc(u+f,d+p,m,v*Math.PI/2,(v+1)*Math.PI/2),c.stroke();c.fillStyle="#c99a2e",c.beginPath(),c.moveTo(u+64,d+46),c.lineTo(u+82,d+64),c.lineTo(u+64,d+82),c.lineTo(u+46,d+64),c.fill(),N()<.12&&(c.fillStyle="#8d8069",c.fillRect(u,d,128,128)),c.strokeStyle="rgba(50,50,60,.7)",c.lineWidth=3,c.strokeRect(u,d,128,128)}Un(c,512,512,60,.3)}),r=St(512,512,c=>{c.fillStyle="#5d6b5c",c.fillRect(0,0,512,512);for(let o=0;o<8;o++){c.fillStyle="rgba(20,28,22,.35)",c.fillRect(o*64,0,26,512);for(let h=0;h<8;h++)c.fillStyle="rgba(190,180,140,.4)",c.beginPath(),c.ellipse(o*64+45,h*64+32,6,12,.5,0,7),c.fill()}Un(c,512,512,90,.7)}),l=St(256,256,c=>{c.fillStyle="#b9b4a6",c.fillRect(0,0,256,256),Un(c,256,256,40,.4)});return{gesso:kn(i,3.4,{espelhar:!0}),madeira:kn(e(24,13),1.3,{roughness:.6}),soalho:kn(e(28,24),1.7,{roughness:.5}),movel:kn(e(18,16),.8,{roughness:.42}),pedra:kn(t,1.6,{roughness:.75,espelhar:!0}),xadrez:kn(n,2.6,{roughness:.32,bumpScale:.5}),livros:kn(s,1,{roughness:.8}),padrao:kn(a,.6,{roughness:.3,bumpScale:.6}),parede:kn(r,1.4,{roughness:1}),pano:kn(l,.8,{roughness:1,side:nn}),ouro:Fn("#a07a35",{metalness:.85,roughness:.38}),vidro:Fn("#0b0f14",{roughness:.12,metalness:.6}),loica:Fn("#d9dad2",{roughness:.25}),vermelho:Fn("#4a0d0d",{roughness:.9}),preto:Fn("#070606",{roughness:.9}),ferro:Fn("#25252a",{metalness:.7,roughness:.5}),barro:Fn("#8a5136",{roughness:.95}),papel:Fn("#d8cba8",{roughness:.95,emissive:"#3a3222",emissiveIntensity:.55}),cera:Fn("#efe3c4",{emissive:"#7a4a18",emissiveIntensity:.55}),tela:Fn("#14100c",{roughness:.55}),ramo:Fn("#2a2b1c",{roughness:.95})}},Yp=()=>{gn(211);let i=St(512,512,r=>{r.fillStyle="#2b2622",r.fillRect(0,0,512,512);for(let l=0;l<16;l++)for(let c=-1;c<8;c++)r.fillStyle=`hsl(${N(8,22)} ${N(16,34)}% ${N(15,27)}%)`,r.fillRect(c*64+l%2*32+2,l*32+2,60,28);Un(r,512,512,80,.6)}),e=St(1024,1024,r=>{r.fillStyle="#15151a",r.fillRect(0,0,1024,1024);for(let l=0;l<6;l++){let c=-N(120);for(;c<1024;){let o=N(130,250);r.fillStyle=`hsl(${N(200,235)} 6% ${N(22,34)}%)`,r.fillRect(c+3,l*171+3,o-6,165),c+=o}}for(let l=0;l<14;l++){r.strokeStyle="rgba(8,8,10,.8)",r.lineWidth=N(1,3);let c=N(1024),o=N(1024);r.beginPath(),r.moveTo(c,o);for(let h=0;h<7;h++)r.lineTo(c+=N(-40,40),o+=N(-40,40));r.stroke()}Un(r,1024,1024,110,.6)}),t=St(1024,1024,r=>{r.fillStyle="#23261a",r.fillRect(0,0,1024,1024);for(let l=0;l<9e3;l++){r.strokeStyle=`hsl(${N(50,95)} ${N(12,32)}% ${N(8,25)}%)`,r.lineWidth=N(.8,2.4);let c=N(1024),o=N(1024);r.beginPath(),r.moveTo(c,o),r.lineTo(c+N(-7,7),o-N(4,16)),r.stroke()}for(let l=0;l<260;l++)r.fillStyle=`hsl(${N(18,38)} 34% ${N(12,24)}%)`,r.beginPath(),r.ellipse(N(1024),N(1024),N(3,8),N(2,5),N(3),0,7),r.fill();Un(r,1024,1024,150,.8)}),n=St(512,512,r=>{r.fillStyle="#4c4840",r.fillRect(0,0,512,512);for(let l=0;l<5200;l++)r.fillStyle=`hsl(36 ${N(4,14)}% ${N(18,46)}%)`,r.beginPath(),r.ellipse(N(512),N(512),N(1,4),N(1,3),N(3),0,7),r.fill();Un(r,512,512,90,.5)}),s=St(512,512,r=>{r.fillStyle="#070a06",r.fillRect(0,0,512,512);for(let l=0;l<6500;l++)r.fillStyle=`hsl(${N(80,125)} ${N(16,34)}% ${N(5,21)}%)`,r.beginPath(),r.ellipse(N(512),N(512),N(2,6),N(1.5,4),N(3),0,7),r.fill()}),a=St(512,512,r=>{r.fillStyle="#8b8b86",r.fillRect(0,0,512,512);for(let l=0;l<1500;l++)r.fillStyle=N()<.6?"rgba(52,62,40,.16)":"rgba(205,205,196,.14)",r.beginPath(),r.arc(N(512),N(512),N(1,7),0,7),r.fill();for(let l=0;l<26;l++){let c=N(512),o=N(80,400),h=r.createLinearGradient(0,0,0,o);h.addColorStop(0,"rgba(20,24,18,.35)"),h.addColorStop(1,"rgba(20,24,18,0)"),r.fillStyle=h,r.fillRect(c,0,N(4,26),o)}Un(r,512,512,90,.4)});return{tijolo:kn(i,1.5,{roughness:.92,bumpScale:4}),laje:kn(e,3.4,{roughness:.34,bumpScale:2}),terra:kn(t,3,{roughness:1,bumpScale:5}),saibro:kn(n,1.6,{roughness:1,bumpScale:4}),buxo:kn(s,1.3,{roughness:1,bumpScale:9}),lapide:kn(a,1.2,{roughness:.85,bumpScale:3}),cobre:Fn("#8a4a26",{metalness:.8,roughness:.36}),agua:Fn("#020406",{roughness:.04,metalness:.5}),carvao:Fn("#08080a",{roughness:.75}),brasa:Fn("#1a0500",{emissive:"#ff4a10",emissiveIntensity:2.4}),garrafa:Fn("#0f1f14",{roughness:.12}),osso:Fn("#a99c80",{roughness:.8})}};function ch(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},l=i[0].morphTargetsRelative,c=new $t;c.morphTargetsRelative=l;let o=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,p,h),o+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in a){let u=$p(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in r){let u=r[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);let p=$p(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function $p(i){let e,t,n,s=-1,a=0;for(let o=0;o<i.length;++o){let h=i[o];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Kn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let r=new e(a),l=new Yt(r,t,n),c=0;for(let o=0;o<i.length;++o){let h=i[o];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let v=h.getComponent(d,p);l.setComponent(d+u,p,v)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var Y_=new Float64Array(1),j2=new Int32Array(Y_.buffer);var Uo=new k;function Ci(i,e,t,n,s,a){let r=2*Math.PI*s/4,l=Math.max(a-2*s,0),c=Math.PI/4;Uo.copy(e),Uo[n]=0,Uo.normalize();let o=.5*r/(r+l),h=1-Uo.angleTo(i)/c;return Math.sign(Uo[t])===1?h*o:l/(r+l)+o+o*(1-h)}var hh=class i extends jt{constructor(e=1,t=1,n=1,s=2,a=.1){let r=s*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:a},r===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new k,o=new k,h=new k(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,v=new k,m=.5/r;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(c.fromArray(u,g),o.copy(c),o.x-=Math.sign(o.x)*m,o.y-=Math.sign(o.y)*m,o.z-=Math.sign(o.z)*m,o.normalize(),u[g+0]=h.x*Math.sign(c.x)+o.x*a,u[g+1]=h.y*Math.sign(c.y)+o.y*a,u[g+2]=h.z*Math.sign(c.z)+o.z*a,d[g+0]=o.x,d[g+1]=o.y,d[g+2]=o.z,Math.floor(g/p)){case 0:v.set(1,0,0),f[y+0]=Ci(v,o,"z","y",a,n),f[y+1]=1-Ci(v,o,"y","z",a,t);break;case 1:v.set(-1,0,0),f[y+0]=1-Ci(v,o,"z","y",a,n),f[y+1]=1-Ci(v,o,"y","z",a,t);break;case 2:v.set(0,1,0),f[y+0]=1-Ci(v,o,"x","z",a,e),f[y+1]=Ci(v,o,"z","x",a,n);break;case 3:v.set(0,-1,0),f[y+0]=1-Ci(v,o,"x","z",a,e),f[y+1]=1-Ci(v,o,"z","x",a,n);break;case 4:v.set(0,0,1),f[y+0]=1-Ci(v,o,"x","y",a,e),f[y+1]=1-Ci(v,o,"y","x",a,t);break;case 5:v.set(0,0,-1),f[y+0]=Ci(v,o,"x","y",a,e),f[y+1]=1-Ci(v,o,"y","x",a,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var js=class{constructor(){this.lotes=new Map}por(e,t,n){let s=e+t.uuid;this.lotes.has(s)||this.lotes.set(s,{zona:e,mat:t,geos:[]}),this.lotes.get(s).geos.push(n.index?n.toNonIndexed():n)}caixa(e,t,n,s,a,r,l,c,o={}){let h=o.redondo?new hh(n,s,a,2,o.redondo):new jt(n,s,a),u=h.attributes.uv,d=t.userData.metros;if(!o.redondo){let f=[[a,s],[a,s],[n,a],[n,a],[n,s],[n,s]];for(let p=0;p<u.count;p++){let v=f[p/4|0];u.setXY(p,u.getX(p)*v[0]/d+r*.13,u.getY(p)*v[1]/d)}}o.rx&&h.rotateX(o.rx),o.rz&&h.rotateZ(o.rz),o.ry&&h.rotateY(o.ry),h.translate(r,l,c),this.por(e,t,h)}forma(e,t,n,s,a,r,l=0){l&&n.rotateY(l),n.translate(s,a,r),this.por(e,t,n)}fechar(e){let t={};for(let{zona:n,mat:s,geos:a}of this.lotes.values()){let r=new Je(ch(a),s);r.castShadow=n!=="chao",r.receiveShadow=!0,(t[n]??=new Ut).add(r)}for(let n of Object.values(t))e.add(n);return t}},zs=(i,e,t,n,s,a,r,l,c,o=[])=>{let u=[a,r,...o.flatMap(f=>[f.a0,f.a1])].sort((f,p)=>f-p),d=(f,p,v,m)=>{if(p-f<.001||m-v<.001)return;let g=(f+p)/2,y=p-f,C=m-v,R=s+c*.14/2;n==="x"?i.caixa(e,t,y,C,.14,g,v+C/2,R):i.caixa(e,t,.14,C,y,R,v+C/2,g)};for(let f=0;f<u.length-1;f++){let p=u[f],v=u[f+1],m=o.find(g=>g.a0<=p+.001&&g.a1>=v-.001);m?(d(p,v,0,m.y0),d(p,v,m.y1,l)):d(p,v,0,l)}},uh=(i,e)=>Ri.flatMap(t=>{let n=Qt[i],s=(a,r)=>Math.abs(a-r)<.45;return t.eixo==="z"&&(e==="n"||e==="s")&&t.x0>=n.x0&&t.x1<=n.x1&&s(e==="n"?n.z0:n.z1,(t.z0+t.z1)/2)?[{a0:t.x0,a1:t.x1,y0:0,y1:t.alto}]:t.eixo==="x"&&(e==="e"||e==="o")&&t.z0>=n.z0&&t.z1<=n.z1&&s(e==="o"?n.x0:n.x1,(t.x0+t.x1)/2)?[{a0:t.z0,a1:t.z1,y0:0,y1:t.alto}]:[]}),dh=(i,e,t)=>{let n=i.caixa.bind(i);for(let s in Qt){let a=Qt[s],r=t(s);if(!r)continue;let l=a.x1-a.x0,c=a.z1-a.z0,o=(a.x0+a.x1)/2,h=(a.z0+a.z1)/2;if(zs(i,"casa",r.parede,"x",a.z0,a.x0-.14,a.x1+.14,a.alto,-1,uh(s,"n")),zs(i,"casa",r.parede,"x",a.z1,a.x0-.14,a.x1+.14,a.alto,1,uh(s,"s")),zs(i,"casa",r.parede,"z",a.x0,a.z0,a.z1,a.alto,-1,uh(s,"o")),zs(i,"casa",r.parede,"z",a.x1,a.z0,a.z1,a.alto,1,uh(s,"e")),n("casa",r.teto,l+.3,.14,c+.3,o,a.alto+.07,h),n("chao",r.chao,l,.1,c,o,-.05,h),r.arcos)for(let u=a.z0+1.6;u<a.z1-.8;u+=3.1){let d=Math.min(1.3,l*.3,a.alto-2.2),f=new es;f.moveTo(-l/2,0),f.lineTo(l/2,0),f.lineTo(l/2,-d-.25),f.lineTo(l/2-.22,-d-.25),f.absellipse(0,-d-.25,l/2-.22,d,0,Math.PI,!1),f.lineTo(-l/2,-d-.25),f.closePath();let p=new Es(f,{depth:.34,bevelEnabled:!1,curveSegments:26}),v=p.attributes.uv;for(let m=0;m<v.count;m++)v.setXY(m,v.getX(m)/1.6,v.getY(m)/1.6);p.translate(0,0,-.17),i.forma("casa",r.arcos,p,o,a.alto,u)}}for(let s of Ri){let a=s.x1-s.x0,r=s.z1-s.z0,l=(s.x0+s.x1)/2,c=(s.z0+s.z1)/2,o=s.eixo==="z";n("chao",e.pedra,a+(o?0:.02),.1,r+(o?.02:0),l,-.047,c);for(let h of[-1,1])o?n("casa",e.pedra,.2,s.alto+.16,r+.16,l+h*(a/2+.09),s.alto/2+.08,c):n("casa",e.pedra,a+.16,s.alto+.16,.2,l,s.alto/2+.08,c+h*(r/2+.09));o?n("casa",e.pedra,a+.38,.24,r+.18,l,s.alto+.12,c):n("casa",e.pedra,a+.18,.24,r+.38,l,s.alto+.12,c)}},Fo=(i,e,t,n,s,a,r)=>{i.caixa("casa",e,s,.07,a,t,r-.035,n);for(let l of[-1,1])for(let c of[-1,1])i.caixa("casa",e,.1,r-.07,.1,t+l*(s/2-.09),(r-.07)/2,n+c*(a/2-.09));i.caixa("casa",e,s-.16,.12,a-.16,t,r-.13,n),ct(t-s/2,t+s/2,n-a/2,n+a/2,!1)},ei=(i,e,t,n,s,a,r,l,c=18)=>i.forma("casa",e,new Vt(n,t,s,c),a,r+s/2,l);var _n=["#0d2a6b","#1b3f91","#3d66b4","#7c9cd1","#b7c9e6"],yn=2048,Wi=1024,$_=868,Gn=yn/28,sn={colunas:4,linhas:5,peca:Gn*2,x:Gn*10,y:Gn*2.5},Z_=(i,e)=>{let t=(s,a,r,l,c,o=26)=>{i.fillStyle=l;for(let h=0;h<o;h++){i.globalAlpha=c*N(.4,1);let u=N(6.28),d=r*Math.sqrt(N());i.beginPath(),i.ellipse(s+Math.cos(u)*d,a+Math.sin(u)*d*.7,N(r*.12,r*.34),N(r*.07,r*.2),N(3),0,7),i.fill()}i.globalAlpha=1};i.fillStyle="#eceee9",i.fillRect(0,0,yn,Wi);for(let s=0;s<46;s++)t(N(150,yn-150),N(140,390),N(40,110),_n[4],.18,8);for(let s=0;s<3;s++){i.fillStyle=_n[4-s],i.globalAlpha=.55,i.beginPath(),i.moveTo(130,Wi);for(let a=130;a<=yn-130;a+=14)i.lineTo(a,470+s*90+230*(Vi(a/260+s*9+e*3,s,4)-.5));i.lineTo(yn-130,Wi),i.fill()}i.globalAlpha=1;let n=e%2?360:1430;if(e%3){i.fillStyle=_n[3],i.fillRect(n,410,260,110),i.fillStyle=_n[2];for(let s=0;s<9;s++)i.fillRect(n+15+s*27,430,12,28),i.fillRect(n+15+s*27,475,12,28);i.beginPath(),i.moveTo(n-10,410),i.lineTo(n+130,352),i.lineTo(n+270,410),i.fill()}else i.fillStyle=_n[3],i.fillRect(n+90,330,70,200),i.beginPath(),i.moveTo(n+80,330),i.lineTo(n+125,260),i.lineTo(n+170,330),i.fill();for(let s of[240,1800,e%2?1500:560]){i.strokeStyle=_n[0];for(let a=0;a<9;a++)i.lineWidth=N(5,20),i.globalAlpha=.7,i.beginPath(),i.moveTo(s+N(-14,14),850),i.quadraticCurveTo(s+N(-40,40),560,s+N(-110,110),N(220,400)),i.stroke();i.globalAlpha=1;for(let a=0;a<30;a++)t(s+N(-160,160),N(170,450),N(30,75),_n[N(4)|0],.42,14)}for(let s=0;s<700;s++){i.strokeStyle=_n[N(3)|0],i.globalAlpha=.4,i.lineWidth=N(1,4);let a=N(140,yn-140),r=N(740,885);i.beginPath(),i.moveTo(a,r),i.lineTo(a+N(-9,9),r-N(8,34)),i.stroke()}i.globalAlpha=1},j_=i=>{i.fillStyle="#dfe6ee",i.fillRect(0,0,yn,128),i.fillRect(0,Wi-128,yn,128),i.fillRect(0,0,128,Wi),i.fillRect(yn-128,0,128,Wi);let e=(t,n,s)=>{for(let a=0;a<3;a++){i.strokeStyle=_n[a],i.lineWidth=13-a*4,i.beginPath();for(let r=0;r<9;r+=.15){let l=42*(1-r/10)-a*4;i.lineTo(t+s*Math.cos(r)*l,n+Math.sin(r)*l)}i.stroke()}for(let a=0;a<5;a++)i.fillStyle=_n[1],i.globalAlpha=.5,i.beginPath(),i.ellipse(t+62+N(-10,10),n+N(-16,16),N(4,9),N(3,6),N(3),0,7),i.fill(),i.globalAlpha=1};for(let t=64;t<yn;t+=128)for(let n of[64,Wi-64])e(t,n,(t/128|0)%2?1:-1);for(let t=192;t<Wi-128;t+=128)for(let n of[64,yn-64])e(n,t,(t/128|0)%2?1:-1);i.strokeStyle=_n[0],i.lineWidth=8,i.strokeRect(122,122,yn-244,Wi-244),i.lineWidth=5,i.strokeRect(6,6,yn-12,Wi-12)},J_=(i,e)=>t=>{let n=new Path2D;n.moveTo(i(t[0][0]),e(t[0][1]));for(let s=1;s<t.length;s++){let a=t[s],r=t[s+1]||a;n.quadraticCurveTo(i(a[0]),e(a[1]),i((a[0]+r[0])/2),e((a[1]+r[1])/2))}return n.closePath(),n},fh=[[[-6,190],[-34,190],[-30,95],[-22,20],[-48,4],[-46,0],[-8,0],[-10,90],[-4,190]],[[4,190],[34,190],[32,95],[26,20],[50,4],[46,0],[10,0],[10,90],[4,190]],[[-20,410],[-58,396],[-52,300],[-46,260],[-88,120],[-60,112],[0,150],[60,112],[90,120],[46,260],[52,300],[58,396],[20,410]],[[42,398],[68,388],[92,300],[126,264],[120,246],[78,276],[46,330]],[[-42,398],[-68,380],[-78,290],[-50,240],[-40,262],[-54,300],[-44,350]],[[-26,470],[-34,430],[-24,408],[24,408],[34,430],[26,470]]],K_=[[-74,474],[-30,484],[-26,516],[0,524],[26,516],[30,484],[74,474],[40,464],[-40,464]],Q_=[[[-26,258],[-96,226],[-150,150],[-164,40],[-172,0],[172,0],[164,40],[150,150],[96,226],[26,258]],[[-18,408],[-50,392],[-44,330],[-24,256],[24,256],[44,330],[50,392],[18,408]],[[42,394],[66,384],[92,306],[126,268],[120,250],[78,274],[44,330]],[[-42,394],[-62,376],[-74,312],[-88,262],[-52,238],[-20,246],[-44,276],[-50,330]]],ey=[[-30,462],[-36,430],[-22,404],[22,404],[36,430],[30,462],[34,520],[18,556],[-18,556],[-34,520]],ty=[[-34,470],[-40,430],[-24,408],[24,408],[40,430],[34,470],[18,494],[-18,494]],ny=[[[-18,408],[-56,392],[-62,200],[-84,0],[84,0],[62,200],[56,392],[18,408]],fh[3],fh[4],fh[5]],iy={bengala:[[[118,300],[126,300],[124,0],[118,0]]],bordao:[[[116,420],[126,420],[128,0],[118,0]]],gaiola:[[[88,236],[160,236],[166,130],[82,130]],[[104,236],[124,268],[144,236]]],jarro:[[[104,250],[142,250],[134,222],[156,180],[138,130],[108,130],[90,180],[112,222]]],rosa:[[[118,200],[124,200],[126,300],[120,300]],[[104,312],[112,336],[130,340],[146,324],[138,302],[118,298]]],livro:[[[84,300],[146,306],[150,232],[88,226]]],leque:[[[118,252],[52,318],[74,356],[122,372],[170,356],[192,318],[126,252]]],boneca:[[[108,250],[136,250],[150,180],[94,180]],[[112,276],[132,276],[134,252],[110,252]]],alaude:[[[40,220],[90,200],[112,240],[84,290],[44,280]],[[98,256],[176,330],[184,320],[108,240]]],espingarda:[[[112,60],[126,60],[134,440],[126,440]]],colher:[[[118,240],[126,240],[130,360],[122,360]],[[112,356],[110,392],[126,404],[142,392],[140,356]]],pincel:[[[118,240],[124,240],[152,330],[146,332]],[[144,328],[154,326],[164,364],[150,350]]]},dd=[null,{nome:"Fern\xE3o",m:1,objeto:"bengala",texto:"O fidalgo da bengala. O verniz do rosto est\xE1 gasto, como se muita gente lhe tivesse tocado."},{nome:"D. Constan\xE7a",objeto:"gaiola",texto:"Uma senhora com uma gaiola na m\xE3o. A gaiola est\xE1 vazia."},{nome:"Joaquina",criada:1,objeto:"jarro",texto:"A criada do jarro. Est\xE1 virada para a porta, n\xE3o para quem a pintou."},{nome:"Baltasar",m:1,venda:1,objeto:"bordao",texto:"Um homem vendado, com um bord\xE3o. Tem a cabe\xE7a inclinada. Est\xE1 a ouvir."},{nome:"D. Mariana",objeto:"rosa",texto:"Uma senhora com uma rosa. As p\xE9talas do ch\xE3o foram pintadas depois."},{nome:"Padre In\xE1cio",padre:1,objeto:"livro",texto:"Um padre com o livro fechado. Tem o dedo a marcar uma p\xE1gina."},{nome:"D. Leonor",objeto:"leque",texto:"Uma senhora com um leque aberto. \xC9 a \xFAnica que olha a direito para ti."},{nome:"Rosa",crianca:1,objeto:"boneca",texto:"Uma crian\xE7a com uma boneca. A boneca tem a cara mais acabada do que ela."},{nome:"Lu\xEDs",m:1,objeto:"alaude",texto:"Um m\xFAsico com um ala\xFAde. Faltam-lhe as cordas."},{nome:"Tom\xE9",m:1,objeto:"espingarda",texto:"Um ca\xE7ador. N\xE3o h\xE1 ca\xE7a nenhuma no painel."},{nome:"Benta",criada:1,objeto:"colher",texto:"Uma cozinheira com uma colher de pau. Tem a boca aberta."},{nome:"Gaspar Teles",m:1,objeto:"pincel",texto:"O mestre pintor, com o pincel na m\xE3o. A assinatura continua para fora do azulejo."}],sy=i=>{let e=i.padre?ny:i.m?fh:Q_,t=i.padre?[]:i.m?[K_]:[i.criada||i.crianca?ty:ey];return[...e,...t,...iy[i.objeto]]},ay=(i,e,t)=>{let n=e.crianca?.92:1.26,s=yn/2,a=o=>s+o*n,r=o=>$_-o*n,l=J_(a,r),c=sy(e).map(l);if(t){i.save(),i.fillStyle="#f6f5ec",i.shadowColor="#fff",i.shadowBlur=14;for(let o of c)i.fill(o);i.beginPath(),i.ellipse(a(0),r(438),22*n,30*n,0,0,7),i.fill(),i.restore(),i.save(),i.globalAlpha=.55,i.strokeStyle=_n[1],i.lineWidth=5,i.setLineDash([46,16,14,12]);for(let o of c.slice(0,e.m?5:2))i.stroke(o);i.restore();return}for(let o of c){i.fillStyle="#d3deeb",i.fill(o),i.save(),i.clip(o);for(let h=0;h<40;h++){i.strokeStyle=_n[N(4)|0],i.globalAlpha=N(.2,.6),i.lineWidth=N(3,14)*n;let u=N(-1,1),d=N(0,500);i.beginPath(),i.moveTo(a(u*40),r(d+130)),i.quadraticCurveTo(a(u*70+N(-14,14)),r(d+50),a(u*(e.m?90:150)),r(d-60)),i.stroke()}i.globalAlpha=.45,i.fillStyle=_n[0],i.fillRect(a(-200),r(570),186*n,600*n),i.restore(),i.globalAlpha=.9,i.strokeStyle=_n[0],i.lineWidth=N(2.4,4.2)*n,i.stroke(o)}if(i.globalAlpha=1,i.fillStyle="#f0f3f4",i.beginPath(),i.ellipse(a(1),r(440),20*n,28*n,0,0,7),i.fill(),i.strokeStyle=_n[1],i.lineWidth=2.5,i.stroke(),i.fillStyle=_n[0],i.strokeStyle=_n[0],e.venda)i.fillRect(a(-20),r(454),42*n,13*n);else for(let o of[-1,1])i.beginPath(),i.ellipse(a(o*8+1),r(446),4.4*n,2.8*n,0,0,7),i.fill(),i.lineWidth=2,i.beginPath(),i.moveTo(a(o*13+1),r(455)),i.lineTo(a(o*4+1),r(454)),i.stroke();if(i.lineWidth=2.4,i.beginPath(),i.moveTo(a(1),r(446)),i.lineTo(a(5),r(434)),i.lineTo(a(0),r(432)),i.stroke(),i.fillRect(a(-5),r(424),11*n,3*n),e.objeto==="leque"){i.lineWidth=3;for(let o=0;o<9;o++){let h=.55+o/8*2.04;i.beginPath(),i.moveTo(a(122),r(254)),i.lineTo(a(122+Math.cos(h)*96),r(254+Math.sin(h)*112)),i.stroke()}}if(e.objeto==="gaiola"){i.lineWidth=3;for(let o=1;o<7;o++)i.beginPath(),i.moveTo(a(88+o*11),r(234)),i.lineTo(a(84+o*12),r(132)),i.stroke()}},ry=i=>{for(let e=0;e<28;e++)for(let t=0;t<14;t++){let n=e*Gn,s=t*Gn;i.fillStyle=`rgba(${N()<.5?"20,30,60":"255,250,225"},${N(.09)})`,i.fillRect(n,s,Gn,Gn),N()<.045&&(i.strokeStyle="#3a3a44",i.lineWidth=1.8,i.beginPath(),i.moveTo(n+N(Gn),s),i.lineTo(n+N(Gn),s+Gn/2),i.lineTo(n+N(Gn),s+Gn),i.stroke())}i.strokeStyle="rgba(60,60,70,.55)",i.lineWidth=2.6,i.beginPath();for(let e=0;e<=28;e++)i.moveTo(e*Gn,0),i.lineTo(e*Gn,Wi);for(let e=0;e<=14;e++)i.moveTo(0,e*Gn),i.lineTo(yn,e*Gn);i.stroke()},oy=(i,e,t,n)=>{i.save(),i.fillStyle="#7a6b54",i.fillRect(e,t,n,n),i.beginPath(),i.rect(e,t,n,n),i.clip();for(let s=0;s<40;s++)i.fillStyle=N()<.5?"rgba(40,30,20,.3)":"rgba(190,175,145,.3)",i.fillRect(e+N(n),t+N(n),N(3,16),N(2,7));i.strokeStyle="rgba(20,14,8,.8)",i.lineWidth=7,i.strokeRect(e,t,n,n),i.restore()},os=class{constructor(e,t=1280){this.n=e,this.figura=dd[e],this.buracos=new Set,this.vazio=!1,this.canvas=document.createElement("canvas"),this.canvas.width=t,this.canvas.height=t/2,this.desenhar()}inteira(e,t=!1){return St(e,e/2,n=>{n.scale(e/yn,e/yn),n.lineCap="round",gn(1e3+this.n*77),Z_(n,this.n),this.figura&&ay(n,this.figura,t),gn(500+this.n),j_(n),ry(n)})}desenhar(){let e=this.canvas.getContext("2d"),t=this.canvas.width,n=this.vazio?"cv":"cc";this[n]??=this.inteira(t,this.vazio),e.setTransform(1,0,0,1,0,0),e.drawImage(this[n],0,0),e.scale(t/yn,t/yn),gn(33+this.n);for(let s of this.buracos)oy(e,sn.x+s%sn.colunas*sn.peca,sn.y+Math.floor(s/sn.colunas)*sn.peca,sn.peca);this.textura&&(this.textura.needsUpdate=!0)}peca(e,t=180){return this.grande??=this.inteira(yn),St(t,t,n=>n.drawImage(this.grande,sn.x+e%sn.colunas*sn.peca,sn.y+Math.floor(e/sn.colunas)*sn.peca,sn.peca,sn.peca,0,0,t,t))}};var ti=(i,e,t,n,s,a)=>Math.exp(-(((i-t)/s)**2+((e-n)/a)**2)),Js=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},vr=({boca:i=0,buraco:e=0,oca:t=!1,lagrimas:n=0,malha:s=120}={})=>{let a=new hn(1,s,s),r=a.attributes.position,l=[];for(let c=0;c<r.count;c++){let o=r.getX(c),h=r.getY(c),u=r.getZ(c),d=1,f=0;if(u>0){let v=o,m=h,g=ti(Math.abs(o),h,.34,.1,.18,.16),y=ti(o,h,0,-.5-i*.12,.15+i*.17,.05+i*.3),C=ti(o,h,0,-.13,.09,.24),R=ti(Math.abs(o),h,.5,-.32,.17,.27),A=ti(Math.abs(o),h,.3,.32,.26,.08),b=ti(Math.abs(o),h,.1,-.27,.07,.05),x=ti(o,h,0,-.66-i*.34,.2,.07);if(u+=u*(-g*.5-y*(.1+i*.85)+C*.25-R*.24+A*.12+b*.07+x*.05),d=1-Math.min(.985,g*1.7+Js(.24,.42,y)*Math.min(1,.55+i)+R*.35),f=Math.min(1,ti(o,h,0,-.55-i*.12,.27+i*.1,.16+i*.34)*1.1+ti(Math.abs(o),h,.34,.06,.26,.22)*.55),n)for(let P of[-.36,-.27,.3,.38])m<.08&&(d*=1-n*.9*Math.exp(-(((v-P-Math.sin(m*9+P*20)*.02)/.028)**2))*Js(-.5-Math.abs(P),-.2,m));let M=!t&&!e?1:1+.32*(Vi(v*5+3,m*5,2)-.4)+.12*Math.sign(Math.sin(Math.atan2(m,v)*9)),D=t?Math.hypot(v/.62,(m+.12)/.78)/M:e?Math.hypot(v-.36,m-.2)/(e*M):9;D<1?(u=u*.15-.25,d=.012):D<1.1?d=1.25:D<1.45&&(f=Math.max(f,(1.45-D)*2.6))}let p=h<0?1+h*.42:1;o*=.72*p,h*=h<0?1.2+i*.22:1,u*=.9,r.setXYZ(c,o,h,u),l.push(d,d*(1-f*.68),d*(1-f*.72))}return a.setAttribute("color",new mt(l,3)),a.computeVertexNormals(),a},mh=()=>{gn(63);let i=St(1024,1024,n=>{n.fillStyle="#c9cbc4",n.fillRect(0,0,1024,1024);for(let s=0;s<520;s++){n.strokeStyle=_n[N(4)|0],n.globalAlpha=N(.2,.6),n.lineWidth=N(2,13);let a=N(1024),r=N(1024);n.beginPath(),n.moveTo(a,r),n.quadraticCurveTo(a+N(-30,30),r+90,a+N(-16,16),r+N(80,260)),n.stroke()}n.globalAlpha=.9,n.strokeStyle="#07080d";for(let s=0;s<34;s++){let a=N(1024),r=N(1024),l=N(6.3);for(let c=0;c<12;c++)n.lineWidth=Math.max(.8,5-c*.4),n.beginPath(),n.moveTo(a,r),l+=N(-.7,.7),n.lineTo(a+=Math.cos(l)*26,r+=Math.sin(l)*26),n.stroke()}for(let s=0;s<40;s++){let a=N(1024),r=N(700),l=N(80,320),c=n.createLinearGradient(0,r,0,r+l);c.addColorStop(0,"rgba(4,6,16,.8)"),c.addColorStop(1,"rgba(4,6,16,0)"),n.fillStyle=c,n.fillRect(a,r,N(3,11),l)}for(let s=0;s<46;s++){let a=N(1024),r=N(1024),l=N(120,420),c=n.createLinearGradient(0,r,0,r+l);c.addColorStop(0,"rgba(58,6,6,.75)"),c.addColorStop(1,"rgba(40,4,4,0)"),n.fillStyle=c,n.fillRect(a,r,N(4,22),l)}n.globalAlpha=1,n.strokeStyle="#2f323c",n.lineWidth=3,n.beginPath();for(let s=0;s<=1024;s+=128)n.moveTo(s,0),n.lineTo(s,1024),n.moveTo(0,s),n.lineTo(1024,s);n.stroke(),Un(n,1024,1024,150,.75)}),e=St(1024,1024,n=>{n.fillStyle="#dcdcd4",n.fillRect(0,0,1024,1024),n.strokeStyle="#0a0b10";for(let s=0;s<46;s++){let a=N(1024),r=N(1024),l=N(6.3);for(let c=0;c<9;c++)n.lineWidth=N(.6,3),n.beginPath(),n.moveTo(a,r),l+=N(-.8,.8),n.lineTo(a+=Math.cos(l)*30,r+=Math.sin(l)*30),n.stroke()}Un(n,1024,1024,120,.45)}),t=new Mn({color:new $e(2.2,2.1,1.8),fog:!1});return{pano:new Jt({map:Do(i),roughness:.3,side:nn,vertexColors:!0}),pele:new Jt({map:Do(e),roughness:.24,vertexColors:!0,side:nn}),cabelo:new Jt({color:"#11131a",roughness:.45}),dente:new Jt({vertexColors:!0,roughness:.3}),ferro:new Jt({color:"#3a2c1c",metalness:.8,roughness:.45}),ponto:t}},ly=(i,e)=>{for(let t of["position","normal","color"])i.attributes[t]&&e.attributes[t]&&(i.morphAttributes[t]=[e.attributes[t]]);return i},Zp=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new Yt(n,3)),i},fd=i=>ch(i.map(e=>{let t=e.index?e.toNonIndexed():e;return t.attributes.color?t:Zp(t,[1,1,1])})),No=(i,e,t,n)=>new ma(new Vs(i),e,t,n),ph=(i,e)=>new hn(i,14,12).translate(e.x,e.y,e.z),cy=(i,e,t,n)=>{let s=Math.abs(t.y)>.8?Ve(0,0,1):Ve(1,0,0);for(let a=0;a<5;a++){let r=a-2,l=e.clone().addScaledVector(s,r*.013),c=l.clone().addScaledVector(t,n*.45).addScaledVector(s,r*.02).add(Ve(0,.028,0)),o=c.clone().addScaledVector(t,n*(a%4?.62:.4)).addScaledVector(s,r*.008).add(Ve(0,-.055,0));i.push(No([l,c],4,.0075,6),ph(.0105,c),new Vt(.0012,.0072,c.distanceTo(o),7).applyQuaternion(new Ln().setFromUnitVectors(Ve(0,1,0),o.clone().sub(c).normalize())).translate((c.x+o.x)/2,(c.y+o.y)/2,(c.z+o.z)/2))}};var jp=(i,e,{alcance:t=0,boca:n=.5,inclina:s=0,curva:a=.2})=>{gn(19+Math.round(n*10));let r=2.02,l=d=>{let f=new jn(new mi([[.4,0],[.31,.45],[.24,.95],[.225,1.3],[.2,1.5],[.085,1.62],[.082,1.72],[.108,1.84],[.1,1.94],[.068,2],[.001,r]].map(m=>new ue(...m))).getPoints(150),190,Math.PI),p=f.attributes.position,v=[];for(let m=0;m<p.count;m++){let g=p.getX(m),y=p.getY(m),C=p.getZ(m),R=1,A=Math.atan2(g,C),b=Math.max(0,1-y/1.62),x=Math.sin(A*9+Vi(A*2+9,y,2)*5)*.5+Math.sin(A*21+y*2)*.25,M=1+(.05+b*.2)*x;if(g*=M*(y>1.25&&y<1.6?1.12:1),C*=M*.8,R-=.28*Math.max(0,-x),C>0){let F=ti(Math.abs(g),y,.038,1.865,.021,.026),V=ti(g,y,0,1.745-d*.02,.022+d*.004,.016+d*.034),L=ti(g,y,0,1.815,.012,.03),X=ti(Math.abs(g),y,.055,1.77,.02,.045);C+=L*.022-F*.05-V*.075-X*.022,R-=Math.min(.975,Js(.2,.7,F)+Js(.25,.6,V)+X*.25);for(let[Z,ee]of[[-.036,1.42],[.041,1.2],[.004,1]])y<(Z===.004?1.73:1.85)&&y>ee&&(R*=1-.75*Math.exp(-(((g-Z-Math.sin(y*15+Z*90)*.006)/(.007+(1.85-y)*.022))**2))*Js(ee,ee+.35,y))}R*=(.25+.75*Js(0,.75,y))*(.72+.4*Vi(A*4+3,y*4,3));let D=s*Js(1.5,1.72,y),P=g*Math.cos(D)-(y-1.6)*Math.sin(D)*(y>1.5?1:0),_=y<.05?y+.09*Math.max(0,Math.sin(A*9)+Math.sin(A*4)):y-Math.abs(g*Math.sin(D)),E=a*Js(1,1.5,y),S=_-1.1;if(y>1){let F=C;C=F*Math.cos(E)+S*Math.sin(E),_=1.1+S*Math.cos(E)-F*Math.sin(E)}R=Math.max(.015,R),p.setXYZ(m,P,_,C);let z=C>0?Math.min(.8,ti(g,y,0,1.68-d*.03,.06,.12)+ti(g,y,.01,1.45,.05,.2)*.6):0;v.push(R,R*(.97-z*.55),R*(.9-z*.6))}return f.setAttribute("color",new mt(v,3)),f.computeVertexNormals(),f},c=new Je(ly(l(n),l(n+2)),i),o=[],h=[],u=new Ut;for(let d of[-1,1]){let f=Ve(d*.17,1.4,.1),p=t?Ve(d*.17,1.3+d*.06,.24+t*.42):Ve(d*.3,.72,.16),v=f.clone().lerp(p,.5).add(Ve(d*.07,-.05,-.02)),m=No([f,v,p.clone().lerp(v,.25)],20,.05,14),g=m.attributes.position;for(let y=0;y<g.count;y++){let C=Math.floor(y/15)/20;g.setY(y,g.getY(y)-(g.getY(y)<1.4,0)-(y%15>6?C*(t?.13:.02):0))}m.computeVertexNormals(),h.push(Zp(m,[.6,.58,.54])),o.push(No([v,p],6,.018,8)),cy(o,p,p.clone().sub(v).normalize(),.27)}for(let[d,f]of[[fd(o),e],[fd(h),i]]){let p=new Je(d,f);p.castShadow=p.receiveShadow=!0,u.add(p)}return c.castShadow=c.receiveShadow=!0,u.add(c),u},gh=i=>{gn(29);let e=new Ut;for(let t of[-1,1]){let n=[],s=Ve(t*.27,-.07,-.34),a=Ve(t*.5,-.42,-.12);n.push(No([a,Ve(t*.43,-.24,-.24),s],14,.021,10),ph(.031,s));for(let l=0;l<5;l++){let c=-.35+l*.33,o=Math.cos(c),h=Math.sin(c),u=s.clone().add(Ve(0,l*.012-.02,0)),d=u.clone().add(Ve(-t*.035*o,.12*h+.045,-.02)),f=d.clone().add(Ve(-t*.085*o,.035*h,.02)),p=f.clone().add(Ve(-t*.075,-.012,.05));n.push(No([u,d,f],12,.0085,7),ph(.0125,d),ph(.0105,f),new Vt(8e-4,.0078,f.distanceTo(p),7).applyQuaternion(new Ln().setFromUnitVectors(Ve(0,1,0),p.clone().sub(f).normalize())).translate((f.x+p.x)/2,(f.y+p.y)/2,(f.z+p.z)/2))}let r=new Je(fd(n),i.pele);r.userData.q=t,e.add(r)}return e};var pd=Ve(-1,.56,.22).normalize(),Jp=[[12.6,-25.4,0],[15.4,-24.6,0],[17.4,-25.8,1],[13.2,-27.6,1],[15.4,-27.2,0],[17.4,-28.4,1],[12.4,-29.8,0],[15,-29.6,1],[16.8,-30.6,0]],Kp=Jp.flatMap(([i,e,t])=>[[i,e,t,1],[i,e,t,-1]]),_r={},Qp=[1,5];{let i=1;for(let e=0;e<8;e++)for(let t of[-1,1]){if(t>0&&Qp.includes(e))continue;let n=e===7?t<0?"tapado":"vazio":null;_r[n??i++]={lado:t,x:t*2.58,z:-2-4*e}}}var hy=(i,e,t,n,s,a)=>{let r=i.distanceTo(e),l=new Vt(n,t,r,24,1,!0);l.translate(0,r/2,0);let c=new Zt({transparent:!0,depthWrite:!1,side:nn,blending:Jn,uniforms:{c:{value:new $e(s)},o:{value:a},L:{value:r}},vertexShader:"varying vec3 n,v;varying float h;uniform float L;void main(){h=position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v;varying float h;uniform vec3 c;uniform float o;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.8);float a=e*pow(clamp(1.-h,0.,1.),1.1)*o*smoothstep(.3,1.6,length(v));gl_FragColor=vec4(c*a,a);}"}),o=new Je(l,c);return o.position.copy(i),o.quaternion.setFromUnitVectors(Ve(0,1,0),e.clone().sub(i).normalize()),o},uy=()=>new Promise(i=>setTimeout(i)),e0=async(i,e,t,n)=>{gn(41);let s=new js,a=s.caixa.bind(s),r=(_,E)=>Ri.flatMap(S=>{let z=Qt[_],F=(V,L)=>Math.abs(V-L)<.45;return S.eixo==="z"&&(E==="n"||E==="s")&&S.x0>=z.x0&&S.x1<=z.x1&&F(E==="n"?z.z0:z.z1,(S.z0+S.z1)/2)?[{a0:S.x0,a1:S.x1,y0:0,y1:S.alto}]:S.eixo==="x"&&(E==="e"||E==="o")&&S.z0>=z.z0&&S.z1<=z.z1&&F(E==="o"?z.x0:z.x1,(S.x0+S.x1)/2)?[{a0:S.z0,a1:S.z1,y0:0,y1:S.alto}]:[]});for(let _ in Qt){let E=Qt[_],S=_==="galeria"?"galeria":"casa",z=_==="corredor"?e.padrao:_==="quarto"||_==="jantar"||_==="arquivo"?e.parede:e.gesso,F=_==="galeria"?Array.from({length:8},(ee,Se)=>({a0:-2-4*Se-.7,a1:-2-4*Se+.7,y0:2.65,y1:4.75})):[];zs(s,S,z,"x",E.z0,E.x0-.14,E.x1+.14,E.alto,-1,r(_,"n")),zs(s,S,z,"x",E.z1,E.x0-.14,E.x1+.14,E.alto,1,r(_,"s")),zs(s,S,z,"z",E.x0,E.z0,E.z1,E.alto,-1,[...r(_,"o"),...F]),zs(s,S,z,"z",E.x1,E.z0,E.z1,E.alto,1,r(_,"e"));let V=E.x1-E.x0,L=E.z1-E.z0,X=(E.x0+E.x1)/2,Z=(E.z0+E.z1)/2;if(_==="estufa"){for(let ee=E.x0;ee<=E.x1+.1;ee+=1.2)a(S,e.ferro,.05,.1,L+.2,ee,E.alto+.05,Z);for(let ee=E.z0;ee<=E.z1+.1;ee+=1)a(S,e.ferro,V+.2,.08,.04,X,E.alto+.05,ee);a("chao",e.pedra,V,.1,L,X,-.05,Z);continue}if(a(S,_==="corredor"?e.gesso:e.madeira,V+.3,.14,L+.3,X,E.alto+.07,Z),_!=="galeria"&&a("chao",_==="corredor"?e.pedra:e.soalho,V,.1,L,X,-.05,Z),_!=="corredor")for(let ee=E.z0+1.3;ee<E.z1;ee+=2)a(S,e.madeira,V,.18,.2,X,E.alto-.09,ee);if(_!=="galeria"&&_!=="corredor")for(let[ee,Se,Re,ot]of[[V,.04,X,E.z0+.02],[.04,L,E.x1-.02,Z]])a("casa",e.madeira,ee,.16,Se,Re,.08,ot)}for(let _ of Ri){let E=_.x1-_.x0,S=_.z1-_.z0,z=(_.x0+_.x1)/2,F=(_.z0+_.z1)/2;if(a("chao",e.pedra,E+(_.eixo==="x"?.02:0),.1,S+(_.eixo==="z"?.02:0),z,-.047,F),_.eixo==="z"){for(let V of[-1,1])a("casa",e.pedra,.16,_.alto+.16,S+.1,z+V*(E/2+.07),_.alto/2+.08,F);a("casa",e.pedra,E+.3,.2,S+.12,z,_.alto+.1,F)}else{for(let V of[-1,1])a("casa",e.pedra,E+.1,_.alto+.16,.16,z,_.alto/2+.08,F+V*(S/2+.07));a("casa",e.pedra,E+.12,.2,S+.3,z,_.alto+.1,F)}}for(let _=0;_<8;_++){let E=-2-4*_;for(let S of[-1,1])_&&a("galeria",e.pedra,.12,5.2,.3,S*2.56,2.6,E+2),!(S>0&&Qp.includes(_))&&(a("galeria",e.pedra,.08,.28,3.7,S*2.57,.14,E),a("galeria",e.pedra,.1,.1,3.7,S*2.56,2.24,E));for(let S of[-.35,0,.35])a("galeria",e.madeira,.05,2.1,.045,-2.68,3.7,E+S);for(let S=1;S<4;S++)a("galeria",e.madeira,.05,.045,1.4,-2.68,2.65+S*.52,E);a("galeria",e.ouro,.07,1.7,1.3,2.57,3.6,E),a("galeria",e.tela,.08,1.46,1.06,2.56,3.6,E)}for(let[_,E,S]of[[-32,1,"galeria"],[7,-1,"casa"]]){a(S,e.pedra,2.3,3,.1,0,1.5,_+E*.03);for(let z of[-1,1]){a(S,e.movel,.86,2.6,.1,z*.45,1.3,_+E*.09);for(let F of[.7,1.85])a(S,e.madeira,.58,.8,.04,z*.45,F,_+E*.15)}s.forma(S,e.ouro,new hn(.05,14,10),.12,1.15,_+E*.2)}let l=new dn(3.7,2.5,90,12),c=l.attributes.position;for(let _=0;_<c.count;_++)c.setZ(_,.06+.035*Math.sin(c.getX(_)*9)+.02*Math.sin(c.getX(_)*23));l.computeVertexNormals();let o=new Je(l,e.pano);o.position.set(-2.58,1.25,_r.tapado.z),o.rotation.y=Math.PI/2,o.receiveShadow=!0,i.add(o);let h=(_,E,S,z,F,V=e.movel)=>{a("casa",V,S,.06,z,_,F-.03,E);for(let L of[-1,1])for(let X of[-1,1])a("casa",V,.08,F-.06,.08,_+L*(S/2-.08),(F-.06)/2,E+X*(z/2-.08));a("casa",V,S-.16,.1,z-.16,_,F-.12,E),ct(_-S/2,_+S/2,E-z/2,E+z/2,!1)};h(-1.9,3.4,1.8,.95,.86),h(3.35,4.2,.95,2.4,.86);for(let _=0;_<16;_++)a("casa",N()<.3?e.barro:e.padrao,.145,.016,.145,3.35+N(-.3,.3),.87+_%3*.017,4.2+N(-1,1),{ry:N(3)});let u=(_,E,S,z,F,V,L)=>s.forma("casa",_,new Vt(S,E,z,20),F,V+z/2,L);for(let _=0;_<7;_++)u(_%2?e.barro:e.gesso,.05,.065,.13,-3.75,1.36,1.4+_*.36),u(e.barro,.07,.05,.2,-3.75,1.86,1.5+_*.42);for(let _ of[1.33,1.83])a("casa",e.movel,.34,.04,3,-3.82,_,2.6);a("casa",e.movel,.7,1.95,1.5,3.62,.98,1.6),ct(3.2,4,.8,2.4),a("casa",e.movel,1,.5,2,-3.4,.25,5.6),a("casa",e.pano,.98,.16,1.96,-3.4,.56,5.6,{redondo:.07}),ct(-4,-2.85,4.5,6.7,!1);let d=(_,E,S,z)=>{let F=z>S;a("casa",e.movel,S,.1,z,_,.05,E),a("casa",e.movel,S,.08,z,_,2.96,E);for(let V=0;V<3;V++)a("casa",e.livros,F?S*.8:S-.08,.9,F?z-.08:z*.8,_,.55+V*.96,E);for(let V=1;V<3;V++)a("casa",e.movel,S,.05,z,_,.06+V*.96,E);for(let V of[-1,1])a("casa",e.movel,F?S:.06,3,F?.06:z,_+(F?0:V*S/2),1.5,E+(F?V*z/2:0));ct(_-S/2,_+S/2,E-z/2,E+z/2)};d(10.38,-3.75,.42,2.7),d(10.38,-8.35,.42,2.4),d(5.2,-2.22,3.4,.42),d(8.6,-2.22,2.6,.42),d(4.9,-9.58,3,.42),d(8.05,-5.7,.5,2.6),h(5.7,-6.1,2.1,1.05,.8),a("casa",e.movel,.5,.06,.5,5.6,.46,-7.1),a("casa",e.movel,.5,.65,.06,5.6,.8,-7.34),ct(5.35,5.85,-7.38,-6.85,!1);for(let[_,E,S]of[[8.72,-12,.5],[8.68,-12.55,.42],[7.3,-15.4,.55]])a("casa",e.madeira,S,S,S,_,S/2,E,{ry:N(.3)}),ct(_-S/2,_+S/2,E-S/2,E+S/2,!1);for(let _=0;_<6;_++)a("casa",e.ferro,.05,.05,.08,7.05,1.8,-11.4-_*.5),_%2&&a("casa",e.pano,.05,.9,.3,7.06,1.35,-11.4-_*.5,{redondo:.02});let f=new es([[0,0],[2.3,0],[2.2,.45],[1.2,.62],[.7,.95],[0,1]].map(_=>new ue(..._))),p=new Es(f,{depth:.24,bevelEnabled:!1});p.rotateX(-Math.PI/2),s.forma("casa",e.movel,p,6,.68,-24.6);for(let[_,E]of[[6.12,-24.72],[6.12,-25.45],[8.1,-24.75]])a("casa",e.movel,.08,.7,.08,_,.35,E);a("casa",e.cera,.18,.03,.84,5.9,.82,-25.1);for(let _=0;_<17;_++)a("casa",e.preto,.1,.03,.022,5.94,.845,-24.72-_*.046);ct(5.75,8.35,-25.65,-24.55,!1),a("casa",e.movel,.4,.5,.75,5.2,.25,-25.1),ct(5,5.4,-25.5,-24.7,!1);let v=(_,E,S,z)=>{let F=new jn(new mi([[z*1.35,0],[z*1.12,S*.3],[z,S*.62],[z*.9,S*.76],[z*.36,S*.86],[z*.34,S*.95],[.001,S]].map(L=>new ue(...L))).getPoints(40),64),V=F.attributes.position;for(let L=0;L<V.count;L++){let X=Math.atan2(V.getX(L),V.getZ(L)),Z=1+Math.max(0,1-V.getY(L)/S)*(.1*Math.sin(X*7)+.05*Math.sin(X*15+1));V.setX(L,V.getX(L)*Z),V.setZ(L,V.getZ(L)*Z*.86)}F.computeVertexNormals(),s.forma("casa",e.pano,F,_,0,E,N(3)),ct(_-z,_+z,E-z,E+z)};v(4,-27.2,1.1,.5),v(18.2,-11.2,1.2,.55),a("casa",e.ouro,1.5,2.3,.08,6.4,1.6,-27.95),a("casa",e.preto,1.3,2.1,.1,6.4,1.6,-27.94);for(let[_,E,S]of[[4.2,-19.2,.3],[5.2,-19,-.2],[6.2,-19.3,.5]]){a("casa",e.movel,.46,.06,.46,_,.46,E,{ry:S}),a("casa",e.movel,.46,.6,.05,_,.78,E+.2);for(let z of[-1,1])for(let F of[-1,1])a("casa",e.movel,.05,.44,.05,_+z*.18,.22,E+F*.18);ct(_-.25,_+.25,E-.25,E+.27,!1)}h(15,-6.6,1.35,5.4,.78);let m=(_,E,S)=>{let z=(L,X)=>[_+L*Math.cos(S)+X*Math.sin(S),E-L*Math.sin(S)+X*Math.cos(S)];a("casa",e.movel,.44,.05,.44,_,.46,E,{ry:S});let[F,V]=z(0,.2);a("casa",e.movel,.44,.72,.05,F,.84,V,{ry:S});for(let L of[-1,1])for(let X of[-1,1]){let[Z,ee]=z(L*.18,X*.18);a("casa",e.movel,.045,.45,.045,Z,.22,ee)}ct(_-.22,_+.22,E-.22,E+.22,!1)};for(let _=0;_<6;_++)for(let E of[-1,1]){let S=-4.45-_*.86;_===3&&E>0||m(15+E*(.95+N(.12)),S,E*Math.PI/2+N(-.15,.15)),u(e.loica,.07,.13,.02,15+E*.42,.78,S),N()<.6&&u(e.vidro,.03,.035,.13,15+E*.2,.78,S+.13)}m(15,-9.75,Math.PI),a("casa",e.vermelho,.42,.004,5,15,.783,-6.6);for(let _ of[2.5,2.75])s.forma("casa",e.ferro,new Cn(_>2.6?.3:.6,.02,8,30).rotateX(1.57),15,_,-6.6);a("casa",e.ferro,.02,1.5,.02,15,3.25,-6.6);for(let _=0;_<8;_++)u(e.cera,.016,.014,.12,15+Math.cos(_*.785)*.6,2.5,-6.6+Math.sin(_*.785)*.6);a("casa",e.movel,.42,1.5,.55,18.74,.75,-4),a("casa",e.movel,.46,.75,.62,18.74,1.86,-4),a("casa",e.vidro,.02,1,.3,18.52,.85,-4),s.forma("casa",e.loica,new Vt(.23,.23,.02,32).rotateZ(1.57),18.5,1.88,-4),a("casa",e.preto,.01,.17,.02,18.485,1.95,-4,{rx:.4}),a("casa",e.preto,.01,.12,.025,18.485,1.86,-4.05,{rx:1.2}),ct(18.45,19,-4.35,-3.65),a("casa",e.pedra,.4,1.35,.3,18.8,.67,-7.2),a("casa",e.pedra,.4,1.35,.3,18.8,.67,-9),a("casa",e.pedra,.5,.25,2.3,18.75,1.45,-8.1),a("casa",e.preto,.1,1.3,1.5,18.94,.65,-8.1),ct(18.5,19,-9.2,-7,!1),a("casa",e.movel,1.9,.95,.5,12.4,.48,-11.7),ct(11.45,13.35,-11.95,-11.45,!1);for(let _=0;_<5;_++)u(e.loica,.05,.075,.13,11.8+_*.3,.955,-11.75);for(let _ of[12.2,17.8]){a("casa",e.pano,.85,.2,1.8,_,.5,-20.7,{redondo:.07});for(let E of[-19.75,-21.65]){for(let S of[-.45,-.22,0,.22,.45])a("casa",e.ferro,.025,1.05,.025,_+S,.52,E);a("casa",e.ferro,.95,.035,.035,_,1.05,E)}a("casa",e.ferro,.9,.05,1.9,_,.36,-20.7),ct(_-.5,_+.5,-21.75,-19.65,!1)}a("casa",e.movel,.4,.05,4.2,18.78,1.3,-16),a("casa",e.movel,.4,.05,4.2,18.78,.7,-16),ct(18.55,19,-18.1,-13.9,!1);for(let _=0;_<11;_++){let E=-14.2-_*.37,S=_%2?1.33:.73,z=N(.2,.3);s.forma("casa",_%3?e.pano:e.vermelho,new Gs(z*.42,z,16),18.76,S+z/2,E);let F=vr({malha:44,boca:_%4?0:.4,buraco:_===6?.6:0});F.deleteAttribute("color"),F.scale(.075,.075,.075),F.rotateZ(N(-.4,.4)),s.forma("casa",e.loica,F,18.74,S+z+.05,E,-Math.PI/2+N(-.2,.2))}a("casa",e.movel,1.1,.7,.6,11.9,.35,-16),a("casa",e.gesso,.95,.8,.45,11.9,1.1,-16);for(let _ of[-1,1])a("casa",e.vermelho,.62,.04,.55,11.9+_*.25,1.66,-16,{rz:-_*.62});for(let _=0;_<6;_++)a("casa",e.preto,.14,.18,.02,11.6+_%3*.3,.92+(_/3|0)*.34,-15.77);ct(11.35,12.45,-16.3,-15.7),h(15.8,-16.6,1,.7,.55);for(let[_,E]of[[15.2,-15.8],[16.5,-15.9]])a("casa",e.movel,.32,.05,.32,_,.32,E),a("casa",e.movel,.28,.3,.28,_,.15,E),ct(_-.16,_+.16,E-.16,E+.16,!1);for(let[_,E,S]of Jp)a("casa",e.movel,S?.1:1.7,2.5,S?1.7:.1,_,1.25,E),a("casa",e.vidro,S?.12:1.7-.2,2.2,S?1.7-.2:.12,_,1.27,E),ct(_-(S?.08:1.7/2),_+(S?.08:1.7/2),E-(S?1.7/2:.08),E+(S?1.7/2:.08));for(let _ of[-1,1])a("casa",e.pedra,2.2,.62,.22,24.2,.31,-7+_*.99),a("casa",e.pedra,.22,.62,2.2,24.2+_*.99,.31,-7);a("casa",e.preto,1.8,.02,1.8,24.2,.3,-7),u(e.pedra,.16,.12,1.25,24.2,.3,-7),u(e.pedra,.12,.42,.14,24.2,1.5,-7),ct(23.1,25.3,-8.1,-5.9,!1);for(let _ of[23.75,24.2,24.65])a("casa",e.ferro,.04,.22,.04,_,.73,-5.98),s.forma("casa",e.ferro,new Cn(.075,.012,8,20).rotateX(Math.PI/2),_,.85,-5.98);a("casa",e.pedra,3.4,.5,.7,27.2,.25,-11.62),a("casa",e.barro,3.2,.04,.52,27.2,.51,-11.62),ct(25.5,28.9,-11.97,-11.27,!1),a("casa",e.pedra,.7,.5,5,28.62,.25,-7.2),a("casa",e.barro,.52,.04,4.8,28.62,.51,-7.2),ct(28.27,28.97,-9.7,-4.7,!1),h(21.4,-2.5,2.4,.75,.85);for(let _=0;_<6;_++)u(e.barro,.05,.075,.14,20.5+_*.32,.86,-2.45+N(-.12,.12));u(e.pedra,.42,.38,.3,20.2,0,-11.2);{let _=new jn(new mi([[.36,0],[.27,.5],[.14,.95],[.2,1.3],[.07,1.45],[.06,1.52],[.001,1.5]].map(S=>new ue(...S))).getPoints(40),60),E=_.attributes.position;for(let S=0;S<E.count;S++){let z=Math.atan2(E.getX(S),E.getZ(S)),F=1+.08*Math.max(0,1-E.getY(S))*Math.sin(z*13);E.setX(S,E.getX(S)*F),E.setZ(S,E.getZ(S)*F*.8)}_.computeVertexNormals(),s.forma("casa",e.pedra,_,20.2,.3,-11.2)}ct(19.78,20.62,-11.62,-10.78);let g=(_,E,S=1)=>{s.forma("casa",e.barro,new jn(new mi([[.001,0],[.17,0],[.24,.22],[.25,.42],[.17,.6],[.23,.68],[.2,.68],[.14,.6]].map(z=>new ue(z[0]*S,z[1]*S))).getPoints(36),28),_,0,E),ct(_-.24*S,_+.24*S,E-.24*S,E+.24*S,!1)};g(28.4,-2.8,1.15),g(20,-4,1),g(26.6,-2.5,.8),g(2.32,-12),g(-2.32,-24);let y=(_,E,S,z,F)=>{let V=new Vs([Ve(_,E,S),Ve(_+F*.3,E-z*.3,S+N(-.15,.15)),Ve(_-F*.2,E-z*.65,S+N(-.2,.2)),Ve(_+F*.4,E-z,S)]);s.por("casa",e.ramo,new ma(V,18,.013,5));for(let L=0;L<z*7;L++){let X=V.getPoint(N(.08,1));s.por("casa",e.ramo,new hn(.06,6,5).scale(1,.12,.55).rotateZ(N(-1.2,1.2)).rotateY(N(6)).translate(X.x+N(-.05,.05),X.y,X.z+N(-.05,.05)))}};for(let _=0;_<24;_++)y(N(19.9,28.6),4.6,N(-11.6,-2.4),N(.7,2.1),N(-.7,.7));for(let _=0;_<13;_++){let E=_<6,S=E?25.8+_*.55:28.65,z=E?-11.65:-9.3+(_-6)*.72;y(S,.5+N(.7,1.5),z,N(.5,1),N(-.5,.5))}let C=(_,E,S,z)=>{let F=new dn(S,1.95,36,14),V=F.attributes.position;for(let L=0;L<V.count;L++){let X=1-(V.getY(L)+.975)/1.95;V.setZ(L,Math.sin(V.getX(L)*7+z*2)*.05*(.3+X)+Math.sin(V.getX(L)*17+z)*.015)}F.computeVertexNormals(),s.forma("casa",e.pano,F,_,1.14,E),ct(_-S/2,_+S/2,E-.05,E+.05)};[[20.7,-14.7],[23.3,-14.7],[25.9,-14.7],[28.2,-14.7],[22,-17],[24.6,-17],[27.2,-17],[20.7,-19.4],[23.3,-19.4],[25.9,-19.4]].forEach(([_,E],S)=>C(_,E,S===3?1.3:1.6,S));for(let _ of[-14.7,-17,-19.4])a("casa",e.ferro,9.6,.012,.012,24.2,2.13,_);a("casa",e.movel,.6,2.1,1.5,28.68,1.05,-20.8),a("casa",e.madeira,.03,1.8,.65,28.37,1.1,-20.45),a("casa",e.madeira,.03,1.8,.65,28.37,1.1,-21.15),ct(28.38,29,-21.55,-20.05),s.forma("casa",e.soalho,new Vt(.42,.32,.55,22,1,!0),20,.28,-21.35),a("casa",e.pano,.6,.25,.6,20,.45,-21.35,{redondo:.1}),ct(19.6,20.4,-21.75,-20.95,!1),h(20,-15.8,.55,1.5,.82),a("casa",e.pano,.5,.04,1.4,20,.83,-15.8),a("casa",e.ferro,.13,.1,.24,20,.9,-15.5),a("casa",e.ferro,.03,.03,.2,20,1,-15.5),a("casa",e.movel,1.3,.55,.65,28.2,.28,-12.9),a("casa",e.madeira,1.36,.08,.7,28.2,.59,-12.9);for(let _ of[-.45,.45])a("casa",e.ferro,.05,.57,.67,28.2+_,.29,-12.9);ct(27.5,28.9,-13.25,-12.5,!1);for(let _ of[21.9,24.25,26.6])d(_,-28.4,.5,4.6);d(19.62,-30.2,.42,3);for(let _=0;_<4;_++){a("casa",e.ferro,.45,1.4,.6,28.75,.7,-27.6-_*.64);for(let E=0;E<4;E++)a("casa",e.preto,.015,.29,.5,28.52,.2+E*.34,-27.6-_*.64),a("casa",e.ouro,.03,.03,.12,28.505,.24+E*.34,-27.6-_*.64)}ct(28.5,29,-29.85,-27.28,!1),h(28.1,-24.3,.85,1.7,.8),a("casa",e.movel,.45,.06,.45,27.1,.46,-24.3),a("casa",e.movel,.05,.65,.45,26.9,.8,-24.3),ct(26.86,27.34,-24.54,-24.06,!1),a("casa",e.madeira,1.1,.5,.6,20.2,.25,-22.9),a("casa",e.movel,1.14,.1,.64,20.2,.55,-22.9),ct(19.6,20.8,-23.25,-22.5,!1);for(let _=0;_<34;_++)a("chao",e.papel,.21,.004,.29,N(20,28.3),.004+_*4e-4,N(-31.5,-23),{ry:N(6)});a("casa",e.movel,.5,.95,1.1,11.28,.48,-26.6);for(let _=0;_<3;_++)for(let E of[-.25,.25])a("casa",e.ouro,.03,.03,.1,11.55,.22+_*.28,-26.6+E);ct(11,11.55,-27.17,-26.03,!1),a("casa",e.movel,.75,.02,.16,11.5,.012,-31.4,{ry:.12});let R=(_,E,S,z=3)=>{for(let F=0;F<z;F++){let V=(F-(z-1)/2)*.13,L=.16+F%2*.05;u(e.ouro,.03,.02,.1,_+V,E+.02,S),u(e.cera,.018,.016,L,_+V,E+.12,S)}a("casa",e.ouro,z*.13,.025,.08,_,E+.012,S)};R(-2.4,.86,3.25),R(6.35,.8,-6.3);let A=s.fechar(i),b=new Je(new dn(5.2,32),e.xadrez),x=b.geometry.attributes.uv;for(let _=0;_<x.count;_++)x.setXY(_,x.getX(_)*2,x.getY(_)*(32/2.6));b.rotation.x=-Math.PI/2,b.position.set(0,0,-16),b.receiveShadow=!0,i.add(b);let M={};for(let _ of xi){let E=new Ut,S=_.eixo==="z",z=new Je(new jt(S?1.4:.09,2.4,S?.09:1.4),e.movel);z.castShadow=z.receiveShadow=!0,E.add(z);for(let V of[-.55,.55]){let L=new Je(new jt(S?1.05:.13,.8,S?.13:1.05),e.madeira);L.position.y=V,L.receiveShadow=!0,E.add(L)}let F=new Je(new hn(.05,14,10).scale(1,1,1),e.ouro);for(let V of[-1,1]){let L=F.clone();L.position.set(S?.55:V*.09,-.1,S?V*.09:.55),E.add(L)}E.position.set(_.x,1.2,_.z),i.add(E),zo(_),M[_.id]=E}let D={},P=Object.keys(_r);for(let[_,E]of P.entries()){let S=_r[E],z=new os(+E||0,t==="baixa"?768:1280);z.textura=new tn(z.canvas),z.textura.colorSpace=Gt,z.textura.anisotropy=8;let F=new Je(new dn(3.68,1.84),new Jt({map:z.textura,bumpMap:z.textura,bumpScale:.5,roughness:.27}));F.position.set(S.x,1.24,S.z),F.rotation.y=-S.lado*Math.PI/2,F.receiveShadow=!0,i.add(F),D[E]={painel:z,mesh:F,...S},n((_+1)/P.length),await uy()}if(t!=="baixa"){e.xadrez.transparent=!0,e.xadrez.opacity=.8;let _=new Ut;_.scale.y=-1,_.add(A.galeria.clone(),...Object.values(D).map(E=>E.mesh.clone())),_.traverse(E=>{E.castShadow=!1}),i.add(_),i.userData.espelho=_}for(let _=0;_<8;_++){let E=-2-4*_,S=Ve(-2.62,3.7,E);i.add(hy(S,S.clone().addScaledVector(pd,-5.9),.62,.8,"#7f9fee",.15))}return{paineis:D,panoMesh:o,grupos:A,portas:M}};var md=class{constructor(e,{tipo:t,painel:n=0,zona:s=null,poses:a,cara:r,veloz:l=1,casa:c,reflete:o}){Object.assign(this,{tipo:t,painel:n,zona:s,cara:r,veloz:l,casa:c,pano:t==="coberto",x:c[0],z:c[1],ativa:!1,mexe:!1,vista:!1,graca:1,desde:0,espera:0,olhada:0,fora:0,susto:0}),this.corpo=new Ut,this.corpo.add(...a),e.add(this.corpo),o&&(this.reflexo=this.corpo.clone(),this.reflexo.traverse(h=>{h.castShadow=!1}),this.reflexo.scale.y=-1,e.add(this.reflexo)),this.vivas=[this.corpo,this.reflexo].filter(Boolean).map(h=>h.children.map(u=>{let d=[];u.traverse(p=>{p.morphTargetInfluences?.length&&d.push(p)});let f=u.getObjectByName("cabeca");return{bocas:d,cab:f,z:f?.rotation.z??0,x:f?.rotation.x??0,extra:u.getObjectByName("extra"),madeixas:u.getObjectByName("madeixas")}})),this.pose(0),this.corpo.visible=!1,this.reflexo&&(this.reflexo.visible=!1)}pose(e){this.atual=e;for(let t of[this.corpo,this.reflexo])t?.children.forEach((n,s)=>{n.visible=s===Math.min(e,t.children.length-1)})}expressao(e,t=0,n=0){this.abre=e;for(let s of this.vivas){let a=s[Math.min(this.atual,s.length-1)];for(let r of a.bocas)r.morphTargetInfluences[0]=e;a.cab&&(a.cab.rotation.z=a.z+t,a.cab.rotation.x=a.x+n,a.madeixas&&(a.madeixas.rotation.z=-a.cab.rotation.z*.92))}}alturaCara(){let e=this.vivas[0][Math.min(this.atual,this.vivas[0].length-1)].cab;return e?(this.corpo.updateMatrixWorld(!0),e.getWorldPosition(new k).y-this.corpo.position.y-.03):this.cara}por(e,t){this.x=e,this.z=t,this.desde=0,this.olhada=0,this.corpo.position.set(e,0,t)}acordar(e=this.casa[0],t=this.casa[1],n=1.5){this.ativa=!0,this.espera=n,this.por(e,t),this.pose(0),this.corpo.visible=!0}adormecer(){this.ativa=!1,this.mexe=!1,this.corpo.visible=!1}olharPara(e,t){this.corpo.rotation.y=Math.atan2(e-this.x,t-this.z)}refletir(e){let t=this.reflexo;t&&(t.visible=e&&this.corpo.visible,t.position.copy(this.corpo.position).setY(-this.corpo.position.y),t.rotation.copy(this.corpo.rotation))}},t0=(i,e,t)=>{let n=mh(),s=e.pano.clone();s.vertexColors=!0,s.side=nn;let a=e.loica.clone();a.vertexColors=!0,a.color.set("#b9ab93");let r=[[{boca:.3,inclina:.25},{boca:.8,inclina:-.3,curva:.35},{alcance:1,boca:1.5,inclina:.2,curva:.4}],[{boca:.6,inclina:-.45,curva:.3},{alcance:.7,boca:1,inclina:.35,curva:.3},{alcance:1.1,boca:1.8,inclina:-.25,curva:.45}]].map(c=>c.map(o=>jp(s,a,o)));return{cobertos:[["galeria",.3,-21],["biblioteca",9.6,-5.9],["musica",9.6,-20.4],["musica",4.2,-23.6],["jantar",12,-9.6],["espelhos",14.2,-31],["espelhos",18.2,-26],["rouparia",22.1,-20.7],["rouparia",26.2,-15.9],["estufa",26.4,-9.6],["arquivo",23.1,-25.2]].map(([c,o,h],u)=>new md(i,{tipo:"coberto",zona:c,cara:1.68,veloz:.75,casa:[o,h],reflete:t,poses:r[u%2].map(d=>d.clone())})),garras:gh(n)}};var Pi={contrato:{titulo:"Contrato de restauro",pos:[-2.05,.875,3.68],texto:["Pal\xE1cio Avelar, 9 de novembro de 1987.","A senhora In\xEAs Valadas fica encarregada de recuperar os doze pain\xE9is da galeria em sete noites. Trabalhar\xE1 sozinha.","Todas as manh\xE3s contar\xE1 as figuras e escrever\xE1 o n\xFAmero no caderno. Se o n\xFAmero n\xE3o for doze, n\xE3o sair\xE1 do atelier at\xE9 anoitecer.","Comece pelo painel 3. Os azulejos ca\xEDdos est\xE3o no ch\xE3o, em frente.","N\xE3o levante os len\xE7\xF3is. N\xE3o s\xE3o m\xF3veis."]},avo:{titulo:"Postal da av\xF3",pos:[3.2,.93,3.3],memoria:!0,texto:["In\xEAs, disseste ao telefone que ias trabalhar para o Norte, para uma casa grande com azulejos.","N\xE3o me disseste o nome da casa. Diz-me o nome da casa."]},razao:{titulo:"Livro de contas da casa, 1761",pos:[5.25,.815,-6.2],texto:["Pago ao mestre Gaspar Teles, pelas senhoras da galeria:","A que traz a gaiola: D. Constan\xE7a.","A que traz a rosa e a que traz o leque: os nomes foram raspados do papel.","\xC0 margem, noutra letra: \xABEnquanto ningu\xE9m as chamar, n\xE3o descansam. Enquanto as olharem, n\xE3o andam.\xBB"]},leilao:{titulo:"Recorte de jornal",pos:[5.6,.505,-7.05],memoria:!0,texto:["\xABRestaurador desaparece no Pal\xE1cio Avelar.\xBB Fevereiro de 1954.","Algu\xE9m sublinhou uma frase: \xABOs pain\xE9is, segundo a fam\xEDlia, foram encontrados em perfeito estado.\xBB"]},criada:{titulo:"Bilhete da criada",pos:[8.72,.515,-12],memoria:!0,texto:["N\xE3o \xE9 preciso correr delas. \xC9 preciso n\xE3o lhes virar as costas.","Se ficar uma no caminho, olha para ela at\xE9 a chama tremer. Quando a luz volta, j\xE1 n\xE3o est\xE1 l\xE1. Est\xE1 noutro s\xEDtio."]},ementa:{titulo:"Ementa da ceia",pos:[15.3,.795,-8.9],texto:["Ceia de 2 de novembro de 1761. Treze lugares.","\xC0s dez para as tr\xEAs, o mestre veio buscar a \xFAltima senhora para posar. Ela n\xE3o acabou o vinho.","O lugar dela fica posto. Ordem da casa."]},relojoeiro:{titulo:"Recado do relojoeiro",pos:[6.75,.935,-24.85],texto:["O rel\xF3gio da sala de jantar n\xE3o est\xE1 avariado. Algu\xE9m o parou de prop\xF3sito.","A caixa s\xF3 abre com os ponteiros na hora em que a \xFAltima senhora se levantou da mesa. L\xE1 dentro est\xE1 a chave do quarto das crian\xE7as.","N\xE3o volto a esta casa. Mande-me o dinheiro pelo correio."]},menina:{titulo:"P\xE1gina de um caderno escolar",pos:[15.65,.565,-16.75],texto:["A senhora da rosa vem \xE0 noite ver se eu durmo. Chama-se Mariana, foi ela que me disse, antes de o mestre lhe acabar a cara.","Agora j\xE1 n\xE3o diz nada. J\xE1 n\xE3o tem com qu\xEA.","A minha caixa de m\xFAsica toca a mesma cantiga que o cravo. Se eu a tocar igual, o cravo abre a gaveta."]},pauta:{titulo:"Verso de uma pauta",pos:[5.2,.505,-19],memoria:!0,texto:["Treze lugares na parede. Doze encomendas.","Perguntei ao mestre para quem era o \xFAltimo. Respondeu que essa pessoa ainda n\xE3o tinha nascido."]},jardineiro:{titulo:"Caderno do jardineiro",pos:[20.9,.87,-2.55],texto:["O menino atirou a chave do arquivo ao tanque. Para o esvaziar \xE9 preciso acertar as tr\xEAs torneiras.","Ao todo s\xE3o cinco voltas. A do meio n\xE3o se abre nunca.","A do nascente leva mais uma volta do que a do poente.","\xC0 noite n\xE3o venho c\xE1. H\xE1 uma rosa que muda de vaso."]},registo:{titulo:"Livro de registos do arquivo",pos:[27.95,.82,-23.9],memoria:!0,texto:["Restauradores contratados pela casa: 1887, 1921, 1954, 1987.","\xC0 frente de cada ano h\xE1 um nome. \xC0 frente de cada nome h\xE1 um painel.","O \xFAltimo nome est\xE1 escrito a tinta fresca. \xC9 o teu."]},irma:{titulo:"Carta por acabar",pos:[18.4,.01,-31.2],texto:["Minha irm\xE3 Leonor,","Guarda o leque que te dei e abre-o no retrato, para eu saber que \xE9s tu.","O mestre diz que o quadro est\xE1 quase pronto. Diz tamb\xE9m que s\xF3 lhe falta partir um azulejo. N\xE3o percebi porqu\xEA.","N\xE3o v\xE1s sozinha \xE0 \xFAltima prova."]}},fn={3:[{id:"a0",celula:5,giro:1,pos:[-1.95,.02,-5.2]},{id:"a1",celula:10,giro:2,pos:[-1.7,.02,-6.9]},{id:"a2",celula:12,giro:3,pos:[-2.1,.02,-6.2]}],2:[["c0p",1,2],["c1p",6,1],["c2p",11,3],["c3p",14,1],["c4p",9,2]].map(([i,e,t])=>({id:i,celula:e,giro:t})),5:[["m0",5,3],["m1",7,1],["m2",10,2],["m3",13,1],["m4",2,1]].map(([i,e,t])=>({id:i,celula:e,giro:t})),7:[["l0",1,2],["l1",6,1],["l2",9,3],["l3",11,1],["l4",14,2],["l5",18,3]].map(([i,e,t])=>({id:i,celula:e,giro:t}))},xh={c0:[4.95,.81,-5.8],c1:[7.3,.01,-13.6],c2:[4.2,.5,-19.2],c3:[-2.1,.01,-26],c4:[2.1,.01,-18.4],c5:[11.9,.965,-11.6],c6:[15.95,.56,-16.4],c7:[18.4,.01,-23.2],c8:[11.6,.01,-28.4],c9:[22.2,.87,-2.5],c10:[25.6,.01,-9.8],c11:[22.4,.01,-21.2],c12:[28.1,.82,-24.8],c13:[23.1,.01,-31.4]},n0=["D. Mariana","D. Violante","D. Leonor","D. Constan\xE7a","D. In\xE1cia"],i0={2:"D. Constan\xE7a",5:"D. Mariana",7:"D. Leonor"},s0={2:"Quem \xE9 a senhora da gaiola?",5:"Quem \xE9 a senhora da rosa?",7:"Quem \xE9 a senhora do leque?"},a0={2:"\xABConstan\xE7a.\xBB A porta da gaiola abre-se sozinha. Ela voltou ao painel.",5:"\xABMariana.\xBB As p\xE9talas caem todas de uma vez. Ela voltou ao painel.",7:"\xABLeonor.\xBB O leque fecha-se devagar. Ela voltou ao painel."},gd={h:2,m:50},r0=[2,0,3],Sa=["mi","sol","f\xE1","r\xE9","d\xF3"],o0=["Voltas a contar as figuras antes de descer.","Doze.","Escreves o n\xFAmero no caderno. A p\xE1gina de hoje j\xE1 estava preenchida."];var Ks={bibEstante:{sala:"biblioteca",pos:[10.08,1.2,-3.75],acao:"Procurar atr\xE1s dos livros",charada:"Encostado ao nascente, atr\xE1s do que ningu\xE9m l\xEA."},bibMeio:{sala:"biblioteca",pos:[7.72,1.1,-5.7],acao:"Procurar entre os livros",charada:"No m\xF3vel que corta uma sala ao meio."},bibMesa:{sala:"biblioteca",pos:[5.7,.68,-5.52],acao:"Abrir a gaveta",charada:"Na gaveta de quem fazia as contas."},corCaixote:{sala:"corredor",pos:[7.32,.5,-15.4],acao:"Procurar no caixote",charada:"Num caixote, no caminho mais estreito da casa."},corAvental:{sala:"corredor",pos:[7.2,1.2,-12.4],acao:"Revistar os aventais",charada:"No bolso de quem servia \xE0 mesa."},musBanco:{sala:"musica",pos:[5.2,.45,-25.1],acao:"Levantar o tampo do banco",charada:"Debaixo de quem toca."},musLencol:{sala:"musica",pos:[4.6,.6,-26.6],acao:"Levantar o len\xE7ol",charada:"Debaixo de um len\xE7ol que n\xE3o anda, ao p\xE9 da m\xFAsica."},janAparador:{sala:"jantar",pos:[12.4,.75,-11.4],acao:"Abrir o aparador",charada:"Onde se guarda a loi\xE7a das visitas."},janLareira:{sala:"jantar",pos:[18.5,.3,-8.1],acao:"Remexer as cinzas",charada:"Onde o lume morreu."},janLencol:{sala:"jantar",pos:[17.5,.6,-10.6],acao:"Levantar o len\xE7ol",charada:"O convidado que nunca se destapou."},estCanteiro:{sala:"estufa",pos:[27.2,.5,-11.45],acao:"Remexer a terra",charada:"Enterrado, mas n\xE3o \xE9 uma campa."},estBanca:{sala:"estufa",pos:[21.4,.7,-2.95],acao:"Abrir a gaveta",charada:"Entre tesouras que j\xE1 n\xE3o cortam rosas."},estEstatua:{sala:"estufa",pos:[20.45,.25,-10.45],acao:"Procurar aos p\xE9s da est\xE1tua",charada:"Aos p\xE9s de quem perdeu a cabe\xE7a."},estVaso:{sala:"estufa",pos:[28.2,.6,-3],acao:"Meter a m\xE3o no vaso",charada:"Num vaso onde j\xE1 nada cresce, no canto do sol da manh\xE3."},rouArmario:{sala:"rouparia",pos:[28.35,1.1,-20.8],acao:"Abrir o arm\xE1rio",charada:"Fechado \xE0 chave por fora, e a chave ficou na porta."},rouCesto:{sala:"rouparia",pos:[20.1,.45,-21.2],acao:"Procurar no cesto",charada:"No fundo da roupa por lavar."},rouTabua:{sala:"rouparia",pos:[20.2,.8,-15.8],acao:"Procurar por baixo do ferro",charada:"Debaixo do que alisava os vincos."},rouArca:{sala:"rouparia",pos:[28.2,.5,-13.3],acao:"Abrir a arca",charada:"No enxoval de uma noiva que n\xE3o casou."},quaCama:{sala:"quarto",pos:[12.3,.25,-19.6],acao:"Espreitar debaixo da cama",charada:"Onde as crian\xE7as t\xEAm medo de olhar \xE0 noite."},quaBoneca:{sala:"quarto",pos:[18.5,1,-16.4],acao:"Mexer nas bonecas",charada:"Entre as que olham todas para o mesmo lado."},quaCasa:{sala:"quarto",pos:[11.9,1.1,-15.62],acao:"Abrir a casa de bonecas",charada:"Numa casa dentro da casa."},espCanto:{sala:"espelhos",pos:[11.5,.05,-31.4],acao:"Levantar a t\xE1bua solta",charada:"Debaixo do ch\xE3o, no canto onde os espelhos n\xE3o chegam."},espComoda:{sala:"espelhos",pos:[11.6,.7,-26.6],acao:"Abrir a c\xF3moda",charada:"No \xFAnico m\xF3vel que se v\xEA muitas vezes."},espCaixilho:{sala:"espelhos",pos:[16.8,.9,-30.45],acao:"Procurar atr\xE1s do caixilho",charada:"Atr\xE1s de ti, se te virasses para o \xFAltimo espelho."},arqGavetas:{sala:"arquivo",pos:[28.45,.9,-28.6],acao:"Abrir o ficheiro",charada:"Por ordem alfab\xE9tica, entre nomes que j\xE1 ningu\xE9m chama."},arqMesa:{sala:"arquivo",pos:[27.7,.7,-24.3],acao:"Abrir a gaveta",charada:"Na secret\xE1ria de quem escrevia as mortes."},arqBau:{sala:"arquivo",pos:[20.4,.45,-23.3],acao:"Abrir o ba\xFA",charada:"Num ba\xFA com cartas que nunca foram enviadas."},arqEstante:{sala:"arquivo",pos:[24.52,1.1,-30],acao:"Procurar atr\xE1s das pastas",charada:"Na fila do meio, onde a casa guarda os pap\xE9is."},galVasoA:{sala:"galeria",pos:[2.3,.7,-12],acao:"Meter a m\xE3o no vaso",charada:"Num vaso que a Lua v\xEA."},galVasoB:{sala:"galeria",pos:[-2.3,.7,-24],acao:"Meter a m\xE3o no vaso",charada:"Num vaso \xE0 sombra das janelas."}},xd=["biblioteca","corredor","musica","jantar","estufa","rouparia"],dy={2:[["biblioteca"],["estufa"],["rouparia"],["jantar","musica"],xd],5:[["quarto"],["arquivo"],["estufa","rouparia"],["musica","corredor"],xd],7:[["espelhos"],["espelhos"],["arquivo"],["galeria"],["quarto"],xd]},l0=(i,e)=>{let t=[...i];for(let n=t.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},c0=(i=Math.random)=>{let e={},t=new Set,n=[];for(let r of[2,5,7])fn[r].forEach((l,c)=>n.push({id:l.id,salas:dy[r][c]}));n.sort((r,l)=>r.salas.length-l.salas.length);for(let r of n){let[l]=l0(Object.keys(Ks).filter(c=>!t.has(c)&&r.salas.includes(Ks[c].sala)),i);t.add(l),e[r.id]=l}let s=l0(Object.keys(Ks).filter(r=>!t.has(r)),i),a={};return s.forEach((r,l)=>{l<5?a[r]="coto":l<10&&(a[r]="susto")}),{onde:e,surpresas:a}};var yr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fy=new ga(-1,1,1,-1,0,1),vd=class extends $t{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},py=new vd,Qs=class{constructor(e){this._mesh=new Je(py,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Mr=class extends vi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gi.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oo=class extends vi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}},vh=class extends vi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var _h=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mr(yr),this.copyPass.material.blending=As,this.timer=new fo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,a=this.passes.length;s<a;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Oo!==void 0&&(r instanceof Oo?n=!0:r instanceof vh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yh=class extends vi{constructor(e,t,n=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $e}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var h0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var br=class i extends vi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(a,r,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new cn(a,r,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new cn(a,r,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}let l=h0;this.highPassUniforms=Gi.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let o=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=o,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gi.clone(yr.uniforms),this.blendMaterial=new Zt({uniforms:this.copyUniforms,vertexShader:yr.vertexShader,fragmentShader:yr.fragmentShader,premultipliedAlpha:!0,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new Mn,this._fsQuad=new Qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,s),this.renderTargetsVertical[a].setSize(n,s),this.separableBlurMaterials[a].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let s=[],a=[];for(let r=1;r<e;r+=2){let l=t[r],c=r+1<e?t[r+1]:0,o=l+c;s.push((r*l+(r+1)*c)/o),a.push(o)}return new Zt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}};br.BlurDirectionX=new ue(1,0);br.BlurDirectionY=new ue(0,1);var Bo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Mh=class extends vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gi.clone(Bo.uniforms),this.material=new ar({name:Bo.name,uniforms:this.uniforms,vertexShader:Bo.vertexShader,fragmentShader:Bo.fragmentShader}),this._fsQuad=new Qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Rt.getTransfer(this._outputColorSpace)===Bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===po?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===go?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _d=(i,e,t)=>Math.max(i,Math.min(e,t)),_i=(i,e,t)=>{let n=_d(0,1,.5+.5*(e-i)/t);return e+(i-e)*n-t*n*(1-n)};var bh=(i,e,t)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2])-t;var li=(i,e,t,n,s)=>{let a=t[0]-e[0],r=t[1]-e[1],l=t[2]-e[2],c=i[0]-e[0],o=i[1]-e[1],h=i[2]-e[2],u=_d(0,1,(c*a+o*r+h*l)/(a*a+r*r+l*l||1));return Math.hypot(c-a*u,o-r*u,h-l*u)-(n+(s-n)*u)},Ho=(i,e,t,n)=>{let s=1e9;for(let a=0;a<e.length-1;a++)s=_i(s,li(i,e[a],e[a+1],t[a],t[a+1]),n);return s},yd=(i,e,t,n,s)=>{let a=[0,1,2].map(M=>Math.ceil((t[M]-e[M])/n)+1),[r,l,c]=a,o=new Float32Array(r*l*c),h=[0,0,0],u=4;for(let M=0;M<c;M+=u)for(let D=0;D<l;D+=u)for(let P=0;P<r;P+=u){h[0]=e[0]+(P+u/2)*n,h[1]=e[1]+(D+u/2)*n,h[2]=e[2]+(M+u/2)*n;let _=i(h),E=Math.abs(_)>n*u*1.9;for(let S=M;S<Math.min(c,M+u);S++)for(let z=D;z<Math.min(l,D+u);z++)for(let F=P;F<Math.min(r,P+u);F++){if(E){o[(S*l+z)*r+F]=_;continue}h[0]=e[0]+F*n,h[1]=e[1]+z*n,h[2]=e[2]+S*n,o[(S*l+z)*r+F]=i(h)}}let d=new Int32Array(r*l*c).fill(-1),f=[],p=[],v=[1,r,r*l],m=[0,1,r,r+1,r*l,r*l+1,r*l+r,r*l+r+1],g=[];for(let M=0;M<8;M++)for(let D of[1,2,4])M&D||g.push([M,M|D]);for(let M=0;M<c-1;M++)for(let D=0;D<l-1;D++)for(let P=0;P<r-1;P++){let _=(M*l+D)*r+P,E=0;for(let L=0;L<8;L++)o[_+m[L]]<0&&(E|=1<<L);if(!E||E===255)continue;let S=0,z=0,F=0,V=0;for(let[L,X]of g){let Z=o[_+m[L]],ee=o[_+m[X]];if(Z<0==ee<0)continue;let Se=Z/(Z-ee);S+=(L&1)+((X&1)-(L&1))*Se,z+=(L>>1&1)+((X>>1&1)-(L>>1&1))*Se,F+=(L>>2)+((X>>2)-(L>>2))*Se,V++}d[_]=f.length/3,f.push(e[0]+(P+S/V)*n,e[1]+(D+z/V)*n,e[2]+(M+F/V)*n)}for(let M=1;M<c-1;M++)for(let D=1;D<l-1;D++)for(let P=1;P<r-1;P++){let _=(M*l+D)*r+P,E=o[_]<0;for(let S=0;S<3;S++)if(E!==o[_+v[S]]<0){let z=v[(S+1)%3],F=v[(S+2)%3],V=d[_],L=d[_-z],X=d[_-z-F],Z=d[_-F];E?p.push(V,L,X,V,X,Z):p.push(V,X,L,V,Z,X)}}let y=f.length/3,C=new Float32Array(y*3),R=new Float32Array(y*3),A=n*.7,b=[0,0,0];for(let M=0;M<y;M++){b[0]=f[M*3],b[1]=f[M*3+1],b[2]=f[M*3+2];let D=[0,0,0];for(let S=0;S<3;S++){let z=b[S];b[S]=z+A,D[S]=i(b),b[S]=z-A,D[S]-=i(b),b[S]=z}let P=Math.hypot(...D)||1;for(let S=0;S<3;S++)C[M*3+S]=D[S]/=P;let _=0,E=1;for(let S of[2,5,11]){let z=S*n;_+=Math.max(0,z-i([b[0]+D[0]*z,b[1]+D[1]*z,b[2]+D[2]*z]))/z*E,E*=.7}R.set(s(b,D,_d(0,1,1-_*.62)),M*3)}let x=new $t;return x.setAttribute("position",new mt(f,3)),x.setAttribute("normal",new Yt(C,3)),x.setAttribute("color",new Yt(R,3)),x.setIndex(p),x};var u0=(i,e,t,n)=>(s,a,r)=>{let l=[i[0]-s[0],i[1]-s[1],i[2]-s[2]],c=Math.hypot(...l),o=(a[0]*l[0]+a[1]*l[1]+a[2]*l[2])/c,h=t/(.35+(c/.13)**2),u=(Math.max(0,o*.85+.15)+.04)*h*r*r,d=Math.max(0,.4-Math.abs(o))*h*.28*r,f=.72+.5*Vi(s[0]*90,s[1]*90+s[2]*70,3);if(n(s)){let v=.75+.25*Math.sin((s[0]+s[1]-s[2])*1500);return[u*.1*v+.004,u*.085*v+.005,u*.09*v+.008]}let p=[.78*f,.47*f,.31*f];for(let[v,m]of e){let g=bh(s,v,m);g<0&&(p=g>-m*.22?[.22,.1,.06]:[.86,.6,.46])}return[p[0]*u+d*.75+.006,p[1]*u+d*.16+.005,p[2]*u+d*.06+.007]},d0=()=>{let i=[[[[.168,.02,0],[.156,.026,-.044],[.118,.021,-.052],[.093,.015,-.026]],[.0115,.0098,.0088,.0076]],[[[.172,-.004,.004],[.157,-.008,-.05],[.112,-.013,-.06],[.076,-.011,-.04]],[.0118,.01,.009,.0078]],[[[.174,-.027,.01],[.159,-.032,-.042],[.117,-.034,-.053],[.085,-.03,-.032]],[.0112,.0096,.0086,.0075]],[[[.174,-.048,.018],[.162,-.054,-.024],[.129,-.055,-.036],[.102,-.05,-.019]],[.0098,.0084,.0076,.0068]]],e=[[.196,-.03,.074],[.17,.022,.062],[.132,.05,.036],[.1,.052,.01]],t=[.218,-.055,.118],n=[.35,-.21,.36];return yd(r=>{let l=1e9;for(let[o]of i)l=_i(l,li(r,t,o[0],.02,.0125),.014);l=_i(l,li(r,t,e[1],.018,.0125),.016);for(let[o,h]of i)l=_i(l,Ho(r,o,h,.004),.0045),l=_i(l,bh(r,o[1],h[1]*1.08),.004);l=_i(l,Ho(r,e,[.016,.0125,.0108,.0092],.006),.009),l=_i(l,li(r,t,n,.021,.03),.018);let c=Math.max(li(r,[.232,-.072,.146],n,.0335,.044),-li(r,[.215,-.05,.11],[.232,-.072,.146],.0275,.0275))+Math.sin((r[0]-r[2])*420)*7e-4;return Math.min(l,c)},[.055,-.27,-.085],[.42,.085,.4],.0036,u0([0,.2,0],[[[.0965,.0625,.008],.0075]],1.75,r=>li(r,[.232,-.072,.146],n,.031,.0415)<.004&&li(r,t,n,.021,.03)>.0045))},f0=()=>{let i=[[[[.03,.004,-.09],[.036,.008,-.132],[.036,-.004,-.158],[.034,-.018,-.176]],[.0112,.0095,.0085,.0074]],[[[.009,.007,-.096],[.011,.013,-.143],[.011,.001,-.172],[.01,-.014,-.192]],[.0116,.0098,.0087,.0075]],[[[-.012,.005,-.092],[-.015,.009,-.136],[-.016,-.004,-.163],[-.016,-.02,-.18]],[.011,.0094,.0084,.0073]],[[[-.031,-.001,-.082],[-.039,0,-.114],[-.042,-.012,-.134],[-.043,-.026,-.147]],[.0098,.0083,.0075,.0066]]],e=[[.022,-.008,-.022],[.053,-.012,-.058],[.066,-.022,-.09],[.066,-.032,-.114]],t=[0,0,0],n=[-.03,-.045,.26],s=l=>{let c=1e9;for(let[o]of i)c=_i(c,li(l,t,o[0],.019,.0125),.014);for(let[o,h]of i)c=_i(c,Ho(l,o,h,.004),.0045),c=_i(c,bh(l,o[1],h[1]*1.08),.004);return c=_i(c,Ho(l,e,[.0165,.0125,.0105,.009],.006),.012),c=_i(c,li(l,t,n,.0215,.03),.018),Math.min(c,Math.max(li(l,[-.004,-.006,.036],n,.0335,.045),-li(l,[0,0,-.02],[-.004,-.006,.036],.0275,.0275))+Math.sin(l[2]*480)*7e-4)},a=l=>l[2]>0&&li(l,t,n,.0215,.03)>.0045,r=i.map(([l])=>{let[c,o]=[l[2],l[3]];return[[o[0],o[1]+.0085,o[2]-.003+(c[2]-o[2])*.05],.0066]});return yd(s,[-.09,-.11,-.21],[.09,.045,.3],.0036,u0([.22,.14,-.06],r,1.9,a))},p0=()=>new Mn({vertexColors:!0});var Sh=i=>{let e=new Ut;e.position.set(.3,-.33,-.6),i.add(e);let t={ouro:new lo({matcap:new tn(St(128,128,f=>{f.fillStyle="#120a03",f.fillRect(0,0,128,128);let p=f.createRadialGradient(50,26,2,60,46,74);p.addColorStop(0,"#ffe2a0"),p.addColorStop(.18,"#c08a3a"),p.addColorStop(.55,"#4a2d0e"),p.addColorStop(1,"#120a03"),f.fillStyle=p,f.fillRect(0,0,128,128)}))}),cera:new Mn({color:"#ffffff",vertexColors:!0})},n=(f,p,v)=>{let m=new Je(f,p);return m.position.y=v,e.add(m),m};n(new jn([[0,0],[.045,0],[.066,.008],[.076,.022],[.072,.023],[.06,.013],[0,.009]].map(f=>new ue(...f)),40),t.ouro,0),n(new Vt(.022,.026,.05,18),t.ouro,.03);let s=n(new Cn(.026,.006,8,20),t.ouro,.015);s.position.x=.095;let a=new Vt(.0155,.0165,.15,16,8).translate(0,.075,0);a.setAttribute("color",new mt(Array.from({length:a.attributes.position.count},(f,p)=>{let v=(a.attributes.position.getY(p)/.15)**2;return[.2+.75*v,.12+.36*v,.05+.1*v]}).flat(),3));let r=n(a,t.cera,.05),l=new tn(St(64,128,f=>{let p=f.createRadialGradient(32,84,0,32,80,44);p.addColorStop(0,"rgba(255,250,225,1)"),p.addColorStop(.35,"rgba(255,190,90,.95)"),p.addColorStop(.7,"rgba(255,110,30,.35)"),p.addColorStop(1,"rgba(255,80,10,0)"),f.fillStyle=p,f.beginPath(),f.moveTo(32,2),f.bezierCurveTo(52,60,58,90,32,124),f.bezierCurveTo(6,90,12,60,32,2),f.fill()}));l.colorSpace=Gt;let c=(f,p=2.4)=>{let v=new bs(new Qi({map:l,color:new $e(p,p,p),blending:Jn,depthWrite:!1,transparent:!0,fog:!1}));return v.scale.set(f/2,f,1),v},o=c(.075,1.8);e.add(o);let h=p0(),u=new Je(d0(),h),d=new Je(f0(),h);return e.add(u),d.visible=!1,i.add(d),{mao:e,maoDir:u,maoEsq:d,cera:r,chama:o,M_pele:h,M_mao:t,chamaDe:c}},Eh=(i,e,t,n)=>{let s=null,a=null,r=null;return n!=="baixa"&&(s=new _h(i,new cn(4,4,{type:mn,samples:n==="alta"?4:2})),r=new br(new ue(4,4),.28,.6,.9),a=new Mr({uniforms:{tDiffuse:{value:null},t:{value:0},medo:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,medo;float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=u-.5;float k=.0016+medo*.004;vec3 c=vec3(texture2D(tDiffuse,u+d*k).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*k).b);float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.92,.97,1.1),medo*.45);c*=1.-(.85+medo*.5)*smoothstep(.28,.95,length(d*vec2(1.15,1.)));c+=(H(u*vec2(1613.,911.)+fract(t))-.5)*(.035+medo*.03)*(.4+l);gl_FragColor=vec4(c,1.);}"}),s.addPass(new yh(e,t)),s.addPass(r),s.addPass(new Mh),s.addPass(a)),{composer:s,grao:a,bloom:r}},Th=()=>new tn(St(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,240,205,.9)"),t.addColorStop(.08,"rgba(255,220,160,.4)"),t.addColorStop(.4,"rgba(255,205,130,.1)"),t.addColorStop(1,"rgba(255,200,120,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})),wh=(i,e)=>{if(document.querySelector("dialog[open]"))return;if(["Escape","KeyP","Tab"].includes(i.code)){i.preventDefault(),e();return}let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[i.code];if(!t)return;let n=[...document.querySelectorAll("#pausa button")],s=n.indexOf(document.activeElement);i.preventDefault(),n[(s+t+n.length)%n.length].focus()};var my=i=>new k(...i),gy={loica:{roughness:.2,clearcoat:1,clearcoatRoughness:.08,side:nn},pele:{roughness:.42,clearcoat:.45,clearcoatRoughness:.35},molhado:{roughness:.16,clearcoat:1,clearcoatRoughness:.2},pano:{roughness:.95,side:nn},cabelo:{roughness:.36}},xy=(i,e)=>{let t=new tn(St(256,128,n=>{n.fillStyle="#cfc3ae",n.fillRect(0,0,256,128),n.strokeStyle="rgba(120,20,14,.55)";for(let s=0;s<40;s++){n.lineWidth=N(.4,1.4);let a=64+N(-55,55),r=64+N(-55,55);n.beginPath(),n.moveTo(a,r);for(let l=0;l<4;l++)n.lineTo(a+=(64-a)*.18+N(-3.5,3.5),r+=(64-r)*.18+N(-3.5,3.5));n.stroke()}n.fillStyle=i,n.beginPath(),n.arc(64,64,15,0,7),n.fill(),n.strokeStyle="#1c2426",n.lineWidth=2,n.stroke(),n.fillStyle="#020202",n.beginPath(),n.arc(64,64,15*e,0,7),n.fill()}));return t.colorSpace=Gt,t},Ch=async i=>{let e=await fetch(`/jogo/monstros/${i}.bin`);if(!e.ok)throw new Error(`Falta o modelo ${i}`);let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),a=4+n,r=(l,c)=>{let o=new l(t,a,c);return a+=o.byteLength,a+=(4-a%4)%4,o};return s.geos=s.lotes.map(({mat:l,n:c,i:o,min:h,max:u})=>{let d=r(Int32Array,o),f=r(Uint16Array,c*3),p=r(Int8Array,c*3),v=r(Uint8Array,c*3),m=r(Uint8Array,c*4),g=r(Uint8Array,c*4),y=new Uint32Array(o),C=new Float32Array(c*3),R=new Float32Array(c*3),A=new Float32Array(c*3),b=0;for(let M=0;M<o;M++)y[M]=b+=d[M];for(let M=0;M<3;M++){b=0;for(let D=0;D<c;D++)b=b+f[M*c+D]&65535,C[D*3+M]=h[M]+b/65535*(u[M]-h[M]),R[D*3+M]=p[M*c+D]/127,A[D*3+M]=(v[M*c+D]/255)**2}let x=new $t;return x.setIndex(new Yt(y,1)),x.setAttribute("position",new Yt(C,3)),x.setAttribute("normal",new Yt(R,3)),x.setAttribute("color",new Yt(A,3)),x.setAttribute("skinIndex",new Yt(m,4)),x.setAttribute("skinWeight",new Yt(g,4,!0)),{g:x,mat:l}}),s},Md=(i,e)=>{let t=i.attributes.position.count,n=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e,s[a*4]=255;return i.setAttribute("skinIndex",new Yt(n,4)),i.setAttribute("skinWeight",new Yt(s,4,!0)),i},m0={noiva:()=>{let i=new Vt(.1,.36,1.35,60,30,!0,Math.PI*.56,Math.PI*.88),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=Math.atan2(e.getX(n),e.getZ(n)),a=1-(e.getY(n)+.675)/1.35,r=1+.09*a*Math.sin(s*17);e.setX(n,e.getX(n)*r),e.setZ(n,e.getZ(n)*r)}i.computeVertexNormals(),i.translate(-.01,1.22,-.02);let t=St(256,512,n=>{n.fillStyle="#ddd",n.fillRect(0,0,256,512),n.fillStyle="#000";for(let s=0;s<46;s++)n.beginPath(),n.ellipse(N(256),N(140,512),N(2,13),N(6,48),N(-.5,.5),0,7),n.fill();for(let s=0;s<256;s+=7)n.fillRect(s,512-N(150),7,150)});return[i,new Jt({color:"#9d9a8d",roughness:1,side:nn,transparent:!0,opacity:.62,alphaMap:new tn(t),alphaTest:.12}),"tronco"]},viuva:()=>{let i=new jn(new mi([[.001,.215],[.08,.2],[.125,.12],[.15,0],[.185,-.25],[.25,-.62],[.31,-1]].map(n=>new ue(...n))).getPoints(36),90,Math.PI*.2,Math.PI*1.6),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=Math.atan2(e.getX(n),e.getZ(n)),a=Math.max(0,(.2-e.getY(n))/1.2),r=1+.13*a*Math.sin(s*13)+.05*a*Math.sin(s*31);e.setX(n,e.getX(n)*r),e.setZ(n,e.getZ(n)*r*.95)}i.computeVertexNormals(),i.rotateX(.08),i.translate(0,2.3,.05);let t=St(1024,1024,n=>{n.fillStyle="#8a8a8a",n.fillRect(0,0,1024,1024),n.strokeStyle="#fff",n.lineWidth=1.2;for(let s=-1024;s<1024;s+=11)n.beginPath(),n.moveTo(s,0),n.lineTo(s+1024,1024),n.moveTo(s+1024,0),n.lineTo(s,1024),n.stroke();n.fillStyle="#000";for(let s=0;s<60;s++)n.beginPath(),n.ellipse(N(1024),N(420,1020),N(4,26),N(12,102),N(-.5,.5),0,7),n.fill();for(let s=0;s<1024;s+=9)n.fillRect(s,1024-N()**2*330,9,330)});return[i,new Jt({color:"#0b0a0e",roughness:.9,side:nn,alphaMap:new tn(t),alphaTest:.3,transparent:!0,opacity:.96}),"cabelo"]}},ko=class{constructor(e,t,n,s=!1){gn(77),this.nome=t,this.corpo=new Ut,this.o={},this.base={};let a=[],r={};for(let[o,h,u]of n.ossos){let d=new nr;d.name=o,r[o]=u,d.position.set(...h?u.map((f,p)=>f-r[h][p]):u),(h?this.o[h]:this.corpo).add(d),this.o[o]=d,this.base[o]=d.position.clone(),a.push(d)}this.corpo.updateMatrixWorld(!0),this.esqueleto=new jr(a);let l=n.ossos.map(o=>o[0]),c=n.geos.map(({g:o,mat:h})=>[o,new rr({vertexColors:!0,...gy[h]})]);for(let o of n.olhos){let h=xy(o.cor,o.pup);c.push([Md(new hn(o.r,24,18).applyQuaternion(new Ln(...o.q)).translate(...o.p),l.indexOf(o.osso)),new rr({map:h,roughness:.12,clearcoat:1,emissive:"#2c241d",emissiveMap:h})])}for(let o of n.luzes)c.push([Md(new hn(o.r*1.3,10,8).translate(...o.p),l.indexOf(o.osso)),new Mn({color:new $e(2.2,1.9,1.5)})]);if(m0[t]){let[o,h,u]=m0[t]();c.push([Md(o,l.indexOf(u)),h])}if(this.malhas=c.map(([o,h])=>{let u=new tr(o,h);return u.castShadow=u.receiveShadow=!0,u.boundingSphere=new Bi(new k(0,1.1,0),1.75),this.corpo.add(u),u.bind(this.esqueleto,new Et),u}),e.add(this.corpo),s){this.reflexo=new Ut,this.reflexo.scale.y=-1;for(let o of this.malhas){let h=new tr(o.geometry,o.material);h.bindMode=cc,h.bind(this.esqueleto,new Et),h.frustumCulled=!1,this.reflexo.add(h)}this.reflexo.visible=!1,e.add(this.reflexo)}this.t=0,this.fase=0,this.abre=0,this.corpo.visible=!1}rodar(e,t=0,n=0,s=0){this.o[e]?.rotation.set(t,n,s)}alturaCara(){return this.corpo.updateMatrixWorld(!0),this.o.cabeca.getWorldPosition(new k).y-this.corpo.position.y+({noiva:.1,viuva:.05,avesso:-.1}[this.nome]??0)}olharPara(e,t){this.corpo.rotation.y=Math.atan2(e-this.x,t-this.z)}refletir(e){this.reflexo&&(this.reflexo.visible=e&&this.corpo.visible)}},Go=class extends ko{constructor(e,t,n){super(e,"noiva",t,n),Object.assign(this,{tipo:"noiva",painel:2,pano:!1,zona:null,casa:[17,-10.6],x:17,z:-10.6,veloz:1,ativa:!1,mexe:!1,vista:!1,graca:1,desde:0,espera:0,olhada:0,fora:0,susto:0,cara:1.74}),this.pose(0),this.expressao(0)}pose(e){this.atual=e;let t=[{tronco:[0,0,0],bracoE:[0,0,0],anteE:[0,0,0],bracoD:[.5,0,0],anteD:[.5,0,0],cab:[.1,0,.12]},{tronco:[.13,.12,.05],bracoE:[-.75,0,-.1],anteE:[-.35,0,.1],bracoD:[.25,0,.1],anteD:[.2,0,0],cab:[-.05,.1,-.35]},{tronco:[.24,0,0],bracoE:[-1.25,.1,.12],anteE:[-.5,0,.1],bracoD:[-.55,0,-.1],anteD:[-.4,0,0],cab:[-.22,0,.3]}][e];for(let n of["tronco","bracoE","anteE","bracoD","anteD"])this.rodar(n,...t[n]);this.cab=t.cab,this.expressao(this.abre,this.tomba??0,this.ergue??0)}expressao(e,t=0,n=0){this.abre=e,this.tomba=t,this.ergue=n;let s=.03+e*.42,a=this.cab??[0,0,0];this.rodar("cabeca",a[0]+n,a[1],a[2]+t);for(let[r,l]of[["metadeE",-1],["metadeD",1]])this.rodar(r,0,l*s,-l*s*.55),this.o[r].position.copy(this.base[r]).add(my([l*(.003+e*.034),0,0]))}por(e,t){this.x=e,this.z=t,this.desde=0,this.olhada=0,this.corpo.position.set(e,0,t)}acordar(e=this.casa[0],t=this.casa[1],n=1.5){this.ativa=!0,this.espera=n,this.por(e,t),this.pose(0),this.corpo.visible=!0}adormecer(){this.ativa=!1,this.mexe=!1,this.corpo.visible=!1}},Ah=class extends ko{constructor(e,t){super(e,"avesso",t),this.x=this.z=0,this.anda=0}animar(e,t,n){this.t+=e,this.anda+=(Math.min(1,t/1.2)-this.anda)*Math.min(1,e*7),this.fase+=e*(2.2+t*4.6)*(t>.05?1:0);let s=this.anda,a=this.t;[["bracoE","anteE","maoE",0,1],["pernaD",null,null,0,0],["bracoD","anteD","maoD",Math.PI,1],["coxaE","pernaE","peE",Math.PI+.5,-1],["coxaD","pernaD","peD",.5,-1]].forEach(([c,o,h,u,d])=>{if(!o)return;let f=this.fase+u,p=Math.sin(f)*.34*s,v=Math.max(0,Math.cos(f))*s,m=c.endsWith("E")?-1:1;this.rodar(c,-p*.9,0,m*v*.32),this.rodar(o,p*.35-v*.22*d,0,-m*v*.2),this.rodar(h,p*.5,0,-m*v*.1)}),this.o.tronco.position.y=this.base.tronco.y+Math.sin(this.fase*2)*.025*s+Math.sin(a*1.7)*.008-n*.05,this.rodar("tronco",Math.sin(this.fase*2)*.03*s,Math.sin(this.fase)*.07*s,Math.sin(this.fase)*.05*s);let r=Math.floor(a*1.6),l=Math.sin(r*12.9898)*43758.5453%1*(1-s*.7);this.vira=(this.vira??0)+(l-(this.vira??0))*Math.min(1,e*16),this.rodar("pescoco",Math.sin(a*1.3)*.08-n*.25,this.vira*.9,this.vira*.4),this.rodar("cabeca",n*.2+Math.sin(a*23)*.03*n,this.vira*.5,this.vira*.5)}},Rh=class extends ko{constructor(e,t){super(e,"viuva",t),this.x=this.z=0,this.alcance=0,this.u={value:0};for(let n of this.malhas)n.material.roughness>.8&&(n.material.onBeforeCompile=s=>{s.uniforms.uT=this.u,s.vertexShader=`uniform float uT;
${s.vertexShader}`.replace("#include <begin_vertex>",`#include <begin_vertex>
 float hv=clamp((1.5-position.y)/1.5,0.,1.);transformed.x+=sin(uT*1.6+position.y*4.+position.z*5.)*.05*hv*hv;transformed.z+=cos(uT*1.3+position.y*3.+position.x*5.)*.06*hv*hv-.1*hv*hv;`)})}animar(e,t,n){this.t+=e,this.u.value=this.t;let s=this.t;this.alcance+=(n-this.alcance)*Math.min(1,e*2.6);let a=this.alcance,r=Math.sin(s*.9)*.05;this.o.raiz.position.y=.03+Math.sin(s*1.4)*.025,this.rodar("tronco",.04+a*.2+Math.min(.12,t*.05),0,r*.5),this.rodar("bracoE",-a*1.1+r,0,a*.05),this.rodar("anteE",-a*.35,0,0),this.rodar("maoE",-a*.5+Math.sin(s*2.3)*.1,0,0),this.rodar("bracoD",.75-a*.85-r,0,0),this.rodar("anteD",.45-a*.5,0,0),this.rodar("maoD",Math.sin(s*2.1+1)*.12,0,0);let l=-.2+Math.sin(s*.7)*.16;this.rodar("cabeca",-a*.12,Math.sin(s*.5)*.25*(1-a),l+(a>.8?Math.sin(s*31)*.02:0)),this.rodar("cabelo",0,0,l*.25)}};var ea=(i,e,t,n,s,a)=>{i.fillStyle=a,i.font=`${s}px Bodoni, serif`;for(let r of n)i.save(),i.translate(e+N(-3,3),t+N(-6,6)),i.rotate(N(-.12,.12)),i.fillText(r,0,0),i.restore(),N()<.35&&i.fillRect(e+s*.2,t,N(1.5,4),N(20,110)),e+=i.measureText(r).width*N(.95,1.08)},g0=(i,e,t,n,s)=>{i.save(),i.translate(e,t),i.scale(n,n),i.rotate(N(-.4,.4)),i.fillStyle="rgba(52,7,5,.8)",i.beginPath(),i.ellipse(0,0,26,32,0,0,7),i.fill();for(let r=0;r<5;r++){let l=-.75+r*.36,c=r?74-Math.abs(r-2.4)*9:48;i.save(),i.rotate(l),i.beginPath(),i.ellipse(0,-28-c/2,7.5,c/2,0,0,7),i.fill(),i.restore()}let a=i.createLinearGradient(0,0,0,s);a.addColorStop(0,"rgba(52,7,5,.7)"),a.addColorStop(1,"rgba(52,7,5,0)"),i.fillStyle=a;for(let r=-2;r<3;r++)i.fillRect(r*11-4,10,7,s*N(.6,1));i.restore()},vy=[[7.02,1.6,-15.8,Math.PI/2,1.9,1.3,i=>{for(let e=0;e<5;e++)g0(i,90+e*85,130+N(-40,60),N(.75,1.05),N(120,260))}],[8.98,1.5,-15.6,-Math.PI/2,2,1,i=>ea(i,20,150,"n\xE3o corras",84,"rgba(48,8,6,.85)")],[3.02,1.9,-25.6,Math.PI/2,3,1.5,i=>{ea(i,20,110,"ela canta quando",58,"rgba(20,14,12,.85)"),ea(i,40,210,"apagas a luz",66,"rgba(48,8,6,.85)")}],[17,1.8,-11.98,0,2.6,1.3,i=>{ea(i,20,130,"treze \xE0 mesa",78,"rgba(48,8,6,.85)"),g0(i,430,170,.7,180)}],[11.02,1.75,-17.9,Math.PI/2,2.4,1.6,i=>{i.strokeStyle="rgba(200,190,170,.75)",i.lineWidth=6;for(let e=0;e<6;e++){let t=50+e*80,n=e===4?210:95;i.beginPath(),i.arc(t,330-n,17,0,7),i.moveTo(t,347-n),i.lineTo(t,300),i.moveTo(t-26,380-n*1),i.lineTo(t+26,370-n),i.moveTo(t,300),i.lineTo(t-16,340),i.moveTo(t,300),i.lineTo(t+16,340),i.stroke(),e===4&&(i.fillStyle="rgba(48,8,6,.9)",i.beginPath(),i.arc(t,330-n,17,0,7),i.fill())}}],[-1.6,1.7,6.98,Math.PI,2.6,1.2,i=>{i.strokeStyle="rgba(20,14,12,.8)",i.lineWidth=4;for(let e=0;e<9;e++)for(let t=0;t<5;t++){let n=40+e%5*92,s=40+(e/5|0)*90;i.beginPath(),t<4?(i.moveTo(n+t*14,s),i.lineTo(n+t*14+N(-4,4),s+60)):(i.moveTo(n-8,s+48),i.lineTo(n+52,s+10)),i.stroke()}}],[28.98,1.7,-17.4,-Math.PI/2,3,1.4,i=>{ea(i,20,130,"um deles",72,"rgba(48,8,6,.85)"),ea(i,60,220,"respira",72,"rgba(48,8,6,.85)")}],[22.4,1.9,-31.98,0,2.8,1.5,i=>{for(let e=0;e<5;e++)ea(i,20+N(60),60+e*52,"In\xEAs In\xEAs In\xEAs",44,e===4?"rgba(48,8,6,.9)":"rgba(20,14,12,.8)")}],[18.98,1.6,-25.2,-Math.PI/2,2.8,1.4,i=>ea(i,20,160,"olha outra vez",78,"rgba(48,8,6,.85)")]],Ph=class{constructor(e,{lua:t,ceu:n,som:s,qualidade:a,reduzir:r,vulto:l}){Object.assign(this,{lua:t,ceu:n,som:s,reduzir:r,vulto:l,base:t.intensity,prox:14,fase:-1}),gn(91);for(let[u,d,f,p,v,m,g]of vy){let y=new tn(St(512,Math.round(512*m/v),g));y.colorSpace=Gt;let C=new Je(new dn(v,m),new Jt({map:y,transparent:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2}));C.position.set(u,d,f),C.rotation.y=p,C.translateZ(.012),C.receiveShadow=!0,e.add(C)}if(this.u={t:{value:0},vela:{value:new k},luz:{value:0},raio:{value:0}},a!=="baixa"){let u=new Zt({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 p;uniform float t,luz,raio;uniform vec3 vela;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=p.xz*.55+vec2(t*.05,t*.035)+p.y*3.;float k=n(q)*.55+n(q*2.3-t*.06)*.3+n(q*5.1)*.15;k=smoothstep(.36,.8,k);float d=distance(p,vela),perto=smoothstep(.5,2.2,distance(p,cameraPosition));vec3 c=vec3(.028,.036,.06)*(1.+raio*3.)+vec3(.5,.22,.07)*luz*exp(-d*.75);gl_FragColor=vec4(c,k*.34*perto);}"});for(let d in Qt){let f=Qt[d];if(d!=="atelier")for(let p of[.09,.2,.34]){let v=new Je(new dn(f.x1-f.x0,f.z1-f.z0).rotateX(-Math.PI/2),u);v.position.set((f.x0+f.x1)/2,p,(f.z0+f.z1)/2),v.renderOrder=2,e.add(v)}}}let c=a==="baixa"?120:320,o=new Float32Array(c*3);for(let u=0;u<c*3;u++)o[u]=N(6);let h=new $t;h.setAttribute("position",new Yt(o,3)),this.uc={...this.u,centro:{value:new k}},this.po=new Jr(h,new Zt({transparent:!0,depthWrite:!1,blending:Jn,uniforms:this.uc,vertexShader:"uniform float t;uniform vec3 centro,vela;varying float k;void main(){vec3 q=position+vec3(sin(t*.13+position.y*3.)*.4,-t*.035,cos(t*.11+position.x*3.)*.4);q=mod(q-centro,6.)-3.+centro;float d=distance(q,vela);k=exp(-d*1.1);vec4 v=viewMatrix*vec4(q,1.);gl_PointSize=clamp(9./-v.z,1.,5.);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float k;uniform float luz;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.62,.3)*k*luz*.75*smoothstep(.5,.1,r),1.);}"})),this.po.frustumCulled=!1,e.add(this.po)}relampago(){this.fase=0,this.trovao=.7+Math.random()*1.8}atualizar(e,t,n,s,a,r){this.u.t.value+=e,this.u.vela.value.copy(s),this.u.luz.value=a,this.uc.centro.value.copy(n.position),r&&(this.prox-=e)<=0&&(this.prox=22+Math.random()*34,this.relampago());let l=0;if(this.fase>=0){let o=this.fase+=e;l=this.reduzir?Math.max(0,Math.sin(Math.min(1,o/1.2)*Math.PI))*.4:Math.max(0,1-Math.abs(o-.07)/.12)+Math.max(0,1-Math.max(0,o-.6)/.5)*(o>.55?1:0),this.trovao&&o>this.trovao&&(this.som.trovao(),this.trovao=0),o>3&&(this.fase=-1)}let c=En(t.x,t.z)==="galeria";this.vulto.visible=c&&t.z>-20&&this.fase>=0&&this.fase<.3&&l>0,this.vulto.position.set(.2,0,Math.max(-30,t.z-12)),this.lua.intensity=this.base*(1+l*4.5),this.u.raio.value=l,this.clarao=l}};var x0={atelier:"atelier",galeria:"galeria",biblioteca:"biblioteca",corredor:"corredor",musica:"sala de m\xFAsica",jantar:"sala de jantar",quarto:"quarto das crian\xE7as",espelhos:"sala dos espelhos",estufa:"estufa",rouparia:"rouparia",arquivo:"arquivo"},bd={atelier:"no atelier",galeria:"na galeria",biblioteca:"na biblioteca",corredor:"no corredor",musica:"na sala de m\xFAsica",jantar:"na sala de jantar",quarto:"no quarto das crian\xE7as",espelhos:"na sala dos espelhos",estufa:"na estufa",rouparia:"na rouparia",arquivo:"no arquivo"},_y={2:["a senhora da gaiola","razao"],5:["a senhora da rosa","menina"],7:["a senhora do leque","irma"]},yy=i=>i.length<2?i.join(""):`${i.slice(0,-1).join(", ")} e ${i.at(-1)}`,My=([i,,e])=>En(i,e),Ih=(i,e)=>{if(e==="espelhos"&&!i.abertas.some(t=>t.startsWith("espelhos"))){if(i.chaves.includes("prata"))return{dica:"Tens a chave de prata. Abre a sala dos espelhos, pela sala de m\xFAsica, pelo quarto ou pelo arquivo.",salas:["espelhos"]};let t=Ih(i,"quarto");return t||{dica:"A sala dos espelhos est\xE1 trancada. D\xE1 corda \xE0 caixa de m\xFAsica do quarto das crian\xE7as e toca as mesmas notas no cravo da sala de m\xFAsica.",salas:["quarto","musica"]}}return e==="quarto"&&!i.abertas.includes("quarto")?i.chaves.includes("bronze")?{dica:"Tens a chave de bronze. Abre o quarto das crian\xE7as, ao fundo da sala de jantar.",salas:["quarto"]}:i.docs.includes("ementa")?{dica:"Acerta o rel\xF3gio da sala de jantar pela hora escrita na ementa. Podes rel\xEA-la no caderno, aqui em baixo.",salas:["jantar"]}:{dica:"O quarto das crian\xE7as est\xE1 trancado. A chave est\xE1 dentro do rel\xF3gio da sala de jantar. L\xEA a ementa que est\xE1 na mesa para saberes a hora.",salas:["jantar"]}:e==="arquivo"&&!i.abertas.includes("arquivo")&&!(i.abertas.includes("espelhosE")&&i.abertas.length>1)?i.chaves.includes("ferro")?{dica:"Tens a chave de ferro. Abre o arquivo, ao fundo da rouparia.",salas:["arquivo"]}:i.docs.includes("jardineiro")?{dica:"A chave do arquivo est\xE1 no fundo do tanque da estufa. Acerta as torneiras como diz o caderno do jardineiro.",salas:["estufa"]}:{dica:"O arquivo est\xE1 trancado. Quem tratava da estufa sabia da chave.",salas:["estufa"]}:null},Sd=i=>{let e=["vela","contrato","tres","damas","pano","chave","porta"],t=e.indexOf(i.passo),n=r=>t>e.indexOf(r),s=fn[3].filter(r=>!i.pecas.includes(r.id)).length,a=[{titulo:"Pega na vela",dica:"Est\xE1 em cima da mesa do atelier.",salas:["atelier"],feita:n("vela")},{titulo:"Repara o painel 3",dica:s?`Apanha os ${s} azulejos ca\xEDdos no ch\xE3o da galeria, \xE0 esquerda.`.replace("os 1 azulejos ca\xEDdos","o azulejo ca\xEDdo"):"Tens os azulejos todos. Vai ao painel 3, na parede da esquerda da galeria.",salas:["galeria"],feita:n("tres")}];for(let r of[2,5,7]){let[l,c]=_y[r],o={titulo:`Devolve ${l} ao painel ${r}`,feita:i.nomes.includes(r)||n("damas")};if(a.push(o),o.feita)continue;let h=fn[r].filter(g=>!i.pecas.includes(g.id)),u=h.map(g=>Ks[i.onde[g.id]]),d=[...new Set(u.map(g=>g.sala))],f=i.docs.includes(c),p=My(Pi[c].pos),v=d.filter(g=>!Ih(i,g)),m=g=>`\xAB${g.charada}\xBB${i.ajuda?` (${x0[g.sala]})`:""}`;if(v.length){let g=u.filter(y=>v.includes(y.sala));Object.assign(o,{dica:`Falta${h.length>1?"m":""} ${h.length} azulejo${h.length>1?"s":""}. ${m(g[0])}`,pistas:g.slice(1).map(m).concat(u.length>g.length?[`${u.length-g.length>1?"Os outros est\xE3o":"O outro est\xE1"} atr\xE1s de uma porta trancada.`]:[]),salas:i.ajuda?v:[]})}else d.length?Object.assign(o,Ih(i,d[0])):f?Object.assign(o,{dica:`Vai ao painel ${r}, na galeria. Encaixa os azulejos e escolhe o nome que leste.`,salas:["galeria"]}):Object.assign(o,Ih(i,p)??{dica:`Tens os azulejos todos. Falta o nome dela: est\xE1 num papel ${bd[p]}.`,salas:[p]})}return a.push({titulo:"V\xEA o que estava debaixo do pano",dica:"Fica ao fundo da galeria, \xE0 esquerda.",salas:["galeria"],feita:n("pano")},{titulo:"Vai buscar a chave das caves",dica:"Est\xE1 em cima da mesa do atelier.",salas:["atelier"],feita:n("chave")},{titulo:"Foge",dica:"Atravessa a galeria at\xE9 \xE0 porta do fundo. Vai olhando para tr\xE1s.",salas:["galeria"],feita:!!i.feito}),a},v0=(i,e,t,n)=>{let s=i.getContext("2d"),a=18.2,r=c=>38+(c+4.2)*a,l=c=>14+(c+32.4)*a;s.clearRect(0,0,i.width,i.height);for(let c in Qt){let o=Qt[c],h=n?.salas?.includes(c);s.fillStyle=h?"rgba(255,190,100,.24)":"rgba(238,241,245,.07)",s.strokeStyle=h?"#ffbe64":"rgba(238,241,245,.6)",s.lineWidth=h?4:2,s.beginPath(),s.rect(r(o.x0),l(o.z0),(o.x1-o.x0)*a,(o.z1-o.z0)*a),s.fill(),s.stroke(),s.fillStyle=h?"#ffd9a0":"#dfe4ec",s.font="22px Newsreader, serif",s.textAlign="center",s.textBaseline="middle";let u=r((o.x0+o.x1)/2),d=l((o.z0+o.z1)/2),f=c==="galeria"||c==="corredor";s.save(),s.translate(u,d),f&&s.rotate(-Math.PI/2);let p=x0[c].split(/ (?=das|dos)/);p.forEach((v,m)=>s.fillText(v,0,(m-(p.length-1)/2)*23)),s.restore()}for(let c of[2,3,5,7]){let o=_r[c],h=fn[c].some(u=>t.pecas.includes(u.id)&&!t.feitas[c].includes(u.id));s.fillStyle=h?"#ffbe64":"rgba(238,241,245,.75)",s.beginPath(),s.arc(r(o.x)-Math.sign(o.x)*15,l(o.z),12,0,7),s.fill(),s.fillStyle="#0b0e16",s.font="17px Newsreader, serif",s.fillText(c,r(o.x)-Math.sign(o.x)*15,l(o.z)+1)}for(let c of Ri){let o=xi.find(u=>Math.abs(u.x-(c.x0+c.x1)/2)<.6&&Math.abs(u.z-(c.z0+c.z1)/2)<.6),h=o&&!t.abertas.includes(o.id);s.fillStyle=h?"#c9483a":"#0b0e16",s.fillRect(r(c.x0)-2,l(c.z0)-2,(c.x1-c.x0)*a+4,(c.z1-c.z0)*a+4)}s.save(),s.translate(r(e.x),l(e.z)),s.rotate(-e.yaw),s.fillStyle="#fff",s.strokeStyle="#05070d",s.lineWidth=2,s.beginPath(),s.moveTo(0,-16),s.lineTo(11,11),s.lineTo(0,5),s.lineTo(-11,11),s.closePath(),s.fill(),s.stroke(),s.restore(),i.setAttribute("aria-label",`Planta da casa. Est\xE1s ${bd[En(e.x,e.z)]??"numa passagem"}. ${n?.salas?.length?`Tens de ir ${yy(n.salas.map(c=>bd[c])).replace(/\bno\b/g,"ao").replace(/\bna\b/g,"\xE0")}.`:""}`)};var Ed={d\u00F3:261.6,r\u00E9:293.7,mi:329.6,f\u00E1:349.2,sol:392,l\u00E1:440,si:493.9},zt=(i,e)=>i+Math.random()*(e-i),Sr=class{constructor(){this.pronto=!1,this.volume=.8}ligar(){if(this.pronto){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.geral=e.createGain(),this.geral.gain.value=this.volume;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=8,this.saida=e.createGain(),this.saida.gain.value=.55,this.geral.connect(t).connect(this.saida).connect(e.destination);let n=e.sampleRate*2;this.ruido=e.createBuffer(1,n,e.sampleRate);let s=this.ruido.getChannelData(0);for(let l=0;l<n;l++)s[l]=Math.random()*2-1;let a=e.createBuffer(2,e.sampleRate*4.5,e.sampleRate);for(let l=0;l<2;l++){let c=a.getChannelData(l),o=0;for(let h=0;h<c.length;h++){let u=h/c.length;o+=(Math.random()*2-1-o)*(1-u*.85),c[h]=o*Math.pow(1-u,2.6)}}this.eco=e.createConvolver(),this.eco.buffer=a;let r=e.createGain();r.gain.value=.7,this.eco.connect(r).connect(this.geral),this.ambiente(),this.pronto=!0,this.proximo=e.currentTime+6}definirVolume(e){this.volume=e,this.pronto&&this.geral.gain.setTargetAtTime(e,this.c.currentTime,.05)}pausar(e){this.pronto&&(e?this.c.suspend():this.c.resume())}fechar(){this.pronto&&(this.pronto=!1,this.c.close())}fonte(e=!1){let t=this.c.createBufferSource();return t.buffer=this.ruido,t.loop=e,t}filtro(e,t,n=1){let s=this.c.createBiquadFilter();return s.type=e,s.frequency.value=t,s.Q.value=n,s}ganho(e=0){let t=this.c.createGain();return t.gain.value=e,t}osc(e,t,n){let s=this.c.createOscillator();return s.type=e,s.frequency.value=t,s.connect(n),s.start(),s}onda(e,t,n){let s=this.ganho(t);this.osc("sine",e,s),s.connect(n)}ambiente(){let e=this.filtro("lowpass",210,3);this.fundo=this.ganho(.04);for(let C of[36.7,37.2,55,58.3,73.4,77.9,110.6])this.osc("sawtooth",C,e);this.onda(.043,95,e.frequency),e.connect(this.fundo).connect(this.geral),this.fundo.connect(this.eco);let t=this.fonte(!0),n=this.filtro("bandpass",340,1.3),s=this.ganho(.07),a=this.filtro("bandpass",640,26),r=this.ganho(.32);this.onda(.07,170,n.frequency),this.onda(.11,130,a.frequency),this.onda(.053,.2,r.gain),t.connect(n).connect(s).connect(this.geral),t.connect(a).connect(r).connect(this.eco),t.start();let l=this.fonte(!0),c=this.filtro("highpass",1400,.4),o=this.filtro("lowpass",5200,.4);this.chuva=this.ganho(.02),l.connect(c).connect(o).connect(this.chuva).connect(this.geral),l.start(0,.7),this.cordas=this.ganho(0);let h=this.filtro("bandpass",1500,.8),u=this.ganho(.6);this.onda(11.3,.4,u.gain);for(let C=0;C<9;C++)this.osc("sawtooth",980*2**(C/24)*(1+Math.random()*.004),h);h.connect(u).connect(this.cordas),this.cordas.connect(this.geral),this.cordas.connect(this.eco),this.folego=this.ganho(0);let d=this.fonte(!0),f=this.filtro("bandpass",900,1.6),p=this.ganho(.5);this.onda(.42,.5,p.gain),this.onda(.42,420,f.frequency),d.connect(f).connect(p).connect(this.folego).connect(this.geral),d.start(),this.pan=this.c.createPanner(),this.pan.panningModel="HRTF",this.pan.refDistance=1.8,this.pan.rolloffFactor=1,this.raspa=this.ganho(0),this.raspa1=this.filtro("bandpass",2300,6);let v=this.fonte(!0),m=this.filtro("bandpass",620,8),g=this.ganho(.6),y=this.ganho(.5);this.osc("square",6.1,y),y.connect(g.gain),v.connect(this.raspa1).connect(g),v.connect(m).connect(g),g.connect(this.raspa).connect(this.pan),this.pan.connect(this.geral),this.pan.connect(this.eco),v.start()}ouvinte(e,t){if(!this.pronto)return;let n=this.c.listener,s=this.c.currentTime;n.positionX?(n.positionX.setTargetAtTime(e.x,s,.02),n.positionY.setTargetAtTime(e.y,s,.02),n.positionZ.setTargetAtTime(e.z,s,.02),n.forwardX.setTargetAtTime(t.x,s,.02),n.forwardY.setTargetAtTime(t.y,s,.02),n.forwardZ.setTargetAtTime(t.z,s,.02)):(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,t.y,t.z,0,1,0))}figura(e,t,n){if(!this.pronto)return;let s=this.c.currentTime;this.pan.positionX.setTargetAtTime(e.x,s,.03),this.pan.positionY.setTargetAtTime(.4,s,.03),this.pan.positionZ.setTargetAtTime(e.z,s,.03),this.raspa1.frequency.setTargetAtTime(n?900:2300,s,.05),this.raspa.gain.setTargetAtTime(t?n?1.3:2.2:0,s,t?.05:.015)}perigo(e,t){if(!this.pronto)return;let n=this.c.currentTime;if(this.fundo.gain.setTargetAtTime(t?.025:.05+e*.07,n,.8),this.cordas.gain.setTargetAtTime(e*e*.085,n,.35),this.folego.gain.setTargetAtTime(Math.max(0,e-.35)*.3,n,.5),t||n<this.proximo)return;this.proximo=n+zt(5,13)*(1-e*.4);let s=["arco","arco","pancada","gemido","vozes","emCima","range","coro","cantiga","unhas","pingos"],a;do a=s[Math.floor(Math.random()*s.length)];while(a===this.anterior);this.anterior=a,this[a]()}desliza({tipo:e="sawtooth",de:t,ate:n,vol:s,dur:a,f:r,q:l=4,lado:c=zt(-.9,.9),treme:o=0,atraso:h=0}){if(!this.pronto)return;let u=this.c,d=u.currentTime+h,f=u.createOscillator(),p=this.filtro("bandpass",r??t*2,l),v=this.ganho(0),m=u.createStereoPanner();if(f.type=e,m.pan.value=c,f.frequency.setValueAtTime(t,d),f.frequency.exponentialRampToValueAtTime(n,d+a),o){let y=u.createOscillator(),C=this.ganho(o);y.frequency.value=zt(4.5,6.5),y.connect(C).connect(f.frequency),y.start(d),y.stop(d+a)}v.gain.setValueAtTime(0,d),v.gain.linearRampToValueAtTime(s,d+a*.45),v.gain.linearRampToValueAtTime(0,d+a),f.connect(p).connect(v).connect(m),m.connect(this.eco);let g=this.ganho(.35);m.connect(g).connect(this.geral),f.start(d),f.stop(d+a+.05)}arco(){let e=zt(420,980),t=zt(-.9,.9);for(let n of[1,1.06,1.414])this.desliza({de:e*n,ate:e*n*zt(.86,1.2),vol:.11,dur:zt(2.6,4.6),f:1900,q:3,lado:t,treme:9})}pancada(){let e=Math.random()<.5?1:3;for(let t=0;t<e;t++)this.nota(48,.55,.7,"sine",t*.62,.004),setTimeout(()=>this.sopro("lowpass",260,2,.6,.22,.9),t*620)}gemido(){let e=zt(190,300);for(let[t,n]of[[700,.24],[1150,.12]])this.desliza({de:e*1.1,ate:e*.68,vol:n,dur:2.8,f:t,q:7,lado:.6,treme:8})}vozes(){let e=Math.random()<.5?-1:1;for(let t=0;t<9;t++)setTimeout(()=>this.sopro("bandpass",zt(1300,4200),5,.5,zt(.08,.26),.25,void 0,e),t*zt(95,150))}emCima(){for(let e=0;e<5;e++)setTimeout(()=>{this.nota(66,.2,.2),this.sopro("lowpass",190,3,.5,.16,.7,void 0,-.8+e*.4)},e*560)}range(){let e=zt(150,260);for(let t=0;t<4;t++)this.desliza({de:e*(1+t*.07),ate:e*(1.35+t*.1),vol:.2,dur:.55,f:1100,q:9,lado:-.5,atraso:t*.4,treme:22})}coro(){for(let e of[1,1.0595,1.189,1.498])for(let t of[620,1040])this.desliza({de:220*e,ate:220*e*.985,vol:.055,dur:6,f:t,q:6,treme:3})}cantiga(){let e=zt(-.8,.8);["mi","sol","f\xE1","r\xE9","d\xF3"].forEach((t,n)=>{let s=Ed[t]*1.5*(1-n*.012);for(let[a,r]of[[820,.16],[1500,.08]])this.desliza({tipo:"triangle",de:s*.96,ate:s,vol:r,dur:.95,f:a,q:3,lado:e,treme:5,atraso:n*.8})})}unhas(){let e=Math.random()<.5?-.8:.8;for(let t=0;t<4;t++)this.desliza({de:zt(1700,2300),ate:zt(2600,3300),vol:.09,dur:.6,f:3100,q:12,lado:e,treme:130,atraso:t*.13})}pingos(){for(let e=0;e<5;e++)this.nota(zt(900,1500),.05,.12,"sine",e*zt(.7,1))}trovao(){for(let e=0;e<4;e++)setTimeout(()=>this.sopro("lowpass",zt(90,210),.8,zt(.9,1.6),zt(1.2,2.8),.9,48,zt(-.5,.5)),e*zt(120,420));this.sopro("bandpass",900,.5,.45,.35,.9,200)}em(e,t,n,{f:s,q:a=1.4,vol:r,dur:l,tipo:c="lowpass"}){if(!this.pronto)return;let o=this.c,h=o.currentTime+n,u=this.fonte(),d=this.filtro(c,s,a),f=this.ganho(0),p=o.createPanner();p.panningModel="HRTF",p.refDistance=2.4,p.rolloffFactor=.9,p.positionX.value=e,p.positionY.value=.1,p.positionZ.value=t,f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(r,h+.006),f.gain.exponentialRampToValueAtTime(1e-4,h+l),u.connect(d).connect(f).connect(p),p.connect(this.geral);let v=this.ganho(.55);p.connect(v).connect(this.eco),u.start(h,Math.random()),u.stop(h+l+.05)}passos(e,t,n,s){for(let a=0;a<n;a++){let r=a/Math.max(1,n-1),l=e.x+(t.x-e.x)*r+(a%2?.18:-.18),c=e.z+(t.z-e.z)*r,o=s*(r*.94)+zt(0,.02);this.em(l,c,o,{f:210,q:2.2,vol:2.6,dur:.17}),this.em(l,c,o+.012,{f:1900,q:3,vol:1.5,dur:.05,tipo:"bandpass"}),a%3===1&&this.em(l,c,o+.05,{f:3300,q:7,vol:.8,dur:.1,tipo:"bandpass"})}}bafo(e,t,n=0){this.em(e,t,n,{f:1150,q:1.6,vol:1.7,dur:.75,tipo:"bandpass"}),this.em(e,t,n+.1,{f:480,q:4,vol:1.6,dur:.6,tipo:"bandpass"})}estala(e=1){for(let t=0;t<5;t++){let n=t*zt(.018,.05);this.nota(zt(700,2600),.09*e,.03,"square",n,.001)}this.sopro("bandpass",1500,2,.7*e,.06,.5)}silencio(e){if(!this.pronto)return;let t=this.geral.gain,n=this.c.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(this.volume*.12,n,.03),t.setTargetAtTime(this.volume,n+e,.008)}grito(){if(!this.pronto)return;let e=this.c,t=e.currentTime,n=e.createWaveShaper(),s=new Float32Array(512);for(let r=0;r<512;r++)s[r]=Math.tanh((r/256-1)*5);n.curve=s;let a=this.ganho(0);a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.75,t+.02),a.gain.setValueAtTime(.75,t+.75),a.gain.exponentialRampToValueAtTime(.001,t+1.55),n.connect(a),a.connect(this.geral),a.connect(this.eco);for(let[r,l]of[[520,.35],[787,.3],[1130,.24],[1490,.2]]){let c=e.createOscillator(),o=this.ganho(l),h=e.createOscillator(),u=this.ganho(r*.13);c.type="sawtooth",c.frequency.setValueAtTime(r*.7,t),c.frequency.exponentialRampToValueAtTime(r*1.75,t+.16),c.frequency.exponentialRampToValueAtTime(r*.8,t+1.5),h.type="square",h.frequency.value=zt(38,71),h.connect(u).connect(c.frequency),c.connect(o).connect(n);for(let d of[c,h])d.start(t),d.stop(t+1.6)}this.sopro("bandpass",2600,.6,1.6,1.3,.8,700),this.nota(33,1,2.2,"sine",0,.004),this.nota(41,.8,1.6,"triangle",0,.004)}arrastada(){for(let e=0;e<3;e++)setTimeout(()=>this.sopro("bandpass",420,1.2,.9,.4,.7,210),e*260);this.nota(39,.7,1.1,"sine",.02)}sopro(e,t,n,s,a,r=.3,l,c=0){if(!this.pronto)return;let o=this.c.currentTime,h=this.fonte(),u=this.filtro(e,t,n),d=this.ganho(0),f=this.c.createStereoPanner();if(f.pan.value=c,l&&u.frequency.exponentialRampToValueAtTime(l,o+a),d.gain.setValueAtTime(0,o),d.gain.linearRampToValueAtTime(s,o+Math.min(.012,a/4)),d.gain.exponentialRampToValueAtTime(1e-4,o+a),h.connect(u).connect(d).connect(f),f.connect(this.geral),r){let p=this.ganho(r);f.connect(p).connect(this.eco)}h.start(o,Math.random()),h.stop(o+a+.05)}nota(e,t,n,s="sine",a=0,r=.005){if(!this.pronto)return;let l=this.c.currentTime+a,c=this.c.createOscillator(),o=this.ganho(0);c.type=s,c.frequency.value=e,o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(t,l+r),o.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(o),o.connect(this.geral),o.connect(this.eco),c.start(l),c.stop(l+n+.05)}passo(e,t){let n=t?.4:.2;this.sopro("lowpass",e?260:560,1.6,n,.15,.5),this.sopro("bandpass",e?800:2300,1.5,n*.25,.05,.4),e&&Math.random()<.09&&this.desliza({de:170,ate:240,vol:.12,dur:.5,f:900,q:9,lado:0,treme:20})}papel(){for(let e=0;e<26;e++)setTimeout(()=>this.sopro("bandpass",zt(1600,7e3),zt(1,5),zt(.08,.36),zt(.012,.06),.35,void 0,zt(-.4,.4)),e<17?zt(0,380):zt(450,720));for(let e of[51.9,55,77.8])this.nota(e,.3,3.6,"triangle",.12,.03);this.nota(415,.05,3,"sine",.2,.4),this.nota(440,.05,3,"sine",.2,.4),setTimeout(()=>this.vozes(),850)}azulejo(e){for(let t of e?[2100,3370,5200]:[1450,2300])this.nota(t,.06,e?.35:.12);this.sopro("highpass",3e3,1,.14,.04),e&&this.nota(61.7,.3,1.6,"triangle",.05,.02)}partir(){for(let e=0;e<16;e++)this.nota(1300+Math.random()*4600,.1,zt(.2,.8),"sine",Math.random()*.55);this.sopro("highpass",1700,1,.8,.4,.9),this.nota(44,.5,1.2)}sino(){for(let e of[0,2.1])[[82,.4,7],[164.6,.22,5],[195,.17,4.5],[246,.12,3],[331,.1,2.2]].forEach(([t,n,s])=>this.nota(t,n,s,"sine",e));this.sopro("lowpass",500,1,.4,.1)}coracao(e){for(let[t,n]of[[0,1],[.19,.7]])this.nota(48,e*n,.2,"sine",t,.015),this.nota(96,e*n*.35,.1,"sine",t,.01)}sussurro(){this.vozes()}avistada(e=1){for(let t of[233,247,349,370,988,1046])this.nota(t,.13*e,2.2,"sawtooth",0,.012);this.nota(41,.7*e,1.8),this.sopro("bandpass",1800,.8,.5*e,.5,.9,300)}apaga(){this.sopro("bandpass",700,.8,.8,.5,.6,160),this.nota(36,.6,1.2,"sine",0,.02)}susto(){for(let e of[196,208,277,294,415,440,622,659,1244,1318])this.nota(e*2,.12,1.9,"sawtooth",0,.006);this.desliza({de:1500,ate:420,vol:.9,dur:1.5,f:1700,q:1,lado:0,treme:90}),this.sopro("bandpass",2500,.5,1.4,1.4,.9,400),this.nota(34,1,2,"sine",0,.005)}lencol(){this.sopro("lowpass",1400,.8,.9,.7,.6,200),this.avistada(.8)}acende(){this.sopro("bandpass",3e3,.8,.25,.35,.1,900)}chave(){[3100,4200,3700].forEach((e,t)=>this.nota(e,.06,.25,"sine",t*.07)),this.nota(58,.35,2,"triangle",.1)}porta(){this.range(),this.sopro("lowpass",220,4,.9,1.8,.8,90),this.nota(52,.4,1.6,"triangle",1.5,.01)}trancada(){this.sopro("lowpass",400,2,.6,.09,.6),setTimeout(()=>this.sopro("lowpass",350,2,.55,.09,.6),130)}revirar(){for(let e of[0,.22,.5,.78])setTimeout(()=>this.sopro("bandpass",500+Math.random()*900,1.4,.5,.16,.5),e*1e3);this.nota(70,.2,.5,"triangle")}tique(){this.sopro("bandpass",2600,6,.6,.03,.5),this.nota(190,.12,.08)}cravo(e,t=.12){let n=Ed[e];for(let[s,a]of[[1,1],[2,.6],[3,.4],[1.004,.7]])this.nota(n*s,t*a,1.5,"sawtooth",0,.002);this.sopro("highpass",4e3,1,.1,.02)}caixinha(e,t=.7){e.forEach((n,s)=>{let a=Ed[n]*4*(1-s*.006);this.nota(a,.13,2.4,"sine",s*t),this.nota(a*2.76,.035,.8,"sine",s*t),this.nota(a*1.018,.05,2,"sine",s*t+.03)})}};var Ii=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n},Td=(i,e,t)=>{let n=Ii("button",i,e);return n.append(Ii("span","tecla",` (${t})`)),n},Lh=class{constructor(e,t,n){this.raiz=e,this.som=t,this.aoFechar=n,this.aberto=!1,this.espreitar=!1}abrir(e,t,n,{aoColocar:s,aoNome:a,podeNome:r=!0}){this.podeNome=r,this.aberto=!0,this.n=e,this.feitas=n,this.giros={},this.postas={},this.sel=null,this.aoColocar=s,this.aoNome=a,this.painel=t;let l=180,c=l/sn.peca,o=St(l*4,l*5,g=>{t.grande??=t.inteira(2048),g.drawImage(t.vazio?t.grandeVazia??=t.inteira(2048,!0):t.grande,-sn.x*c,-sn.y*c,2048*c,1024*c)});this.raiz.replaceChildren(),this.raiz.hidden=!1,this.raiz.className="restauro";let h=Ii("div","restauro-caixa");this.grelha=Ii("div","restauro-grelha");let u=fn[e];for(let g=0;g<20;g++){let y=u.find(x=>x.celula===g),C=Ii(y?"button":"div","celula"),R=g%4,A=Math.floor(g/4),b=St(l,l,x=>x.drawImage(o,-R*l,-A*l));C.append(b),y&&(C.type="button",C.dataset.celula=g,C.setAttribute("aria-label",`Falha na linha ${A+1}, coluna ${R+1}`),n.includes(y.id)?this.fixar(C,g):(C.classList.add("falha"),C.addEventListener("click",()=>this.postas[g]?this.rodarPosta(g):this.colocar(this.sel,g)))),this.grelha.append(C)}this.lado=Ii("div","restauro-lado"),this.titulo=Ii("h2","",`Painel ${e}`),this.nota=Ii("p","restauro-nota","Arrasta a pe\xE7a para um buraco da parede."),this.nota.setAttribute("role","status"),this.tabuleiro=Ii("div","tabuleiro");let d=Ii("div","restauro-acoes"),f=Td("botao","Rodar","R");f.type="button",f.addEventListener("click",()=>this.rodar());let p=Td("botao","Olhar para tr\xE1s","Espa\xE7o");p.type="button";let v=g=>y=>{y.preventDefault(),this.espreitar=g,g&&p.setPointerCapture?.(y.pointerId)};p.addEventListener("pointerdown",v(!0)),p.addEventListener("pointerup",v(!1)),p.addEventListener("pointercancel",v(!1));let m=Td("botao fraco","Afastar-te","Esc");m.type="button",m.addEventListener("click",()=>this.fechar()),d.append(f,p,m),this.acoes=d,this.lado.append(this.titulo,this.nota,this.tabuleiro,d),h.append(this.grelha,this.lado),this.raiz.append(h),this.pecas(),this.verFim(),(this.tabuleiro.querySelector("button")??m).focus()}fixar(e,t){e.replaceChildren(this.painel.peca(t)),e.classList.remove("falha","erro","posta"),e.classList.add("certa")}pecas(){let e=fn[this.n].filter(t=>!this.feitas.includes(t.id)&&this.tenho?.includes(t.id)&&!Object.values(this.postas).includes(t.id));e.some(t=>t.id===this.sel)||(this.sel=e[0]?.id??null),this.grelha.classList.toggle("a-espera",!!this.sel),this.tabuleiro.replaceChildren(...e.map(t=>{this.giros[t.id]??=t.giro;let n=Ii("button","peca"+(this.sel===t.id?" escolhida":""));n.type="button",n.dataset.id=t.id,n.setAttribute("aria-label",`Pe\xE7a ${fn[this.n].indexOf(t)+1}`),n.setAttribute("aria-pressed",String(this.sel===t.id));let s=this.painel.peca(t.celula);return s.style.transform=`rotate(${this.giros[t.id]*90}deg)`,n.append(s),n.addEventListener("click",()=>{if(this.arrastou){this.arrastou=!1;return}this.sel=t.id,this.som.azulejo(!1),this.nota.textContent="Agora escolhe o buraco.",this.pecas(),this.tabuleiro.querySelector(".escolhida")?.focus()}),n.addEventListener("pointerdown",a=>this.arrastar(a,n,t.id)),n}))}arrastar(e,t,n){if(e.button)return;let s=e.clientX,a=e.clientY,r=!1,l=null;this.arrastou=!1;let c=u=>{t.style.pointerEvents="none";let d=document.elementFromPoint(u.clientX,u.clientY)?.closest?.(".celula");return t.style.pointerEvents="",d},o=u=>{if(u.pointerId!==e.pointerId)return;let d=u.clientX-s,f=u.clientY-a;if(!r&&Math.hypot(d,f)<6)return;r=!0,t.classList.add("no-ar"),t.style.transform=`translate(${d}px,${f}px)`;let p=c(u);p!==l&&(l?.classList.remove("por-cima"),l=p?.classList.contains("falha")?p:null,l?.classList.add("por-cima"))},h=u=>{if(u.pointerId!==e.pointerId)return;for(let[f,p]of[["pointermove",o],["pointerup",h],["pointercancel",h]])removeEventListener(f,p);if(t.classList.remove("no-ar"),t.style.transform="",l?.classList.remove("por-cima"),!r)return;this.arrastou=!0,setTimeout(()=>{this.arrastou=!1});let d=u.type==="pointerup"?c(u):null;d?.classList.contains("falha")?this.colocar(n,Number(d.dataset.celula)):this.nota.textContent="Larga a pe\xE7a em cima de um buraco."};addEventListener("pointermove",o),addEventListener("pointerup",h),addEventListener("pointercancel",h)}celula(e){return this.grelha.querySelector(`[data-celula="${e}"]`)}colocar(e,t){let n=fn[this.n].find(r=>r.id===e),s=this.celula(t);if(this.postas[t])return;if(!n){this.nota.textContent=this.feitas.length+Object.keys(this.postas).length<fn[this.n].length?"A pe\xE7a que falta aqui ainda est\xE1 na casa.":"Roda as pe\xE7as que j\xE1 puseste.";return}if(n.celula!==t){this.sel=e,this.som.azulejo(!1),this.nota.textContent="Esta pe\xE7a n\xE3o \xE9 daqui. Experimenta outro buraco.",s.classList.remove("erro"),s.offsetWidth,s.classList.add("erro"),this.pecas();return}this.postas[t]=e;let a=this.painel.peca(t);a.style.transform=`rotate(${this.giros[e]*90}deg)`,s.replaceChildren(a),s.classList.remove("erro"),s.classList.add("posta"),this.som.azulejo(!1),this.ultima=t,this.pecas(),this.giros[e]%4?(this.nota.textContent="\xC9 aqui, mas est\xE1 virada. Clica nela para a rodar.",s.setAttribute("aria-label","Pe\xE7a virada. Rodar"),s.focus()):this.assenta(t)}rodarPosta(e){let t=this.postas[e],n=this.celula(e);this.ultima=e,this.giros[t]++,n.firstChild.style.transform=`rotate(${this.giros[t]*90}deg)`,this.som.azulejo(!1),this.giros[t]%4===0&&this.assenta(e)}assenta(e){this.feitas.push(this.postas[e]),delete this.postas[e],this.ultima=null;let t=this.celula(e);this.som.azulejo(!0),this.fixar(t,e),t.disabled=!0,t.setAttribute("aria-label","Pe\xE7a encaixada"),this.nota.textContent="Encaixou.",this.pecas(),this.aoColocar([...this.feitas]),this.verFim(),(this.tabuleiro.querySelector("button")??this.grelha.querySelector(".posta"))?.focus()}rodar(){if(this.ultima!=null&&this.postas[this.ultima]){this.rodarPosta(this.ultima);return}let e=Object.keys(this.postas)[0];if(e){this.rodarPosta(Number(e));return}if(!this.sel){this.nota.textContent="N\xE3o tens pe\xE7as para rodar.";return}this.giros[this.sel]++;let t=this.tabuleiro.querySelector(`[data-id="${this.sel}"] canvas`);t&&(t.style.transform=`rotate(${this.giros[this.sel]*90}deg)`),this.som.azulejo(!1)}verFim(){if(this.feitas.length<fn[this.n].length){!this.tabuleiro.children.length&&!Object.keys(this.postas).length&&(this.nota.textContent="Ainda faltam pe\xE7as. Procura-as pela casa.");return}if(this.n!==3){if(!this.podeNome){this.nota.textContent="O painel est\xE1 inteiro. Falta reparar o painel 3.";return}[...this.grelha.children].forEach((e,t)=>e.replaceChildren(this.painel.peca(t))),this.grelha.classList.add("inteira"),this.titulo.textContent="Diz-lhe o nome",this.nota.textContent=`O retrato est\xE1 inteiro. ${s0[this.n]}`,this.tabuleiro.replaceChildren(...n0.map(e=>{let t=Ii("button","botao nome",e);return t.type="button",t.addEventListener("click",()=>{this.aoNome(e)||(t.disabled=!0,this.nota.textContent="N\xE3o \xE9 esse o nome. Atr\xE1s de ti, a loi\xE7a estala.")}),t})),this.acoes.firstChild.hidden=!0,this.tabuleiro.querySelector("button").focus()}}fechar(){this.aberto&&(this.aberto=!1,this.espreitar=!1,this.raiz.hidden=!0,this.raiz.replaceChildren(),this.aoFechar())}};var cs=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n},ls=(i,e,t)=>{let n=cs("button",`botao ${e}`,i);return n.type="button",n.addEventListener("click",t),n},by=["d\xF3","r\xE9","mi","f\xE1","sol","l\xE1","si"],Dh=class{constructor(e,t,n){this.raiz=e,this.som=t,this.aoFechar=n,this.aberto=!1,this.espreitar=!1}montar(e,t,n,s){this.aberto=!0,this.raiz.hidden=!1,this.raiz.className="restauro",this.nota=cs("p","restauro-nota",t),this.nota.setAttribute("role","status");let a=ls("Olhar para tr\xE1s","",()=>{});a.append(cs("span","tecla"," (Espa\xE7o)"));let r=h=>u=>{u.preventDefault(),this.espreitar=h,h&&a.setPointerCapture?.(u.pointerId)};a.addEventListener("pointerdown",r(!0)),a.addEventListener("pointerup",r(!1)),a.addEventListener("pointercancel",r(!1));let l=cs("div","restauro-acoes"),c=cs("div","restauro-lado"),o=cs("div","restauro-caixa");l.append(...s,a,ls("Afastar-te","fraco",()=>this.fechar())),c.append(cs("h2","",e),this.nota,l),o.append(n,c),this.raiz.replaceChildren(o)}relogio(e){let t=11,n=25,s=St(520,520,()=>{});s.className="relogio",s.setAttribute("role","img");let a=()=>{let l=s.getContext("2d");l.setTransform(1,0,0,1,260,260),l.clearRect(-260,-260,520,520);let c=l.createRadialGradient(-60,-80,20,0,0,260);c.addColorStop(0,"#e9e2cb"),c.addColorStop(1,"#8d8060"),l.fillStyle="#2a1a0c",l.beginPath(),l.arc(0,0,256,0,7),l.fill(),l.fillStyle=c,l.beginPath(),l.arc(0,0,236,0,7),l.fill(),l.fillStyle=l.strokeStyle="#1b1510",l.font="40px Bodoni, serif",l.textAlign="center",l.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((o,h)=>{let u=h/6*Math.PI;l.save(),l.translate(Math.sin(u)*190,-Math.cos(u)*190),l.rotate(u),l.fillText(o,0,0),l.restore()});for(let o=0;o<60;o++){let h=o/30*Math.PI;l.lineWidth=o%5?1.5:5,l.beginPath(),l.moveTo(Math.sin(h)*218,-Math.cos(h)*218),l.lineTo(Math.sin(h)*230,-Math.cos(h)*230),l.stroke()}for(let[o,h,u]of[[(t%12+n/60)/6*Math.PI,118,13],[n/30*Math.PI,182,8]])l.lineWidth=u,l.lineCap="round",l.beginPath(),l.moveTo(-Math.sin(o)*26,Math.cos(o)*26),l.lineTo(Math.sin(o)*h,-Math.cos(o)*h),l.stroke();l.beginPath(),l.arc(0,0,14,0,7),l.fill(),s.setAttribute("aria-label",`Rel\xF3gio a marcar ${t} horas e ${n} minutos`)},r=(l,c)=>{t=(t+l+11)%12+1,n=(n+c+60)%60,this.som.tique(),this.nota.textContent=`${t} h ${String(n).padStart(2,"0")}`,a()};a(),this.montar("O rel\xF3gio parado","Os ponteiros mexem-se. O p\xEAndulo n\xE3o.",s,[ls("Hora: avan\xE7ar","",()=>r(1,0)),ls("Hora: recuar","",()=>r(-1,0)),ls("Minutos: avan\xE7ar","",()=>r(0,5)),ls("Minutos: recuar","",()=>r(0,-5)),ls("Abrir a caixa","largo",()=>{t===gd.h&&n===gd.m?(this.fechar(),e()):(this.som.trancada(),this.nota.textContent="A caixa n\xE3o abre. N\xE3o \xE9 esta a hora.")})]),this.raiz.querySelector("button").focus()}cravo(e,t){let n=[],s=cs("div","cravo");for(let a of by)s.append(ls(a,"tecla-cravo",()=>{if(this.som.cravo(a),n.push(a),Sa[n.length-1]!==a){n=[],this.nota.textContent="N\xE3o \xE9 assim. Algu\xE9m na sala suspirou.",t();return}this.nota.textContent=n.join(", "),n.length===Sa.length&&(s.querySelectorAll("button").forEach(r=>{r.disabled=!0}),setTimeout(()=>{this.aberto&&(this.fechar(),e())},700))}));this.montar("O cravo","Falta-lhe a cantiga. S\xE3o cinco notas.",s,[]),s.querySelector("button").focus()}torneiras(e){let t=[1,1,1],n=cs("div","torneiras"),s=["Poente","Meio","Nascente"],a=(r,l)=>{r.firstChild.style.transform=`rotate(${t[l]*90}deg)`,r.lastChild.textContent=`${s[l]}: ${t[l]}`,r.setAttribute("aria-label",`Torneira ${["do poente","do meio","do nascente"][l]}, ${t[l]} voltas`)};s.forEach((r,l)=>{let c=ls("","torneira",()=>{t[l]=(t[l]+1)%5,a(c,l),this.som.tique(),this.nota.textContent=t[l]?"A \xE1gua mexe-se l\xE1 em baixo.":"Fechada."});c.append(St(200,200,o=>{o.translate(100,100),o.strokeStyle="#6b7078",o.lineWidth=20,o.beginPath(),o.arc(0,0,78,0,7),o.stroke(),o.strokeStyle="#868c95",o.lineWidth=14;for(let h=0;h<4;h++)o.rotate(Math.PI/2),o.beginPath(),o.moveTo(0,0),o.lineTo(0,-74),o.stroke();o.fillStyle="#b5482c",o.beginPath(),o.arc(0,-78,13,0,7),o.fill(),o.fillStyle="#3a3e45",o.beginPath(),o.arc(0,0,22,0,7),o.fill()}),cs("span","")),a(c,l),n.append(c)}),this.montar("As tr\xEAs torneiras","Cada clique d\xE1 uma volta. Depois da quarta, fecha.",n,[ls("Abrir o ralo","largo",()=>{t.every((r,l)=>r===r0[l])?(this.fechar(),e()):(this.som.trancada(),this.nota.textContent="A \xE1gua sobe em vez de descer. N\xE3o s\xE3o estas as voltas.")})]),n.querySelector("button").focus()}fechar(){this.aberto&&(this.aberto=!1,this.espreitar=!1,this.raiz.hidden=!0,this.raiz.replaceChildren(),this.aoFechar())}};var Er=class{constructor(e,t){this.tela=e,this.teclas=new Set,this.dx=this.dy=0,this.manipulo={x:0,y:0},this.correrToque=!1,this.devagarToque=!1,this.toque=t,this.sens=1,this.ativo=!1,this.aoTecla=()=>{},this.aoPrender=()=>{};let n=this.fim=new AbortController,s=(c,o,h)=>c.addEventListener(o,h,{signal:n.signal});s(window,"keydown",c=>{c.target.closest?.("input,select")||(c.repeat||this.aoTecla(c),this.ativo&&(this.teclas.add(c.code),/^(Arrow|Space)/.test(c.code)&&c.preventDefault()))}),s(window,"keyup",c=>{this.teclas.delete(c.code),this.aoLargar?.(c)}),s(window,"blur",()=>{this.teclas.clear(),this.arrasta=null}),s(document,"pointerlockchange",()=>{let c=!this.preso&&this.largado;this.largado=!1,c||this.aoPrender(this.preso)}),s(window,"mousemove",c=>{this.ativo&&(this.preso||this.arrasta==="rato")&&(this.dx+=c.movementX,this.dy+=c.movementY)}),e.addEventListener("mousedown",()=>{!this.ativo||this.toque||(this.preso?this.aoClique?.():(this.arrasta="rato",this.prender()))}),s(window,"mouseup",()=>{this.arrasta==="rato"&&(this.arrasta=null)});let a=null,r=0,l=0;e.addEventListener("pointerdown",c=>{c.pointerType==="mouse"||a!==null||(a=c.pointerId,r=c.clientX,l=c.clientY)}),s(window,"pointermove",c=>{c.pointerId===a&&(this.ativo&&(this.dx+=(c.clientX-r)*2.4,this.dy+=(c.clientY-l)*2.4),r=c.clientX,l=c.clientY)});for(let c of["pointerup","pointercancel"])s(window,c,o=>{o.pointerId===a&&(a=null)})}desligar(){this.soltar(),this.fim.abort()}get preso(){return document.pointerLockElement===this.tela}prender(){if(!this.toque)try{this.tela.requestPointerLock()?.catch?.(()=>{})}catch{}}soltar(){this.preso&&(this.largado=!0,document.exitPointerLock())}ligarManipulo(e){let t=e.firstElementChild,n=null,s=r=>{let l=e.getBoundingClientRect(),c=l.width/2,o=(r.clientX-l.left-c)/c,h=(r.clientY-l.top-c)/c,u=Math.hypot(o,h);u>1&&(o/=u,h/=u),this.manipulo={x:o,y:h},t.style.transform=`translate(${o*c*.6}px,${h*c*.6}px)`},a={signal:this.fim.signal};e.addEventListener("pointerdown",r=>{n=r.pointerId,e.setPointerCapture(n),s(r)},a),e.addEventListener("pointermove",r=>{r.pointerId===n&&s(r)},a);for(let r of["pointerup","pointercancel"])e.addEventListener(r,l=>{l.pointerId===n&&(n=null,this.manipulo={x:0,y:0},t.style.transform="")},a)}ler(e){let t=(...c)=>c.some(o=>this.teclas.has(o))?1:0,n=t("KeyD")-t("KeyA")+this.manipulo.x,s=t("KeyS","ArrowDown")-t("KeyW","ArrowUp")+this.manipulo.y,a=Math.hypot(n,s);a>1&&(n/=a,s/=a);let r=.0021*this.sens,l={x:n,z:s,correr:!!t("ShiftLeft","ShiftRight")||this.correrToque,devagar:!!t("KeyC")||this.devagarToque,yaw:-this.dx*r+(t("ArrowLeft")-t("ArrowRight"))*1.9*e*this.sens,pitch:-this.dy*r};return this.dx=this.dy=0,l}};var _0="figuras.cap1.v3",Vo=[3,2,5,7],Sy=[2,5,7],wd={calmo:{meigos:!0,veloz:.95,graca:3,vela:600,regresso:100,apagao:[45,80]},normal:{veloz:1.6,graca:1.5,vela:420,regresso:100,apagao:[18,34]},terror:{veloz:2,graca:1,vela:240,regresso:70,apagao:[14,28],todas:!0}},Ey=()=>({passo:"vela",vela:100,pecas:[],feitas:{2:[],3:[],5:[],7:[]},nomes:[],chaves:[],abertas:[],docs:[],cotos:[],vistos:[],mortes:0,tempo:0,...c0()}),tt=i=>document.querySelector(i);async function y0({novo:i,opcoes:e,progresso:t,aoSair:n,aoAcabar:s}){rh(xr);let a=Ch("noiva"),r=matchMedia("(prefers-reduced-motion: reduce)").matches,l=matchMedia("(pointer: coarse)").matches,c={...wd[e.dificuldade]??wd.normal},o=Ey();if(!i)try{o={...o,...JSON.parse(localStorage.getItem(_0))}}catch{}o.ajuda=!!c.meigos;let h=()=>{try{localStorage.setItem(_0,JSON.stringify(o))}catch{}},u=e.qualidade==="auto"?l?"baixa":"alta":e.qualidade,d=tt("#mundo"),f=new fr({antialias:u==="baixa",powerPreference:"high-performance"}),p=Math.min(devicePixelRatio,u==="alta"?1.5:1);f.shadowMap.enabled=!0,f.shadowMap.type=ws,f.toneMapping=Rs,d.replaceChildren(f.domElement);let v=new ua;v.background=new $e("#0a1226"),v.fog=new ha("#05070e",.03);let m=new Rn(66,1,.05,80);m.rotation.order="YXZ",v.add(m);let g=new Ts("#6d86c4","#1a120c",.24);v.add(g);let y=new xa("#8fb0ff",4.2);y.position.set(12.5,0,-16).addScaledVector(pd,32),y.target.position.set(12.5,0,-16),Object.assign(y.shadow.camera,{left:-21,right:21,top:13,bottom:-13,near:1,far:70}),y.castShadow=!0,y.shadow.mapSize.set(u==="baixa"?1024:3072,u==="baixa"?1024:2048),y.shadow.bias=-.0012,y.shadow.normalBias=.03,y.shadow.autoUpdate=!1,v.add(y,y.target);let C=new ai("#ffa04a",9,9,1.6);C.position.set(-2.4,1.35,3.25);let R=new ai("#ff9238",2.2,5,1.7);R.position.set(6.35,1.35,-6.3),v.add(C,R);let A=new ai("#ff8a30",5,8,1.6);A.position.set(15,1.45,-6.6);let b=new ai("#ff7a3a",4.5,7,1.6);b.position.set(15.8,1.1,-16.5),u!=="baixa"&&v.add(A,b);let x=new ai("#ff8a38",4,7,1.6);x.position.set(28.1,1.25,-23.75);let M=new ai("#ff9040",3.6,7.5,1.6);M.position.set(20,1.3,-16.3),u!=="baixa"&&v.add(x,M);let D=lh();t(.1,"A abrir o pal\xE1cio");let{paineis:P,panoMesh:_,portas:E}=await e0(v,D,u,I=>t(.1+I*.7,"A limpar os azulejos")),S=!1,z=[];if(u!=="baixa")for(let[I,B,ie,q]of Kp){let me=new Lo(new dn(1.44,2.14),{textureWidth:512,textureHeight:760,color:"#8a9099",clipBias:.003,multisample:0});me.position.set(I+(ie?q*.066:0),1.27,B+(ie?0:q*.066)),me.rotation.y=ie?q*Math.PI/2:q>0?0:Math.PI,me.visible=!1,me.userData.f=Ve(ie?q:0,0,ie?0:q);let lt=me.onBeforeRender;me.onBeforeRender=(...We)=>{S||(S=!0,lt.call(me,...We),S=!1)},v.add(me),z.push(me)}let{mao:F,maoEsq:V,cera:L,chama:X,M_pele:Z,M_mao:ee,chamaDe:Se}=Sh(m),Re=0,ot=()=>{Re=1},oe=[[-2.53,1.17],[-2.4,1.22],[-2.27,1.17]].map(([I,B])=>[I,B,3.25]).concat([[6.22,1.11,-6.3],[6.35,1.16,-6.3],[6.48,1.11,-6.3],[15,.98,-6.45],[15,.94,-6.75],[15.98,.7,-16.45],[28.1,1,-23.75],[20,1.04,-16.3]]).map(I=>{let B=Se(.085);return B.position.set(...I),v.add(B),B}),Pe=()=>{for(let[I,B,ie]of[[28.1,.82,-23.75],[20,.86,-16.3]]){let q=new Je(new Vt(.018,.022,.14,14).translate(0,.07,0),D.cera);q.position.set(I,B,ie),v.add(q)}},ve=new ai("#ffa04a",0,15,1.55);ve.castShadow=!0,ve.shadow.mapSize.setScalar(u==="alta"?768:384),ve.shadow.bias=-.004,ve.shadow.normalBias=.02,ve.shadow.camera.near=.12,v.add(ve),F.traverse(I=>{I.castShadow=!1}),Pe(),t(.82,"A noiva veste-se");let Ze=await a,Ce=!!v.userData.espelho,{cobertos:Qe,garras:_t}=t0(v,D,Ce),qe=new Go(v,Ze,Ce),nt=[qe,...Qe];_t.visible=!1,_t.scale.setScalar(.55),m.add(_t);let At=new Go(v,Ze),le=At.corpo,ae=new Mn({color:"#010103"});At.pose(1),le.traverse(I=>{I.isMesh&&(I.material=ae,I.castShadow=!1)});let ye=new Map,He=Th(),Ae=(I,B,ie)=>{let q=new Ut;B.castShadow=!0,B.receiveShadow=!0;let me=new bs(new Qi({map:He,blending:Jn,depthWrite:!1,transparent:!0}));me.position.y=.05,q.add(B,me),q.position.set(...ie),q.userData.brilho=me,v.add(q),ye.set(I,q)},ft=new Ut;for(let I of F.children.slice(0,4))ft.add(I.clone());Ae("vela",ft,[-1.45,.875,3.55]);for(let[I,B]of Object.entries(Pi))Ae(I,new Je(new jt(.2,.006,.28).rotateY(I.length*.7),D.papel),B.pos);for(let[I,B]of Object.entries(xh))Ae(I,new Je(new Vt(.018,.02,.09,12).rotateZ(1.57).translate(0,.02,0),D.cera),B);for(let I of Vo)for(let B of fn[I].filter(ie=>ie.pos)){let ie=new tn(P[I].painel.peca(B.celula,128));ie.colorSpace=Gt;let q=new Je(new jt(.2,.016,.2),[D.barro,D.barro,new Jt({map:ie,roughness:.25}),D.barro,D.barro,D.barro]);q.rotation.y=B.celula,Ae(B.id,q,B.pos)}Ae("chaveCaves",(()=>{let I=new Ut,B=new Je(new Cn(.03,.007,8,20),D.ouro),ie=new Je(new jt(.1,.012,.012),D.ouro),q=new Je(new jt(.02,.012,.035),D.ouro);return B.rotation.x=1.57,ie.position.x=.08,q.position.set(.12,0,.02),I.add(B,ie,q),I})(),[-2,.885,3.3]),P.tapado.painel.figura={objeto:"pincel",criada:1},P.tapado.painel.vazio=!0,P.tapado.painel.desenhar();let{composer:rt,grao:xt,bloom:Ct}=Eh(f,v,m,u),W=()=>{let I=innerWidth,B=innerHeight;f.setPixelRatio(p),f.setSize(I,B),m.aspect=I/B,m.fov=I<B?78:66,m.updateProjectionMatrix(),rt&&(rt.setPixelRatio(p),rt.setSize(I,B),Ct.setSize(I*p/2,B*p/2))},Wt=new AbortController;addEventListener("resize",W,{signal:Wt.signal}),W();let pe=new Sr;pe.volume=e.volume,pe.ligar();let Pt=new Ph(v,{lua:y,ceu:g,som:pe,qualidade:u,reduzir:r,vulto:le}),ce=new Er(f.domElement,l);ce.sens=e.sensibilidade,f.toneMappingExposure=e.brilho*1.15;let j={x:.6,z:5.6,yaw:.35,pitch:-.05,passoD:0,bob:0,giro:0},ke=new gr(.34,(I,B)=>B<.05),Ye=new Lh(tt("#restauro"),pe,()=>Vn()),U=new Dh(tt("#restauro"),pe,()=>Vn()),w=()=>Ye.aberto?Ye:U.aberto?U:null,K=()=>!!w()?.espreitar,re="jogo",he=null,be=0,_e=0,se=0,te=0,Me=0,Oe=!0,O=0,ne=30,de=0,Te=null,De=null,ze=6,at=0,fe=null,Ne=(I,B=4.5)=>{tt("#legenda").textContent=I,tt("#legenda").classList.add("ver"),be=te+B},Xe=(I,B=2.5)=>{e.legendas&&te>be-.2&&Ne(`[${I}]`,B)},Le=()=>o.passo!=="vela"&&o.vela>0,pt=()=>{let I=Sd(o).find(B=>!B.feita);tt("#objetivo").textContent=I?.titulo??"",tt("#pecas").textContent=I?.dica??"",tt("#vela").hidden=o.passo==="vela"},Ft=I=>{o.passo=I,pt(),tt("#objetivo").classList.remove("novo"),tt("#objetivo").offsetWidth,tt("#objetivo").classList.add("novo"),h(),Tn(4)},Tn=I=>{for(let B of nt)B.ativa&&(B.espera=Math.max(B.espera,I));ne=Math.max(ne,I+6)},Mi=I=>{for(let B of["documento","pausa","morte","fim"])tt(`#${B}`).hidden=B!==I;tt("#hud").classList.toggle("longe",!!I)};function Vn(){re="jogo",ce.ativo=!0,Mi(null),ce.prender(),pe.pausar(!1)}let ni=I=>{re=I,ce.ativo=!1,ce.teclas.clear(),ce.soltar()},Li=()=>{re==="jogo"&&(ni("pausa"),tt("#legenda").classList.remove("ver"),be=0,ci(),Mi("pausa"),pe.pausar(!0),h(),tt("#continuar-jogo").focus())},qi=I=>{let B=Pi[I];ni("documento"),pe.papel(),tt("#documento h2").textContent=B.titulo,tt("#documento-texto").replaceChildren(...B.texto.map(ie=>Object.assign(document.createElement("p"),{textContent:ie}))),Mi("documento"),tt("#fechar-documento").focus()},ci=()=>{let I=Sd(o),B=I.findIndex(me=>!me.feita);tt("#missoes").replaceChildren(...I.map((me,lt)=>{let We=document.createElement("li");if(We.className=me.feita?"feita":lt===B?"agora":"",We.append(Object.assign(document.createElement("strong"),{textContent:me.titulo})),me.feita?We.append(Object.assign(document.createElement("span"),{className:"so-leitor",textContent:" (feita)"})):lt===B&&We.append(Object.assign(document.createElement("p"),{textContent:me.dica})),lt===B&&me.pistas?.length){let bt=document.createElement("ul");bt.className="pistas",bt.append(...me.pistas.map(an=>Object.assign(document.createElement("li"),{textContent:an}))),We.append(bt)}return We})),v0(tt("#planta"),j,o,I[B]),tt("#caderno").replaceChildren(...o.docs.map(me=>{let lt=document.createElement("li"),We=document.createElement("button");return We.type="button",We.textContent=Pi[me].titulo,We.addEventListener("click",()=>{pe.pausar(!1),qi(me)}),lt.append(We),lt}));let q=Object.entries(Pi).filter(([,me])=>me.memoria);tt("#memorias").textContent=`Mem\xF3rias encontradas: ${q.filter(([me])=>o.docs.includes(me)).length} de ${q.length}.${o.chaves.length?` Chaves no bolso: ${o.chaves.join(" e ")}.`:""}`},us=(I,B)=>{o.pecas.push(B),pe.azulejo(!0),$(),I===3&&o.passo==="contrato"?Ft("tres"):(pt(),h());let ie=fn[I].filter(q=>!o.pecas.includes(q.id)).length;Ne(`Azulejo do painel ${I}. ${ie?`Falta${ie>1?"m":""} ${ie}. `:"J\xE1 os tens todos. "}Leva-o ao painel ${I}, na parede ${P[I].lado<0?"esquerda":"direita"} da galeria.`,5)},ds=["Nada. S\xF3 p\xF3.","Nada. Algu\xE9m procurou aqui antes de ti.","Est\xE1 vazio. E morno.","Nada. Os teus dedos v\xEAm pretos.","S\xF3 cacos, e nenhum \xE9 teu."],Pn=I=>{o.vistos.push(I);let B=Object.keys(o.onde).find(q=>o.onde[q]===I),ie=o.surpresas[I];if(B){us(Vo.find(q=>fn[q].some(me=>me.id===B)),B);return}if(h(),ie==="coto")o.vela=Math.min(100,o.vela+35),pe.acende(),Ne("Um coto de vela. A chama fica mais alta.",3);else if(ie==="susto"){_e=1,O=Math.max(O,1.1),pe.apaga();let q=j.yaw+Math.PI;pe.bafo(j.x-Math.sin(q)*1.2,j.z-Math.cos(q)*1.2),setTimeout(()=>{Oe&&re==="jogo"&&(pe.avistada(.9),Ne("Uma m\xE3o fria agarrou a tua. J\xE1 largou.",4))},700)}else Ne(ds[o.vistos.length%ds.length],3)},Nn=()=>["chave","porta"].includes(o.passo),hi=(I=!1)=>{qe.veloz=1+o.nomes.length*.1,["damas","chave","porta"].includes(o.passo)?(!qe.ativa||I)&&qe.acordar(...Nn()?[4.2,-8.6]:qe.casa,4):qe.adormecer(),Qe.forEach((B,ie)=>{if(o.passo==="vela"||Nn()&&ie>6){B.adormecer();return}B.zona=Nn()?"galeria":B.zonaInicial??=B.zona,B.veloz=Nn()?.95:.75,(!B.ativa||I)&&(Nn()?B.acordar(ie%2?1.5:-1.4,-4.5-ie*3.4,1):B.acordar(...B.casa,.5),B.olharPara(j.x,j.z))})},J=(I,B)=>{let ie=E[I],q=xi.find(me=>me.id===I);oh(q),q.eixo==="z"?(ie.position.set(q.x-.68,1.2,q.z-.75),ie.rotation.y=Math.PI/2):(ie.position.set(q.x+.8,1.2,q.z-.68),ie.rotation.y=Math.PI/2),B&&(ke.refazer(),y.shadow.needsUpdate=!0)},$=()=>{for(let[B,ie]of ye)ie.visible=B==="vela"?o.passo==="vela":B==="chaveCaves"?o.passo==="chave":Pi[B]?!0:xh[B]?!o.cotos.includes(B):!o.pecas.includes(B);for(let B of Vo){let ie=P[B].painel,q=o.feitas[B];ie.buracos=new Set(fn[B].filter(me=>!q.includes(me.id)).map(me=>me.celula)),ie.vazio=B!==3&&o.passo==="damas"&&!o.nomes.includes(B),ie.desenhar()}let I=["pano","chave","porta"].includes(o.passo);_.position.y=I?.12:1.25,_.scale.y=I?.1:1,_.position.x=I?-2.45:-2.58,y.shadow.needsUpdate=!0},ge=()=>{Ft("damas"),Ye.fechar(),pe.sino(),Xe("um rel\xF3gio bate as duas"),$(),hi(),setTimeout(()=>{Oe&&(pe.partir(),Ne("Alguma coisa se partiu. H\xE1 tr\xEAs lugares vazios na parede, e algu\xE9m de v\xE9u ao fundo da casa. Carrega em Tab para veres as miss\xF5es com calma.",8))},3e3)},Ue=I=>B=>{o.feitas[I]=B,h(),$(),I===3&&B.length===3&&setTimeout(ge,900)},Ge=(I,B,ie)=>{ke.apontar(j.x,j.z);let q=ke.sitio(B,ie,(me,lt)=>!rs(j.x,j.z,me,lt)&&(!I.zona||En(me,lt)===I.zona)&&!nt.some(We=>We!==I&&We.ativa&&Math.hypot(We.x-me,We.z-lt)<.9));if(q){let me={x:I.x,z:I.z};I.por(...q),I.espera=Math.max(I.espera,4),pe.passos(me,{x:I.x,z:I.z},7,1.3),I.olharPara(j.x,j.z),I.graca=c.graca}return!!q},ut=I=>B=>B!==i0[I]?(o.vela=Math.max(6,o.vela-20),pe.partir(),qe.ativa&&Ge(qe,10,20),Tn(3),!1):(o.nomes.push(I),Ye.fechar(),pe.caixinha([...Sa,"mi"],.42),Ne(a0[I],7),o.nomes.length===3?(Ft("pano"),setTimeout(()=>{Oe&&(pe.lencol(),Ne("Ao fundo da galeria, o pano caiu da parede.",6))},7200)):(h(),pt()),$(),hi(),!0),Mt=null,Nt=new os(0,1024);Nt.figura={objeto:"pincel",criada:1};let qt=null,T=(I,B)=>{Mt.feito.has(I)||(Mt.feito.add(I),B())},H=1,Q=1.17,G=2,Y=2.75,Ee=I=>{let B=Te,ie=Me+=I,q=Mt,me=(Us,ia)=>{let bi=xn((ie-Us)/(ia-Us),0,1);return bi*bi*(3-2*bi)},lt=me(G,Y-.1),We=r?0:ie>Q&&ie<G?1-(ie-Q)*.55:0,bt=q.yaw+q.giro*me(0,.3);ie>.42&&T("t1",()=>pe.estala(1)),ie>.66&&T("t2",()=>pe.estala(1.2)),ie>.84&&T("t3",()=>pe.estala(1.4)),ie>H&&T("grito",()=>{B.pose(2),pe.grito(),pe.susto(),_t.visible=!0}),ie>G&&T("queda",()=>pe.arrastada());let an=(ie>.42)*.3+(ie>.66)*.3+(ie>.84)*.35;B.expressao(ie<H?me(.3,.95)*.6:.94+Math.sin(ie*29)*.08*We,ie<H?an:Math.sin(ie*41)*.22*We,ie<H?0:-.1);let si=B.pano?.54:.66,qn=xn((ie-H)/(Q-H),0,1),Di=ie<Q?q.D0+(si-q.D0)*qn*qn:si+Math.sin(ie*33)*.018*We+lt*.75;m.position.set(q.x-Math.sin(q.alvoYaw)*lt*.35,1.6-lt*1.33,q.z-Math.cos(q.alvoYaw)*lt*.35),m.rotation.set(q.pitch*(1-me(0,.3))+lt*.72+Math.sin(ie*61)*.018*We,bt+Math.sin(ie*53)*.02*We,(r?.15:1.1)*lt+Math.sin(ie*47)*.045*We);let Yi=B.alturaCara(),Xn=ie<H?Math.min(0,1.56-Yi):(B.pano?1.6:1.635)-Yi;B.corpo.position.set(q.x-Math.sin(q.alvoYaw)*Di,Xn*(1-lt)+lt*Math.min(0,Xn),q.z-Math.cos(q.alvoYaw)*Di),B.corpo.rotation.y=q.alvoYaw;let na=me(H,Q+.06),Ar=me(G,G+.35);_t.children.forEach(Us=>{let ia=Us.userData.q;Us.position.set(ia*((1-na+Ar)*.42-.03),-(1-na+Ar)*.28+Math.sin(ie*37+ia)*.006*We,(1-na)*.16),Us.rotation.z=ia*(1-na)*-.5}),Ar>=1&&(_t.visible=!1),m.fov=(innerWidth<innerHeight?78:66)+(r?0:17*na*(1-lt)),m.updateProjectionMatrix(),m.updateMatrixWorld(),m.getWorldDirection(vt),ve.position.copy(m.position).addScaledVector(vt,ie<H?.16:.05),ve.position.y-=ie<H?.32:.2*(1-lt),ve.intensity=ie<.28?.2:ie<H?3.4:(B.pano?1.1:.7)+lt*.9,_e=ie>H?.8:.3,F.visible=ie<.3,X.visible&&ie>.3&&(X.visible=!1);let zi=1-.9*Math.max(0,1-Math.abs(ie-.24)/.1)-.85*(r?0:Math.max(0,1-Math.abs(ie-1.62)/.09));if(f.toneMappingExposure=e.brilho*1.15*Math.max(.02,zi)*(1-me(G+.35,Y)),ie>Y){T("parede",()=>{qt??=Nt.inteira(1024),Mi("morte"),tt("#morte").classList.remove("escrito");let Rr=tt("#azulejada").getContext("2d");Rr.fillStyle="#05070d",Rr.fillRect(0,0,1024,512),q.ordem=Array.from({length:98},(Bh,qo)=>qo).sort(()=>Math.random()-.5),q.postos=0});let Us=Math.min(98,Math.floor((ie-Y)/1.5*98)),ia=tt("#azulejada").getContext("2d"),bi=1024/14;for(;q.postos<Us;){let Rr=q.ordem[q.postos++],Bh=Rr%14,qo=Rr/14|0;ia.drawImage(qt,Bh*bi,qo*bi,bi,bi,Bh*bi,qo*bi,bi,bi),q.postos%5===0&&pe.azulejo(!1)}ie>Y+1.7&&T("texto",()=>{tt("#morte").classList.add("escrito"),pe.sino(),tt("#outra-vez").focus()})}},Fe=()=>{re!=="morte"||!Mt||Mt.feito.has("texto")||(o.mortes>1&&Me>.2||Me>G)&&(Me=Math.max(Me,Y+1.6))},we=I=>{ni("morte"),Te=I,Me=1e-4,O=0,tt("#hud").classList.add("longe"),be=0,o.mortes++,o.vela=Math.max(o.vela,c.regresso);let B=w();B&&(B.aberto=!1,B.espreitar=!1,tt("#restauro").hidden=!0),h();for(let me of nt)me!==I&&(me.corpo.visible=!1);Pt.vulto.visible=!1,tt("#legenda").classList.remove("ver");let ie=Math.atan2(-(I.x-j.x),-(I.z-j.z)),q=1.75;for(;q>.85&&!oi(j.x-Math.sin(ie)*q,j.z-Math.cos(ie)*q,.2);)q-=.1;Mt={yaw:m.rotation.y,giro:ba(ie-m.rotation.y),pitch:m.rotation.x,D0:q,alvoYaw:ie,x:m.position.x,z:m.position.z,feito:new Set},I.pose(1),pe.silencio(1.02),pe.estala(1)},Ie=I=>{o.vela=Math.max(0,o.vela-25),pe.lencol(),_e=1,O=.5,Ne("O len\xE7ol fecha-se \xE0 tua volta e cai vazio. Levou-te um quarto da vela.",5),Ge(I,9,60)||(I.por(...I.casa),I.espera=12),I.graca=c.graca,h()},Ke=()=>{Object.assign(j,{x:.6,z:4.6,yaw:0,pitch:0,giro:0}),Me=0,Te=null,Mt=null,_t.visible=!1,W(),hi(!0),Tn(8),ne=c.apagao[1],Vn(),Ne("Acordas no atelier. Aqui elas n\xE3o entram. Carrega em Tab para veres as miss\xF5es.",6)},st=()=>{ni("fim"),pe.porta(),o.feito=!0,o.passo="porta",h(),Mi("fim");let I=Math.max(1,Math.round(o.tempo/60));tt("#fim-texto").replaceChildren(...o0.map((ie,q)=>{let me=Object.assign(document.createElement("p"),{textContent:ie});return me.style.animationDelay=`${.6+q*1.7}s`,me}));let B=Object.entries(Pi).filter(([,ie])=>ie.memoria);tt("#fim-titulo").textContent="Fim do primeiro n\xEDvel",tt("#fim-nota").textContent="As escadas descem para as caves. L\xE1 em baixo, h\xE1 alguma coisa que ouve.",tt("#fim-seguinte").hidden=!1,tt("#fim-seguinte").textContent="Descer \xE0s caves",$o(o.docs.filter(ie=>Pi[ie].memoria)),Zo(2),tt("#fim-resumo").textContent=`Demoraste ${I} min. Mem\xF3rias: ${B.filter(([ie])=>o.docs.includes(ie)).length} de ${B.length}.`,tt("#fim-seguinte").focus()},yt=()=>{let I=[],B=(q,me,lt,We,bt=1.9)=>I.push({id:q,p:me,texto:lt,acao:We,raio:bt});if(o.passo==="vela")return B("vela",ye.get("vela").position,"Pegar na vela",()=>{pe.acende(),Ft("contrato"),$(),hi(),Ne("Primeira noite. Sozinha, como diz o contrato.")}),I;if(o.passo!=="contrato"){for(let q in Ks)if(!o.vistos.includes(q)){let me=Ks[q];B(q,Ve(...me.pos),me.acao,()=>{fe={k:q,falta:1.1},ot(),pe.revirar()},1.6)}}for(let q in Pi)B(q,ye.get(q).position,`Ler: ${Pi[q].titulo.toLowerCase()}`,()=>{o.docs.includes(q)||o.docs.push(q),q==="contrato"&&o.passo==="contrato"&&Ft("tres"),h(),qi(q)});for(let q in xh)o.cotos.includes(q)||B(q,ye.get(q).position,"Apanhar um coto de vela",()=>{o.cotos.push(q),o.vela=Math.min(100,o.vela+35),pe.acende(),$(),h(),Ne("A chama fica mais alta.",2.5)});o.vela<96&&B("castical",Ve(-2.4,1.05,3.25),"Trocar a vela",()=>{o.vela=100,pe.acende(),h(),Ne("Vela nova.",2)},2.1);for(let q of Vo)for(let me of fn[q])o.pecas.includes(me.id)||me.pos&&B(me.id,ye.get(me.id).position,"Apanhar o azulejo",()=>{ot(),us(q,me.id)});for(let q=1;q<=12;q++){let me=P[q],lt=Ve(me.x,1.35,me.z),We=Sy.includes(q);if(q===3?["contrato","tres"].includes(o.passo):We&&["contrato","tres","damas"].includes(o.passo)&&!o.nomes.includes(q)){let an=fn[q].some(qn=>o.pecas.includes(qn.id)),si=fn[q].some(qn=>o.pecas.includes(qn.id)&&!o.feitas[q].includes(qn.id));B(`p${q}`,lt,si?`Colocar os azulejos no painel ${q}`:an?`Reparar o painel ${q}`:`Ver o painel ${q}`,()=>{if(!an){Ne("Faltam azulejos. Est\xE3o escondidos pela casa. Carrega em Tab para veres as pistas.",4);return}et(q)},2.2)}else B(`p${q}`,lt,`Ver o painel ${q}`,()=>Ne(dd[q].texto,5.5),2.2)}for(let q of xi)if(!o.abertas.includes(q.id)){let me=q.eixo==="z",lt=Ve(me?q.x:q.x+Math.sign(j.x-q.x)*.3,1.25,me?q.z+Math.sign(j.z-q.z)*.3:q.z),We=o.chaves.includes(q.chave);B(q.id,lt,We?`Abrir com a chave de ${q.chave}`:"Abrir a porta",()=>{if(!We){pe.trancada(),Ne(q.chave==="bronze"?"Trancada. H\xE1 um desenho de crian\xE7a colado na madeira.":q.chave==="ferro"?"Trancada. Na chapa de ferro l\xEA-se: arquivo.":"Trancada. A fechadura \xE9 de prata.",4);return}o.abertas.push(q.id),J(q.id,!0),pe.porta(),h(),hi(),Ne(q.id==="quarto"?"Cheira a p\xF3 e a rosas. Atr\xE1s de ti, na galeria, abriu-se um leque.":q.id==="arquivo"?"Pap\xE9is at\xE9 ao teto. L\xE1 ao fundo, algu\xE9m vira uma p\xE1gina.":"Uma sala de espelhos. N\xE3o te v\xEAs em nenhum deles.",6)},1.7)}o.chaves.includes("bronze")||B("relogio",Ve(18.45,1.6,-4),"Mexer no rel\xF3gio",()=>{ni("restauro"),tt("#hud").classList.add("longe"),be=0,U.relogio(()=>{o.chaves.push("bronze"),h(),pe.sino(),pe.chave(),Ne("A caixa abre-se. L\xE1 dentro h\xE1 uma chave de bronze.",5)})},2),o.chaves.includes("ferro")||B("torneiras",Ve(24.2,.86,-5.98),"Mexer nas torneiras",()=>{ni("restauro"),tt("#hud").classList.add("longe"),be=0,U.torneiras(()=>{o.chaves.push("ferro"),h(),pe.chave(),Ne("A \xE1gua desce devagar. No fundo est\xE1 uma chave de ferro, presa a uma madeixa de cabelo.",6)})},2),B("caixinha",Ve(15.8,.7,-16.95),"Dar corda \xE0 caixa de m\xFAsica",()=>{pe.caixinha(Sa),Ne(`A caixa toca devagar: ${Sa.join(", ")}.`,7)},1.8),o.chaves.includes("prata")||B("cravo",Ve(7.1,.95,-24.55),"Tocar o cravo",()=>{ni("restauro"),tt("#hud").classList.add("longe"),be=0,U.cravo(()=>{o.chaves.push("prata"),h(),pe.chave(),Ne("Abre-se uma gaveta por baixo das teclas. Tem uma chave de prata.",5)},()=>{let q=Qe.find(me=>me.zona==="musica"&&!me.vista);q&&pe.bafo(q.x,q.z),pe.vozes()})},2.1),o.passo==="chave"&&B("chaveCaves",ye.get("chaveCaves").position,"Pegar na chave",()=>{pe.chave(),Ft("porta"),$(),Ne("A porta fica ao fundo da galeria. Eles est\xE3o todos l\xE1.",6)},2);let ie=P.tapado;return B("tapado",Ve(ie.x,1.35,ie.z),["pano","chave","porta"].includes(o.passo)?"Ver o \xFAltimo painel":"Ver o pano",()=>{o.passo==="pano"?(Ft("chave"),$(),O=.9,pe.apaga(),hi(!0),Qe.forEach(q=>{Math.hypot(q.x-j.x,q.z-j.z)<4&&q.por(q.x,-14)}),Ne("O espa\xE7o vazio tem a tua altura. Algu\xE9m riscou por baixo: \xABa chave est\xE1 onde dormes\xBB.",8)):Ne(Nn()?"O espa\xE7o vazio tem a tua altura.":"Est\xE1 pregado com for\xE7a. O contrato n\xE3o fala deste painel.",5)},2.3),B("porta",Ve(0,1.25,-31.9),o.passo==="porta"?"Descer \xE0s caves":"Abrir a porta",()=>{o.passo==="porta"?st():(pe.trancada(),Ne("Trancada. \xC9 a porta das caves.",3))},2),B("rua",Ve(0,1.25,6.95),"Sair",()=>{pe.trancada(),Ne("Fecharam-na por fora.",3)},1.9),I},et=I=>{let B=P[I];ni("restauro"),be=0,j.x=B.x-B.lado*1.15,j.z=B.z,j.yaw=-B.lado*Math.PI/2,j.pitch=-.08,j.giro=0,tt("#hud").classList.add("longe"),Ye.tenho=o.pecas,Ye.abrir(I,B.painel,[...o.feitas[I]],{aoColocar:Ue(I),aoNome:ut(I),podeNome:o.passo==="damas"})},vt=Ve(0,0,0),Ot=Ve(0,0,0),Ht=Ve(0,0,0),kt=I=>{if(O>0)return!1;let B=Math.hypot(I.x-j.x,I.z-j.z),ie=En(I.x,I.z),q=Le()?ie==="galeria"?24:9:ie==="galeria"?6:2.2;if(B>q)return!1;let me=-(I.z-j.z)/(B||1),lt=(I.x-j.x)/(B||1),We=!1;for(let bt of[-.45,0,.45])for(let an of[.1,.9,1.8])Ht.set(I.x+me*bt,an,I.z+lt*bt).project(m),Ht.z<1&&Math.abs(Ht.x)<.94&&Math.abs(Ht.y)<1.03&&(We=!0);return We&&[-.35,0,.35].some(bt=>rs(j.x,j.z,I.x+me*bt,I.z+lt*bt))},wn=(I,B,ie)=>{if(I.mexe=!1,!I.ativa)return;if(I.susto-=B,I.espera>0){I.espera-=B;return}let q=Math.hypot(I.x-j.x,I.z-j.z),me=!I.pano||Nn()||!c.meigos,lt=j.z>.1;if(kt(I)){!I.vista&&I.desde>.5&&(q<4&&I.susto<=0&&(pe.avistada(I.pano?.6:1),I.susto=12,_e=Math.max(_e,.9)),I.desde=0),I.vista=!0,I.graca=Math.min(c.graca,I.graca+B*.8),q<5&&(I.olhada+=B,I.olhada>5&&!O&&(I.olhada=0,O=1.3,pe.apaga(),!Ge(I,11,26)&&!Ge(I,9,60)&&(pe.passos({x:I.x,z:I.z},{x:I.casa[0],z:I.casa[1]},7,1.3),I.por(...I.casa),I.espera=8)));return}if(I.vista=!1,I.pano&&En(j.x,j.z)!==I.zona){if(I.fora+=B,I.fora>5){I.fora=0,I.olharPara(j.x,j.z),I.pose(Math.random()<.5?0:1);let We=Qt[I.zona];if(Math.hypot((We.x0+We.x1)/2-j.x,(We.z0+We.z1)/2-j.z)>7){let bt=We.x0+1+Math.random()*(We.x1-We.x0-2),an=We.z0+1+Math.random()*(We.z1-We.z0-2);ke.livreAqui(bt,an)&&!rs(j.x,j.z,bt,an)&&(I.por(bt,an),I.olharPara(j.x,j.z))}}return}if(I.fora=0,!lt&&q<1.15&&rs(j.x,j.z,I.x,I.z)){if(!I.aviso){let We=ba(Math.atan2(-(I.x-j.x),-(I.z-j.z))-j.yaw);pe.bafo(I.x,I.z),Ne(Math.abs(We)>2.2?"Est\xE1 mesmo atr\xE1s de ti. Vira-te!":We>0?"Est\xE1 \xE0 tua esquerda. Olha!":"Est\xE1 \xE0 tua direita. Olha!",1.8),I.aviso=!0,I.pose(2),o.avisado||(o.avisado=!0,I.graca=Math.max(I.graca,3))}if(I.graca-=B,_e=1,I.graca<=0){if(me){we(I);return}Ie(I)}}else{I.aviso=!1;let We=ke.seguinte(I.x,I.z);if(We&&ke.distancia(I.x,I.z)>.3){let bt=q<1.6&&!lt,an=bt?j.x:We[0],si=bt?j.z:We[1],qn=Math.hypot(an-I.x,si-I.z)||1,Di=Math.min(qn,c.veloz*I.veloz*ie*(!I.pano&&ke.distancia(I.x,I.z)>12?1.5:1)*(Le()?1:1.35)*B),Yi=I.x+(an-I.x)/qn*Di,Xn=I.z+(si-I.z)/qn*Di,na=nt.some(zi=>zi!==I&&zi.ativa&&zi.pano===I.pano&&Math.hypot(zi.x-Yi,zi.z-Xn)<.75&&Math.hypot(zi.x-Yi,zi.z-Xn)<Math.hypot(zi.x-I.x,zi.z-I.z)),Ar=I.pano&&En(Yi,Xn)!==I.zona;!na&&!Ar&&(I.x=Yi,I.z=Xn,I.mexe=!0,I.desde+=Di,I.desde>.5&&I.pose(q<3.4?2:q<9?1:Math.floor(I.x*3+I.z*2)&1))}}I.corpo.position.set(I.x,0,I.z),I.olharPara(j.x,j.z)},je=I=>{(de-=I)<=0&&(de=.3,j.z>.1?ke.apontar(0,-13):ke.apontar(j.x,j.z)),at-=I;for(let B of nt)if(B.ativa){let ie=Math.hypot(B.x-j.x,B.z-j.z),q=xn(B.olhada/5,0,1),me=B.pano?.05:.08+o.nomes.length*.12,lt=B.vista&&!O?me+q*.8:ie<4?.85:me;B.boca=Ai(B.boca??0,lt,3,I);let We=!r&&q>.75?Math.sin(te*43)*.03:0;B.expressao(B.boca,q*q*.7+We,-q*.12),q>.25&&B.vista&&at<=0&&(at=1.25-q*.8,pe.estala(.35+q*.6))}for(let B of nt)if(wn(B,I,1),re==="morte")return;if(O>0&&(O-=I,O<=0&&(O=0,nt.find(ie=>kt(ie)&&Math.hypot(ie.x-j.x,ie.z-j.z)<6)&&(pe.avistada(.8),_e=1))),!Le()&&o.passo!=="vela"&&j.z<0&&(ze-=I)<=0){ze=3.5+Math.random()*4;let B=Math.random()*6.28,ie=B+1+Math.random();pe.passos({x:j.x+Math.cos(B)*5,z:j.z+Math.sin(B)*5},{x:j.x+Math.cos(ie)*2.2,z:j.z+Math.sin(ie)*2.2},6,1.6),Xe("passos \xE0 tua volta",1.6)}if(re==="jogo"&&Le()&&(ne-=I)<=0){let B=nt.filter(ie=>ie.ativa&&ie.vista&&Math.hypot(ie.x-j.x,ie.z-j.z)>3.6&&Math.hypot(ie.x-j.x,ie.z-j.z)<12)[0];if(!B)ne=1;else{ne=c.apagao[0]+Math.random()*(c.apagao[1]-c.apagao[0]),O=1.7,pe.apaga();let ie={x:B.x,z:B.z};ke.apontar(j.x,j.z);for(let q=0;q<30&&Math.hypot(B.x-j.x,B.z-j.z)>2.7;q++){let me=ke.seguinte(B.x,B.z);if(!me||B.pano&&En(...me)!==B.zona||q>14)break;[B.x,B.z]=me}B.corpo.position.set(B.x,0,B.z),B.olharPara(j.x,j.z),B.pose(2),B.espera=1.9,pe.passos(ie,{x:B.x,z:B.z},9,1.35),pe.bafo(B.x,B.z,1.42),Xe("passos a correr no escuro",1.6)}}},In=I=>{let B=ce.ler(I);j.vira=B.yaw/I,j.yaw+=B.yaw,j.pitch=xn(j.pitch+B.pitch,-1.35,1.35);let ie=(fe?0:B.correr?3.3:1.95)*I,q=Math.sin(j.yaw),me=Math.cos(j.yaw),lt=(B.x*me+B.z*q)*ie,We=(B.z*me-B.x*q)*ie,bt=(Di,Yi)=>nt.some(Xn=>Xn.ativa&&Math.hypot(Di-Xn.x,Yi-Xn.z)<.5&&Math.hypot(Di-Xn.x,Yi-Xn.z)<Math.hypot(j.x-Xn.x,j.z-Xn.z)),an=j.x,si=j.z;oi(j.x+lt,j.z,.27)&&!bt(j.x+lt,j.z)&&(j.x+=lt),oi(j.x,j.z+We,.27)&&!bt(j.x,j.z+We)&&(j.z+=We);let qn=Math.hypot(j.x-an,j.z-si);if(j.passoD+=qn,j.bob+=qn*4.6,j.passoD>(B.correr?1.05:.74)){j.passoD=0;let Di=En(j.x,j.z);pe.passo(!["galeria","corredor","estufa"].includes(Di),B.correr)}j.corre=B.correr&&qn>.001},Dt=()=>{let I=r?0:1;m.position.set(j.x,1.6+Math.sin(j.bob)*.022*I,j.z),m.rotation.set(j.pitch*(1-j.giro),j.yaw+j.giro*Math.PI*.94,Math.cos(j.bob/2)*.004*I),m.updateMatrixWorld()},fs=I=>{let B=Le()&&!O,ie=r?1:.9+.07*Math.sin(te*9.1)+.05*Math.sin(te*23.7)+(_e>.5?.12*Math.sin(te*31)*_e:0),q=o.vela<18?.45+o.vela/18*.55:1,me=.4;for(;me<1.8&&oi(j.x-Math.sin(j.yaw)*me,j.z-Math.cos(j.yaw)*me,.05);)me+=.1;let lt=xn(((me-.3)/1.5)**1.5,.07,1);F.visible=o.passo!=="vela",ve.intensity=Ai(ve.intensity,B?9.4*ie*q*lt:0,O?40:9,I),Ot.set(.2,-.02,-.38).applyMatrix4(m.matrixWorld),ve.position.copy(Ot),L.scale.y=.25+o.vela/100*.75,X.position.y=.05+.15*L.scale.y+.03,X.visible=B,X.scale.set(.034*(.95+ie*.1),.075*ie*q,1),F.position.y=-.305+Math.sin(j.bob)*(r?0:.006),F.position.x=(innerWidth<innerHeight?.06:.265)+Math.cos(j.bob/2)*(r?0:.005),F.rotation.z=Ai(F.rotation.z,xn(-(j.vira??0)*.05,-.14,.14),6,I);let We=B?.86*ie*(.55+.45*q):.07;Z.color.setScalar(We),ee.ouro.color.setScalar(We),ee.cera.color.setScalar(We),!r&&_e>.45&&(F.position.x+=Math.sin(te*47)*.0016*_e,F.position.y+=Math.sin(te*39)*.0016*_e),Re=Math.max(0,Re-I/1.1);let bt=Math.sin(Math.min(1,(1-Re)*1.15)*Math.PI);V.visible=Re>0&&o.passo!=="vela",V.position.set((innerWidth<innerHeight?-.1:-.17)+bt*.05,-.46+bt*.24,-.26-bt*.2),V.rotation.set(.35-bt*.25,-.3,fe?Math.sin(te*13)*.09:0),oe.forEach((an,si)=>{an.scale.y=.085*(.93+.08*Math.sin(te*8+si*2))}),C.intensity=9*(.95+.05*Math.sin(te*7)),tt("#vela-nivel").style.transform=`scaleY(${o.vela/100})`,tt("#vela").classList.toggle("fraca",o.vela<18),f.toneMappingExposure=e.brilho*1.15*(O?.025:1),Pt.atualizar(I,j,m,ve.position,ve.intensity/9,re==="jogo"&&j.z<0&&!O),pe.chuva&&(pe.chuva.gain.value=En(j.x,j.z)==="galeria"?.05:.018),g.intensity=Ai(g.intensity,B||o.passo==="vela"?.36:.5,2,I)},An=Vo.flatMap(I=>fn[I].map(B=>{let{width:ie,height:q}=P[I].mesh.geometry.parameters,me=sn.peca/2048*ie,lt=new Je(new dn(me,me),new Mn({color:"#ffb35c",transparent:!0,depthWrite:!1}));return lt.position.set(((sn.x+(B.celula%4+.5)*sn.peca)/2048-.5)*ie,(.5-(sn.y+(Math.floor(B.celula/4)+.5)*sn.peca)/1024)*q,.02),P[I].mesh.add(lt),{m:lt,n:I,id:B.id}})),ta=()=>{for(let B of An)B.m.visible=o.pecas.includes(B.id)&&!o.feitas[B.n].includes(B.id)&&re!=="morte",B.m.material.opacity=O?0:.3+.16*Math.sin(te*3);if(he=null,re!=="jogo"){tt("#acao").hidden=!0;return}m.getWorldDirection(vt);let I=.84;for(let B of yt()){Ot.copy(B.p).sub(m.position);let ie=Ot.length();if(Math.hypot(Ot.x,Ot.z)>B.raio)continue;let q=Ot.dot(vt)/ie;q>I&&rs(j.x,j.z,B.p.x-Math.sign(Ot.x)*.05,B.p.z-Math.sign(Ot.z)*.05)&&(I=q,he=B)}tt("#clica").hidden=l||ce.preso,tt("#acao").hidden=!he,he&&(tt("#acao-texto").textContent=he.texto);for(let[,B]of ye){let ie=B.userData.brilho,q=Math.hypot(B.position.x-j.x,B.position.z-j.z);ie.scale.setScalar(.13+.03*Math.sin(te*3+B.position.x)),ie.material.opacity=xn(1.1-q/7,0,.5)}},ii=()=>{re==="jogo"&&he&&!fe&&he.acao()},Xi=I=>{if(te+=I,te>be&&tt("#legenda").classList.remove("ver"),re==="jogo"||re==="restauro"){if(o.tempo+=I,fe){if(re!=="jogo")fe=null;else if((fe.falta-=I)<=0){let{k:bt}=fe;fe=null,Pn(bt)}}if(re==="jogo"&&In(I),j.giro=Ai(j.giro,re==="restauro"&&K()?1:0,13,I),tt("#restauro").classList.toggle("espreita",K()||j.giro>.3),Dt(),o.passo!=="vela"&&o.vela>0&&j.z<.3){let bt=o.vela;o.vela=Math.max(0,o.vela-I/c.vela*100*(j.corre?1.7:1)),bt>=18&&o.vela<18&&Ne("A vela est\xE1 quase no fim. H\xE1 mais no atelier.",4),o.vela||(pe.apaga(),Ne("A vela apagou-se. No escuro n\xE3o as v\xEAs, e elas sabem.",5))}if(je(I),re==="morte")return;ta();let ie=null,q=99,me=null,lt=16;for(let bt of nt)if(bt.ativa){let an=Math.hypot(bt.x-j.x,bt.z-j.z),si=bt.pano&&!Nn()?an*1.5:an;si<q&&(!bt.pano||bt.zona===En(j.x,j.z))&&(q=si,ie=bt),bt.mexe&&an<lt&&(lt=an,me=bt)}j.z>.1&&(q=99),me&&lt<7&&Xe(me.pano?"um pano a arrastar no ch\xE3o":lt<3.5?"loi\xE7a a raspar, muito perto":"loi\xE7a a raspar no ch\xE3o",1.2);let We=xn(1-(q-1)/8,0,1);_e=Ai(_e,We*.75,1.6,I),se-=I,We>.25&&se<=0&&(pe.coracao(.3+We*.5),se=1.15-We*.6),m.getWorldDirection(vt),pe.ouvinte(m.position,vt),pe.figura(me??{x:j.x,z:j.z},!!me,me?.pano),pe.perigo(We,j.z>.1),tt("#restauro").style.setProperty("--sombra",xn(1-(q-.8)/4.5,0,1).toFixed(2))}else re==="morte"&&Me&&Ee(I);re!=="morte"&&fs(I);let B=En(j.x,j.z)==="espelhos";if(B||z[0]?.userData.ligado){let ie=z.map(q=>[q,Math.hypot(q.position.x-j.x,q.position.z-j.z),(j.x-q.position.x)*q.userData.f.x+(j.z-q.position.z)*q.userData.f.z]).filter(([,q,me])=>q<7&&me>0).sort((q,me)=>q[1]-me[1]).slice(0,4).map(([q])=>q);for(let q of z)q.visible=B&&ie.includes(q);z[0].userData.ligado=B}for(let ie of nt)ie.refletir(En(ie.x,ie.z)==="galeria"&&re!=="morte")},It=0,pn=0,Wn=0,Xt=()=>{rt?(xt.uniforms.t.value=r?0:te,xt.uniforms.medo.value=_e,rt.render()):f.render(v,m)},rn=I=>{if(!Oe)return;let B=Math.min(.05,(I-It)/1e3||.016);if(It=I,re==="pausa"||re==="documento"){requestAnimationFrame(rn);return}Oh?.parado||Xi(B),Xt(),Wn+=B,++pn===90&&(Wn/90>1/42&&p>.6&&(p*=.85,W()),pn=Wn=0),requestAnimationFrame(rn)};ce.aoClique=ii,f.domElement.addEventListener("pointerdown",Fe),addEventListener("keydown",I=>{["Enter","Space","KeyE","Escape"].includes(I.code)&&re==="morte"&&!Mt?.feito.has("texto")&&(I.preventDefault(),Fe())},{signal:Wt.signal}),ce.aoPrender=I=>{!I&&re==="jogo"&&!l&&Li()},ce.aoTecla=I=>{re==="jogo"?I.code==="KeyE"||I.code==="Enter"?(I.preventDefault(),ii()):(I.code==="KeyP"||I.code==="Tab"||I.code==="Escape"&&!ce.preso)&&(I.preventDefault(),Li()):re==="restauro"?I.code==="KeyR"&&Ye.aberto?Ye.rodar():I.code==="Space"?(I.preventDefault(),w()&&(w().espreitar=!0)):I.code==="Escape"&&w()?.fechar():re==="documento"&&(I.code==="Escape"||I.code==="KeyE")?(I.preventDefault(),Vn()):re==="pausa"&&wh(I,Vn)},ce.aoLargar=I=>{I.code==="Space"&&(re==="restauro"&&I.preventDefault(),Ye.espreitar=U.espreitar=!1)};let un=(I,B,ie)=>tt(I).addEventListener(B,ie,{signal:Wt.signal}),wr=()=>{Oe=!1,Wt.abort(),ce.desligar(),pe.fechar(),Ye.fechar?.(),f.dispose(),f.forceContextLoss(),d.replaceChildren(),tt("#hud").hidden=!0},Nh=()=>{h(),wr(),n()};un("#fechar-documento","click",Vn),un("#continuar-jogo","click",Vn),un("#sair-jogo","click",Nh),un("#outra-vez","click",Ke),un("#morte-sair","click",Nh),un("#fim-sair","click",Nh),un("#fim-seguinte","click",()=>{wr(),s()}),un("#botao-agir","click",ii),un("#botao-pausa","click",Li),un("#acao","click",ii),un("#botao-correr","click",()=>{ce.correrToque=!ce.correrToque,tt("#botao-correr").setAttribute("aria-pressed",ce.correrToque)}),ce.ligarManipulo(tt("#manipulo")),tt("#toque").hidden=!l,document.addEventListener("visibilitychange",()=>{document.hidden&&Li()},{signal:Wt.signal});let N0=I=>{Object.assign(e,I),pe.definirVolume(e.volume),ce.sens=e.sensibilidade,f.toneMappingExposure=e.brilho*1.15;let B=wd[e.dificuldade];B&&Object.assign(c,{meigos:!1,todas:!1},B),o.ajuda=!!c.meigos},Oh=new URLSearchParams(location.search).has("teste")?{parado:!1,cena:v,luzVela:ve,mao:F,avancar:Xi,desenhar:Xt,S:o,J:j,noiva:qe,damas:{2:qe,5:qe,7:qe},cobertos:Qe,todos:nt,ctl:ce,restauro:Ye,enigma:U,soltar:hi,renovar:$,abrirPorta:J,apanhar:we,chamar:Ge,encenar:Ee,ambiente:Pt,garras:_t,som:pe,procurar:ta,get morto(){return Me},set apagao(I){O=I},get apagao(){return O},set proxApagao(I){ne=I},agir:ii,renascer:Ke,alvos:yt,get fase(){return re},get alvo(){return he?.id},veFigura:kt,r:f,cam:m,voltar:Vn,camara:Dt,rotas:ke,livre:oi}:null;Oh&&(window.__figuras=Oh),t(.86,"A acender as velas"),$(),pt(),Dt();for(let I of o.abertas)J(I);ke.refazer();for(let I of nt)I.corpo.visible=!0,I.por(...I.casa);_t.visible=le.visible=!0,qe.refletir(!0),qt=Nt.inteira(1024),await f.compileAsync(v,m),Xt();for(let I of nt)I.adormecer();return _t.visible=le.visible=!1,hi(!0),ne=c.apagao[0],tt("#sinal").hidden=tt("#regra").hidden=tt("#botao-devagar").hidden=tt("#botao-especial").hidden=!0,tt("#bolso").textContent="",Mi(null),ce.ativo=!0,tt("#hud").hidden=!1,t(1,""),ce.prender(),Ne(o.passo==="vela"?"Pal\xE1cio Avelar, novembro de 1987. Falta pouco para a meia-noite.":"A vela ficou acesa.",6),requestAnimationFrame(rn),{aplicar:N0}}var it=i=>document.querySelector(i),yi=(i,e,t)=>{let n=document.createElement(i);return e&&(n.textContent=e),t&&(n.className=t),n},Ad={calmo:{veloz:.8,sentidos:.72,ajuda:!0},normal:{veloz:1,sentidos:1},terror:{veloz:1.1,sentidos:1.25}};async function M0(i,{novo:e,opcoes:t,progresso:n,aoSair:s,aoAcabar:a}){let r=matchMedia("(prefers-reduced-motion: reduce)").matches,l=matchMedia("(pointer: coarse)").matches,c={...Ad[t.dificuldade]??Ad.normal};rh(i.mapa);let o=Ch(i.monstro),h={docs:[],abertas:[],mortes:0,tempo:0,...i.novo()};if(!e)try{h={...h,...JSON.parse(localStorage.getItem(i.gravacao))}}catch{}let u=()=>{try{localStorage.setItem(i.gravacao,JSON.stringify(h))}catch{}},d=t.qualidade==="auto"?l?"baixa":"alta":t.qualidade,f=it("#mundo"),p=new fr({antialias:d==="baixa",powerPreference:"high-performance"}),v=Math.min(devicePixelRatio,d==="alta"?1.5:1);p.shadowMap.enabled=!0,p.shadowMap.type=ws,p.toneMapping=Rs,f.replaceChildren(p.domElement);let m=new ua;m.background=new $e(i.fundo),m.fog=new ha(i.nevoa[0],i.nevoa[1]);let g=new Rn(66,1,.05,90);g.rotation.order="YXZ",m.add(g);let y={...lh(),...Yp()};n(.15,i.aAbrir),await new Promise(J=>setTimeout(J));let{mao:C,maoEsq:R,chama:A,cera:b,M_pele:x,M_mao:M,chamaDe:D}=Sh(g),P=0,_=new ai("#ffa04a",0,16,1.5);_.castShadow=!0,_.shadow.mapSize.setScalar(d==="alta"?768:384),_.shadow.bias=-.004,_.shadow.normalBias=.02,_.shadow.camera.near=.12,m.add(_);let E=Th(),S=new Map,z=[],F=(J,$,ge,Ue=!0)=>{let Ge=new Ut;$.traverse(Mt=>{Mt.castShadow=Mt.receiveShadow=!0});let ut=new bs(new Qi({map:E,blending:Jn,depthWrite:!1,transparent:!0}));return ut.position.y=.05,Ge.add($,ut),Ge.position.set(...ge),Ge.userData.brilho=ut,Ge.visible=Ue,m.add(Ge),S.set(J,Ge),Ge},V=(J,$,ge,Ue=.085)=>{let Ge=D(Ue);return Ge.position.set(J,$,ge),Ge.userData.h=Ue,m.add(Ge),z.push(Ge),Ge},L={...i.inicio,pitch:0,passoD:0,bob:0,vira:0},X=new Sr;X.volume=t.volume,X.ligar();let Z="jogo",ee=0,Se=0,Re=0,ot=0,oe=!0,Pe=null,ve=null,Ze=0,Ce=null,Qe=0,_t=null,qe=null,nt=(J,$=4.5)=>{it("#legenda").textContent=J,it("#legenda").classList.add("ver"),Se=ee+$},At=(J,$=2.2)=>{t.legendas&&ee>Se-.2&&nt(`[${J}]`,$)},le=new gr(.36,i.monstroEntra??(()=>!0)),ae={S:h,J:L,D:c,M:y,q:d,cena:m,cam:g,som:X,toque:l,reduzir:r,obstaculosTodos:()=>as,objeto:F,acesa:V,objetos:S,legenda:nt,ruido:At,gravar:u,rotas:le,livre:oi,vista:rs,salaEm:En,sinal:0,luzOn:!0,alcancar:()=>{P=1},get t(){return ee},get fase(){return Z},set medo(J){Re=Math.max(Re,J)},depois:(J,$)=>setTimeout(()=>{oe&&$()},J*1e3)},ye={};ae.portas=ye;for(let J of xi){let $=J.eixo==="z",ge=new Ut,Ue=J.ferro?y.ferro:y.madeira,Ge=$?J.x1-J.x0:J.z1-J.z0;ge.add(new Je(new jt($?Ge:.1,2.4,$?.1:Ge),Ue));for(let ut of[-.8,.8])ge.add(new Je(new jt($?Ge:.14,.1,$?.14:Ge),y.ferro));ge.traverse(ut=>{ut.castShadow=ut.receiveShadow=!0}),ge.position.set(J.x,1.2,J.z),m.add(ge),ye[J.id]=ge,zo(J)}ae.abrir=(J,$=!0)=>{let ge=xi.find(Ue=>Ue.id===J);oh(ge),ye[J].visible=!1,h.abertas.includes(J)||h.abertas.push(J),$&&(le.refazer(),_t=null,Ae(),X.porta(),u())},ae.fechar=J=>{let $=xi.find(ge=>ge.id===J);as.includes($.bloco)||zo($),ye[J].visible=!0,h.abertas=h.abertas.filter(ge=>ge!==J),le.refazer(),_t=null,Ae()};let He=[];ae.luzFixa=(J,$,ge,Ue,Ge,ut)=>{let Mt=new ai(J,$,ge,1.6);return Mt.position.set(Ue,Ge,ut),Mt.userData.forca=$,m.add(Mt),He.push(Mt),Mt};let Ae=()=>{ae.lua&&(ae.lua.shadow.needsUpdate=!0)};ae.sombras=Ae,await i.construir(ae),n(.6,"Algu\xE9m arrasta qualquer coisa l\xE1 ao fundo");for(let[J,$]of Object.entries(i.documentos))F(J,new Je(new jt(.2,.006,.28).rotateY(J.length*.7),y.papel),$.pos);let ft=await o,xe=new i.Classe(m,ft);ae.m=xe;let rt=gh(mh());rt.visible=!1,rt.scale.setScalar(.55),g.add(rt),n(.8,"A acender a vela");let{composer:xt,grao:Ct,bloom:W}=Eh(p,m,g,d),Wt=new AbortController,pe={signal:Wt.signal},Pt=()=>{let J=innerWidth,$=innerHeight;p.setPixelRatio(v),p.setSize(J,$),g.aspect=J/$,g.fov=J<$?78:66,g.updateProjectionMatrix(),xt&&(xt.setPixelRatio(v),xt.setSize(J,$),W.setSize(J*v/2,$*v/2))};addEventListener("resize",Pt,pe),Pt();let ce=new Er(p.domElement,l);ce.sens=t.sensibilidade;let j=J=>{for(let $ of["documento","pausa","morte","fim","escolha"])it(`#${$}`).hidden=$!==J;it("#hud").classList.toggle("longe",!!J)},ke=J=>{Z=J,ce.ativo=!1,ce.teclas.clear(),ce.soltar()};ae.parar=ke,ae.mostrar=j;let Ye=()=>{Z="jogo",ce.ativo=!0,j(null),ce.prender(),X.pausar(!1)},U=()=>i.missoes(h,ae),w=()=>{let J=U().find($=>!$.feita);it("#objetivo").textContent=J?.titulo??"",it("#pecas").textContent=J?.dica??"",it("#bolso").textContent=i.bolso?.(h,ae)??""},K=null;ae.novidade=()=>{w();let J=it("#objetivo");J.textContent!==K&&(K=J.textContent,J.classList.remove("novo"),J.offsetWidth,J.classList.add("novo")),u()};let re=J=>{let $=i.documentos[J];h.docs.includes(J)||(h.docs.push(J),$.memoria&&$o([J]),ae.novidade()),ke("documento"),X.papel(),it("#documento h2").textContent=$.titulo,it("#documento-texto").replaceChildren(...$.texto.map(ge=>yi("p",ge))),j("documento"),it("#fechar-documento").focus()},he=()=>{let J=it("#planta"),$=J.getContext("2d"),ge=Object.values(Qt),Ue=Math.min(...ge.map(G=>G.x0)),Ge=Math.max(...ge.map(G=>G.x1)),ut=Math.min(...ge.map(G=>G.z0)),Mt=Math.max(...ge.map(G=>G.z1)),Nt=Math.min(650/(Ge-Ue),705/(Mt-ut)),qt=G=>345+(G-(Ue+Ge)/2)*Nt,T=G=>372+(G-(ut+Mt)/2)*Nt;$.clearRect(0,0,690,745),$.textAlign="center",$.textBaseline="middle";let H=U(),Q=H.find(G=>!G.feita);for(let G in Qt){let Y=Qt[G],Ee=Q?.salas?.includes(G);$.fillStyle=Ee?"rgba(255,190,100,.2)":"rgba(238,241,245,.07)",$.strokeStyle=Ee?"#ffbe64":"rgba(238,241,245,.6)",$.lineWidth=Ee?4:2,$.beginPath(),$.rect(qt(Y.x0),T(Y.z0),(Y.x1-Y.x0)*Nt,(Y.z1-Y.z0)*Nt),$.fill(),$.stroke()}for(let G of i.planta?.(ae,"blocos")??[])$.fillStyle=G.cor,$.fillRect(qt(G.x0),T(G.z0),(G.x1-G.x0)*Nt,(G.z1-G.z0)*Nt);for(let G of Ri){let Y=xi.find(Ee=>Math.abs(Ee.x-(G.x0+G.x1)/2)<.6&&Math.abs(Ee.z-(G.z0+G.z1)/2)<.6);$.fillStyle=Y&&!h.abertas.includes(Y.id)?"#c9483a":"#0b0e16",$.fillRect(qt(G.x0)-2,T(G.z0)-2,(G.x1-G.x0)*Nt+4,(G.z1-G.z0)*Nt+4)}for(let G in Qt){let Y=Qt[G],Ee=(Y.x1-Y.x0)*Nt,Fe=(Y.z1-Y.z0)*Nt;i.semNome?.includes(G)||($.fillStyle="#dfe4ec",$.font="21px Newsreader, serif",$.save(),$.translate(qt((Y.x0+Y.x1)/2),T((Y.z0+Y.z1)/2)),Ee<85&&Fe>Ee&&$.rotate(-Math.PI/2),$.fillText(i.nomes[G],0,0),$.restore())}for(let G of i.planta?.(ae,"pontos")??[])$.fillStyle=G.cor,$.beginPath(),$.arc(qt(G.x),T(G.z),9,0,7),$.fill(),G.texto&&($.font="18px Newsreader, serif",$.fillText(G.texto,qt(G.x),T(G.z)+20));$.save(),$.translate(qt(L.x),T(L.z)),$.rotate(-L.yaw),$.fillStyle="#fff",$.strokeStyle="#05070d",$.lineWidth=2,$.beginPath(),$.moveTo(0,-16),$.lineTo(11,11),$.lineTo(0,5),$.lineTo(-11,11),$.closePath(),$.fill(),$.stroke(),$.restore(),J.setAttribute("aria-label",`Mapa. Est\xE1s em: ${i.nomes[En(L.x,L.z)]??"passagem"}.${Q?.salas?.length?` Tens de ir a: ${Q.salas.map(G=>i.nomes[G]).join(", ")}.`:""}`)},be=()=>{if(Z!=="jogo")return;ke("pausa"),it("#legenda").classList.remove("ver"),Se=0;let J=U(),$=J.findIndex(Ue=>!Ue.feita);it("#regra").textContent=i.regra,it("#regra").hidden=!1,it("#missoes").replaceChildren(...J.map((Ue,Ge)=>{let ut=yi("li","",Ue.feita?"feita":Ge===$?"agora":"");if(ut.append(yi("strong",Ue.titulo)),Ue.feita)ut.append(yi("span"," (feita)","so-leitor"));else if(Ue.dica&&(Ge===$||Ue.livre)&&(ut.append(yi("p",Ue.dica)),Ue.pistas?.length)){let Mt=yi("ul","","pistas");Mt.append(...Ue.pistas.map(Nt=>yi("li",Nt))),ut.append(Mt)}return ut})),it("#caderno").replaceChildren(...h.docs.map(Ue=>{let Ge=yi("li"),ut=yi("button",i.documentos[Ue].titulo);return ut.type="button",ut.addEventListener("click",()=>{X.pausar(!1),re(Ue)}),Ge.append(ut),Ge}));let ge=Object.entries(i.documentos).filter(([,Ue])=>Ue.memoria);it("#memorias").textContent=`Mem\xF3rias deste n\xEDvel: ${ge.filter(([Ue])=>h.docs.includes(Ue)).length} de ${ge.length}.`,he(),j("pausa"),X.pausar(!0),u(),it("#continuar-jogo").focus()};ae.caminhar=(J,$,ge)=>{(!_t||Math.hypot(_t.x-J.x,_t.z-J.z)>.6||(Qe-=ge)<=0)&&(_t={x:J.x,z:J.z},Qe=1.2,le.apontar(J.x,J.z));let Ue=le.distancia(xe.x,xe.z),Ge,ut;if(Ue<.75||Math.hypot(J.x-xe.x,J.z-xe.z)<.7)Ge=J.x,ut=J.z;else{let H=le.seguinte(xe.x,xe.z);if(!H)return Ue;[Ge,ut]=H;let Q=le.seguinte(Ge,ut);Q&&(Ge=(Ge+Q[0])/2,ut=(ut+Q[1])/2)}let Mt=Ge-xe.x,Nt=ut-xe.z,qt=Math.hypot(Mt,Nt),T=Math.min(qt,$*ge);if(qt>.01){let H=xe.x+Mt/qt*T,Q=xe.z+Nt/qt*T;le.livreAqui(H,Q)||!le.livreAqui(xe.x,xe.z)?(xe.x=H,xe.z=Q):le.livreAqui(H,xe.z)?xe.x=H:le.livreAqui(xe.x,Q)&&(xe.z=Q),ae.virar(Math.atan2(Mt,Nt),5.5,ge)}return Math.min(Ue,Math.hypot(J.x-xe.x,J.z-xe.z)+(Ue>1.5?99:0))},ae.virar=(J,$,ge)=>{xe.corpo.rotation.y+=ba(J-xe.corpo.rotation.y)*(1-Math.exp(-$*ge))},ae.porMonstro=(J,$)=>{xe.x=J,xe.z=$,xe.corpo.position.set(J,0,$),xe.corpo.visible=!0,_t=null},ae.longe=()=>[...i.ronda].sort((J,$)=>Math.hypot($[0]-L.x,$[1]-L.z)-Math.hypot(J[0]-L.x,J[1]-L.z))[Math.floor(Math.random()*2)],ae.lado=()=>{let J=ba(Math.atan2(-(xe.x-L.x),-(xe.z-L.z))-L.yaw);return Math.abs(J)>2.2?"atr\xE1s de ti":Math.abs(J)<.8?"\xE0 tua frente":J>0?"\xE0 tua esquerda":"\xE0 tua direita"};let _e=(J,$)=>{Ce.feito.has(J)||(Ce.feito.add(J),$())};ae.apanhar=()=>{if(Z==="morte")return;ve=null,ke("morte"),Ze=1e-4,h.mortes++,i.aoMorrer?.(ae),u(),it("#hud").classList.add("longe"),it("#legenda").classList.remove("ver"),Se=0;let J=Math.atan2(-(xe.x-L.x),-(xe.z-L.z)),$=1.9;for(;$>.9&&!oi(L.x-Math.sin(J)*$,L.z-Math.cos(J)*$,.15);)$-=.1;Ce={yaw:g.rotation.y,giro:ba(J-g.rotation.y),pitch:g.rotation.x,D0:$,alvoYaw:J,x:g.position.x,z:g.position.z,feito:new Set},X.silencio(1.02),X.estala(1),xe.corpo.visible=!0};let se=1,te=1.17,Me=2,Oe=2.75,O=Ve(0,0,0),ne=Ve(0,0,0),de=Ve(0,0,0),Te=J=>{let $=Ce,ge=Ze+=J,Ue=(Fe,we)=>{let Ie=xn((ge-Fe)/(we-Fe),0,1);return Ie*Ie*(3-2*Ie)},Ge=Ue(Me,Oe-.1),ut=r?0:ge>te&&ge<Me?1-(ge-te)*.55:0;for(let[Fe,we]of[.42,.66,.84].entries())ge>we&&_e(`t${Fe}`,()=>X.estala(1+Fe*.2));ge>se&&_e("grito",()=>{X.grito(),X.susto(),rt.visible=!0}),ge>Me&&_e("queda",()=>X.arrastada()),g.position.set($.x-Math.sin($.alvoYaw)*Ge*.35,1.6-Ge*1.33,$.z-Math.cos($.alvoYaw)*Ge*.35),g.rotation.set($.pitch*(1-Ue(0,.3))+Ge*.72+Math.sin(ge*61)*.018*ut,$.yaw+$.giro*Ue(0,.3)+Math.sin(ge*53)*.02*ut,(r?.15:1.1)*Ge+Math.sin(ge*47)*.045*ut),xe.animar(J,0,1),i.careta(xe,ge<se?Ue(.3,.95)*.6:1,ge,ut),xe.corpo.rotation.y=$.alvoYaw,xe.corpo.position.set(0,0,0),xe.corpo.updateMatrixWorld(!0),xe.o.cabeca.getWorldPosition(O);let[Mt,Nt]=i.cara,qt=Ve(Math.sin($.alvoYaw),0,Math.cos($.alvoYaw));O.addScaledVector(qt,Nt),O.y+=Mt;let T=xn((ge-se)/(te-se),0,1),H=i.perto,Q=ge<te?$.D0+(H-$.D0)*T*T:H+Math.sin(ge*33)*.018*ut+Ge*.75,G=ge<se?Math.min(1.5,O.y):O.y+(1.62-O.y)*T;xe.corpo.position.set($.x-Math.sin($.alvoYaw)*Q-O.x,G-O.y,$.z-Math.cos($.alvoYaw)*Q-O.z),g.fov=(innerWidth<innerHeight?78:66)+(r?0:15*Ue(se,te+.06)*(1-Ge)),ge<se&&(g.rotation.x+=Math.atan2(G-1.6,Q)*Ue(.05,.35));let Y=Ue(se,te+.06),Ee=Ue(Me,Me+.35);if(rt.children.forEach(Fe=>{let we=Fe.userData.q;Fe.position.set(we*((1-Y+Ee)*.42-.03),-(1-Y+Ee)*.28+Math.sin(ge*37+we)*.006*ut,(1-Y)*.16),Fe.rotation.z=we*(1-Y)*-.5}),Ee>=1&&(rt.visible=!1),g.updateProjectionMatrix(),g.updateMatrixWorld(),g.getWorldDirection(ne),_.position.copy(g.position).addScaledVector(ne,ge<se?.16:.05),_.position.y-=ge<se?.3:.2*(1-Ge),_.intensity=ge<.28?.2:ge<se?4:1+Ge*.9,Re=ge>se?.8:.3,C.visible=R.visible=!1,p.toneMappingExposure=t.brilho*1.15*Math.max(.02,1-.9*Math.max(0,1-Math.abs(ge-.24)/.1)-.85*(r?0:Math.max(0,1-Math.abs(ge-1.62)/.09)))*(1-Ue(Me+.35,Oe)),ge>Oe){_e("parede",()=>{if(!qe){let st=new os(0,1024);st.figura={objeto:"pincel",criada:1},qe=st.inteira(1024)}j("morte"),it("#morte").classList.remove("escrito");let Ke=it("#azulejada").getContext("2d");Ke.fillStyle="#05070d",Ke.fillRect(0,0,1024,512),$.ordem=Array.from({length:98},(st,yt)=>yt).sort(()=>Math.random()-.5),$.postos=0});let Fe=Math.min(98,Math.floor((ge-Oe)/1.5*98)),we=it("#azulejada").getContext("2d"),Ie=1024/14;for(;$.postos<Fe;){let Ke=$.ordem[$.postos++],st=Ke%14,yt=Ke/14|0;we.drawImage(qe,st*Ie,yt*Ie,Ie,Ie,st*Ie,yt*Ie,Ie,Ie),$.postos%5===0&&X.azulejo(!1)}ge>Oe+1.7&&_e("texto",()=>{it("#morte").classList.add("escrito"),X.sino(),it("#outra-vez").focus()})}},De=()=>{Z!=="morte"||!Ce||Ce.feito.has("texto")||(h.mortes>1&&Ze>.2||Ze>Me)&&(Ze=Math.max(Ze,Oe+1.6))},ze=()=>{Object.assign(L,i.regresso?.(ae)??i.inicio,{pitch:0}),Ze=0,Ce=null,rt.visible=!1,Pt(),i.renascer(ae),Ye(),ae.novidade()};ae.tarefa=J=>{ve={...J,x:L.x,z:L.z},P=1},ae.ocupado=()=>!!ve;let at=()=>{let J=[],$=(ge,Ue,Ge,ut,Mt=1.9)=>J.push({id:ge,p:Ue,texto:Ge,acao:ut,raio:Mt});if(i.preso?.(ae))return i.alvos(ae,$),J;for(let ge in i.documentos)$(ge,S.get(ge).position,`Ler: ${i.documentos[ge].titulo.toLowerCase()}`,()=>re(ge));return i.alvos(ae,$),J},fe=()=>{if(Pe=null,Z!=="jogo"){it("#acao").hidden=!0;return}g.getWorldDirection(ne);let J=.83;for(let ge of at()){if(!ge.p){Pe=ge;break}de.copy(ge.p).sub(g.position);let Ue=de.length();if(Math.hypot(de.x,de.z)>ge.raio)continue;let Ge=de.dot(ne)/Ue;Ge>J&&rs(L.x,L.z,ge.p.x-Math.sign(de.x)*.05,ge.p.z-Math.sign(de.z)*.05)&&(J=Ge,Pe=ge)}it("#clica").hidden=l||ce.preso;let $=it("#acao");$.hidden=!Pe&&!ve,$.classList.toggle("a-fazer",!!ve),$.style.setProperty("--feito",ve?ve.feito():0),ve?it("#acao-texto").textContent=ve.texto:Pe&&(it("#acao-texto").textContent=Pe.texto);for(let[,ge]of S){let Ue=ge.userData.brilho,Ge=Math.hypot(ge.position.x-L.x,ge.position.z-L.z);Ue.scale.setScalar(.13+.03*Math.sin(ee*3+ge.position.x)),Ue.material.opacity=xn(1.1-Ge/7,0,.5)}},Ne=()=>{if(Z==="jogo"){if(ve){ve=null;return}Pe?.acao()}},Xe=()=>{Z==="jogo"&&i.especial?.(ae)},Le=J=>{let $=ce.ler(J);if(L.vira=$.yaw/J,L.yaw+=$.yaw,L.pitch=xn(L.pitch+$.pitch,-1.35,1.35),i.preso?.(ae))return;let ge=$.devagar?"devagar":$.correr?"correr":"andar",Ue={devagar:1.05,andar:1.95,correr:3.3}[ge]*J,Ge=Math.sin(L.yaw),ut=Math.cos(L.yaw),Mt=($.x*ut+$.z*Ge)*Ue,Nt=($.z*ut-$.x*Ge)*Ue,qt=L.x,T=L.z;oi(L.x+Mt,L.z,.27)&&(L.x+=Mt),oi(L.x,L.z+Nt,.27)&&(L.z+=Nt);let H=Math.hypot(L.x-qt,L.z-T);L.modo=H>5e-4?ge:"parado",L.alt=Ai(L.alt??1.6,ge==="devagar"?1.4:1.6,8,J),L.passoD+=H,L.bob+=H*4.6,ve&&Math.hypot(L.x-ve.x,L.z-ve.z)>.45&&(ve=null,nt("Largaste antes do fim.",2.5)),L.passoD>{devagar:.62,andar:.74,correr:1.05}[ge]&&(L.passoD=0,X.passo(i.chaoMole?.(L)??!1,ge==="correr"),i.aoPasso?.(ae,ge))},pt=J=>{let $=ae.luzOn&&!i.preso?.(ae),ge=r?1:.9+.07*Math.sin(ee*9.1)+.05*Math.sin(ee*23.7)+(Re>.5?.1*Math.sin(ee*31)*Re:0),Ue=.4;for(;Ue<1.8&&oi(L.x-Math.sin(L.yaw)*Ue,L.z-Math.cos(L.yaw)*Ue,.05);)Ue+=.1;let Ge=xn(((Ue-.3)/1.5)**1.5,.07,1);C.visible=!i.preso?.(ae),_.intensity=Ai(_.intensity,$?i.vela*ge*Ge:0,$?9:26,J),de.set(.2,-.02,-.38).applyMatrix4(g.matrixWorld),_.position.copy(de),A.position.y=.23,b.scale.y=1,A.visible=$,A.scale.set(.034*(.95+ge*.1),.075*ge,1),C.position.set((innerWidth<innerHeight?.06:.265)+Math.cos(L.bob/2)*(r?0:.005),-.305+Math.sin(L.bob)*(r?0:.006),-.6),C.rotation.z=Ai(C.rotation.z,xn(-L.vira*.05,-.14,.14),6,J),!r&&Re>.45&&(C.position.x+=Math.sin(ee*47)*.0016*Re,C.position.y+=Math.sin(ee*39)*.0016*Re);let ut=$?.86*ge:.07;x.color.setScalar(ut),M.ouro.color.setScalar(ut),M.cera.color.setScalar(ut),ve&&(P=Math.max(P,.55+.1*Math.sin(ee*5))),P=Math.max(0,P-J/1.1);let Mt=Math.sin(Math.min(1,(1-P)*1.15)*Math.PI);R.visible=P>0&&C.visible,R.position.set((innerWidth<innerHeight?-.1:-.17)+Mt*.05,-.46+Mt*.24,-.26-Mt*.2),R.rotation.set(.35-Mt*.25,-.3,ve?Math.sin(ee*6)*.16:0),z.forEach((qt,T)=>{qt.scale.y=qt.userData.h*(.93+.08*Math.sin(ee*8+T*2))}),He.forEach((qt,T)=>{qt.intensity=qt.userData.forca*(r?1:.93+.07*Math.sin(ee*7+T*1.7))}),p.toneMappingExposure=t.brilho*1.15,it("#hud").classList.toggle("fresta",!!i.preso?.(ae));let Nt=it("#sinal span");Nt.style.transform=`scaleX(${xn(ae.sinal,0,1)})`,it("#sinal").classList.toggle("alto",ae.sinal>.55)},Ft=()=>{let J=r?0:1,$=i.olhos?.(ae);$?g.position.set(...$):g.position.set(L.x,(L.alt??1.6)+Math.sin(L.bob)*.022*J,L.z),g.rotation.set(L.pitch,L.yaw,Math.cos(L.bob/2)*.004*J),g.updateMatrixWorld()},Tn=J=>{if(ee+=J,ee>Se&&it("#legenda").classList.remove("ver"),Z==="morte"){Te(J);return}if(Z!=="jogo")return;if(h.tempo+=J,Le(J),Ft(),ve){let Ue=ve;Ue.passo(J),ve===Ue&&Ue.feito()>=1&&(ve=null,Ue.fim())}if(i.atualizar(ae,J),Z!=="jogo")return;let $=xe.corpo.visible?Math.hypot(xe.x-L.x,xe.z-L.z):99;xe.corpo.position.set(xe.x,0,xe.z);let ge=xn(1-($-1)/(i.cacando(ae)?15:8),0,1);Re=Ai(Re,ge*.8,1.6,J),ot-=J,ge>.25&&ot<=0&&(X.coracao(.3+ge*.5),ot=1.15-ge*.6),g.getWorldDirection(ne),X.ouvinte(g.position,ne),X.perigo(ge,!1),X.chuva&&(X.chuva.gain.value=i.chuva),fe(),pt(J),i.enfeitar?.(ae,J)},Mi=0,Vn=0,ni=0,Li=()=>{xt?(Ct.uniforms.t.value=r?0:ee,Ct.uniforms.medo.value=Re,xt.render()):p.render(m,g)},qi=new URLSearchParams(location.search).has("teste")?{parado:!1}:null,ci=J=>{if(!oe)return;let $=Math.min(.05,(J-Mi)/1e3||.016);if(Mi=J,Z==="pausa"||Z==="documento"){requestAnimationFrame(ci);return}qi?.parado||Tn($),Li(),ni+=$,++Vn===90&&(ni/90>1/42&&v>.6&&(v*=.85,Pt()),Vn=ni=0),requestAnimationFrame(ci)},us=()=>{oe=!1,Wt.abort(),ce.desligar(),X.fechar(),p.dispose(),p.forceContextLoss(),f.replaceChildren(),it("#hud").hidden=!0},ds=()=>{u(),us(),s()};ae.terminar=({titulo:J,texto:$,nota:ge,seguinte:Ue})=>{ke("fim"),h.feito=!0,u(),Ue&&Zo(i.id+1),j("fim"),it("#fim-texto").replaceChildren(...$.map((ut,Mt)=>{let Nt=yi("p",ut);return Nt.style.animationDelay=`${.6+Mt*1.7}s`,Nt})),it("#fim-titulo").textContent=J,it("#fim-nota").textContent=ge,it("#fim-resumo").textContent=`Demoraste ${Math.max(1,Math.round(h.tempo/60))} min. Foste apanhada ${h.mortes===1?"uma vez":`${h.mortes} vezes`}.`;let Ge=it("#fim-seguinte");Ge.hidden=!Ue,Ue&&(Ge.textContent=Ue),(Ue?Ge:it("#fim-sair")).focus()};let Pn=(J,$,ge)=>it(J).addEventListener($,ge,pe);ce.aoClique=Ne,p.domElement.addEventListener("pointerdown",De),ce.aoPrender=J=>{!J&&Z==="jogo"&&!l&&be()},ce.aoTecla=J=>{Z==="jogo"?J.code==="KeyE"||J.code==="Enter"?(J.preventDefault(),Ne()):J.code===i.teclaEspecial?Xe():(J.code==="KeyP"||J.code==="Tab"||J.code==="Escape"&&!ce.preso)&&(J.preventDefault(),be()):Z==="documento"&&(J.code==="Escape"||J.code==="KeyE")?(J.preventDefault(),Ye()):Z==="pausa"?wh(J,Ye):Z==="morte"&&["Enter","Space","KeyE","Escape"].includes(J.code)&&!Ce?.feito.has("texto")&&(J.preventDefault(),De())},Pn("#fechar-documento","click",Ye),Pn("#continuar-jogo","click",Ye),Pn("#sair-jogo","click",ds),Pn("#outra-vez","click",ze),Pn("#morte-sair","click",ds),Pn("#fim-sair","click",ds),Pn("#fim-seguinte","click",()=>{us(),a()}),Pn("#botao-agir","click",Ne),Pn("#botao-pausa","click",be),Pn("#acao","click",Ne),Pn("#botao-especial","click",Xe);let Nn=(J,$,ge,Ue)=>Pn(J,"click",()=>{ce[$]=!ce[$],ce[Ue]=!1,it(J).setAttribute("aria-pressed",ce[$]),it(ge).setAttribute("aria-pressed",!1)});Nn("#botao-correr","correrToque","#botao-devagar","devagarToque"),Nn("#botao-devagar","devagarToque","#botao-correr","correrToque"),ce.ligarManipulo(it("#manipulo")),it("#toque").hidden=!l,it("#botao-devagar").hidden=!1,it("#botao-especial").hidden=!1,it("#botao-especial").textContent=i.botaoEspecial,it("#vela").hidden=!0,it("#sinal").hidden=!1,it("#sinal b").textContent=i.nomeSinal,it("#morte h2").textContent=i.morte[0],it("#morte p").textContent=i.morte[1],it("#lembrete").innerHTML="",it("#lembrete").append(yi("kbd","Tab")," Miss\xF5es e mapa   ",yi("kbd","C")," Devagar   ",yi("kbd",i.teclaEspecial.slice(3)),` ${i.botaoEspecial}`),document.addEventListener("visibilitychange",()=>{document.hidden&&be()},pe);let hi=J=>{Object.assign(t,J),X.definirVolume(t.volume),ce.sens=t.sensibilidade;let $=Ad[t.dificuldade];$&&Object.assign(c,{ajuda:!1},$)};qi&&(Object.defineProperties(qi,Object.getOwnPropertyDescriptors({N:ae,S:h,J:L,m:xe,ctl:ce,avancar:Tn,desenhar:Li,alvos:at,procurar:fe,agir:Ne,especial:Xe,voltar:Ye,camara:Ft,rotas:le,livre:oi,vista:rs,renascer:ze,r:p,cam:g,cena:m,som:X,encenar:Te,get fase(){return Z},get alvo(){return Pe?.id},get tarefa(){return ve},get morto(){return Ze},garras:rt})),window.__figuras=qi);for(let J of h.abertas)ae.abrir(J,!1);return le.refazer(),w(),Ft(),xe.corpo.visible=rt.visible=!0,xe.corpo.position.set(L.x,0,L.z-3),await p.compileAsync(m,g),_.intensity=1,Li(),_.intensity=0,rt.visible=!1,i.renascer(ae,!0),Ae(),j(null),ce.ativo=!0,it("#hud").hidden=!1,n(1,""),ce.prender(),nt(h.tempo>5?"Continuas onde ficaste.":i.abertura,7),ae.novidade(),requestAnimationFrame(ci),{aplicar:hi}}var wy={salas:{escada:{x0:-2,x1:2,z0:0,z1:5,alto:3.2},cozinha:{x0:-6,x1:6,z0:-12,z1:-.4,alto:4.2},despensa:{x0:6.4,x1:13,z0:-12,z1:-.4,alto:3},lavandaria:{x0:-13,x1:-6.4,z0:-12,z1:-.4,alto:3.2},passagem:{x0:-1.6,x1:1.6,z0:-24,z1:-12.4,alto:2.9},adega:{x0:2,x1:16,z0:-24,z1:-12.4,alto:3.7},cisterna:{x0:-16,x1:-2,z0:-24,z1:-12.4,alto:4.6},tunel:{x0:-1.6,x1:1.6,z0:-36,z1:-24.4,alto:3},carvoaria:{x0:2,x1:13,z0:-35,z1:-24.4,alto:3.2},fornalha:{x0:-14,x1:-2,z0:-35,z1:-24.4,alto:4.4}},portas:[{x0:-.9,x1:.9,z0:-.4,z1:0,eixo:"z",alto:2.4},{x0:6,x1:6.4,z0:-7.2,z1:-5.6,eixo:"x",alto:2.4},{x0:-6.4,x1:-6,z0:-7.2,z1:-5.6,eixo:"x",alto:2.4},{x0:-.9,x1:.9,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:8.8,x1:10.4,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:-10.4,x1:-8.8,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:1.6,x1:2,z0:-18.9,z1:-17.3,eixo:"x",alto:2.4},{x0:-2,x1:-1.6,z0:-18.9,z1:-17.3,eixo:"x",alto:2.4},{x0:-.9,x1:.9,z0:-24.4,z1:-24,eixo:"z",alto:2.4},{x0:2.4,x1:4,z0:-24.4,z1:-24,eixo:"z",alto:2.4},{x0:-8.8,x1:-7.2,z0:-24.4,z1:-24,eixo:"z",alto:2.4},{x0:1.6,x1:2,z0:-30.6,z1:-29,eixo:"x",alto:2.4},{x0:-2,x1:-1.6,z0:-30.6,z1:-29,eixo:"x",alto:2.4}],trancadas:[{id:"carvoariaN",x:3.2,z:-24.2,x0:2.4,x1:4,z0:-24.35,z1:-24.05,eixo:"z"},{id:"carvoariaO",x:1.8,z:-29.8,x0:1.65,x1:1.95,z0:-30.6,z1:-29,eixo:"x"}],limites:[-16.4,-36.4,94,120]},Ay={escada:"escadas",cozinha:"cozinha",despensa:"despensa",lavandaria:"lavandaria",passagem:"passagem",adega:"adega",cisterna:"cisterna",tunel:"t\xFAnel",carvoaria:"carvoaria",fornalha:"fornalha"},S0=[[5.6,1748],[7.45,1752],[9.3,1755],[11.15,1757],[13,1761],[14.85,1770]].map(([i,e])=>({id:`pipa${e}`,ano:e,pos:[i,1,-22.05]})),Ry=1757,Uh={adega:[15.75,1.2,-14.4],fornalha:[-13.75,1.2,-33],carvoaria:[12.75,1.2,-33.2]},Ea=7,Rd={tina:{pos:[-11.9,.8,-9.2],acao:"Meter a m\xE3o na tina",charada:"Onde se lavava o sangue das toalhas."},forno:{pos:[-4.6,.95,-10.75],acao:"Procurar nas cinzas do forno",charada:"Onde o p\xE3o se fazia preto."},sal:{pos:[12.5,.6,-2],acao:"Remexer a arca do sal",charada:"No meio do que n\xE3o apodrece."},carrinho:{pos:[-3.6,.55,-25.6],acao:"Procurar no carrinho",charada:"Tem uma roda e s\xF3 levava uma pessoa de cada vez."},balde:{pos:[-14.9,.35,-13.5],acao:"Procurar no balde",charada:"Desceu \xE0 \xE1gua muitas vezes. Da \xFAltima, veio pesado."}},zh={a1:[5.62,-10.4,-1,0],a2:[12.62,-10.2,-1,0],a3:[-12.62,-3,1,0],a4:[2.42,-13.6,1,0],a5:[-2.42,-22.6,-1,0],a6:[-2.42,-33.8,-1,0],a7:[2.42,-33.8,1,0]},E0=[[-1.6,.96,-5.2],[1.4,.96,-6.6],[8,1.02,-.75],[11,1.02,-.75],[-7.2,.02,-10.8],[6.4,.02,-13.2],[-5.2,.02,-13.1],[-.9,.02,-23.2],[-9,.02,-26],[1,.02,-34.6]],T0=[[0,-9.6,1.1],[7.3,-6.4,.8],[-7.4,-6.3,.8],[.2,-15.6,1],[4.6,-18,1.1],[-3.4,-17,1],[9.6,-13.6,.9],[-8,-26,1],[0,-27.4,.9],[-9.4,-13.4,.8]],Cy={aviso:{titulo:"Recado na parede das escadas",pos:[1.6,.5,2],texto:["A quem descer:","Ele n\xE3o tem olhos que sirvam. A cabe\xE7a est\xE1 ao contr\xE1rio e ouve por tr\xEAs.","Anda devagar. N\xE3o pises a loi\xE7a partida. Se ele vier, atira um prato para longe e n\xE3o respires.","O port\xE3o do fundo tem tr\xEAs contrapesos. Cada um tem a sua roda, e as rodas chiam."]},cozinheira:{titulo:"Caderno da cozinheira",pos:[.4,.955,-5.4],texto:["A menina Rosa fez hoje quatro anos. Nasceu dois anos depois do grande tremor de terra, que foi em 1755. Aqui em baixo ainda se v\xEA a racha.","O mestre pediu-me outra vez cinza de osso para o vidrado. Eu disse que n\xE3o havia. Ele disse que se arranjava."]},tanoeiro:{titulo:"Conta do tanoeiro",pos:[3,.02,-20.6],texto:["A chave da carvoaria fica dentro de uma pipa, como o mestre mandou. \xC9 a do ano em que a menina nasceu.","Bate-se com os n\xF3s dos dedos e a certa soa a oca. Nas outras n\xE3o batas: ele ouve-as todas."]},fornadas:{titulo:"Registo das fornadas",pos:[-6.2,.02,-26.1],memoria:!0,texto:["Fornada 9: a gaiola. Boa cor. Fornada 10: a rosa. Fornada 11: o leque.","Fornada 12: o ajudante. Entrou pelo pr\xF3prio p\xE9, mas a porta emperrou e ele quis sair. Partiu-se todo por dentro e ficou virado do avesso.","N\xE3o o meti na parede. Deixei-o c\xE1 em baixo."]},baltasar:{titulo:"Papel dobrado muitas vezes",pos:[10.6,.02,-26.2],memoria:!0,texto:["Chamo-me Baltasar. Escrevo para n\xE3o me esquecer.","Chamo-me Baltasar. Fui eu que mo\xED as tintas. Chamo-me Baltasar.","O resto da folha tem s\xF3 riscos."]}},Py={adega:"da adega",fornalha:"da fornalha",carvoaria:"da carvoaria"},Wo=i=>Object.keys(Uh).filter(e=>i.rodas[e]>=Ea).length,Iy=(i,e)=>{let t=(a,r)=>({titulo:`Roda a manivela ${Py[a]}`,livre:!0,salas:[a],feita:i.rodas[a]>=Ea,dica:r??(i.rodas[a]?`Vai a ${Math.round(i.rodas[a]/Ea*100)}%. Podes parar, esconder-te e voltar.`:"Faz muito barulho. V\xEA primeiro onde fica o arm\xE1rio mais perto.")}),n=Rd[i.cabo],s=i.abertas.length>0;return[{titulo:"Encontra o cabo de ferro",feita:i.temCabo,dica:`As rodas n\xE3o giram sem ele. \xAB${n.charada}\xBB${e?.D.ajuda?` (${{tina:"lavandaria",forno:"cozinha",sal:"despensa",carrinho:"fornalha",balde:"cisterna"}[i.cabo]})`:""}`,salas:[]},t("adega"),t("fornalha"),{titulo:"Abre a carvoaria",livre:!0,feita:s,salas:i.chave?["carvoaria"]:["adega"],dica:i.chave?"Tens a chave. H\xE1 uma porta na adega e outra no t\xFAnel.":i.docs.includes("tanoeiro")?i.docs.includes("cozinheira")?"Bate na pipa do ano em que a menina nasceu. As contas est\xE3o no caderno da cozinheira.":"Est\xE1 na pipa do ano em que a menina nasceu. Algu\xE9m na cozinha deve saber que ano foi.":"A chave ficou escondida na adega. O tanoeiro deixou l\xE1 uma conta."},t("carvoaria",s?null:"Est\xE1 atr\xE1s da porta trancada."),{titulo:"Foge pelo port\xE3o",feita:!!i.feito,salas:["tunel"],dica:"O port\xE3o est\xE1 aberto, ao fundo do t\xFAnel. J\xE1 n\xE3o vale a pena andar devagar: corre."}]},Ly=async i=>{let{cena:e,M:t}=i;gn(303);let n=new js,s=n.caixa.bind(n),a=(o,h,u,d,f)=>ct(o-u/2,o+u/2,h-d/2,h+d/2,f);dh(n,t,o=>({parede:{cozinha:t.gesso,lavandaria:t.gesso,escada:t.gesso,fornalha:t.tijolo,carvoaria:t.tijolo,adega:t.tijolo,despensa:t.gesso}[o]??t.pedra,chao:t.laje,teto:t.pedra,arcos:["adega","cisterna","passagem","tunel","fornalha"].includes(o)?t.pedra:null}));for(let o=0;o<9;o++)s("casa",t.pedra,3.6,.2*(o+1),.24,0,.1*(o+1),3.1+o*.22);ct(-2,2,3,5,!1),s("casa",t.madeira,1.6,1.5,.1,0,2.5,4.93),s("casa",t.movel,.5,.48,.5,1.6,.24,2),a(1.6,2,.5,.5,!1),Fo(n,t.movel,0,-5.9,5,1.5,.95);for(let o=0;o<9;o++)ei(n,o%3?t.loica:t.cobre,.07,.1,.05,-2+o*.5+N(-.1,.1),.95,-6+N(-.45,.45));s("casa",t.pedra,4,.8,1.2,-4,.4,-11.4),s("casa",t.pedra,.4,2.4,1.2,-5.8,1.2,-11.4),s("casa",t.pedra,.4,2.4,1.2,-2.2,1.2,-11.4),s("casa",t.pedra,4.2,1.8,1.3,-4,3.3,-11.35),s("casa",t.preto,3.2,1.6,.06,-4,1.6,-11.95),ct(-6,-2,-12,-10.8),n.forma("casa",t.preto,new hn(.34,22,14,0,7,.9,2.3),-3.3,1.35,-11.4),s("casa",t.ferro,.02,1.4,.02,-3.3,2,-11.4);for(let o=0;o<26;o++)s("casa",o%3?t.carvao:t.brasa,.12,.07,.1,-3.3+N(-.45,.45),.84+N(.05),-11.4+N(-.25,.25),{ry:N(3)});s("casa",t.ferro,3.6,.05,.05,0,3,-5.9);for(let o of[-1.7,1.7])s("casa",t.ferro,.03,1.2,.03,o,3.6,-5.9);for(let o=0;o<9;o++){let h=-1.6+o*.4,u=N(.2,.5);s("casa",t.ferro,.014,u,.014,h,3-u/2,-5.9),o%2?ei(n,t.cobre,N(.1,.17),.18,.16,h,2.86-u,-5.9):n.forma("casa",t.ferro,new Cn(.06,.01,6,14,4.4),h,2.95-u,-5.9)}for(let[o,h]of[[4.2,-.75],[-4.2,-.75],[8,-.75],[11,-.75]]){s("casa",t.movel,2.4,1,.6,o,.5,h),s("casa",t.movel,2.4,.05,.4,o,1.6,h+.1),s("casa",t.movel,2.4,.05,.4,o,2.1,h+.1),ct(o-1.2,o+1.2,-1.05,-.4,!1);for(let u=0;u<12;u++){let d=u%2?1.625:2.125;ei(n,[t.barro,t.loica,t.cobre,t.garrafa][N(4)|0],N(.05,.09),N(.04,.1),N(.12,.26),o-1+u*.18,d,h+.1)}}s("casa",t.movel,.9,.55,1.8,12.5,.28,-2.2),ct(12.05,13,-3.1,-1.3,!1);for(let o of[-5,-8.2]){for(let h of[.4,1.1,1.8,2.5])s("casa",t.movel,.55,.05,2.6,12.7,h,o);for(let h of[-1.3,1.3])s("casa",t.movel,.55,2.7,.07,12.7,1.35,o+h);ct(12.4,13,o-1.35,o+1.35);for(let h=0;h<30;h++)ei(n,[t.barro,t.garrafa,t.loica][N(3)|0],N(.05,.1),N(.04,.08),N(.15,.32),12.7,[.425,1.125,1.825][h%3],o-1.15+(h/3|0)*.25)}for(let[o,h]of[[7,-10.9],[7.6,-11.3],[6.9,-11.5]])n.forma("casa",t.pano,new hn(.42,18,12).scale(1,1.1,.9),o,.36,h);ct(6.4,8.1,-12,-10.5,!1);for(let[o,h]of[[8.6,-4.4],[10.4,-4.4],[9.5,-8.6]])s("casa",t.ferro,.02,.9,.02,o,2.55,h),n.forma("casa",t.vermelho,new hn(.26,16,20).scale(.8,2.1,.55),o,1.62,h,N(3));for(let o of[-9.2,-10.9])s("casa",t.pedra,1.7,.75,1.1,-12.1,.375,o),s("casa",t.agua,1.4,.02,.8,-12.1,.755,o);ct(-13,-11.2,-11.5,-8.6,!1);for(let[o,h,u]of[[-9.6,-3.2,2.2],[-10.6,-5.4,1.8]]){let d=new dn(u,1.9,40,8),f=d.attributes.position;for(let p=0;p<f.count;p++)f.setZ(p,.05*Math.sin(f.getX(p)*9)+.02*Math.sin(f.getY(p)*5));d.computeVertexNormals(),n.forma("casa",t.pano,d,o,1.45,h),s("casa",t.ferro,u+1,.012,.012,o,2.4,h),ct(o-u/2,o+u/2,h-.06,h+.06)}for(let o of S0){let[h,,u]=o.pos;n.forma("casa",t.madeira,new Vt(.86,.86,1.5,30).rotateX(1.5708),h,1.05,-23.1);for(let p of[-.5,.45])n.forma("casa",t.ferro,new Cn(.87,.025,6,30),h,1.05,-23.1+p);s("casa",t.movel,1.5,.3,1.3,h,.15,-23.1);let d=new tn(St(256,256,p=>{p.fillStyle="#2c1c10",p.beginPath(),p.arc(128,128,126,0,7),p.fill(),p.strokeStyle="rgba(0,0,0,.6)";for(let v=0;v<7;v++)p.lineWidth=3,p.beginPath(),p.moveTo(18+v*36,0),p.lineTo(18+v*36,256),p.stroke();p.fillStyle="#cbb68c",p.font="74px Bodoni, serif",p.textAlign="center",p.fillText(o.ano,128,118),p.fillStyle="#120a05",p.beginPath(),p.arc(128,190,15,0,7),p.fill()}));d.colorSpace=Gt;let f=new Je(new ks(.8,36),new Jt({map:d,roughness:.7}));f.position.set(h,1.05,u-.28),f.receiveShadow=!0,e.add(f)}ct(4.7,15.95,-24,-22.32);for(let[o,h]of[[6.4,-15.6],[6.4,-17],[11,-18.6],[12.3,-18.6],[11.6,-15.2],[6.6,-20]]){ei(n,t.madeira,.4,.4,1.1,o,0,h,24);for(let u of[.2,.9])n.forma("casa",t.ferro,new Cn(.41,.018,6,26).rotateX(1.5708),o,u,h);a(o,h,.86,.86,!0)}s("casa",t.agua,7,.02,5.2,-9,-.02+.03,-18.2);for(let[o,h,u,d]of[[-9,-15.5,7.4,.3],[-9,-20.9,7.4,.3],[-12.6,-18.2,.3,5.6],[-5.4,-18.2,.3,5.6]])s("casa",t.pedra,u,.45,d,o,.225,h);ct(-12.75,-5.25,-21.05,-15.35,!1);for(let o of[-11,-7])for(let h of[-16.8,-19.6])ei(n,t.pedra,.28,.24,4.3,o,0,h,20),s("casa",t.pedra,.8,.3,.8,o,4.35,h),a(o,h,.5,.5,!0);ei(n,t.madeira,.2,.26,.36,-14.9,0,-13.5),a(-14.9,-13.5,.5,.5,!1),n.forma("casa",t.tijolo,new hn(2.3,34,20,0,Math.PI*2,0,Math.PI/2).scale(1,1.35,1),-9.6,0,-30.4),ct(-11.7,-7.5,-32.5,-28.3),s("casa",t.preto,.5,1.5,1.2,-7.35,.95,-30.4);for(let o of[-.72,.72])s("casa",t.pedra,.5,1.9,.26,-7.3,.95,-30.4+o);s("casa",t.pedra,.5,.26,1.8,-7.3,1.95,-30.4);for(let o=0;o<40;o++)s("casa",o%2?t.brasa:t.carvao,.13,.08,.11,-7.16+N(-.1,.12),.24+N(.09),-30.4+N(-.5,.5),{ry:N(3),rz:N(1)});ei(n,t.tijolo,.5,.4,1.8,-9.6,2.7,-30.4);for(let o of[.9,1.5,2.1])s("casa",t.movel,3.8,.05,.4,-11.6,o,-24.65);ct(-13.5,-9.7,-24.9,-24.4,!1);let r=[vr({malha:40,boca:.5}),vr({malha:40,buraco:.6}),vr({malha:40,lagrimas:1,boca:.2})],l=t.loica.clone();l.vertexColors=!0,l.userData.metros=1;for(let o=0;o<24;o++){let h=r[o%3].clone().scale(.15,.15,.15).rotateY(Math.PI+N(-.4,.4)).rotateZ(N(-.3,.3));h.translate(-13.2+o%8*.46,[1.08,1.68,2.28][o/8|0],-24.72),n.por("caras",l,h)}s("casa",t.movel,.8,.4,1.1,-3.6,.42,-25.6),ei(n,t.ferro,.02,.02,.5,-3.6,0,-24.9),a(-3.6,-25.6,.9,1.2,!1);for(let[o,h,u]of[[9.8,-30.4,1.9],[5.2,-27.2,1.3],[5.4,-33,1.5]]){let d=new hn(u,30,16,0,7,0,1.5708),f=d.attributes.position;for(let v=0;v<f.count;v++){let m=1+.1*Math.sin(f.getX(v)*9+f.getZ(v)*7)+.07*Math.sin(f.getZ(v)*17);f.setXYZ(v,f.getX(v)*m,f.getY(v)*m*.72,f.getZ(v)*m)}let p=d.toNonIndexed();p.computeVertexNormals(),n.forma("casa",t.carvao,p,o,0,h),a(o,h,u*1.7,u*1.7,u>1.6)}for(let o=0;o<5;o++)n.forma("casa",t.osso,new da(.013,.09,4,8).rotateX(.5).rotateZ((o-2)*.2),8.35+o*.03,.92,-29.55+N(.03));for(let[o,h,u]of Object.values(zh)){s("casa",t.movel,.76,2.1,1.1,o,1.05,h);for(let d of[-.27,.27]){s("casa",t.madeira,.04,1.9,.5,o+u*.4,1.05,h+d);for(let f=0;f<5;f++)s("casa",t.preto,.05,.02,.36,o+u*.405,1.42+f*.075,h+d)}n.forma("casa",t.ouro,new hn(.028,10,8),o+u*.45,1.05,h+.05),a(o,h,.8,1.14,!0)}i.rodas={};for(let[o,[h,u,d]]of Object.entries(Uh)){let f=h<0?1:-1;s("casa",t.ferro,.14,1.1,.8,h-f*.1,u,d);let p=new Ut;p.add(new Je(new Cn(.4,.035,10,34),t.ferro));for(let m=0;m<3;m++){let g=new Je(new jt(.78,.04,.04),t.ferro);g.rotation.z=m*Math.PI/3,p.add(g)}let v=new Je(new Vt(.022,.022,.26,10).rotateX(1.5708),t.ouro);v.position.set(.4,0,.12),p.add(v),p.traverse(m=>{m.castShadow=!0}),p.position.set(h+f*.1,u,d),p.rotation.y=f*Math.PI/2,e.add(p),i.rodas[o]={g:p,cabo:v};for(let m=0;m<9;m++)n.forma("casa",t.ferro,new Cn(.05,.014,6,10).rotateY(m%2*1.57),h,u+.6+m*.09*(o==="fornalha"?1.6:1),d)}let c=new Ut;for(let o=0;o<12;o++){let h=new Je(new Vt(.03,.03,2.9,10),t.ferro);h.position.set(-1.5+o*.272,1.45,0),c.add(h)}for(let o of[.3,1.5,2.7]){let h=new Je(new jt(3.2,.08,.06),t.ferro);h.position.y=o,c.add(h)}c.traverse(o=>{o.castShadow=!0}),c.position.z=-34.9,e.add(c),i.portao=c,i.blocoPortao={x0:-1.6,x1:1.6,z0:-35,z1:-34.8,alto:!1};for(let[o,h,u]of T0)for(let d=0;d<60;d++){let f=N(6.28),p=Math.sqrt(N())*u,v=new ks(N(.025,.075),3+(N(3)|0)).rotateX(-1.5708+N(-.35,.35));n.forma("chao",d%4?t.loica:t.padrao,v,o+Math.cos(f)*p,.02+N(.015),h+Math.sin(f)*p,N(6))}n.fechar(e),i.luzFixa("#ff6a20",7,9,-3.4,1.4,-10.5),i.luzFixa("#ff5a18",10,10,-6.3,1.2,-30.4),i.luzFixa("#ff9a48",3.4,7,1.2,1.9,1.4),i.q!=="baixa"&&(i.luzFixa("#5f7fb8",5,11,-9,3.6,-18.2),i.luzFixa("#ff8a38",6,10,9.2,2.2,-14),i.acesa(9.2,2.05,-12.75)),i.luzFixa("#ff8a38",4,9,12.3,2.1,-30.6),i.acesa(1.75,1.75,1.4),i.cena.add(new Ts("#5a6d94","#1a100a",.55));for(let[o,h]of E0.entries()){let u=new Ut;for(let d=0;d<3;d++){let f=new Je(new Vt(.1,.055,.018,24),t.loica);f.position.y=.012+d*.016,u.add(f)}i.objeto(`l${o}`,u,h,!i.S.loicas.includes(o))}i.prato=new Je(new Vt(.1,.055,.018,24),t.loica),i.prato.visible=!1,e.add(i.prato)},Dy=(i,e)=>i>e?null:i<e*.42||i<2.4?"caca":"procura",hs=(i,e,t,n,s=!0)=>{let{m:a,S:r,D:l}=i;if(s&&(i.sinal=Math.max(i.sinal,xn(n/14,.05,1))),r.passo==="fuga")return;let c=Dy(Math.hypot(a.x-e,a.z-t),n*l.sentidos);if(!c)return;let o=i.estado;o.modo==="caca"&&!s&&Math.hypot(a.x-i.J.x,a.z-i.J.z)<2.2||(c==="caca"&&s?(o.modo!=="caca"&&(i.som.avistada(.9),i.som.estala(1),i.legenda("Ouviu-te. Esconde-te ou atira loi\xE7a para longe.",3)),o.modo="caca",o.sem=0):(o.modo!=="caca"||!s)&&((o.modo==="ronda"||o.modo==="escuta")&&i.ruido("ossos a estalar: a cabe\xE7a virou-se para o barulho",2.6),o.modo="procura"),o.alvo={x:e,z:t})},b0={ronda:1.15,procura:2.25,caca:3.05,fuga:2.75},zy=(i,e)=>{let{m:t,S:n,J:s,D:a,som:r}=i,l=i.estado,c=Math.hypot(t.x-s.x,t.z-s.z);i.sinal=Math.max(0,i.sinal-e*.7);let o=0;if(i.voo){let u=i.voo;u.vy-=9.8*e;let d=u.x+u.vx*e,f=u.z+u.vz*e;i.livre(d,f,.05)?(u.x=d,u.z=f):u.vx=u.vz=0,u.y+=u.vy*e,i.prato.position.set(u.x,u.y,u.z),i.prato.rotation.x+=e*14,u.y<.05&&(i.voo=null,i.prato.visible=!1,r.partir(),r.em(u.x,u.z,0,{f:2600,vol:2.4,dur:.4,tipo:"bandpass"}),hs(i,u.x,u.z,24,!1))}if(l.espera>0)l.espera-=e;else if(n.passo==="fuga")o=b0.fuga,i.caminhar(n.escondido?{x:n.saida[0],z:n.saida[1]}:s,o*a.veloz,e);else if(l.modo==="escuta")l.sem+=e,l.sem>3.2&&(l.modo="ronda",l.alvo=null);else{if(!l.alvo){let u=w0.filter(([f,p])=>Math.hypot(f-t.x,p-t.z)>5),d=u[Math.floor(Math.random()*u.length)];l.alvo={x:d[0],z:d[1]}}o=b0[l.modo],l.tempo=(l.tempo??0)+e,(i.caminhar(l.alvo,o*a.veloz,e)<.8||l.modo==="ronda"&&l.tempo>25)&&(l.tempo=0,l.sem=0,l.modo==="ronda"?(l.alvo=null,Math.random()<.45&&(l.modo="escuta")):(l.modo="escuta",c<9&&i.ruido("fareja, muito quieto",2.4)))}let h={ronda:.1,escuta:.5,procura:.6,caca:1}[l.modo];if(l.alerta=(l.alerta??0)+(h-(l.alerta??0))*Math.min(1,e*4),t.animar(e,o*a.veloz,n.passo==="fuga"?1:l.alerta),o>0&&(l.pata=(l.pata??0)+o*e,l.pata>.42&&(l.pata=0,r.em(t.x,t.z,0,{f:260,q:2.4,vol:1.3+o*.35,dur:.12}),r.em(t.x,t.z,.015,{f:2500,q:4,vol:.8+o*.2,dur:.04,tipo:"bandpass"}),c<8&&l.modo!=="ronda"?i.ruido(`patas a correr, ${i.lado()}`,1.3):c<6&&i.ruido(`ossos a estalar, ${i.lado()}`,1.6))),(l.bafo=(l.bafo??3)-e)<=0&&(l.bafo=2.5+Math.random()*3,c<12&&r.bafo(t.x,t.z)),!n.escondido&&c<1&&l.espera<=0&&i.vista(s.x,s.z,t.x,t.z)){i.apanhar();return}if(n.escondido&&l.arromba&&(l.arromba-=e,l.arromba<=0)){l.arromba=0,Cd(i),i.apanhar();return}n.passo==="fuga"&&s.z<-35.1&&i.terminar({titulo:"Fim do segundo n\xEDvel",texto:["O port\xE3o cai atr\xE1s de ti com o peso todo.","Do outro lado, ele encosta a cabe\xE7a \xE0s grades. A boca, ao contr\xE1rio, diz um nome: Baltasar.","\xC0 tua frente h\xE1 degraus, erva molhada e a lua."],nota:"Sa\xEDste no cemit\xE9rio da fam\xEDlia. H\xE1 uma mulher muito alta a andar entre as campas.",seguinte:"Sair para o cemit\xE9rio"})},w0=[[-4,-9.4],[3.6,-9],[9.4,-6.6],[-9.4,-7.6],[0,-13.6],[0,-22.6],[4.4,-15],[13.8,-16.6],[9,-20.6],[-3.6,-14],[-14.4,-18],[-4,-22.6],[-3.4,-29],[-12.8,-27],[-6,-33.6],[0,-33],[0,-26.4]],Cd=i=>{let{S:e,J:t}=i;e.escondido&&([t.x,t.z]=e.saida,e.escondido=null)},A0=(i,e=!0)=>{i.portaoAlvo=2.7;let t=i.obst.indexOf(i.blocoPortao);t>=0&&i.obst.splice(t,1),i.rotas.refazer(),e&&i.som.porta()},Uy=(i,e)=>{let{S:t,J:n,som:s}=i;if(t.escondido){e("sair",null,"Sair do arm\xE1rio",()=>{Cd(i),s.range(),hs(i,n.x,n.z,2.5)});return}for(let[a,[r,l,c]]of Object.entries(zh))e(a,Ve(r+c*.4,1.25,l),"Esconder-te no arm\xE1rio",()=>{t.escondido=a,t.saida=[r+c*.95,l],n.yaw=-c*Math.PI/2,n.pitch=0,s.range(),hs(i,n.x,n.z,2);let o=i.estado;Math.hypot(i.m.x-n.x,i.m.z-n.z)<3.6&&(o.modo==="caca"||t.passo==="fuga")&&i.vista(n.x,n.z,i.m.x,i.m.z)?(o.arromba=1.6,i.legenda("Ele ouviu a porta a fechar.",2)):(o.modo==="caca"&&(o.modo="procura"),i.legenda("N\xE3o te mexas. Espera que ele se afaste.",3))},1.9);for(let[a,r]of E0.entries())t.loicas.includes(a)||e(`l${a}`,Ve(...r),"Apanhar pratos",()=>{if(t.loica>=3){i.legenda("N\xE3o consegues levar mais.",2.5);return}i.alcancar(),t.loica=Math.min(3,t.loica+2),t.loicas.push(a),i.objetos.get(`l${a}`).visible=!1,s.azulejo(!0),i.novidade(),i.legenda(i.toque?"Pratos. Atira-os para longe com o bot\xE3o Atirar.":"Pratos. Carrega em Q para atirares um para longe.",4)});for(let[a,r]of Object.entries(Rd))t.vistos.includes(a)||e(a,Ve(...r.pos),r.acao,()=>{let l=0;s.revirar(),hs(i,n.x,n.z,4),i.tarefa({texto:"A procurar",feito:()=>l/1.3,passo:c=>{l+=c},fim:()=>{t.vistos.push(a),t.cabo===a?(t.temCabo=!0,s.chave(),i.legenda("Um cabo de ferro, frio e pesado. Serve nas rodas.",5)):i.legenda(["Nada. Os teus dedos v\xEAm pretos.","Nada, e est\xE1 morno.","S\xF3 ossos pequenos."][t.vistos.length%3],3),i.novidade()}})},1.9);for(let[a,r]of Object.entries(Uh))t.rodas[a]<Ea&&e(`roda-${a}`,Ve(...r),t.temCabo?t.rodas[a]?"Continuar a rodar":"Rodar a manivela":"Ver a roda",()=>{if(!t.temCabo){s.trancada(),i.legenda("Falta-lhe o cabo. Assim n\xE3o gira.",3.5);return}let l=0;i.tarefa({texto:"A rodar. Para parares, afasta-te",feito:()=>t.rodas[a]/Ea,passo:c=>{t.rodas[a]=Math.min(Ea,t.rodas[a]+c),i.rodas[a].g.rotation.z-=c*2.4,(l-=c)<=0&&(l=1,s.range(),s.tique(),hs(i,n.x,n.z,26),i.ruido("a roda chia pela cave toda",1.2))},fim:()=>{if(s.sino(),Wo(t)===3){t.passo="fuga";let c=i.longe();Math.hypot(i.m.x-n.x,i.m.z-n.z)<9&&i.porMonstro(...c),i.estado.espera=3,A0(i),s.grito(),i.legenda("O port\xE3o subiu. Ele j\xE1 sabe onde est\xE1s. Corre!",6)}else i.legenda(`Caiu um contrapeso. Falta${Wo(t)===2?"":"m"} ${3-Wo(t)}. Agora sai daqui.`,5);i.novidade()}})},1.9);if(!t.chave)for(let a of S0)t.batidas.includes(a.id)||e(a.id,Ve(...a.pos),`Bater na pipa de ${a.ano}`,()=>{t.batidas.push(a.id),a.ano===Ry?(t.chave=!0,s.pancada(),i.depois(.7,()=>s.chave()),i.legenda("Soa a oca. O tampo solta-se e l\xE1 dentro est\xE1 a chave da carvoaria.",5),hs(i,n.x,n.z,5)):(s.pancada(),i.legenda("Est\xE1 cheia. A pancada corre pela cave toda.",4),hs(i,n.x,n.z,28)),i.novidade()},2);for(let a of["carvoariaN","carvoariaO"])t.abertas.includes(a)||e(a,a==="carvoariaN"?Ve(3.2,1.25,-24.2+Math.sign(n.z+24.2)*.25):Ve(1.8+Math.sign(n.x-1.8)*.25,1.25,-29.8),t.chave?"Abrir a carvoaria":"Abrir a porta",()=>{if(!t.chave){s.trancada(),hs(i,n.x,n.z,6),i.legenda("Trancada. Cheira a carv\xE3o.",3);return}i.abrir(a),hs(i,n.x,n.z,8),i.novidade(),i.legenda("Est\xE1 tudo preto l\xE1 dentro. O carv\xE3o mexeu-se.",4)},1.8);t.passo!=="fuga"&&e("portao",Ve(0,1.3,-34.8),"Ver o port\xE3o",()=>{s.trancada(),i.legenda(`Tr\xEAs correntes seguram-no. ${Wo(t)?`J\xE1 soltaste ${Wo(t)}.`:"Cada uma vai dar a uma roda."}`,4)},2),e("subir",Ve(0,1.6,3.4),"Subir",()=>{s.trancada(),i.legenda("A porta fechou-se por cima. Algu\xE9m corre o trinco, devagar.",4)},2.2)},R0={id:2,gravacao:"figuras.n2.v1",mapa:wy,monstro:"avesso",Classe:Ah,nomes:Ay,documentos:Cy,ronda:w0,missoes:Iy,construir:Ly,alvos:Uy,atualizar:zy,vela:15,fundo:"#020203",nevoa:["#040405",.045],chuva:.004,inicio:{x:0,z:1.6,yaw:0},aAbrir:"A descer \xE0s caves",abertura:"As caves. L\xE1 ao fundo, alguma coisa parou de andar para te ouvir.",nomeSinal:"Barulho",botaoEspecial:"Atirar",teclaEspecial:"KeyQ",regra:"O Avesso \xE9 cego e ca\xE7a pelo som. Anda devagar (tecla C), foge da loi\xE7a partida e atira pratos para o enganares. A luz n\xE3o te denuncia.",morte:["Ouviu-te.","As rodas ficam onde as deixaste, e o que apanhaste continua contigo."],cara:[-.1,.13],perto:.5,careta:(i,e,t,n)=>{i.o.cabeca.rotation.z=Math.sin(t*37)*.3*n,i.o.pescoco.rotation.x=-.35*e},novo:()=>{let i=Object.keys(Rd);return{passo:"cave",cabo:i[Math.floor(Math.random()*i.length)],temCabo:!1,rodas:{adega:0,fornalha:0,carvoaria:0},chave:!1,batidas:[],vistos:[],loica:0,loicas:[],escondido:null,saida:null}},bolso:i=>i.loica?`Pratos: ${i.loica}`:"",preso:i=>!!i.S.escondido,olhos:i=>{if(!i.S.escondido)return null;let[e,t,n]=zh[i.S.escondido];return[e+n*.47,1.5,t]},cacando:i=>i.estado.modo==="caca"||i.S.passo==="fuga",aoPasso:(i,e)=>{let{J:t,som:n}=i,s=T0.some(([a,r,l])=>Math.hypot(t.x-a,t.z-r)<l);s&&(n.azulejo(!1),n.sopro("highpass",2600,1,.35,.09),e!=="devagar"&&i.ruido("loi\xE7a a estalar debaixo dos teus p\xE9s",1.4)),hs(i,t.x,t.z,{devagar:s?4:1.1,andar:s?11:5,correr:s?17:14}[e])},especial:i=>{let{S:e,J:t,cam:n}=i;if(!e.loica||i.voo||e.escondido){e.loica||i.legenda("N\xE3o tens nada para atirar. Procura pratos.",2.5);return}e.loica--,i.alcancar();let s=8.4,a=Math.cos(t.pitch);i.voo={x:t.x,y:n.position.y-.1,z:t.z,vx:-Math.sin(t.yaw)*s*a,vz:-Math.cos(t.yaw)*s*a,vy:3+Math.sin(t.pitch)*s},i.prato.visible=!0,i.som.apaga(),i.novidade()},aoMorrer:i=>{Cd(i)},regresso:i=>i.S.passo==="fuga"?{x:0,z:-13.6,yaw:0}:{x:0,z:1.6,yaw:0},renascer:(i,e)=>{let{S:t}=i;i.obst??=i.obstaculosTodos(),e&&(t.escondido=null,i.portaoY=0,t.passo!=="fuga"&&!i.obst.includes(i.blocoPortao)?(i.obst.push(i.blocoPortao),i.rotas.refazer()):t.passo==="fuga"&&A0(i,!1)),i.estado={modo:"ronda",alvo:null,espera:t.passo==="fuga"?6:3,sem:0},i.porMonstro(...t.passo==="fuga"?[-9.4,-7.6]:e?[0,-26.4]:[-14.4,-18]),e||i.legenda("Voltas a abrir os olhos. Ele anda longe, \xE0 escuta.",4)},enfeitar:(i,e)=>{i.portaoY=(i.portaoY??0)+((i.portaoAlvo??0)-(i.portaoY??0))*Math.min(1,e*1.4),i.portao.position.y=i.portaoY;for(let t in i.rodas)i.rodas[t].cabo.visible=i.S.temCabo},planta:(i,e)=>e==="blocos"?[{x0:-12.75,x1:-5.25,z0:-21.05,z1:-15.35,cor:"rgba(90,130,200,.25)"}]:Object.entries(Uh).map(([t,[n,,s]])=>({x:n-Math.sign(n)*.8,z:s,cor:i.S.rodas[t]>=Ea?"rgba(238,241,245,.35)":"#ffbe64"})).concat(Object.values(zh).map(([t,n,s])=>({x:t+s*.3,z:n,cor:"#7fa3e0"})))};var Fy={salas:{casa:{x0:-3,x1:3,z0:.4,z1:6,alto:2.8},cemiterio:{x0:-20,x1:20,z0:-40,z1:0,alto:9},capela:{x0:-5,x1:5,z0:-54,z1:-40.4,alto:7}},portas:[{x0:-.9,x1:.9,z0:0,z1:.4,eixo:"z",alto:2.4},{x0:-1,x1:1,z0:-40.4,z1:-40,eixo:"z",alto:2.6}],trancadas:[{id:"capela",x:0,z:-40.2,x0:-1,x1:1,z0:-40.35,z1:-40.05,eixo:"z"}],limites:[-20.4,-54.4,117,174]},Ny=i=>i.flatMap(([e,t,n,s])=>[[e,t,n,s],[-t,-e,n,s]]),P0=[...Ny([[7.6,8.4,-37.5,-31.6],[7.6,8.4,-29,-22.6],[7.6,8.4,-17.4,-11],[7.6,8.4,-8.6,-2.6]]),[8.4,12.4,-13.7,-12.9],[15.2,20,-13.7,-12.9],[8.4,14,-27.1,-26.3],[16.8,20,-27.1,-26.3],[-11.4,-8.4,-13.7,-12.9],[-20,-14.2,-13.7,-12.9],[-16,-8.4,-27.1,-26.3],[-20,-18.8,-27.1,-26.3],[12.6,13.4,-21.6,-17.2],[-13.4,-12.6,-23.4,-19]],I0=[[5,-5.4],[-5,-5.4],[5,-14.4],[-5,-14.4],[5,-26],[-5,-26],[5,-34.6],[-5,-34.6]],Fh=[[12,-4.6],[17,-4.4],[17,-10.2],[-12,-4.4],[-17.4,-6.8],[-11.6,-10.4],[17.6,-20],[-17.4,-20.4],[12,-31.4],[17.4,-36],[-12,-36],[-17.4,-31]],Tr={duarte:{nome:"Duarte Avelar",anos:"1733 \u2013 1751",frase:"O navio voltou. Ele n\xE3o.",filho:!0},simao:{nome:"Sim\xE3o Avelar",anos:"1740 \u2013 1747",frase:"Ardeu sete noites, e l\xE1 fora nevava.",filho:!0},rita:{nome:"Rita Avelar",anos:"1744 \u2013 1749",frase:"S\xF3 queria ver o fundo.",filho:!0},menino:{nome:"Avelar",anos:"3 de mar\xE7o de 1752",frase:"Um dia inteiro.",filho:!0},alvaro:{nome:"\xC1lvaro Avelar",anos:"1701 \u2013 1760",frase:"O rio trouxe-o at\xE9 \xE0 ponte."},sebastiao:{nome:"Sebasti\xE3o Avelar",anos:"1669 \u2013 1747",frase:"Morreu de velho, no inverno grande."},josefa:{nome:"Josefa Avelar",anos:"1722 \u2013 1749",frase:"Contou mal os degraus."},gil:{nome:"Gil Avelar",anos:"1690 \u2013 1751",frase:"Cansou-se do mar e morreu na cama."},bento:{nome:"Bento, filho da cozinheira",anos:"1750 \u2013 1755",frase:"Levou-o o tremor."},leonardo:{nome:"Leonardo Avelar",anos:"1736 \u2013 1757",frase:"Febre, disseram. Foi o irm\xE3o."},teresa:{nome:"Teresa Avelar",anos:"1741 \u2013 1752",frase:"Adormeceu no baile."},gaspar:{nome:"Gaspar Teles, mestre",anos:"1709 \u2013",frase:"Campa por usar."}},L0={diario:{titulo:"Di\xE1rio de D. Violante",pos:[-2.2,.86,2.4],texto:["Tive quatro filhos e enterrei os quatro.","O primeiro deu-mo o mar e o mar mo tirou. O segundo ardeu em febre no ano da neve. A menina foi espreitar o po\xE7o. O \xFAltimo n\xE3o chegou a ter nome.","Mudaram-me as campas de s\xEDtio para eu n\xE3o as encontrar. Ando por aqui com a luz, e as lamparinas deles est\xE3o todas apagadas.","Quem as acender, deixo passar. Quem acender as dos outros, n\xE3o."]},coveiro:{titulo:"Aviso do coveiro",pos:[2.35,.86,3.2],texto:["Ela vai atr\xE1s de qualquer luz. No escuro quase n\xE3o v\xEA: apaga a vela, d\xE1 a volta por tr\xE1s de uma sebe e espera.","S\xF3 n\xE3o apagues ao p\xE9 dela. De perto n\xE3o precisa de ver."]},carta:{titulo:"Carta nunca enviada",pos:[14.6,.02,-24],memoria:!0,texto:["Senhor meu marido: paguei ao mestre para que ningu\xE9m contasse de onde vem o nosso dinheiro. Doze pessoas.","Agora ele quer a d\xE9cima terceira. Diz que pode ser uma neta. Diz que tem tempo.","Violante."]},avo2:{titulo:"Fotografia de 1931",pos:[-14.6,.02,-16.4],memoria:!0,texto:["Uma rapariga salta o muro do cemit\xE9rio, desfocada, com uma mala na m\xE3o. No verso: \xABFugi. Nunca digas o nome desta casa.\xBB","\xC9 a letra da tua av\xF3."]}},Oy={treze:{titulo:"Final: Treze",texto:["Corres sem dizer nada. A porta da rua estava aberta.","De manh\xE3, a leiloeira conta as figuras da galeria.","Treze. A \xFAltima \xE9 a pessoa que comprou o pal\xE1cio."]},nenhuma:{titulo:"Final: Nenhuma",texto:["Dizes os doze nomes, um por um, sem te enganares. Por fim dizes Violante.","O azul escorre dos azulejos at\xE9 ao ch\xE3o. A mulher alta ajoelha-se e j\xE1 n\xE3o se levanta.","De manh\xE3, a parede est\xE1 branca. A tua av\xF3 atende o telefone e, pela primeira vez, ri-se."]},restauradora:{titulo:"Final: A restauradora",texto:["\xABIn\xEAs Valadas.\xBB O teu nome fica a ecoar na capela.","O espa\xE7o vazio j\xE1 n\xE3o est\xE1 vazio. O vidrado est\xE1 frio e cheira a tinta fresca.","Um homem velho limpa um pincel, sai pela porta e conta em voz baixa: treze."]}},By={casa:"casa do coveiro",cemiterio:"cemit\xE9rio",capela:"capela"},D0=Object.keys(Tr).filter(i=>Tr[i].filho),Hy={duarte:"o que o mar levou",simao:"o que ardeu em febre no ano da neve",rita:"a menina que foi espreitar o po\xE7o",menino:"o que n\xE3o chegou a ter nome"},ky=(i=Math.random)=>{let e=Object.keys(Tr);for(let t=e.length-1;t>0;t--){let n=Math.floor(i()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Gy=(i,e)=>{let t=D0.filter(a=>!i.acesas.includes(a)),n=t.filter(a=>i.lidas.includes(a)),s=i.passo!=="campas";return[{titulo:"L\xEA o di\xE1rio de D. Violante",feita:i.docs.includes("diario")||s,salas:["casa"],dica:"Est\xE1 em cima da mesa, na casa do coveiro."},{titulo:"Acende as lamparinas dos quatro filhos",feita:s,salas:[],dica:t.length?`Falta${t.length>1?"m":""} ${t.length}. L\xEA as campas para saberes quais s\xE3o.`:"",pistas:t.map(a=>`Procura ${Hy[a]}.${e?.D.ajuda&&n.includes(a)?" J\xE1 leste esta campa.":""}`)},{titulo:"Corre para a capela",feita:i.passo==="escolha"||!!i.feito,salas:["capela"],dica:"A porta abriu-se, ao fundo da avenida. J\xE1 n\xE3o adianta apagar a vela."},{titulo:"Enfrenta o \xFAltimo painel",feita:!!i.feito,salas:["capela"],dica:"Est\xE1 por tr\xE1s do altar."}]},Vy=async i=>{let{cena:e,M:t,S:n}=i;gn(505);let s=new js,a=s.caixa.bind(s),r=(A,b,x,M,D)=>ct(A-x/2,A+x/2,b-M/2,b+M/2,D);dh(s,t,A=>A==="cemiterio"?null:{parede:A==="casa"?t.gesso:t.pedra,chao:A==="casa"?t.soalho:t.laje,teto:t.madeira,arcos:A==="capela"?t.pedra:null}),Fo(s,t.movel,-2.2,2.6,1.3,1.6,.85),Fo(s,t.movel,2.35,3.2,1,1.8,.85),a("casa",t.pano,1,.3,2,2.4,.3,5),ct(1.9,3,4,6,!1);for(let A of[-2.7,-2.45,-2.2])a("casa",t.movel,.04,1.6,.04,A,.85,5.6,{rx:-.16}),a("casa",t.ferro,.2,.28,.02,A,.16,5.4,{rx:-.16});ct(-3,-1.9,5.2,6),ei(s,t.cera,.022,.02,.14,-2.5,.85,2.1),i.acesa(-2.5,1.04,2.1),i.luzFixa("#ff9a48",5,9,-2.4,1.35,2.2),a("chao",t.terra,40,.1,40,0,-.05,-20),a("chao",t.saibro,4,.02,40,0,.002,-20);for(let A of[-9.8,-20,-30.3])a("chao",t.saibro,34,.018,1.8,0,.001,A);let l=(A,b,x,M)=>{a("casa",t.gesso,A,2.7,b,x,1.35,M),a("casa",t.lapide,A+.12,.14,b+.12,x,2.77,M)};l(.4,40.6,-20.2,-20),l(.4,40.6,20.2,-20);for(let A of[-1,1])l(16.9,.4,A*11.6,.2),l(14.9,.4,A*12.6,-40.2);let c=new es;c.moveTo(-5.4,0),c.lineTo(-1,0),c.lineTo(-1,2.6),c.lineTo(1,2.6),c.lineTo(1,0),c.lineTo(5.4,0),c.lineTo(5.4,7.4),c.lineTo(3.4,7.9),c.quadraticCurveTo(2.6,10.2,0,10.8),c.quadraticCurveTo(-2.6,10.2,-3.4,7.9),c.lineTo(-5.4,7.4),c.closePath();let o=new fa;o.absellipse(0,5.5,.75,.95,0,Math.PI*2,!0),c.holes.push(o);let h=new Es(c,{depth:.36,bevelEnabled:!1,curveSegments:20}),u=h.attributes.uv;for(let A=0;A<u.count;A++)u.setXY(A,u.getX(A)/3.4,u.getY(A)/3.4);s.forma("casa",t.gesso,h,0,0,-40.36);for(let A of[-1,1])a("casa",t.pedra,.5,7.4,.5,A*5.2,3.7,-40.14),a("casa",t.pedra,.34,2.8,.5,A*1.15,1.4,-40.14),a("casa",t.lapide,.3,1.3,.3,A*5.2,8.4,-40.14),a("casa",t.madeira,6.6,.24,14,A*2.75,8.4,-47.4,{rz:-A*.5});a("casa",t.pedra,11,.3,.6,0,7.45,-40.14),a("casa",t.pedra,2.9,.36,.56,0,2.86,-40.14),s.forma("casa",t.pedra,new Cn(.86,.11,8,34).scale(1,1.25,1),0,5.5,-39.98),a("casa",t.preto,1.7,2.1,.05,0,5.5,-40.3),a("casa",t.lapide,.16,1.5,.16,0,11.5,-40.14),a("casa",t.lapide,.9,.16,.16,0,11.7,-40.14);for(let[A,b,x,M]of P0){let D=b-A,P=M-x,_=new jt(D,2.5,P,Math.max(4,Math.round(D*8)),18,Math.max(4,Math.round(P*8))),E=_.attributes.position,S=_.attributes.uv,z=_.attributes.normal;for(let F=0;F<E.count;F++){let V=E.getX(F)+(A+b)/2,L=E.getY(F),X=E.getZ(F)+(x+M)/2,Z=.17*(Vi(V*3.1+X*2.3,L*3.3+X*1.7,4)-.42)+.05*Math.sin(V*1.9+X*2.4+L);S.setXY(F,(Math.abs(z.getX(F))>.5?X:V)/1.3,(Math.abs(z.getY(F))>.5?X:L)/1.3),E.setXYZ(F,E.getX(F)+Math.sign(E.getX(F))*Z*(Math.abs(E.getX(F))>D/2-.01),L+(L>1.2?Z*1.6:0),E.getZ(F)+Math.sign(E.getZ(F))*Z*(Math.abs(E.getZ(F))>P/2-.01))}_.computeVertexNormals(),s.forma("casa",t.buxo,_,(A+b)/2,1.25,(x+M)/2),ct(A-.05,b+.05,x-.05,M+.05)}for(let[A,b]of I0){let x=-Math.sign(A);a("casa",t.lapide,2.6,3,2.6,A,1.5,b),a("casa",t.pedra,3,.24,3,A,.12,b),a("casa",t.pedra,3,.22,3,A,3.1,b),s.forma("casa",t.lapide,new Vt(.02,1.95,1,4).rotateY(.785),A,3.7,b),a("casa",t.preto,.05,2,1,A+x*1.3,1.2,b);for(let M=-2;M<3;M++)a("casa",t.ferro,.04,2,.03,A+x*1.34,1.2,b+M*.2);a("casa",t.lapide,.1,.8,.1,A,4.5,b),a("casa",t.lapide,.1,.1,.5,A,4.6,b),r(A,b,3,3,!0)}ei(s,t.lapide,1.3,1.2,.4,0,0,-20,28),a("casa",t.lapide,1,1.1,1,0,.95,-20);let d=t.lapide;s.forma("casa",d,new jn([[.44,0],[.4,.3],[.27,.95],[.24,1.2],[.27,1.45],[.1,1.62],[.08,1.7]].map(A=>new ue(...A)),26),0,1.5,-20),s.forma("casa",d,new hn(.15,20,16).scale(.85,1.15,1),0,3.32,-19.96);for(let A of[-1,1]){for(let b=0;b<8;b++)a("casa",d,.13,1.5-b*.13,.035,A*(.2+b*.13),2.75+b*.05-(1.5-b*.13)/5,-20.24-b*.02,{rz:A*(.12+b*.05)});s.forma("casa",d,new da(.055,.5,6,12).rotateZ(A*.5).rotateX(-.9),A*.2,2.75,-19.75)}r(0,-20,2.2,2.2,!0);let f=(A,b,x,M)=>{let D=b.clone().sub(A),P=new Vt(M,x,D.length(),7).translate(0,D.length()/2,0);P.applyQuaternion(new Ln().setFromUnitVectors(Ve(0,1,0),D.normalize())),s.forma("casa",t.ramo,P,A.x,A.y,A.z)},p=(A,b,x,M,D)=>{let P=A.clone().addScaledVector(b,x);if(f(A,P,M,M*.68),D)for(let _=0;_<3;_++)p(P,b.clone().add(Ve(N(-.75,.75),N(-.15,.5),N(-.75,.75))).normalize(),x*N(.6,.82),M*.62,D-1)};for(let[A,b]of[[14.6,-7.4],[-15,-11.6],[10.4,-23.6],[-10.2,-17],[14.6,-33.4],[-14.8,-34.4],[-18.6,-2.4],[18.8,-30.4]])p(Ve(A,0,b),Ve(N(-.15,.15),1,N(-.15,.15)).normalize(),1.8,.2,4),r(A,b,.5,.5,!1);let v=0;for(let A=0;A<400&&v<46;A++){let b=N(-19,19),x=N(-39,-1.6);if(Math.abs(b)<9.4||!i.livre(b,x,.95)||Fh.some(([P,_])=>Math.hypot(P-b,_-x)<2.5)||Object.values(L0).some(P=>Math.hypot(P.pos[0]-b,P.pos[2]-x)<1.5)||[-9.8,-20,-30.3].some(P=>Math.abs(P-x)<1.6))continue;v++;let M=N(3)|0,D=N(-.13,.13);M===0?(a("casa",t.lapide,.13,1.1,.1,b,.5,x,{rz:D}),a("casa",t.lapide,.62,.12,.1,b,.78,x,{rz:D})):a("casa",t.lapide,.6,M===1?.7:.95,.12,b,.36,x,{rz:D,rx:N(-.12,.12),redondo:.05}),r(b,x,.5,.2,!1)}i.campas={};for(let[A,b]of n.ordem.entries()){let[x,M]=Fh[A],D=Tr[b];a("casa",t.lapide,1.3,1.55,.2,x,.77,M,{redondo:.07}),a("casa",t.pedra,1.5,.2,.5,x,.1,M),a("casa",t.lapide,1.1,.16,1.9,x,.08,M+1.1),a("casa",t.terra,.86,.06,1.6,x,.17,M+1.1),r(x,M,1.4,.4,!1);let P=new tn(St(512,560,S=>{S.fillStyle="#7d7d77",S.fillRect(0,0,512,560);for(let L=0;L<900;L++)S.fillStyle=N()<.6?"rgba(48,58,38,.16)":"rgba(190,190,180,.16)",S.beginPath(),S.arc(N(512),N(560),N(1,6),0,7),S.fill();S.fillStyle="#16140f",S.textAlign="center";let z=D.nome.split(", ");S.font="52px Bodoni, serif",z.forEach((L,X)=>S.fillText(L,256,120+X*56,470)),S.font="38px Bodoni, serif",S.fillText(D.anos,256,190+(z.length-1)*56,470),S.font="italic 36px Newsreader, serif";let F=D.frase.split(" "),V=[""];for(let L of F)(V.at(-1)+L).length>18?V.push(`${L} `):V[V.length-1]+=`${L} `;V.forEach((L,X)=>S.fillText(L.trim(),256,330+X*46))}));P.colorSpace=Gt,P.anisotropy=8;let _=new Je(new dn(1.12,1.22),new Jt({map:P,bumpMap:P,bumpScale:2,roughness:.85}));_.position.set(x,.84,M+.104),_.receiveShadow=!0,e.add(_),ei(s,t.ferro,.08,.06,.05,x+.42,.2,M+.5);for(let S of[0,1,2,3])a("casa",t.ferro,.012,.24,.012,x+.42+(S%2?.06:-.06),.36,M+.5+(S>1?.06:-.06));s.forma("casa",t.ferro,new Gs(.11,.1,4).rotateY(.785),x+.42,.53,M+.5);let E=i.acesa(x+.42,.33,M+.5,.12);E.visible=!1,i.campas[b]={x,z:M,chama:E}}for(let A=0;A<5;A++)for(let b of[-1,1]){let x=-42.8-A*1.4;a("casa",t.movel,2.6,.06,.42,b*2.9,.46,x),a("casa",t.movel,2.6,.5,.06,b*2.9,.75,x+.2);for(let M of[-1.2,1.2])a("casa",t.movel,.07,.46,.4,b*2.9+M,.23,x);r(b*2.9,x,2.6,.5,!1)}a("casa",t.pedra,9.6,.16,3.4,0,.04,-52.2),a("casa",t.lapide,2.6,.95,.8,0,.5,-52),r(0,-52,2.7,.9,!1);let m=new os(0,1280);m.figura={objeto:"pincel",criada:1},m.vazio=!0,m.desenhar(),m.textura=new tn(m.canvas),m.textura.colorSpace=Gt;let g=new Je(new dn(5.6,2.8),new Jt({map:m.textura,roughness:.27,bumpMap:m.textura,bumpScale:.5}));g.position.set(0,2.75,-53.93),e.add(g);for(let[A,b,x,M]of[[5.9,.16,0,1.28],[5.9,.16,0,4.22],[.16,3.1,-2.88,2.75],[.16,3.1,2.88,2.75]])a("casa",t.ouro,A,b,.12,x,M,-53.9);for(let A=0;A<9;A++){let b=-1.1+A*.275,x=N(.1,.28);ei(s,t.cera,.022,.019,x,b,.975,-52.1),i.acesa(b,1.02+x,-52.1)}i.luzFixa("#ffa050",12,13,0,1.9,-51.5),s.fechar(e);let y=new xa("#93b0ff",1.5);y.position.set(-22,30,4),y.target.position.set(0,0,-20),Object.assign(y.shadow.camera,{left:-31,right:31,top:27,bottom:-27,near:1,far:80}),y.castShadow=!0,y.shadow.mapSize.setScalar(i.q==="baixa"?1536:4096),y.shadow.bias=-.001,y.shadow.normalBias=.05,y.shadow.autoUpdate=!1,e.add(y,y.target),i.lua=y,e.add(new Ts("#5f78b4","#12100c",.42));let C=new Je(new ks(2.4,40),new Mn({map:(()=>{let A=new tn(St(256,256,b=>{b.fillStyle="#dfe6f5",b.fillRect(0,0,256,256);for(let x=0;x<26;x++)b.fillStyle=`rgba(120,134,168,${N(.1,.34)})`,b.beginPath(),b.arc(N(256),N(256),N(8,46),0,7),b.fill()}));return A.colorSpace=Gt,A})(),fog:!1}));C.position.set(-18,27,-72),C.lookAt(0,1.6,-10),e.add(C);let R=new Je(new hn(78,32,20),new Zt({transparent:!0,depthWrite:!1,side:zn,uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float t;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec3 d=normalize(p);vec2 q=d.xz/(d.y+.32)*2.6+vec2(t*.03,t*.012);mat2 m=mat2(.8,.6,-.6,.8);float k=0.,a=.5;for(int i=0;i<5;i++){k+=a*n(q);q=m*q*2.04+3.1;a*=.5;}float lua=pow(max(0.,dot(d,normalize(vec3(-.24,.36,-.72)))),14.);k=smoothstep(.36,.76,k)*smoothstep(-.02,.2,d.y);gl_FragColor=vec4(mix(vec3(.03,.042,.08),vec3(.2,.24,.36),lua),k*.88);}"}));if(R.position.set(0,0,-20),R.renderOrder=1,e.add(R),i.nuvem=R.material.uniforms.t,i.nev={t:{value:0},vela:{value:Ve(0,0,0)},luz:{value:0}},i.q!=="baixa"){let A=new Zt({transparent:!0,depthWrite:!1,uniforms:i.nev,vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 p;uniform float t,luz;uniform vec3 vela;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=p.xz*.35+vec2(t*.06,t*.03)+p.y*3.;float k=n(q)*.55+n(q*2.3)*.3+n(q*5.)*.15;k=smoothstep(.34,.8,k);gl_FragColor=vec4(vec3(.05,.066,.11)+vec3(.5,.22,.07)*luz*exp(-distance(p,vela)*.7),k*.4*smoothstep(.4,2.4,distance(p,cameraPosition)));}"});for(let b of[.12,.3,.52]){let x=new Je(new dn(40,40).rotateX(-1.5708),A);x.position.set(0,b,-20),x.renderOrder=2,e.add(x)}}i.luzCampa=i.luzFixa("#ffb060",0,7,0,.7,-10),i.luzCampa.userData.forca=0},Wy=({luz:i,modo:e,claro:t})=>i?19:t?6:e==="correr"?5.5:e==="devagar"?2.2:3.4,C0={ronda:1.05,luto:1.3,chama:2.9,procura:1.7,caca:2.72,fuga:2.75},z0=[[0,-5],[0,-16.8],[0,-30.3],[0,-37],[13,-9.8],[-13,-9.8],[18.4,-15.4],[-15.4,-16],[11,-20],[-10.6,-22.6],[15.4,-30],[-13.6,-30.3],[10.4,-37.6],[-10.2,-38],[18.6,-7.6],[-14.6,-2.6]],qy=(i,e)=>{let{m:t,S:n,J:s,D:a,som:r}=i,l=i.estado,c=s.x-t.x,o=s.z-t.z,h=Math.hypot(c,o),u=s.z<.2&&s.z>-40.2,d=0;i.nuvem.value+=e;let f=Object.values(i.campas).some(g=>g.chama.visible&&Math.hypot(g.x-s.x,g.z-s.z)<2.6),p=Wy({luz:i.luzOn,modo:s.modo,claro:f})*(i.luzOn?Math.max(.6,a.sentidos):1);i.sinal+=(p/19-i.sinal)*Math.min(1,e*6);let v=(Math.sin(t.corpo.rotation.y)*c+Math.cos(t.corpo.rotation.y)*o)/(h||1)>-.2,m=u&&l.espera<=0&&h<p*(v?1:.5)&&i.vista(t.x,t.z,s.x,s.z);if(l.ve=m,l.espera>0)l.espera-=e;else if(n.passo==="escolha")d=0;else if(n.passo==="fuga")d=C0.fuga,s.z<.2&&i.caminhar(s,d*a.veloz,e);else{if(m?(l.modo!=="caca"&&(r.avistada(1),r.gemido(),i.medo=.9,i.legenda(i.luzOn?"Ela viu a tua luz. Apaga-a e sai do caminho!":"Ela sentiu-te. Foge!",3.4)),l.modo="caca",l.sem=0,l.alvo={x:s.x,z:s.z}):l.modo==="caca"&&(l.sem+=e,l.sem<.8&&u&&(l.alvo={x:s.x,z:s.z})),!l.alvo){let g=n.acesas.map(y=>i.campas[y]);if(g.length&&Math.random()<.3){let y=g[Math.floor(Math.random()*g.length)];l.alvo={x:y.x,z:y.z+1.4}}else{let y=z0.filter(([R,A])=>Math.hypot(R-t.x,A-t.z)>6),C=y[Math.floor(Math.random()*y.length)];l.alvo={x:C[0],z:C[1]}}l.tempo=0}l.parada>0?(l.parada-=e,i.virar(t.corpo.rotation.y+Math.sin(i.t*.9)*1.2,1.4,e),l.parada<=0&&(l.modo="ronda",l.alvo=null)):(d=C0[l.modo],l.tempo=(l.tempo??0)+e,(i.caminhar(l.alvo,d*a.veloz,e)<.9||l.modo==="ronda"&&l.tempo>45)&&(l.modo==="ronda"?(l.alvo=null,Math.random()<.4&&(l.parada=2.5)):(l.modo!=="caca"||l.sem>.8)&&(h<14&&i.ruido("ela parou. Est\xE1 a procurar-te",2.4),l.modo="procura",l.parada=4.5))),m&&l.parada>0&&(l.parada=0)}if(t.animar(e,d,n.passo==="fuga"||l.modo==="caca"?1:l.modo==="ronda"?.05:.45),(l.voz=(l.voz??5)-e)<=0&&(l.voz=5+Math.random()*6,h<18&&(r.gemido(),h<12&&i.ruido(`uma mulher a chorar, ${i.lado()}`,2.4))),d>0&&(l.pano=(l.pano??0)+d*e)>.9&&(l.pano=0,r.em(t.x,t.z,0,{f:700,q:.8,vol:1.1+d*.3,dur:.5,tipo:"bandpass"})),u&&l.espera<=0&&n.passo!=="escolha"&&h<1.15&&i.vista(s.x,s.z,t.x,t.z)){i.apanhar();return}n.passo==="fuga"&&s.z<-41.4&&(n.passo="escolha",i.fechar("capela"),r.pancada(),i.porMonstro(0,-38.4),t.corpo.rotation.y=Math.PI,i.luzOn=!0,i.legenda("A porta fecha-se atr\xE1s de ti. Do outro lado, unhas na madeira.",6),r.unhas(),i.novidade())},U0=(i,e)=>{let t=i.campas[e];t.chama.visible=!0,i.luzCampa.position.set(t.x+.42,.75,t.z+.7),i.luzCampa.userData.forca=4.5},Xy=i=>{let{S:e,J:t,som:n}=i;e.passo="fuga",n.sino(),i.abrir("capela");let s=i.longe();Math.hypot(i.m.x-t.x,i.m.z-t.z)<13&&i.porMonstro(...s),i.estado.espera=4,i.depois(2,()=>{n.grito(),i.legenda("Os quatro est\xE3o acesos. Ela j\xE1 sabe onde est\xE1s, com luz ou sem ela. Corre para a capela!",6)})},Yy=i=>{let e=Id().length,t=document.querySelector("#escolha-botoes");i.parar("escolha"),i.mostrar("escolha"),i.som.vozes();let n=a=>{let r=Oy[a];a==="nenhuma"?i.som.sino():a==="treze"?i.som.porta():i.som.azulejo(!0),i.terminar({titulo:r.titulo,texto:r.texto,nota:a==="nenhuma"?"Encontraste o final que a casa escondia. Obrigado por jogares.":"H\xE1 mais dois finais. A capela fica gravada: podes voltar e escolher outra coisa."})},s=(a,r,l)=>{let c=document.createElement("button");return c.type="button",c.className="botao",c.textContent=a,c.disabled=!!l,c.dataset.final=r,c.addEventListener("click",()=>n(r)),c};document.querySelector("#escolha-nota").textContent=e>=Xo?"Leste o suficiente para saberes os doze nomes.":`Para dizeres os doze nomes precisas de ${Xo} mem\xF3rias. Tens ${e}, dos tr\xEAs n\xEDveis.`,t.replaceChildren(s("Fugir sem dizer nada","treze"),s("Dizer os doze nomes","nenhuma",e<Xo),s("Dizer o teu nome","restauradora")),t.firstChild.focus()},$y=(i,e)=>{let{S:t,som:n,luzOn:s}=i;if(t.passo==="campas")for(let[a,r]of Object.entries(i.campas)){let l=Tr[a];if(t.acesas.includes(a)){e(`c-${a}`,Ve(r.x,.8,r.z+.12),`${l.nome}: acesa`,()=>i.legenda(`${l.nome}. ${l.frase}`,4),2.3);continue}if(!s){e(`c-${a}`,Ve(r.x,.8,r.z+.12),"Est\xE1 escuro demais para ler",()=>i.legenda("Precisas de luz para ler a pedra.",2.5),2.3);continue}t.lidas.includes(a)?e(`c-${a}`,Ve(r.x,.8,r.z+.12),`Acender a lamparina de ${l.nome==="Avelar"?"Avelar, sem nome":l.nome.split(",")[0]}`,()=>{let c=0;i.tarefa({texto:"A acender",feito:()=>c/2.6,passo:o=>{c+=o},fim:()=>{n.acende(),U0(i,a);let o=i.estado;if(l.filho){t.acesas.push(a),n.caixinha(["mi","sol","f\xE1"],.4);let h=D0.length-t.acesas.length;h?(i.legenda(`\xC9 um dos filhos dela. Falta${h>1?"m":""} ${h}. Ela vem ver: sai daqui.`,5),o.modo!=="caca"&&(o.modo="luto",o.alvo={x:r.x,z:r.z+1.4},o.parada=0)):(i.legenda("Um sino toca sozinho na capela.",3),Xy(i))}else i.legenda("N\xE3o era filho dela. A chama apaga-se, e ela grita. Foge!",5),n.grito(),i.depois(1.2,()=>{i.campas[a].chama.visible=!1,i.luzCampa.userData.forca=0}),o.modo="chama",o.alvo={x:r.x,z:r.z+1.4},o.parada=0;i.novidade()}})},2.3):e(`c-${a}`,Ve(r.x,.8,r.z+.12),"Ler a campa",()=>{t.lidas.push(a),i.novidade(),i.legenda(`${l.nome}, ${l.anos}. \xAB${l.frase}\xBB`,6)},2.3)}!t.abertas.includes("capela")&&t.passo==="campas"&&e("capela",Ve(0,1.3,-39.95),"Abrir a capela",()=>{n.trancada(),i.legenda("Trancada. Na madeira est\xE3o gravadas quatro chamas.",4)},2),t.passo==="escolha"&&(e("painel",Ve(0,1.7,-52),"Enfrentar o painel",()=>Yy(i),3.4),e("porta",Ve(0,1.3,-40.5),"Ouvir \xE0 porta",()=>{n.unhas(),i.legenda("\xABDiz os nomes\xBB, pede ela. \xABOu diz o teu.\xBB",4)},2)),e("descer",Ve(0,1.2,5.9),"Voltar \xE0s caves",()=>i.legenda("As grades ca\xEDram. Por aqui j\xE1 n\xE3o se volta.",3),1.6)},F0={id:3,gravacao:"figuras.n3.v1",mapa:Fy,monstro:"viuva",Classe:Rh,monstroEntra:(i,e)=>e<-.3,nomes:By,semNome:["cemiterio"],documentos:L0,ronda:z0,missoes:Gy,construir:Vy,alvos:$y,atualizar:qy,vela:17,fundo:"#070b18",nevoa:["#0a1020",.026],chuva:0,inicio:{x:0,z:4.4,yaw:0},aAbrir:"A sair para a noite",abertura:"O cemit\xE9rio dos Avelar. L\xE1 fora, algu\xE9m muito alto passa entre as campas.",nomeSinal:"Quanto te v\xEA",botaoEspecial:"Vela",teclaEspecial:"KeyF",regra:"A Vi\xFAva segue a luz. Acende a vela s\xF3 para ler e para acender as lamparinas. Se ela te vir, apaga-a (tecla F) e esconde-te atr\xE1s de uma sebe ou de um jazigo. Na casa do coveiro est\xE1s a salvo.",morte:["Levou-te ao colo.","As lamparinas que acendeste continuam acesas, e o que leste tamb\xE9m."],cara:[.07,.12],perto:.6,careta:(i,e,t,n)=>{i.o.cabeca.rotation.z=-.2-e*.5+Math.sin(t*41)*.2*n},novo:()=>({passo:"campas",ordem:ky(),lidas:[],acesas:[]}),cacando:i=>i.estado.modo==="caca"||i.S.passo==="fuga",chaoMole:i=>i.z>.3,especial:i=>{i.luzOn=!i.luzOn,i.luzOn?i.som.acende():i.som.sopro("bandpass",700,.8,.5,.35,.4,160)},regresso:i=>i.S.passo==="escolha"?{x:0,z:-42,yaw:0}:{x:0,z:4.4,yaw:0},renascer:(i,e)=>{let{S:t,J:n}=i;if(i.luzOn=!0,e){for(let s of t.acesas)U0(i,s);t.passo==="escolha"&&(t.feito=!1,n.x=0,n.z=-42,t.abertas.includes("capela")&&i.fechar("capela"))}i.estado={modo:"ronda",alvo:null,espera:t.passo==="fuga"?7:3,sem:0,parada:0},t.passo==="escolha"?i.porMonstro(0,-38.4):i.porMonstro(...t.passo==="fuga"?[18.4,-15.4]:[0,-30.3]),e||i.legenda("Acordas na casa do coveiro. Ela n\xE3o entra aqui.",4)},enfeitar:(i,e)=>{i.nev.t.value+=e,i.nev.vela.value.set(i.J.x,1.4,i.J.z),i.nev.luz.value=i.luzOn?1:0},planta:(i,e)=>e==="blocos"?P0.map(([t,n,s,a])=>({x0:t,x1:n,z0:s,z1:a,cor:"rgba(120,170,120,.55)"})).concat(I0.map(([t,n])=>({x0:t-1.5,x1:t+1.5,z0:n-1.5,z1:n+1.5,cor:"rgba(238,241,245,.28)"})),[{x0:-1.1,x1:1.1,z0:-21.1,z1:-18.9,cor:"rgba(238,241,245,.28)"}]):i.S.ordem.map((t,n)=>({x:Fh[n][0],z:Fh[n][1],cor:i.S.acesas.includes(t)?"#ffbe64":i.S.lidas.includes(t)?"#dfe4ec":"rgba(238,241,245,.35)",texto:i.S.lidas.includes(t)?Tr[t].nome.split(/[ ,]/)[0]:""}))};var yT=({nivel:i=1,...e})=>(Ld(i),i===1?y0(e):M0(i===2?R0:F0,e));export{yT as iniciar};
