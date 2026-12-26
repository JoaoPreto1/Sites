var Md=0,zh=1,Sd=2;var Gs=1,bd=2,Or=3,_s=0,wn=1,Kt=2,es=0,zr=1,Qn=2,Bh=3,kh=4,Td=5;var Hs=100,Ed=101,Ad=102,wd=103,Rd=104,Cd=200,Pd=201,Id=202,Ld=203,Gh=204,Hh=205,Dd=206,Nd=207,Ud=208,Fd=209,Od=210,zd=211,Bd=212,kd=213,Gd=214,nl=0,il=1,sl=2,vr=3,rl=4,al=5,ol=6,ll=7,Vh=0,Hd=1,Vd=2,Ui=0,qa=1,Xa=2,Ya=3,Vs=4,Za=5,$a=6,Ja=7;var Wh=300,ts=301,vs=302,ja=303,Ka=304,yr=1e3,Ii=1001,Mr=1002,Vt=1003,Ul=1004;var qh=1005;var En=1006,Wd=1007;var Ws=1008;var Ln=1009,Xh=1010,Yh=1011,Br=1012,Fl=1013,mi=1014,Dn=1015,$t=1016,Ol=1017,zl=1018,qs=1020,Zh=35902,$h=35899,Jh=1021,jh=1022,gi=1023,Di=1026,Fi=1027,Kh=1028,Bl=1029,ys=1030,kl=1031;var Gl=1033,Qa=33776,eo=33777,to=33778,no=33779,Hl=35840,Vl=35841,Wl=35842,ql=35843,Xl=36196,Yl=37492,Zl=37496,$l=37488,Jl=37489,io=37490,jl=37491,Kl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,ac=37816,oc=37817,lc=37818,cc=37819,hc=37820,uc=37821,dc=36492,fc=36494,pc=36495,mc=36283,gc=36284,so=36285,xc=36286;var fa=2300,cl=2301,el=2302,Ah=2303,wh=2400,Rh=2401,Ch=2402;var qd=3200;var ro=0,Xd=1,ns="",Xt="srgb",pa="srgb-linear",ma="linear",Et="srgb";var tl=7680;var Yd=519,Zd=512,$d=513,Jd=514,Qh=515,jd=516,Kd=517,eu=518,tu=519,nu=35044;var iu="300 es",$n=2e3,Sr=2001;function Tp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ep.Float16Array=Float16Array);function Ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=ga("canvas");return i.style.display="block",i}var zu={},br=null;function xa(...i){let e="THREE."+i.shift();br?br("log",e,...i):console.log(e,...i)}function ef(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=ef(i);let e="THREE."+i.shift();if(br)br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=ef(i);let e="THREE."+i.shift();if(br)br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Li(...i){let e=i.join(" ");e in zu||(zu[e]=!0,it(...i))}function tf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nf={[nl]:nl,[sl]:ol,[rl]:rl,[vr]:al,[il]:il,[ol]:sl,[ll]:ll,[al]:vr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kc=Math.PI/180,hl=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function wp(i,e){return(i%e+e)%e}function Qc(i,e,t){return(1-t)*i+t*e}function _c(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=vc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*y;g<0&&(d=-d,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),C=Math.sin(M);m=Math.sin(m*M)/C,o=Math.sin(o*M)/C,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eh.copy(this).projectOnVector(e),this.sub(eh)}reflect(e){return this.sub(eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new H,Bu=new kn,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],M=s[1],C=s[4],A=s[7],N=s[2],w=s[5],x=s[8];return r[0]=a*y+o*M+l*N,r[3]=a*g+o*C+l*w,r[6]=a*m+o*A+l*x,r[1]=c*y+h*M+u*N,r[4]=c*g+h*C+u*w,r[7]=c*m+h*A+u*x,r[2]=d*y+f*M+p*N,r[5]=d*g+f*C+p*w,r[8]=d*m+f*A+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(th.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(th.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},th=new lt,ku=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pa]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:ku,fromXYZ:Gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:ku,fromXYZ:Gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var xt=Rp();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=ga("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Pp=0,ih=new H,An=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=En,a=Ws,o=gi,l=Ln,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ms(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yr:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yr:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Wh;An.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,A=(f+1)/2,N=(m+1)/2,w=(h+d)/4,x=(u+y)/4,S=(p+g)/4;return C>A&&C>N?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=w/n,r=x/n):A>N?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=w/s,r=S/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=x/r,s=S/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,Lp)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),os.crossVectors(n,On),os.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),os.crossVectors(n,On)),os.normalize(),So.crossVectors(On,os),s[0]=os.x,s[4]=So.x,s[8]=On.x,s[1]=os.y,s[5]=So.y,s[9]=On.y,s[2]=os.z,s[6]=So.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],M=n[3],C=n[7],A=n[11],N=n[15],w=s[0],x=s[4],S=s[8],F=s[12],D=s[1],_=s[5],b=s[9],v=s[13],P=s[2],I=s[6],B=s[10],U=s[14],X=s[3],Y=s[7],K=s[11],ue=s[15];return r[0]=a*w+o*D+l*P+c*X,r[4]=a*x+o*_+l*I+c*Y,r[8]=a*S+o*b+l*B+c*K,r[12]=a*F+o*v+l*U+c*ue,r[1]=h*w+u*D+d*P+f*X,r[5]=h*x+u*_+d*I+f*Y,r[9]=h*S+u*b+d*B+f*K,r[13]=h*F+u*v+d*U+f*ue,r[2]=p*w+y*D+g*P+m*X,r[6]=p*x+y*_+g*I+m*Y,r[10]=p*S+y*b+g*B+m*K,r[14]=p*F+y*v+g*U+m*ue,r[3]=M*w+C*D+A*P+N*X,r[7]=M*x+C*_+A*I+N*Y,r[11]=M*S+C*b+A*B+N*K,r[15]=M*F+C*v+A*U+N*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15],M=l*f-c*d,C=o*f-c*u,A=o*d-l*u,N=a*f-c*h,w=a*d-l*h,x=a*u-o*h;return t*(y*M-g*C+m*A)-n*(p*M-g*N+m*w)+s*(p*C-y*N+m*x)-r*(p*A-y*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],M=t*o-n*a,C=t*l-s*a,A=t*c-r*a,N=n*l-s*o,w=n*c-r*o,x=s*c-r*l,S=h*y-u*p,F=h*g-d*p,D=h*m-f*p,_=u*g-d*y,b=u*m-f*y,v=d*m-f*g,P=M*v-C*b+A*_+N*D-w*F+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return e[0]=(o*v-l*b+c*_)*I,e[1]=(s*b-n*v-r*_)*I,e[2]=(y*x-g*w+m*N)*I,e[3]=(d*w-u*x-f*N)*I,e[4]=(l*D-a*v-c*F)*I,e[5]=(t*v-s*D+r*F)*I,e[6]=(g*A-p*x-m*C)*I,e[7]=(h*x-d*A+f*C)*I,e[8]=(a*b-o*D+c*S)*I,e[9]=(n*D-t*b-r*S)*I,e[10]=(p*w-y*A+m*M)*I,e[11]=(u*A-h*w-f*M)*I,e[12]=(o*F-a*_-l*S)*I,e[13]=(t*_-n*F+s*S)*I,e[14]=(y*C-p*N-g*M)*I,e[15]=(h*N-u*C+d*M)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,g=a*u,m=o*u,M=l*c,C=l*h,A=l*u,N=n.x,w=n.y,x=n.z;return s[0]=(1-(y+m))*N,s[1]=(f+A)*N,s[2]=(p-C)*N,s[3]=0,s[4]=(f-A)*w,s[5]=(1-(d+m))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(p+C)*x,s[9]=(g-M)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,u=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===$n)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Sr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===$n)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Sr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new H,ci=new wt,Ip=new H(0,0,0),Lp=new H(1,1,1),os=new H,So=new H,On=new H,Hu=new wt,Vu=new kn,Ki=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dp=0,Wu=new H,ir=new kn,Xi=new wt,bo=new H,ia=new H,Np=new H,Up=new kn,qu=new H(1,0,0),Xu=new H(0,1,0),Yu=new H(0,0,1),Zu={type:"added"},Fp={type:"removed"},sr={type:"childadded",child:null},sh={type:"childremoved",child:null},rh=!0,ah=!0,pn=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ki,n=new kn,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new lt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=rh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ia,bo,this.up):Xi.lookAt(bo,ia,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Xi),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),sr.child=e,this.dispatchEvent(sr),sr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fp),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=e}};pn.DEFAULT_UP=new H(0,1,0);var Ht=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function oh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=wp(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=oh(a,r,e+1/3),this.g=oh(a,r,e),this.b=oh(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return xt.workingToColorSpace(dn.copy(this),e),Math.round(mt(dn.r*255,0,255))*65536+Math.round(mt(dn.g*255,0,255))*256+Math.round(mt(dn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Xt){xt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ps),hi.s===0&&(hi.h=Ps.h),Ps.s===0&&(Ps.h=hi.h);let n=Qc(hi.h,Ps.h,t),s=Qc(hi.s,Ps.s,t),r=Qc(hi.l,Ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new We;We.NAMES=af;var ya=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ma=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new H,Yi=new H,lh=new H,Zi=new H,rr=new H,ar=new H,$u=new H,ch=new H,hh=new H,uh=new H,dh=new Rt,fh=new Rt,ph=new Rt,Ar=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Yi.subVectors(n,t),lh.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Yi),l=ui.dot(lh),c=Yi.dot(Yi),h=Yi.dot(lh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return dh.setScalar(0),fh.setScalar(0),ph.setScalar(0),dh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(dh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Yi.subVectors(e,t),ui.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),ui.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,n),ar.subVectors(r,n),ch.subVectors(e,n);let l=rr.dot(ch),c=ar.dot(ch);if(l<=0&&c<=0)return t.copy(n);hh.subVectors(e,s);let h=rr.dot(hh),u=ar.dot(hh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(rr,a);uh.subVectors(e,r);let f=rr.dot(uh),p=ar.dot(uh);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ar,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return $u.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector($u,o);let m=1/(g+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},us=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sa),Eo.subVectors(this.max,sa),or.subVectors(e.a,sa),lr.subVectors(e.b,sa),cr.subVectors(e.c,sa),!mh(zp,or,lr,cr,Eo)))return!1;ls.subVectors(lr,or),cs.subVectors(cr,lr),Is.subVectors(or,cr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Is.z,Is.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Is.z,0,-Is.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Is.y,Is.x,0];return mh(t,or,lr,cr,Eo)?(Ao.crossVectors(ls,cs),t=[Ao.x,Ao.y,Ao.z],mh(t,or,lr,cr,Eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new H,new H,new H,new H,new H,new H,new H,new H],di=new H,To=new us,or=new H,lr=new H,cr=new H,ls=new H,cs=new H,Is=new H,sa=new H,Eo=new H,Ao=new H,Ls=new H,zp=[1,0,0,0,1,0,0,0,1];function mh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ls.fromArray(i,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Jt=new H,wo=new le,Bp=0,jt=class extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?vc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.array)}};var wr=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rr=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kp=new us,ra=new H,gh=new H,Fs=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(gh)),this.expandByPoint(ra.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gp=0,Zn=new wt,xh=new pn,hr=new H,zn=new us,aa=new us,Ci=new H,Ro=new H,Co=new H,Ut=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tp(e)?Rr:wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ro.addVectors(this.boundingBox.min,zn.min),Co.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Ro),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ro.addVectors(zn.min,aa.min),Co.addVectors(zn.max,aa.max),zn.expandByPoint(Ro),zn.expandByPoint(Co)):(zn.expandByPoint(aa.min),zn.expandByPoint(aa.max))}zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ci.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ci));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ci.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),Ci.add(hr)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new H,l[F]=new H;let h=new H,u=new H,d=new H,f=new le,p=new le,y=new le,g=new H,m=new H;function M(F,D,_){c[F]=c[D]=c[_]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,D),y.fromBufferAttribute(r,_),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let b=1/(p.x*y.y-y.x*p.y);isFinite(b)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(b),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(b),o[F].add(g),o[D].add(g),o[_].add(g),l[F].add(m),l[D].add(m),l[_].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let F=0,D=C.length;F<D;++F){let _=C[F],b=_.start,v=_.count;for(let P=b,I=Math.min(e.count,b+v);P<I;P+=3)M(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let A=new H,N=new H,w=new H,x=new H;function S(F){w.fromBufferAttribute(s,F),x.copy(w);let D=o[F];A.copy(D),A.sub(w.multiplyScalar(w.dot(D))).normalize(),A.lengthSq()===0&&(Math.abs(x.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(x,A).normalize()),N.crossVectors(x,D);let b=N.dot(l[F])<0?-1:1;a.setXYZW(F,A.x,A.y,A.z,b)}for(let F=0,D=n.count;F<D;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new jt(d,h,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ju(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ju(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ju(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new H,Cr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?vc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rf(e,this.data.array)}},_h=new H,Hp=new H,Vp=new lt,Bn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_h.subVectors(n,t).cross(Hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vp.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wp=0,fi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=zr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Hh,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Os=class extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ur,oa=new H,dr=new H,fr=new H,pr=new le,la=new le,of=new wt,Po=new H,ca=new H,Io=new H,ju=new le,vh=new le,Ku=new le,Pr=class extends pn{constructor(e=new Os){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sa(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Cr(n,3,0,!1)),ur.setAttribute("uv",new Cr(n,2,3,!1))}this.geometry=ur,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),of.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Lo(Po.set(-.5,-.5,0),fr,a,dr,s,r),Lo(ca.set(.5,-.5,0),fr,a,dr,s,r),Lo(Io.set(.5,.5,0),fr,a,dr,s,r),ju.set(0,0),vh.set(1,0),Ku.set(1,1);let o=e.ray.intersectTriangle(Po,ca,Io,!1,oa);if(o===null&&(Lo(ca.set(-.5,.5,0),fr,a,dr,s,r),vh.set(0,1),o=e.ray.intersectTriangle(Po,Io,ca,!1,oa),o===null))return;let l=e.ray.origin.distanceTo(oa);l<e.near||l>e.far||t.push({distance:l,point:oa.clone(),uv:Ar.getInterpolation(oa,Po,ca,Io,ju,vh,Ku,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Lo(i,e,t,n,s,r){pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(la.x=r*pr.x-s*pr.y,la.y=s*pr.x+r*pr.y):la.copy(pr),i.copy(e),i.x+=la.x,i.y+=la.y,i.applyMatrix4(of)}var Ji=new H,yh=new H,Do=new H,No=new H,ba=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yh.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),No.copy(this.origin).sub(yh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Do),o=No.dot(this.direction),l=-No.dot(Do),c=No.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yh).addScaledVector(Do,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=n.x-a.x,M=n.y-a.y,C=n.z-a.z,A=Math.abs(l),N=Math.abs(c),w=Math.abs(h),x,S,F,D,_,b,v,P,I,B,U,X;if(A>=N&&A>=w?(F=l,b=u,I=p,X=m,l>=0?(x=c,S=h,D=d,_=f,v=y,P=g,B=M,U=C):(x=h,S=c,D=f,_=d,v=g,P=y,B=C,U=M)):N>=w?(F=c,b=d,I=y,X=M,c>=0?(x=h,S=l,D=f,_=u,v=g,P=p,B=C,U=m):(x=l,S=h,D=u,_=f,v=p,P=g,B=m,U=C)):(F=h,b=f,I=g,X=C,h>=0?(x=l,S=c,D=u,_=d,v=p,P=y,B=m,U=M):(x=c,S=l,D=d,_=u,v=y,P=p,B=M,U=m)),F===0)return null;let Y=x/F,K=S/F,ue=1/F,Re=D-Y*b,$e=_-K*b,ie=v-Y*I,Se=P-K*I,De=B-Y*X,Ye=U-K*X,we=De*Se-Ye*ie,Le=Re*Ye-$e*De,vt=ie*$e-Se*Re;if(s){if(we<0||Le<0||vt<0)return null}else if((we<0||Le<0||vt<0)&&(we>0||Le>0||vt>0))return null;let qe=we+Le+vt;if(qe===0)return null;let Qe=ue*(we*b+Le*I+vt*X);return(qe>0?Qe<0:Qe>0)?null:this.at(Qe/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qu=new wt,Ds=new ba,Uo=new Fs,ed=new H,Fo=new H,Oo=new H,zo=new H,td=new H,nd=new H,id=new H,Bo=new le,ko=new le,Go=new le,Mh=new Rt,Ho=new Rt,sd=new H,Vo=new H,ut=class extends pn{constructor(e=new Ut,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ho.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Mh.fromBufferAttribute(a[c],t),o?Ho.addScaledVector(Mh,u):Ho.addScaledVector(Mh.sub(n),u))}n.add(Ho)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Uo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Uo,ed)===null||Ds.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(Qu.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),C=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let A=M,N=C;A<N;A+=3){let w=o.getX(A),x=o.getX(A+1),S=o.getX(A+2);s=Wo(this,m,e,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let M=o.getX(g),C=o.getX(g+1),A=o.getX(g+2);s=Wo(this,a,e,n,c,h,u,M,C,A),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),C=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let A=M,N=C;A<N;A+=3){let w=A,x=A+1,S=A+2;s=Wo(this,m,e,n,c,h,u,w,x,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let M=g,C=g+1,A=g+2;s=Wo(this,a,e,n,c,h,u,M,C,A),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function qp(i,e,t,n,s,r,a,o){let l;if(e.side===wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===_s,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:i}}function Wo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Fo),i.getVertexAttribute("position",l,Oo),i.getVertexAttribute("position",c,zo);let h=qp(i,e,t,n,Fo,Oo,zo,sd);if(h){let u=new H;Ar.getBarycoord(sd,Fo,Oo,zo,u),s&&(i.getVertexAttribute("uv",o,Bo),i.getVertexAttribute("uv",l,ko),i.getVertexAttribute("uv",c,Go),h.uv=new le().addScaledVector(Bo,u.x).addScaledVector(ko,u.y).addScaledVector(Go,u.z)),r&&(i.getVertexAttribute("uv1",o,Bo),i.getVertexAttribute("uv1",l,ko),i.getVertexAttribute("uv1",c,Go),h.uv1=new le().addScaledVector(Bo,u.x).addScaledVector(ko,u.y).addScaledVector(Go,u.z)),a&&(i.getVertexAttribute("normal",o,td),i.getVertexAttribute("normal",l,nd),i.getVertexAttribute("normal",c,id),h.normal=new H().addScaledVector(td,u.x).addScaledVector(nd,u.y).addScaledVector(id,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};Ar.getNormal(Fo,Oo,zo,d.normal),h.face=d,h.barycoord=u}return h}var pl=class extends An{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,h=Vt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=new Fs,Xp=new le(.5,.5),qo=new H,ds=class{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],M=r[12],C=r[13],A=r[14],N=r[15];if(s[0].setComponents(c-a,f-h,m-p,N-M).normalize(),s[1].setComponents(c+a,f+h,m+p,N+M).normalize(),s[2].setComponents(c+o,f+u,m+y,N+C).normalize(),s[3].setComponents(c-o,f-u,m-y,N-C).normalize(),n)s[4].setComponents(l,d,g,A).normalize(),s[5].setComponents(c-l,f-d,m-g,N-A).normalize();else if(s[4].setComponents(c-l,f-d,m-g,N-A).normalize(),t===$n)s[5].setComponents(c+l,f+d,m+g,N+A).normalize();else if(t===Sr)s[5].setComponents(l,d,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=Xp.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new wt,ml=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var gl=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ad=new wt,Ph=new ba,Xo=new Fs,Yo=new H,Ta=class extends pn{constructor(e=new Ut,t=new gl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;ad.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(ad);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);Yo.fromBufferAttribute(u,g),od(Yo,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)Yo.fromBufferAttribute(u,p),od(Yo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function od(i,e,t,n,s,r,a){let o=Ph.distanceSqToPoint(i);if(o<t){let l=new H;Ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ea=class extends An{constructor(e=[],t=ts,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},In=class extends An{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends An{constructor(e,t,n=mi,s,r,a,o=Vt,l=Vt,c,h=Di,u=1){if(h!==Di&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends Qi{constructor(e,t=mi,n=ts,s,r,a=Vt,o=Vt,l,c=Di){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wa=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cn=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function p(y,g,m,M,C,A,N,w,x,S,F){let D=A/x,_=N/S,b=A/2,v=N/2,P=w/2,I=x+1,B=S+1,U=0,X=0,Y=new H;for(let K=0;K<B;K++){let ue=K*_-v;for(let Re=0;Re<I;Re++){let $e=Re*D-b;Y[y]=$e*M,Y[g]=ue*C,Y[m]=P,c.push(Y.x,Y.y,Y.z),Y[y]=0,Y[g]=0,Y[m]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Re/x),u.push(1-K/S),U+=1}}for(let K=0;K<S;K++)for(let ue=0;ue<x;ue++){let Re=d+ue+I*K,$e=d+ue+I*(K+1),ie=d+(ue+1)+I*(K+1),Se=d+(ue+1)+I*K;l.push(Re,$e,Se),l.push($e,ie,Se),X+=6}o.addGroup(f,X,F),f+=X,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hn=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=n/2,m=0;M(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function M(){let A=new H,N=new H,w=0,x=(t-e)/n;for(let S=0;S<=r;S++){let F=[],D=S/r,_=D*(t-e)+e;for(let b=0;b<=s;b++){let v=b/s,P=v*l+o,I=Math.sin(P),B=Math.cos(P);N.x=_*I,N.y=-D*n+g,N.z=_*B,u.push(N.x,N.y,N.z),A.set(I,x,B).normalize(),d.push(A.x,A.y,A.z),f.push(v,1-D),F.push(p++)}y.push(F)}for(let S=0;S<s;S++)for(let F=0;F<r;F++){let D=y[F][S],_=y[F+1][S],b=y[F+1][S+1],v=y[F][S+1];(e>0||F!==0)&&(h.push(D,_,v),w+=3),(t>0||F!==r-1)&&(h.push(_,b,v),w+=3)}c.addGroup(m,w,0),m+=w}function C(A){let N=p,w=new le,x=new H,S=0,F=A===!0?e:t,D=A===!0?1:-1;for(let b=1;b<=s;b++)u.push(0,g*D,0),d.push(0,D,0),f.push(.5,.5),p++;let _=p;for(let b=0;b<=s;b++){let P=b/s*l+o,I=Math.cos(P),B=Math.sin(P);x.x=F*B,x.y=g*D,x.z=F*I,u.push(x.x,x.y,x.z),d.push(0,D,0),w.x=I*.5+.5,w.y=B*.5*D+.5,f.push(w.x,w.y),p++}for(let b=0;b<s;b++){let v=N+b,P=_+b;A===!0?h.push(P,P+1,v):h.push(P+1,P,v),S+=3}c.addGroup(m,S,A===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fs=class i extends hn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new wt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends Ir{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ld=new H,cd=new H,Sh=new su,bh=new su,Th=new su,ps=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(cd.subVectors(s[0],s[1]).add(s[0]),c=cd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Sh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,g),bh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,g),Th.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),bh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Th.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Sh.calc(l),bh.calc(l),Th.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Yp(i,e){let t=1-i;return t*t*e}function Zp(i,e){return 2*(1-i)*i*e}function $p(i,e){return i*i*e}function ua(i,e,t,n){return Yp(i,e)+Zp(i,t)+$p(i,n)}function Jp(i,e){let t=1-i;return t*t*t*e}function jp(i,e){let t=1-i;return 3*t*t*i*e}function Kp(i,e){return 3*(1-i)*i*i*e}function Qp(i,e){return i*i*i*e}function da(i,e,t,n,s){return Jp(i,e)+jp(i,t)+Kp(i,n)+Qp(i,s)}var Ra=class extends Gn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(e,s.x,r.x,a.x,o.x),da(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends Gn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(e,s.x,r.x,a.x,o.x),da(e,s.y,r.y,a.y,o.y),da(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends Gn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Gn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Gn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ua(e,s.x,r.x,a.x),ua(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Gn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ua(e,s.x,r.x,a.x),ua(e,s.y,r.y,a.y),ua(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jn=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(hd(o,l.x,c.x,h.x,u.x),hd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},yl=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:ps,CubicBezierCurve:Ra,CubicBezierCurve3:_l,EllipseCurve:Ir,LineCurve:Ca,LineCurve3:vl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Ia,SplineCurve:Jn}),Ml=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new yl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},La=class extends Ml{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pa(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ra(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jn(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ir(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lr=class extends La{constructor(e){super(e),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new La().fromJSON(s))}return this}};function e0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=r0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Da(r,a,t,o,l,c,0),a}function lf(i,e,t,n,s){let r;if(s===g0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ud(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ud(a/n|0,i[a],i[a+1],r);return r&&Dr(r,r.next)&&(Ua(r),r=r.next),r}function zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Dr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&h0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?n0(i,n,s,r):t0(i)){e.push(l.i,i.i,c.i),Ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=i0(zs(i),e),Da(i,e,t,n,s,r,2)):a===2&&s0(i,e,t,n,s,r):Da(zs(i),e,t,n,s,r,1);break}}}function t0(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ha(s,o,r,l,a,c,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),y=Math.max(o,l,c),g=Math.max(h,u,d),m=Ih(f,p,e,t,n),M=Ih(y,g,e,t,n),C=i.prevZ,A=i.nextZ;for(;C&&C.z>=m&&A&&A.z<=M;){if(C.x>=f&&C.x<=y&&C.y>=p&&C.y<=g&&C!==s&&C!==a&&ha(o,h,l,u,c,d,C.x,C.y)&&Gt(C.prev,C,C.next)>=0||(C=C.prevZ,A.x>=f&&A.x<=y&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&ha(o,h,l,u,c,d,A.x,A.y)&&Gt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;C&&C.z>=m;){if(C.x>=f&&C.x<=y&&C.y>=p&&C.y<=g&&C!==s&&C!==a&&ha(o,h,l,u,c,d,C.x,C.y)&&Gt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;A&&A.z<=M;){if(A.x>=f&&A.x<=y&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&ha(o,h,l,u,c,d,A.x,A.y)&&Gt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function i0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Dr(n,s)&&hf(n,t,t.next,s)&&Na(n,s)&&Na(s,n)&&(e.push(n.i,t.i,s.i),Ua(t),Ua(t.next),t=i=s),t=t.next}while(t!==i);return zs(t)}function s0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f0(a,o)){let l=uf(a,o);a=zs(a,a.next),l=zs(l,l.next),Da(a,e,t,n,s,r,0),Da(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function r0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=lf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(d0(c))}s.sort(a0);for(let r=0;r<s.length;r++)t=o0(s[r],t);return t}function a0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function o0(i,e){let t=l0(i,e);if(!t)return e;let n=uf(t,i);return zs(n,n.next),zs(t,t.next)}function l0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Dr(i,t))return t;do{if(Dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Na(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&c0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function c0(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function h0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ih(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,u0(s)}function u0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ih(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function d0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ha(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&cf(i,e,t,n,s,r,a,o)}function f0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!p0(i,e)&&(Na(i,e)&&Na(e,i)&&m0(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Dr(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Dr(i,e){return i.x===e.x&&i.y===e.y}function hf(i,e,t,n){let s=$o(Gt(i,e,t)),r=$o(Gt(i,e,n)),a=$o(Gt(t,n,i)),o=$o(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Zo(i,t,e)||r===0&&Zo(i,n,e)||a===0&&Zo(t,i,n)||o===0&&Zo(t,e,n))}function Zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $o(i){return i>0?1:i<0?-1:0}function p0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Na(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function m0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uf(i,e){let t=Lh(i.i,i.x,i.y),n=Lh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ud(i,e,t,n){let s=Lh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dh=class{static triangulate(e,t,n=2){return e0(e,t,n)}},Us=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];dd(e),fd(n,e);let a=e.length;t.forEach(dd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,fd(n,t[l]);let o=Dh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function dd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fa=class i extends Ut{constructor(e=new Lr([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:x0,C,A=!1,N,w,x,S;if(m){C=m.getSpacedPoints(h),A=!0,d=!1;let oe=m.isCatmullRomCurve3?m.closed:!1;N=m.computeFrenetFrames(h,oe),w=new H,x=new H,S=new H}d||(g=0,f=0,p=0,y=0);let F=o.extractPoints(c),D=F.shape,_=F.holes;!Us.isClockWise(D)&&(D=D.reverse());for(let oe=0,ve=_.length;oe<ve;oe++){let fe=_[oe];Us.isClockWise(fe)&&(_[oe]=fe.reverse())}function v(oe){let fe=10000000000000001e-36,Ne=oe[0];for(let xe=1;xe<=oe.length;xe++){let at=xe%oe.length,Ve=oe[at],nt=Ve.x-Ne.x,ft=Ve.y-Ne.y,yt=nt*nt+ft*ft,W=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Ne.x),Math.abs(Ne.y)),pe=fe*W*W;if(yt<=pe){oe.splice(at,1),xe--;continue}Ne=Ve}}v(D),_.forEach(v);let P=_.length,I=D;for(let oe=0;oe<P;oe++){let ve=_[oe];D=D.concat(ve)}function B(oe,ve,fe){return ve||je("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ve,fe)}let U=D.length;function X(oe,ve,fe){let Ne,xe,at,Ve=oe.x-ve.x,nt=oe.y-ve.y,ft=fe.x-oe.x,yt=fe.y-oe.y,W=Ve*Ve+nt*nt,pe=Ve*yt-nt*ft;if(Math.abs(pe)>Number.EPSILON){let dt=Math.sqrt(W),et=Math.sqrt(ft*ft+yt*yt),k=ve.x-nt/dt,_t=ve.y+Ve/dt,Ge=fe.x-yt/et,Ze=fe.y+ft/et,L=((Ge-k)*yt-(Ze-_t)*ft)/(Ve*yt-nt*ft);Ne=k+Ve*L-oe.x,xe=_t+nt*L-oe.y;let T=Ne*Ne+xe*xe;if(T<=2)return new le(Ne,xe);at=Math.sqrt(T/2)}else{let dt=!1;Ve>Number.EPSILON?ft>Number.EPSILON&&(dt=!0):Ve<-Number.EPSILON?ft<-Number.EPSILON&&(dt=!0):Math.sign(nt)===Math.sign(yt)&&(dt=!0),dt?(Ne=-nt,xe=Ve,at=Math.sqrt(W)):(Ne=Ve,xe=nt,at=Math.sqrt(W/2))}return new le(Ne/at,xe/at)}let Y=[];for(let oe=0,ve=I.length,fe=ve-1,Ne=oe+1;oe<ve;oe++,fe++,Ne++)fe===ve&&(fe=0),Ne===ve&&(Ne=0),Y[oe]=X(I[oe],I[fe],I[Ne]);let K=[],ue,Re=Y.concat();for(let oe=0,ve=P;oe<ve;oe++){let fe=_[oe];ue=[];for(let Ne=0,xe=fe.length,at=xe-1,Ve=Ne+1;Ne<xe;Ne++,at++,Ve++)at===xe&&(at=0),Ve===xe&&(Ve=0),ue[Ne]=X(fe[Ne],fe[at],fe[Ve]);K.push(ue),Re=Re.concat(ue)}let $e;if(g===0)$e=Us.triangulateShape(I,_);else{let oe=[],ve=[];for(let fe=0;fe<g;fe++){let Ne=fe/g,xe=f*Math.cos(Ne*Math.PI/2),at=p*Math.sin(Ne*Math.PI/2)+y;for(let Ve=0,nt=I.length;Ve<nt;Ve++){let ft=B(I[Ve],Y[Ve],at);Le(ft.x,ft.y,-xe),Ne===0&&oe.push(ft)}for(let Ve=0,nt=P;Ve<nt;Ve++){let ft=_[Ve];ue=K[Ve];let yt=[];for(let W=0,pe=ft.length;W<pe;W++){let dt=B(ft[W],ue[W],at);Le(dt.x,dt.y,-xe),Ne===0&&yt.push(dt)}Ne===0&&ve.push(yt)}}$e=Us.triangulateShape(oe,ve)}let ie=$e.length,Se=p+y;for(let oe=0;oe<U;oe++){let ve=d?B(D[oe],Re[oe],Se):D[oe];A?(x.copy(N.normals[0]).multiplyScalar(ve.x),w.copy(N.binormals[0]).multiplyScalar(ve.y),S.copy(C[0]).add(x).add(w),Le(S.x,S.y,S.z)):Le(ve.x,ve.y,0)}for(let oe=1;oe<=h;oe++)for(let ve=0;ve<U;ve++){let fe=d?B(D[ve],Re[ve],Se):D[ve];A?(x.copy(N.normals[oe]).multiplyScalar(fe.x),w.copy(N.binormals[oe]).multiplyScalar(fe.y),S.copy(C[oe]).add(x).add(w),Le(S.x,S.y,S.z)):Le(fe.x,fe.y,u/h*oe)}for(let oe=g-1;oe>=0;oe--){let ve=oe/g,fe=f*Math.cos(ve*Math.PI/2),Ne=p*Math.sin(ve*Math.PI/2)+y;for(let xe=0,at=I.length;xe<at;xe++){let Ve=B(I[xe],Y[xe],Ne);Le(Ve.x,Ve.y,u+fe)}for(let xe=0,at=_.length;xe<at;xe++){let Ve=_[xe];ue=K[xe];for(let nt=0,ft=Ve.length;nt<ft;nt++){let yt=B(Ve[nt],ue[nt],Ne);A?Le(yt.x,yt.y+C[h-1].y,C[h-1].x+fe):Le(yt.x,yt.y,u+fe)}}}De(),Ye();function De(){let oe=s.length/3;if(d){let ve=0,fe=U*ve;for(let Ne=0;Ne<ie;Ne++){let xe=$e[Ne];vt(xe[2]+fe,xe[1]+fe,xe[0]+fe)}ve=h+g*2,fe=U*ve;for(let Ne=0;Ne<ie;Ne++){let xe=$e[Ne];vt(xe[0]+fe,xe[1]+fe,xe[2]+fe)}}else{for(let ve=0;ve<ie;ve++){let fe=$e[ve];vt(fe[2],fe[1],fe[0])}for(let ve=0;ve<ie;ve++){let fe=$e[ve];vt(fe[0]+U*h,fe[1]+U*h,fe[2]+U*h)}}n.addGroup(oe,s.length/3-oe,0)}function Ye(){let oe=s.length/3,ve=0;we(I,ve),ve+=I.length;for(let fe=0,Ne=_.length;fe<Ne;fe++){let xe=_[fe];we(xe,ve),ve+=xe.length}n.addGroup(oe,s.length/3-oe,1)}function we(oe,ve){let fe=oe.length;for(;--fe>=0;){let Ne=fe,xe=fe-1;xe<0&&(xe=oe.length-1);for(let at=0,Ve=h+g*2;at<Ve;at++){let nt=U*at,ft=U*(at+1),yt=ve+Ne+nt,W=ve+xe+nt,pe=ve+xe+ft,dt=ve+Ne+ft;qe(yt,W,pe,dt)}}}function Le(oe,ve,fe){l.push(oe),l.push(ve),l.push(fe)}function vt(oe,ve,fe){Qe(oe),Qe(ve),Qe(fe);let Ne=s.length/3,xe=M.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);tt(xe[0]),tt(xe[1]),tt(xe[2])}function qe(oe,ve,fe,Ne){Qe(oe),Qe(ve),Qe(Ne),Qe(ve),Qe(fe),Qe(Ne);let xe=s.length/3,at=M.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);tt(at[0]),tt(at[1]),tt(at[3]),tt(at[1]),tt(at[2]),tt(at[3])}function Qe(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function tt(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yl[s.type]().fromJSON(s)),new i(n,e.options)}},x0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],y=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-p),new le(y,1-m)]:[new le(o,1-l),new le(h,1-u),new le(f,1-p),new le(g,1-m)]}};function _0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jn=class i extends Ut{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=mt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new H,d=new le,f=new H,p=new H,y=new H,g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let M=0;M<=t;M++){let C=n+M*h*s,A=Math.sin(C),N=Math.cos(C);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*A,u.y=e[w].y,u.z=e[w].x*N,a.push(u.x,u.y,u.z),d.x=M/t,d.y=w/(e.length-1),o.push(d.x,d.y);let x=l[3*w+0]*A,S=l[3*w+1],F=l[3*w+0]*N;c.push(x,S,F)}}for(let M=0;M<t;M++)for(let C=0;C<e.length-1;C++){let A=C+M*e.length,N=A,w=A+e.length,x=A+e.length+1,S=A+1;r.push(N,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var mn=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let M=m*d-a;for(let C=0;C<c;C++){let A=C*u-r;p.push(A,-M,0),y.push(0,0,1),g.push(C/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let C=M+c*m,A=M+c*(m+1),N=M+1+c*(m+1),w=M+1+c*m;f.push(C,A,w),f.push(A,N,w)}this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Oa=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new H,p=new le;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let M=m+g,C=M,A=M+n+1,N=M+n+2,w=M+1;o.push(C,A,w),o.push(A,N,w)}}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Hn=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,d=new H,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let M=[],C=m/n,A=a+C*o,N=e*Math.cos(A),w=Math.sqrt(e*e-N*N),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let F=S/t,D=s+F*r;u.x=-w*Math.cos(D),u.y=N,u.z=w*Math.sin(D),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(F+x,1-C),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let C=h[m][M+1],A=h[m][M],N=h[m+1][M],w=h[m+1][M+1];(m!==0||a>0)&&f.push(C,A,w),(m!==n-1||l<Math.PI)&&f.push(A,N,w)}this.setIndex(f),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new H,f=new H,p=new H;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,C=(s+1)*(y-1)+g,A=(s+1)*y+g;l.push(m,M,A),l.push(M,C,A)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Bs=class i extends Ut{constructor(e=new Ia(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,l=new H,c=new le,h=new H,u=[],d=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(f,2));function y(){for(let C=0;C<t;C++)g(C);g(r===!1?t:0),M(),m()}function g(C){h=e.getPointAt(C/t,h);let A=a.normals[C],N=a.binormals[C];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),F=-Math.cos(x);l.x=F*A.x+S*N.x,l.y=F*A.y+S*N.y,l.z=F*A.z+S*N.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let C=1;C<=t;C++)for(let A=1;A<=s;A++){let N=(s+1)*(C-1)+(A-1),w=(s+1)*C+(A-1),x=(s+1)*C+A,S=(s+1)*(C-1)+A;p.push(N,w,S),p.push(w,x,S)}}function M(){for(let C=0;C<=t;C++)for(let A=0;A<=s;A++)c.x=C/t,c.y=A/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new yl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pd(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function v0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var xi={clone:Xs,merge:gn},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nr=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sl=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},za=class extends fi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rh:r=e,o=2*t-n;break;case Ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:a=e,l=2*n-t;break;case Ch:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,M=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,C=(-1-f)*g+(1.5+f)*y+.5*p,A=f*g-f*y;for(let N=0;N!==o;++N)r[N]=m*a[h+N]+M*a[c+N]+C*a[l+N]+A*a[u+N];return r}},El=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Al=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends ms{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*d+p*2,M=u[m],C=u[m+1],A=e*d+p*2,N=h[A],w=h[A+1],x=b0(n,t,M,N,s);r[p]=df(x,y,C,w,g)}return r}};function df(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function S0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function b0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=df(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=S0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Jo(e.settings)&&(n.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case cl:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case Ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Jo(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Jo(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ap(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=cl;var gs=class extends Vn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=fa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="number";var Pl=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ba=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Vn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=fa;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new Ll,Dl=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ka=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eh=new wt,xd=new H,_d=new H,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new H,Ko=new kn,Pi=new H,Ha=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,Ko,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Ko,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(jo,Ko,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Ko,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new H,vd=new le,yd=new le,fn=class extends Ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(Kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,vd,yd),t.subVectors(yd,vd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Nh=class extends Ga{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},pi=class extends Ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ks=class extends Ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends Ga{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Va=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gr=-90,xr=1,Fr=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(gr,xr,e,t);s.layers=this.layers,this.add(s);let r=new fn(gr,xr,e,t);r.layers=this.layers,this.add(r);let a=new fn(gr,xr,e,t);a.layers=this.layers,this.add(a);let o=new fn(gr,xr,e,t);o.layers=this.layers,this.add(o);let l=new fn(gr,xr,e,t);l.layers=this.layers,this.add(l);let c=new fn(gr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Nl=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Wa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=T0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function T0(){this._document.hidden===!1&&this.reset()}var au="\\[\\]\\.:\\/",E0=new RegExp("["+au+"]","g"),ou="[^"+au+"]",A0="[^"+au.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",ou),R0=/(WCOD+)?/.source.replace("WCOD",A0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),I0=new RegExp("^"+w0+R0+C0+P0+"$"),L0=["material","materials","bones","map"],Qo=["__proto__","constructor","prototype"],Fh=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let t=I0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qo.includes(n)||Qo.includes(t.objectIndex)||Qo.includes(s)||Qo.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Fh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t1=new Float32Array(1);var Oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function lu(i,e,t,n){let s=D0(n);switch(t){case Jh:return i*e;case Kh:return i*e/s.components*s.byteLength;case Bl:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case jh:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case Gl:return i*e*4/s.components*s.byteLength;case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Hl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case Xl:case Yl:case $l:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case io:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dc:case fc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case so:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D0(i){switch(i){case Ln:case Xh:return{byteLength:1,components:1};case Br:case Yh:case $t:return{byteLength:2,components:1};case Ol:case zl:return{byteLength:2,components:4};case mi:case Fl:case Dn:return{byteLength:4,components:1};case Zh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function k0(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let y=d[f],g=d[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lm=`#ifdef USE_ANISOTROPY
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,zm=`uniform sampler2D dfgLUT;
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
}`,Bm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform float backgroundBlurriness;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,lx=`#define PHONG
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
}`,cx=`#define PHONG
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
}`,hx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,fx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:G0,alphahash_pars_fragment:H0,alphamap_fragment:V0,alphamap_pars_fragment:W0,alphatest_fragment:q0,alphatest_pars_fragment:X0,aomap_fragment:Y0,aomap_pars_fragment:Z0,batching_pars_vertex:$0,batching_vertex:J0,begin_vertex:j0,beginnormal_vertex:K0,bsdfs:Q0,iridescence_fragment:em,bumpmap_pars_fragment:tm,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:dm,displacementmap_vertex:fm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:_m,envmap_common_pars_fragment:vm,envmap_pars_fragment:ym,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Lm,envmap_vertex:Sm,fog_vertex:bm,fog_pars_vertex:Tm,fog_fragment:Em,fog_pars_fragment:Am,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Im,lights_toon_fragment:Dm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:zm,lights_fragment_begin:Bm,lights_fragment_maps:km,lights_fragment_end:Gm,lightprobes_pars_fragment:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Xm,map_fragment:Ym,map_pars_fragment:Zm,map_particle_fragment:$m,map_particle_pars_fragment:Jm,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Km,morphinstance_vertex:Qm,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:ag,normal_pars_vertex:og,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:_g,dithering_pars_fragment:vg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:bg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Eg,skinbase_vertex:Ag,skinning_pars_vertex:wg,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ng,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:zg,worldpos_vertex:Bg,background_vert:kg,background_frag:Gg,backgroundCube_vert:Hg,backgroundCube_frag:Vg,cube_vert:Wg,cube_frag:qg,depth_vert:Xg,depth_frag:Yg,distance_vert:Zg,distance_frag:$g,equirect_vert:Jg,equirect_frag:jg,linedashed_vert:Kg,linedashed_frag:Qg,meshbasic_vert:ex,meshbasic_frag:tx,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ax,meshnormal_frag:ox,meshphong_vert:lx,meshphong_frag:cx,meshphysical_vert:hx,meshphysical_frag:ux,meshtoon_vert:dx,meshtoon_frag:fx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:_x,sprite_frag:vx},lo=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:es});r.uniforms.tEquirect.value=t;let a=new ut(s,r),o=t.minFilter;return t.minFilter===Ws&&(t.minFilter=En),new Fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new ut(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bc(i,e,t){return new lo(i,{minFilter:Ws,generateMipmaps:e,type:$t,colorSpace:pa,depthBuffer:t})}function Gr(i,e,t){return new Ft({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:wn,blending:es,depthTest:!1,depthWrite:!1})}function pf(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(i){return Gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yx=256,gf=256,Mx=512,uu=class{constructor(e){this._cubeMapGenerator=new Sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_c(6/r),16),yx),o=Math.min(2*a,gf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bc(a,!1,!1),n.texture.minFilter=En);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ts||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_c(s),gf),Mx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sx(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},zi={basic:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:gn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:gn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:gn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:gn([Pe.points,Pe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:gn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:gn([Pe.common,Pe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:gn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:gn([Pe.sprite,Pe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:gn([Pe.common,Pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:gn([Pe.lights,Pe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};zi.physical={uniforms:gn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var yc={r:0,b:0,g:0},bx=new wt,Ff=new lt;Ff.set(-1,0,0,0,1,0,0,0,1);function Tx(i,e,t,n,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(N){let w=N.isScene===!0?N.background:null;if(w&&w.isTexture){let x=w.mapping;(x===ts||x===vs||x===ja||x===Ka)&&N.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(N):w=e.get(w)}return w}function g(N){let w=N.background,x=f.get(N);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(N,x));let S=N.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new uu(i)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(N){let w=!1,x=y(N);x===null?C(a,o):x&&x.isColor&&(C(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(N,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new ut(new cn(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Xs(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=xt.getTransfer(x.colorSpace)!==Et,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),N.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ut(new mn(2,2),new Ft({name:"BackgroundMaterial",uniforms:Xs(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=xt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null))}function C(N,w){N.getRGB(yc,ru(i)),t.buffers.color.setClear(yc.r,yc.g,yc.b,w,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(N,w=1){a.set(N),o=w,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(N){o=N,C(a,o)},render:m,addToRenderList:M,dispose:A}}function Ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,b,v,P,I){let B=!1,U=u(_,P,v,b);r!==U&&(r=U,c(r.object)),B=f(_,P,v,I),B&&p(_,P,v,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,A(_,b,v,P),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,b,v,P){let I=P.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let U=_.isInstancedMesh===!0?_.id:0,X=B[U];X===void 0&&(X={},B[U]=X);let Y=X[v.id];Y===void 0&&(Y={},X[v.id]=Y);let K=Y[I];return K===void 0&&(K=d(l()),Y[I]=K),K}function d(_){let b=[],v=[],P=[];for(let I=0;I<t;I++)b[I]=0,v[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:v,attributeDivisors:P,object:_,attributes:{},index:null}}function f(_,b,v,P){let I=r.attributes,B=b.attributes,U=0,X=v.getAttributes();for(let Y in X)if(X[Y].location>=0){let ue=I[Y],Re=B[Y];if(Re===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Re=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Re=_.instanceColor)),ue===void 0||ue.attribute!==Re||Re&&ue.data!==Re.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function p(_,b,v,P){let I={},B=b.attributes,U=0,X=v.getAttributes();for(let Y in X)if(X[Y].location>=0){let ue=B[Y];ue===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor));let Re={};Re.attribute=ue,ue&&ue.data&&(Re.data=ue.data),I[Y]=Re,U++}r.attributes=I,r.attributesNum=U,r.index=P}function y(){let _=r.newAttributes;for(let b=0,v=_.length;b<v;b++)_[b]=0}function g(_){m(_,0)}function m(_,b){let v=r.newAttributes,P=r.enabledAttributes,I=r.attributeDivisors;v[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),I[_]!==b&&(i.vertexAttribDivisor(_,b),I[_]=b)}function M(){let _=r.newAttributes,b=r.enabledAttributes;for(let v=0,P=b.length;v<P;v++)b[v]!==_[v]&&(i.disableVertexAttribArray(v),b[v]=0)}function C(_,b,v,P,I,B,U){U===!0?i.vertexAttribIPointer(_,b,v,I,B):i.vertexAttribPointer(_,b,v,P,I,B)}function A(_,b,v,P){y();let I=P.attributes,B=v.getAttributes(),U=b.defaultAttributeValues;for(let X in B){let Y=B[X];if(Y.location>=0){let K=I[X];if(K===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),K!==void 0){let ue=K.normalized,Re=K.itemSize,$e=e.get(K);if($e===void 0)continue;let ie=$e.buffer,Se=$e.type,De=$e.bytesPerElement,Ye=Se===i.INT||Se===i.UNSIGNED_INT||K.gpuType===Fl;if(K.isInterleavedBufferAttribute){let we=K.data,Le=we.isInterleavedBuffer===!0?we.stride:we.itemSize,vt=K.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let qe=0;qe<Y.locationSize;qe++)m(Y.location+qe,we.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let qe=0;qe<Y.locationSize;qe++)g(Y.location+qe);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let qe=0;qe<Y.locationSize;qe++)C(Y.location+qe,Re/Y.locationSize,Se,ue,Le*De,(vt+Re/Y.locationSize*qe)*De,Ye)}else{if(K.isInstancedBufferAttribute){for(let we=0;we<Y.locationSize;we++)m(Y.location+we,K.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let we=0;we<Y.locationSize;we++)g(Y.location+we);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let we=0;we<Y.locationSize;we++)C(Y.location+we,Re/Y.locationSize,Se,ue,Re*De,Re/Y.locationSize*we*De,Ye)}}else if(U!==void 0){let ue=U[X];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Y.location,ue);break;case 3:i.vertexAttrib3fv(Y.location,ue);break;case 4:i.vertexAttrib4fv(Y.location,ue);break;default:i.vertexAttrib1fv(Y.location,ue)}}}}M()}function N(){F();for(let _ in n){let b=n[_];for(let v in b){let P=b[v];for(let I in P){let B=P[I];for(let U in B)h(B[U].object),delete B[U];delete P[I]}}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let b=n[_.id];for(let v in b){let P=b[v];for(let I in P){let B=P[I];for(let U in B)h(B[U].object),delete B[U];delete P[I]}}delete n[_.id]}function x(_){for(let b in n){let v=n[b];for(let P in v){let I=v[P];if(I[_.id]===void 0)continue;let B=I[_.id];for(let U in B)h(B[U].object),delete B[U];delete I[_.id]}}}function S(_){for(let b in n){let v=n[b],P=_.isInstancedMesh===!0?_.id:0,I=v[P];if(I!==void 0){for(let B in I){let U=I[B];for(let X in U)h(U[X].object),delete U[X];delete I[B]}delete v[P],Object.keys(v).length===0&&delete n[b]}}}function F(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:D,dispose:N,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Ax(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==gi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==Dn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:A,maxSamples:N,samples:w}}function Rx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Bn,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,C=M*4,A=m.clippingState||null;l.value=A,A=h(p,d,C,f);for(let N=0;N!==C;++N)A[N]=t[N];m.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,A=f;C!==y;++C,A+=4)a.copy(u[C]).applyMatrix4(M,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var xf=256,Cx=3,Px=20,Of=256,zf=16,Ix=3,Lx=new H,Dx=new We,Tc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Lx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Dx));let g=new Fr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xf,_c(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===vs?this._setSize(e.image.length===0?xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bc(e,!1,!1),n=Math.log2(e)-Cx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nx(),this._integrationMaterial=Ux());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ix)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Nx(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Of}u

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
	`)}function Ux(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function Fx(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Px}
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
	`)}function Ox(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ja||f===Ka)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new lo(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ja||f===Ka,y=f===ts||f===vs;if(p||y){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Tc(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return p&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Tc(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===ja?d.mapping=ts:f===Ka&&(d.mapping=vs),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function zx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Li("WebGLRenderer: "+n+" extension not supported."),s}}}function Bx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function u(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,C=g.count>=65535?Rr:wr,A=new C(Math.ceil(M/3)*6,1),N=A.array;if(y!==null){let x=y.array;m=y.version;for(let S=0,F=0;S<M;S+=3){let D=x[S+0],_=x[S+1],b=x[S+2];N[F++]=D,N[F++]=_,N[F++]=_,N[F++]=b,N[F++]=b,N[F++]=D}}else{m=g.version;for(let x=0,S=0;x<M;x+=3){let F=x+0,D=x+1,_=x+2;N[S++]=F,N[S++]=D,N[S++]=D,N[S++]=_,N[S++]=_,N[S++]=F}}A.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,A)}function d(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function kx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,e,t){let n=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),y===!0&&(C=3);let A=o.attributes.position.count*C,N=1;A>e.maxTextureSize&&(N=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let w=new Float32Array(A*N*4*u),x=new _a(w,A,N,u);x.type=Dn,x.needsUpdate=!0;let S=C*4;for(let D=0;D<u;D++){let _=g[D],b=m[D],v=M[D],P=A*N*4*D;for(let I=0;I<_.count;I++){let B=I*S;f===!0&&(s.fromBufferAttribute(_,I),w[P+B+0]=s.x,w[P+B+1]=s.y,w[P+B+2]=s.z,w[P+B+3]=0),p===!0&&(s.fromBufferAttribute(b,I),w[P+B+4]=s.x,w[P+B+5]=s.y,w[P+B+6]=s.z,w[P+B+7]=0),y===!0&&(s.fromBufferAttribute(v,I),w[P+B+8]=s.x,w[P+B+9]=s.y,w[P+B+10]=s.z,w[P+B+11]=v.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new le(A,N)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Wx={[qa]:"LINEAR_TONE_MAPPING",[Xa]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[Vs]:"ACES_FILMIC_TONE_MAPPING",[$a]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};function qx(i,e,t,n,s,r){let a=new Wt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ut;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new Nr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ut(h,u),f=new ks(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,M=null,C=[],A=!1,N=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<C.length;S++){let F=C[S];F.setSize&&F.setSize(w,x)}},this.setEffects=function(w){C=w,A=C.length>0&&C[0].isRenderPass===!0;let x=a.width,S=a.height;C.length>0&&o===null&&(o=new Wt(x,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}),l=new Wt(x,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&C.some(D=>D.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new Qi(x,S),r===!0&&(c.format=Fi,c.type=qs)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let D=0;D<C.length;D++){let _=C[D];_.setSize&&_.setSize(x,S),F&&_.needsDepthTexture===!0&&_.setDepthTexture&&_.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===Ui&&C.length===0)return!1;if(M=x,x!==null){let S=x.width,F=x.height;(a.width!==S||a.height!==F)&&this.setSize(S,F)}return A===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ui,!0},this.hasRenderPass=function(){return A},this.end=function(w){w.toneMapping=m,g=!0;let x=performance.now(),S=(x-N)/1e3;N=x;let F=a,D=o;for(let _=0;_<C.length;_++){let b=C[_];b.enabled!==!1&&(b.render(w,D,F,S),b.needsSwap!==!1&&(F=D,D=D===o?l:o))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,u.defines={},xt.getTransfer(p)===Et&&(u.defines.SRGB_TRANSFER="");let _=Wx[y];_&&(u.defines[_]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(M),w.render(d,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bf=new An,kf=new Qi(1,1),Gf=new Aa(1),Hf=new _a,Vf=new fl,Wf=new Ea,_f=[],vf=[],yf=new Float32Array(16),Mf=new Float32Array(9),Sf=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Sf.set(n),i.uniformMatrix2fv(this.addr,!1,Sf),rn(t,n)}}function jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),rn(t,n)}}function Kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),rn(t,n)}}function Qx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function i_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function wc(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wc(kf):r=Bf,t.setTexture2D(e||r,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vf,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wc(Gf):r=Wf,t.setTextureCube(e||r,s)}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hf,s)}function u_(i){switch(i){case 5126:return Xx;case 35664:return Yx;case 35665:return Zx;case 35666:return $x;case 35674:return Jx;case 35675:return jx;case 35676:return Kx;case 5124:case 35670:return Qx;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function d_(i,e){i.uniform1fv(this.addr,e)}function f_(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function p_(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function m_(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function g_(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x_(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function __(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v_(i,e){i.uniform1iv(this.addr,e)}function y_(i,e){i.uniform2iv(this.addr,e)}function M_(i,e){i.uniform3iv(this.addr,e)}function S_(i,e){i.uniform4iv(this.addr,e)}function b_(i,e){i.uniform1uiv(this.addr,e)}function T_(i,e){i.uniform2uiv(this.addr,e)}function E_(i,e){i.uniform3uiv(this.addr,e)}function A_(i,e){i.uniform4uiv(this.addr,e)}function w_(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wc(kf):a=Bf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function R_(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vf,r[a])}function C_(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wc(Gf):a=Wf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function P_(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hf,r[a])}function I_(i){switch(i){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return b_;case 36294:return T_;case 36295:return E_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function bf(i,e){i.seq.push(e),i.map[e.id]=e}function L_(i,e,t){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bf(t,c===void 0?new du(o,i,e):new fu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new pu(o),bf(t,u)),t=u}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);L_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var D_=37297,N_=0;function U_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ef=new lt;function F_(i){xt._getMatrix(Ef,xt.workingColorSpace,i);let e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case ma:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Af(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U_(i.getShaderSource(e),o)}else return r}function O_(i,e){let t=F_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z_={[qa]:"Linear",[Xa]:"Reinhard",[Ya]:"Cineon",[Vs]:"ACESFilmic",[$a]:"AgX",[Ja]:"Neutral",[Za]:"Custom"};function B_(i,e){let t=z_[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new H;function k_(){xt.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function H_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function oo(i){return i!==""}function wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(W_,q_)}function q_(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mu(t)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(i){return i.replace(X_,Y_)}function Y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Z_={[Gs]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function $_(i){return Z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var J_={[vs]:"ENVMAP_MODE_REFRACTION"};function j_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":J_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K_={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function Q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K_[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j_(t),u=Q_(t),d=G_(t),f=H_(r),p=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(oo).join(`
`),g.length>0&&(g+=`
`)):(y=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),g=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,O_("linearToOutputTexel",t.outputColorSpace),k_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),a=mu(a),a=wf(a,t),a=Rf(a,t),o=mu(o),o=wf(o,t),o=Rf(o,t),a=Cf(a),o=Cf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+y+a,C=m+g+o,A=Tf(s,s.VERTEX_SHADER,M),N=Tf(s,s.FRAGMENT_SHADER,C);s.attachShader(p,A),s.attachShader(p,N),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(D){if(i.debug.checkShaderErrors){let _=s.getProgramInfoLog(p)||"",b=s.getShaderInfoLog(A)||"",v=s.getShaderInfoLog(N)||"",P=_.trim(),I=b.trim(),B=v.trim(),U=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,N);else{let Y=Af(s,A,"vertex"),K=Af(s,N,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+Y+`
`+K)}else P!==""?it("WebGLProgram: Program Info Log:",P):(I===""||B==="")&&(X=!1);X&&(D.diagnostics={runnable:U,programLog:P,vertexShader:{log:I,prefix:y},fragmentShader:{log:B,prefix:g}})}s.deleteShader(A),s.deleteShader(N),x=new kr(s,p),S=V_(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,D_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=N,this}var tv=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xu(e),t.set(e,n)),n}},xu=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function nv(i){return i===ys||i===io||i===so}function iv(i,e,t,n,s,r){let a=new va,o=new gu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,F,D,_,b){let v=D.fog,P=_.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||I,B),X=d[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&it("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ue=K!==void 0?K.length:0,Re=0;P.morphAttributes.position!==void 0&&(Re=1),P.morphAttributes.normal!==void 0&&(Re=2),P.morphAttributes.color!==void 0&&(Re=3);let $e,ie,Se,De;if(X){let Ee=zi[X];$e=Ee.vertexShader,ie=Ee.fragmentShader}else{$e=x.vertexShader,ie=x.fragmentShader;let Ee=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,Ee,st),Se=Ee.id,De=st.id}let Ye=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Le=_.isInstancedMesh===!0,vt=_.isBatchedMesh===!0,qe=!!x.map,Qe=!!x.matcap,tt=!!U,oe=tt&&U.isPMREMTexture===!0,ve=!!x.aoMap,fe=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,at=!!x.displacementMap,Ve=!!x.emissiveMap,nt=!!x.metalnessMap,ft=!!x.roughnessMap,yt=x.anisotropy>0,W=x.clearcoat>0,pe=x.diffuseRoughness>0,dt=x.dispersion>0,et=x.retroreflectivity>0,k=x.iridescence>0,_t=x.sheen>0,Ge=x.transmission>0,Ze=yt&&!!x.anisotropyMap,L=W&&!!x.clearcoatMap,T=W&&!!x.clearcoatNormalMap,q=W&&!!x.clearcoatRoughnessMap,ce=pe&&!!x.diffuseRoughnessMap,re=k&&!!x.iridescenceMap,de=k&&!!x.iridescenceThicknessMap,ye=_t&&!!x.sheenColorMap,Q=_t&&!!x.sheenRoughnessMap,te=!!x.specularMap,ge=!!x.specularColorMap,_e=!!x.specularIntensityMap,O=Ge&&!!x.transmissionMap,ne=Ge&&!!x.thicknessMap,he=!!x.gradientMap,me=!!x.alphaMap,Te=x.alphaTest>0,Ae=!!x.alphaHash,He=!!x.extensions,se=Ui;x.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(se=i.toneMapping);let ot=oe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Oe={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:$e,fragmentShader:ie,defines:x.defines,customVertexShaderID:Se,customFragmentShaderID:De,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:vt,batchingColor:vt&&_._colorsTexture!==null,instancing:Le,instancingColor:Le&&_.instanceColor!==null,instancingMorph:Le&&_.morphTexture!==null,outputColorSpace:Ye===null?i.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:Qe,envMap:tt,envMapMode:tt&&U.mapping,envMapPMREM:oe,envMapMaxLod:oe?ot.length-1:null,envMapSize:oe?ot[0].width:null,aoMap:ve,lightMap:fe,bumpMap:Ne,normalMap:xe,displacementMap:at,emissiveMap:Ve,normalMapObjectSpace:xe&&x.normalMapType===Xd,normalMapTangentSpace:xe&&x.normalMapType===ro,packedNormalMap:xe&&x.normalMapType===ro&&nv(x.normalMap.format),metalnessMap:nt,roughnessMap:ft,anisotropy:yt,anisotropyMap:Ze,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:pe,diffuseRoughnessMap:ce,dispersion:dt,retroreflection:et,iridescence:k,iridescenceMap:re,iridescenceThicknessMap:de,sheen:_t,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:te,specularColorMap:ge,specularIntensityMap:_e,transmission:Ge,transmissionMap:O,thicknessMap:ne,gradientMap:he,opaque:x.transparent===!1&&x.blending===zr&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Te,alphaHash:Ae,combine:x.combine,mapUv:qe&&f(x.map.channel),aoMapUv:ve&&f(x.aoMap.channel),lightMapUv:fe&&f(x.lightMap.channel),bumpMapUv:Ne&&f(x.bumpMap.channel),normalMapUv:xe&&f(x.normalMap.channel),displacementMapUv:at&&f(x.displacementMap.channel),emissiveMapUv:Ve&&f(x.emissiveMap.channel),metalnessMapUv:nt&&f(x.metalnessMap.channel),roughnessMapUv:ft&&f(x.roughnessMap.channel),anisotropyMapUv:Ze&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:_e&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:ne&&f(x.thicknessMap.channel),alphaMapUv:me&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xe||yt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!P.attributes.uv&&(qe||me),fog:!!v,useFog:x.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kt,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)S.push(F),S.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let S=d[x.type],F;if(S){let D=zi[S];F=xi.clone(D.uniforms)}else F=x.uniforms;return F}function C(x,S){let F=h.get(S);return F!==void 0?++F.usedTimes:(F=new ev(i,S,x,s),c.push(F),h.set(S,F)),F}function A(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function N(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:C,releaseProgram:A,releaseShaderCache:N,programs:c,dispose:w}}function sv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function If(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,g,m){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=g,M.group=m),e++,M}function l(d,f,p,y,g,m,M){M.reversedDepth===!0&&(g=-g);let C=o(d,f,p,y,g,m);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):t.push(C)}function c(d,f,p,y,g,m){let M=o(d,f,p,y,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||rv),n.length>1&&n.sort(f||If),s.length>1&&s.sort(f||If)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function av(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Lf,i.set(n,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new We};break;case"SpotLight":t={position:new H,direction:new H,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cv=0;function hv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uv(i){let e=new ov,t=lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new wt,a=new wt;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,g=0,m=0,M=0,C=0,A=0,N=0,w=0,x=0,S=0,F=0;c.sort(hv);for(let _=0,b=c.length;_<b;_++){let v=c[_],P=v.color,I=v.intensity,B=v.distance,U=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===ys?U=v.shadow.map.texture:U=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)h+=P.r*I,u+=P.g*I,d+=P.b*I;else if(v.isSunLight){let X=e.get(v);if(X.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let Y=v.shadow,K=t.get(v);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=U;let ue=Y.getViewportCount();for(let Re=0;Re<ue;Re++)n.sunShadowMatrix[y+Re]=Y.getMatrix(Re),n.sunShadowCascade[y+Re]=Y._cascadeData[Re];y+=ue,p++}n.sun[f]=X,f++}else if(v.isDirectionalLight){let X=e.get(v);if(X.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let Y=v.shadow,K=t.get(v);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=v.shadow.matrix,N++}n.directional[g]=X,g++}else if(v.isSpotLight){let X=e.get(v);X.position.setFromMatrixPosition(v.matrixWorld),X.color.copy(P).multiplyScalar(I),X.distance=B,X.coneCos=Math.cos(v.angle),X.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),X.decay=v.decay,n.spot[M]=X;let Y=v.shadow;if(v.map&&(n.spotLightMap[S]=v.map,S++,Y.updateMatrices(v),v.castShadow&&F++),n.spotLightMatrix[M]=Y.matrix,v.castShadow){let K=t.get(v);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=U,x++}M++}else if(v.isRectAreaLight){let X=e.get(v);X.color.copy(P).multiplyScalar(I),X.halfWidth.set(v.width*.5,0,0),X.halfHeight.set(0,v.height*.5,0),n.rectArea[C]=X,C++}else if(v.isPointLight){let X=e.get(v);if(X.color.copy(v.color).multiplyScalar(v.intensity),X.distance=v.distance,X.decay=v.decay,v.castShadow){let Y=v.shadow,K=t.get(v);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=v.shadow.matrix,w++}n.point[m]=X,m++}else if(v.isHemisphereLight){let X=e.get(v);X.skyColor.copy(v.color).multiplyScalar(I),X.groundColor.copy(v.groundColor).multiplyScalar(I),n.hemi[A]=X,A++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==C||D.hemiLength!==A||D.numSunShadows!==p||D.numDirectionalShadows!==N||D.numPointShadows!==w||D.numSpotShadows!==x||D.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=C,n.point.length=m,n.hemi.length=A,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-F,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=F,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=M,D.rectAreaLength=C,D.hemiLength=A,D.numSunShadows=p,D.numDirectionalShadows=N,D.numPointShadows=w,D.numSpotShadows=x,D.numSpotMaps=S,n.version=cv++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=0,m=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let A=c[M];if(A.isSunLight){let N=n.sun[u];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(m),u++}else if(A.isDirectionalLight){let N=n.directional[d];N.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),d++}else if(A.isSpotLight){let N=n.spot[p];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),p++}else if(A.isRectAreaLight){let N=n.rectArea[y];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let N=n.point[f];N.position.setFromMatrixPosition(A.matrixWorld),N.position.applyMatrix4(m),f++}else if(A.isHemisphereLight){let N=n.hemi[g];N.direction.setFromMatrixPosition(A.matrixWorld),N.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Df(i){let e=new uv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Df(i),e.set(s,[o])):r>=a.length?(o=new Df(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`,mv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],gv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Nf=new wt,ao=new H,hu=new H;function xv(i,e,t){let n=new ds,s=new le,r=new le,a=new Rt,o=new Sl,l=new bl,c={},h=t.maxTextureSize,u={[_s]:wn,[wn]:_s,[Kt]:Kt},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ut;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ut(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let m=this.type;this.render=function(w,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===bd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let F=i.getRenderTarget(),D=i.getActiveCubeFace(),_=i.getActiveMipmapLevel(),b=i.state;b.setBlending(es),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let v=m!==this.type;v&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=w.length;P<I;P++){let B=w[P],U=B.shadow;if(U===void 0){it("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=Y,U.map===null||v===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Or){if(B.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Wt(s.x,s.y,{format:ys,type:$t,minFilter:En,magFilter:En,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new Qi(s.x,s.y,Dn),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=Di,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Vt,U.map.depthTexture.magFilter=Vt}else B.isPointLight?(U.map=new lo(s.x),U.map.depthTexture=new Aa(s.x,mi)):(U.map=new Wt(s.x,s.y),U.map.depthTexture=new Qi(s.x,s.y,mi)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=Di,this.type===Gs?(U.map.depthTexture.compareFunction=Y?eu:Qh,U.map.depthTexture.minFilter=En,U.map.depthTexture.magFilter=En):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Vt,U.map.depthTexture.magFilter=Vt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,S);let ue=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let Re=0;Re<K;Re++){let $e=U.getCamera(Re);if(B.isPointLight){let ie=U.camera,Se=U.matrix,De=B.distance||ie.far;De!==ie.far&&(ie.far=De,ie.updateProjectionMatrix()),ao.setFromMatrixPosition(B.matrixWorld),ie.position.copy(ao),hu.copy(ie.position),hu.add(mv[Re]),ie.up.copy(gv[Re]),ie.lookAt(hu),ie.updateMatrixWorld(),Se.makeTranslation(-ao.x,-ao.y,-ao.z),Nf.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Nf,ie.coordinateSystem,ie.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(U.map),i.clear());let ie=U.getViewport(Re);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),b.viewport(a)}n=U.getFrustum(Re),A(x,S,$e,B,ue,this.type)}U.isPointLightShadow!==!0&&this.type===Or&&M(U,S),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(F,D,_)};function M(w,x){let S=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wt(s.x,s.y,{format:ys,type:$t}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,f,y,null)}function C(w,x,S,F){let D=null,_=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(_!==void 0)D=_;else if(D=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let b=D.uuid,v=x.uuid,P=c[b];P===void 0&&(P={},c[b]=P);let I=P[v];I===void 0&&(I=D.clone(),P[v]=I,x.addEventListener("dispose",N)),D=I}if(D.visible=x.visible,D.wireframe=x.wireframe,F===Or?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:u[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let b=i.properties.get(D);b.light=S}return D}function A(w,x,S,F,D,_){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Or)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=e.update(w),I=w.material;if(Array.isArray(I)){let B=P.groups;for(let U=0,X=B.length;U<X;U++){let Y=B[U],K=I[Y.materialIndex];if(K&&K.visible){let ue=C(w,K,F,_);w.onBeforeShadow(i,w,x,S,P,ue,Y),i.renderBufferDirect(S,null,P,ue,w,Y),w.onAfterShadow(i,w,x,S,P,ue,Y)}}}else if(I.visible){let B=C(w,I,F,_);w.onBeforeShadow(i,w,x,S,P,B,null),i.renderBufferDirect(S,null,P,B,w,null),w.onAfterShadow(i,w,x,S,P,B,null)}}let v=w.children;for(let P=0,I=v.length;P<I;P++)A(v[P],x,S,F,D,_)}function N(w){w.target.removeEventListener("dispose",N);for(let S in c){let F=c[S],D=w.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function _v(i,e){function t(){let O=!1,ne=new Rt,he=null,me=new Rt(0,0,0,0);return{setMask:function(Te){he!==Te&&!O&&(i.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){O=Te},setClear:function(Te,Ae,He,se,ot){ot===!0&&(Te*=se,Ae*=se,He*=se),ne.set(Te,Ae,He,se),me.equals(ne)===!1&&(i.clearColor(Te,Ae,He,se),me.copy(ne))},reset:function(){O=!1,he=null,me.set(-1,0,0,0)}}}function n(){let O=!1,ne=!1,he=null,me=null,Te=null;return{setReversed:function(Ae){if(ne!==Ae){let He=e.get("EXT_clip_control");Ae?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ne=Ae;let se=Te;Te=null,this.setClear(se)}},getReversed:function(){return ne},setTest:function(Ae){Ae?we(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Ae){he!==Ae&&!O&&(i.depthMask(Ae),he=Ae)},setFunc:function(Ae){if(ne&&(Ae=nf[Ae]),me!==Ae){switch(Ae){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Ae}},setLocked:function(Ae){O=Ae},setClear:function(Ae){Te!==Ae&&(Te=Ae,ne&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){O=!1,he=null,me=null,Te=null,ne=!1}}}function s(){let O=!1,ne=null,he=null,me=null,Te=null,Ae=null,He=null,se=null,ot=null;return{setTest:function(Oe){O||(Oe?we(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Oe){ne!==Oe&&!O&&(i.stencilMask(Oe),ne=Oe)},setFunc:function(Oe,Ee,st){(he!==Oe||me!==Ee||Te!==st)&&(i.stencilFunc(Oe,Ee,st),he=Oe,me=Ee,Te=st)},setOp:function(Oe,Ee,st){(Ae!==Oe||He!==Ee||se!==st)&&(i.stencilOp(Oe,Ee,st),Ae=Oe,He=Ee,se=st)},setLocked:function(Oe){O=Oe},setClear:function(Oe){ot!==Oe&&(i.clearStencil(Oe),ot=Oe)},reset:function(){O=!1,ne=null,he=null,me=null,Te=null,Ae=null,He=null,se=null,ot=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,g=!1,m=null,M=null,C=null,A=null,N=null,w=null,x=null,S=new We(0,0,0),F=0,D=!1,_=null,b=null,v=null,P=null,I=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),U=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),U=X>=2);let K=null,ue={},Re=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),ie=new Rt().fromArray(Re),Se=new Rt().fromArray($e);function De(O,ne,he,me){let Te=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(O,Ae),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<he;He++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ne+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ae}let Ye={};Ye[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Ye[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ye[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(vr),xe(!1),at(zh),we(i.CULL_FACE),fe(es);function we(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Le(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function vt(O,ne){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[O]===ne?!1:(i.bindFramebuffer(O,ne),d[O]=ne,!0)}function qe(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function Qe(O,ne){let he=p,me=!1;if(O){he=f.get(ne),he===void 0&&(he=[],f.set(ne,he));let Te=O.textures;if(he.length!==Te.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,He=Te.length;Ae<He;Ae++)he[Ae]=i.COLOR_ATTACHMENT0+Ae;he.length=Te.length,me=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,me=!0);me&&i.drawBuffers(he)}function tt(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let oe={[Hs]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Ad]:i.FUNC_REVERSE_SUBTRACT};oe[wd]=i.MIN,oe[Rd]=i.MAX;let ve={[Cd]:i.ZERO,[Pd]:i.ONE,[Id]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Ld]:i.ONE_MINUS_SRC_COLOR,[Hh]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[Bd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(O,ne,he,me,Te,Ae,He,se,ot,Oe){if(O===es){g===!0&&(Le(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),O!==Td){if(O!==m||Oe!==D){if((M!==Hs||N!==Hs)&&(i.blendEquation(i.FUNC_ADD),M=Hs,N=Hs),Oe)switch(O){case zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",O);break}else switch(O){case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",O);break}C=null,A=null,w=null,x=null,S.set(0,0,0),F=0,m=O,D=Oe}return}Te=Te||ne,Ae=Ae||he,He=He||me,(ne!==M||Te!==N)&&(i.blendEquationSeparate(oe[ne],oe[Te]),M=ne,N=Te),(he!==C||me!==A||Ae!==w||He!==x)&&(i.blendFuncSeparate(ve[he],ve[me],ve[Ae],ve[He]),C=he,A=me,w=Ae,x=He),(se.equals(S)===!1||ot!==F)&&(i.blendColor(se.r,se.g,se.b,ot),S.copy(se),F=ot),m=O,D=!1}function Ne(O,ne){O.side===Kt?Le(i.CULL_FACE):we(i.CULL_FACE);let he=O.side===wn;ne&&(he=!he),xe(he),O.blending===zr&&O.transparent===!1?fe(es):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let me=O.stencilWrite;o.setTest(me),me&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function at(O){O!==Md?(we(i.CULL_FACE),O!==b&&(O===zh?i.cullFace(i.BACK):O===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),b=O}function Ve(O){O!==v&&(U&&i.lineWidth(O),v=O)}function nt(O,ne,he){O?(we(i.POLYGON_OFFSET_FILL),(P!==ne||I!==he)&&(P=ne,I=he,a.getReversed()&&(ne=-ne,he=-he),i.polygonOffset(ne,he))):Le(i.POLYGON_OFFSET_FILL)}function ft(O){O?we(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function yt(O){O===void 0&&(O=i.TEXTURE0+B-1),K!==O&&(i.activeTexture(O),K=O)}function W(O,ne,he){he===void 0&&(K===null?he=i.TEXTURE0+B-1:he=K);let me=ue[he];me===void 0&&(me={type:void 0,texture:void 0},ue[he]=me),(me.type!==O||me.texture!==ne)&&(K!==he&&(i.activeTexture(he),K=he),i.bindTexture(O,ne||Ye[O]),me.type=O,me.texture=ne)}function pe(){let O=ue[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function k(){try{i.texSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function _t(){try{i.texSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function L(){try{i.texStorage2D(...arguments)}catch(O){je("WebGLState:",O)}}function T(){try{i.texStorage3D(...arguments)}catch(O){je("WebGLState:",O)}}function q(){try{i.texImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function ce(){try{i.texImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function re(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function de(O,ne){u[O]!==ne&&(i.pixelStorei(O,ne),u[O]=ne)}function ye(O){ie.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ie.copy(O))}function Q(O){Se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Se.copy(O))}function te(O,ne){let he=c.get(ne);he===void 0&&(he=new WeakMap,c.set(ne,he));let me=he.get(O);me===void 0&&(me=i.getUniformBlockIndex(ne,O.name),i.uniformBlockBinding(ne,me,me),he.set(O,me))}function ge(O,ne,he){let Te=c.get(ne).get(O);l[Te]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,he),l[Te]=he)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ue={},d={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,M=null,C=null,A=null,N=null,w=null,x=null,S=new We(0,0,0),F=0,D=!1,_=null,b=null,v=null,P=null,I=null,ie.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Le,bindFramebuffer:vt,getBoundFramebuffer:qe,drawBuffers:Qe,useProgram:tt,setBlending:fe,setMaterial:Ne,setFlipSided:xe,setCullFace:at,setLineWidth:Ve,setPolygonOffset:nt,setScissorTest:ft,activeTexture:yt,bindTexture:W,unbindTexture:pe,compressedTexImage2D:dt,compressedTexImage3D:et,texImage2D:q,texImage3D:ce,pixelStorei:de,getParameter:re,updateUBOMapping:te,uniformBlockBinding:ge,texStorage2D:L,texStorage3D:T,texSubImage2D:k,texSubImage3D:_t,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ze,scissor:ye,viewport:Q,reset:_e}}function vv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return g?new OffscreenCanvas(L,T):ga("canvas")}function M(L,T,q){let ce=1,re=Ze(L);if((re.width>q||re.height>q)&&(ce=q/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let de=Math.floor(ce*re.width),ye=Math.floor(ce*re.height);d===void 0&&(d=m(de,ye));let Q=T?m(de,ye):d;return Q.width=de,Q.height=ye,Q.getContext("2d").drawImage(L,0,0,de,ye),it("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+de+"x"+ye+")."),Q}else return"data"in L&&it("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function C(L){return L.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function A(L){i.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,T,q,ce,re,de=!1){if(L!==null){if(i[L]!==void 0)return i[L];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8),q===i.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),q===i.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),T===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8),q===i.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),q===i.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),q===i.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let te=de?ma:xt.getTransfer(re);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=te===Et?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),q===i.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(L,T){let q;return L?T===null||T===mi||T===qs?q=i.DEPTH24_STENCIL8:T===Dn?q=i.DEPTH32F_STENCIL8:T===Br&&(q=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mi||T===qs?q=i.DEPTH_COMPONENT24:T===Dn?q=i.DEPTH_COMPONENT32F:T===Br&&(q=i.DEPTH_COMPONENT16),q}function S(L,T){return C(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vt&&L.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function F(L){let T=new WeakRef(L);n.get(L).__ref=T,p.add(T),y.register(L,T,T)}function D(L){let T=n.get(L).__ref;T!==void 0&&(p.delete(T),y.unregister(T))}function _(L){v(L.target)}function b(L){P(L.target)}function v(L){L.removeEventListener("dispose",_),D(L),B(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function P(L){L.removeEventListener("dispose",b),D(L),X(L)}function I(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):v(T))}p.clear(),u.clear()}function B(L){let T=n.get(L);if(T.__webglInit===void 0)return;let q=L.source,ce=f.get(q);if(ce){let re=ce[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&U(L),Object.keys(ce).length===0&&f.delete(q)}n.remove(L)}function U(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let q=L.source,ce=f.get(q);delete ce[T.__cacheKey],a.memory.textures--}function X(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&v(q),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let de=0;de<T.__webglFramebuffer[re].length;de++)i.deleteFramebuffer(T.__webglFramebuffer[re][de]);else i.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)i.deleteFramebuffer(T.__webglFramebuffer[re]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ce=L.textures;for(let re=0,de=ce.length;re<de;re++){let ye=n.get(ce[re]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ce[re])}n.remove(L)}let Y=0;function K(){Y=0}function ue(){return Y}function Re(L){Y=L}function $e(){let L=Y;return L>=s.maxTextures&&it("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,L}function ie(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Se(L,T){let q=n.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ce=L.image;if(ce===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(q,L,T);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function De(L,T){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){fe(q,L,T);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function Ye(L,T){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){fe(q,L,T);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function we(L,T){let q=n.get(L);if(L.version>0&&q.__version!==L.version){Ne(q,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let Le={[yr]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Mr]:i.MIRRORED_REPEAT},vt={[Vt]:i.NEAREST,[Ul]:i.NEAREST_MIPMAP_NEAREST,[qh]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Wd]:i.LINEAR_MIPMAP_NEAREST,[Ws]:i.LINEAR_MIPMAP_LINEAR},qe={[Zd]:i.NEVER,[tu]:i.ALWAYS,[$d]:i.LESS,[Qh]:i.LEQUAL,[Jd]:i.EQUAL,[eu]:i.GEQUAL,[jd]:i.GREATER,[Kd]:i.NOTEQUAL};function Qe(L,T){let q=T.magFilter,ce=T.minFilter;if(T.type===Dn&&T.format!==Di&&T.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((q!==Vt||ce!==Vt&&ce!==Ul)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Vt,ce=ce!==Vt&&ce!==En&&T.mipmaps.length>0?Ul:Vt),i.texParameteri(L,i.TEXTURE_WRAP_S,Le[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Le[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Le[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,vt[q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,vt[ce]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,qe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vt||T.minFilter!==qh&&T.minFilter!==Ws||T.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function tt(L,T){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",_),F(T));let ce=T.source,re=f.get(ce);re===void 0&&(re={},f.set(ce,re));let de=ie(T);if(de!==L.__cacheKey){re[de]===void 0&&(re[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),re[de].usedTimes++;let ye=re[L.__cacheKey];ye!==void 0&&(re[L.__cacheKey].usedTimes--,ye.usedTimes===0&&U(T)),L.__cacheKey=de,L.__webglTexture=re[de].texture}return q}function oe(L,T,q){return Math.floor(Math.floor(L/q)/T)}function ve(L,T,q,ce){let de=L.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,ce,T.data);else{de.sort((_e,O)=>_e.start-O.start);let ye=0;for(let _e=1;_e<de.length;_e++){let O=de[ye],ne=de[_e],he=O.start+O.count,me=oe(ne.start,T.width,4),Te=oe(O.start,T.width,4);ne.start<=he+1&&me===Te&&oe(ne.start+ne.count-1,T.width,4)===me?O.count=Math.max(O.count,ne.start+ne.count-O.start):(++ye,de[ye]=ne)}de.length=ye+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let _e=0,O=de.length;_e<O;_e++){let ne=de[_e],he=Math.floor(ne.start/4),me=Math.ceil(ne.count/4),Te=he%T.width,Ae=Math.floor(he/T.width),He=me,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,Te,Ae,He,se,q,ce,T.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function fe(L,T,q){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);let re=tt(L,T),de=T.source;t.bindTexture(ce,L.__webglTexture,i.TEXTURE0+q);let ye=n.get(de);if(de.version!==ye.__version||re===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=xt.getPrimaries(xt.workingColorSpace),ot=T.colorSpace===ns?null:xt.getPrimaries(T.colorSpace),Oe=T.colorSpace===ns||se===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let te=M(T.image,!1,s.maxTextureSize);te=Ge(T,te);let ge=r.convert(T.format,T.colorSpace),_e=r.convert(T.type),O=w(T.internalFormat,ge,_e,T.normalized,T.colorSpace,T.isVideoTexture);Qe(ce,T);let ne,he=T.mipmaps,me=T.isVideoTexture!==!0,Te=ye.__version===void 0||re===!0,Ae=de.dataReady,He=S(T,te);if(T.isDepthTexture)O=x(T.format===Fi,T.type),Te&&(me?t.texStorage2D(i.TEXTURE_2D,1,O,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,O,te.width,te.height,0,ge,_e,null));else if(T.isDataTexture)if(he.length>0){me&&Te&&t.texStorage2D(i.TEXTURE_2D,He,O,he[0].width,he[0].height);for(let se=0,ot=he.length;se<ot;se++)ne=he[se],me?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ne.width,ne.height,ge,_e,ne.data):t.texImage2D(i.TEXTURE_2D,se,O,ne.width,ne.height,0,ge,_e,ne.data);T.generateMipmaps=!1}else me?(Te&&t.texStorage2D(i.TEXTURE_2D,He,O,te.width,te.height),Ae&&ve(T,te,ge,_e)):t.texImage2D(i.TEXTURE_2D,0,O,te.width,te.height,0,ge,_e,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){me&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,O,he[0].width,he[0].height,te.depth);for(let se=0,ot=he.length;se<ot;se++)if(ne=he[se],T.format!==gi)if(ge!==null)if(me){if(Ae)if(T.layerUpdates.size>0){let Oe=lu(ne.width,ne.height,T.format,T.type);for(let Ee of T.layerUpdates){let st=ne.data.subarray(Ee*Oe/ne.data.BYTES_PER_ELEMENT,(Ee+1)*Oe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ee,ne.width,ne.height,1,ge,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ne.width,ne.height,te.depth,ge,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,O,ne.width,ne.height,te.depth,0,ne.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ne.width,ne.height,te.depth,ge,_e,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,O,ne.width,ne.height,te.depth,0,ge,_e,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{me&&Te&&t.texStorage2D(i.TEXTURE_2D,He,O,he[0].width,he[0].height);for(let se=0,ot=he.length;se<ot;se++)ne=he[se],T.format!==gi?ge!==null?me?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,ne.width,ne.height,ge,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,se,O,ne.width,ne.height,0,ne.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ne.width,ne.height,ge,_e,ne.data):t.texImage2D(i.TEXTURE_2D,se,O,ne.width,ne.height,0,ge,_e,ne.data)}else if(T.isDataArrayTexture)if(me){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,O,te.width,te.height,te.depth),Ae)if(T.layerUpdates.size>0){let se=lu(te.width,te.height,T.format,T.type);for(let ot of T.layerUpdates){let Oe=te.data.subarray(ot*se/te.data.BYTES_PER_ELEMENT,(ot+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,te.width,te.height,1,ge,_e,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,_e,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,te.width,te.height,te.depth,0,ge,_e,te.data);else if(T.isData3DTexture)me?(Te&&t.texStorage3D(i.TEXTURE_3D,He,O,te.width,te.height,te.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,_e,te.data)):t.texImage3D(i.TEXTURE_3D,0,O,te.width,te.height,te.depth,0,ge,_e,te.data);else if(T.isFramebufferTexture){if(Te)if(me)t.texStorage2D(i.TEXTURE_2D,He,O,te.width,te.height);else{let se=te.width,ot=te.height;for(let Oe=0;Oe<He;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,O,se,ot,0,ge,_e,null),se>>=1,ot>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==se){se.appendChild(te),u.add(T),se.onpaint=st=>{let zt=st.changedElements;for(let an of u)zt.includes(an.image)&&(an.needsUpdate=!0)},se.requestPaint();return}let ot;try{ot=se.getElementImageDefaultSize(te)}catch(st){if(st.name!=="InvalidStateError")throw st;se.requestPaint();return}let Oe=Math.ceil(ot.width),Ee=Math.ceil(ot.height);if(Oe===0||Ee===0)return;(Te||L.__width!==Oe||L.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Oe,L.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Oe,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(me&&Te){let se=Ze(he[0]);t.texStorage2D(i.TEXTURE_2D,He,O,se.width,se.height)}for(let se=0,ot=he.length;se<ot;se++)ne=he[se],me?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ge,_e,ne):t.texImage2D(i.TEXTURE_2D,se,O,ge,_e,ne);T.generateMipmaps=!1}else if(me){if(Te){let se=Ze(te);t.texStorage2D(i.TEXTURE_2D,He,O,se.width,se.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,_e,te)}else t.texImage2D(i.TEXTURE_2D,0,O,ge,_e,te);C(T)&&T.mipmapsAutoUpdate===!0&&A(ce),ye.__version=de.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ne(L,T,q){if(T.image.length!==6)return;let ce=tt(L,T),re=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let de=n.get(re);if(re.version!==de.__version||ce===!0){t.activeTexture(i.TEXTURE0+q);let ye=xt.getPrimaries(xt.workingColorSpace),Q=T.colorSpace===ns?null:xt.getPrimaries(T.colorSpace),te=T.colorSpace===ns||ye===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Ee=0;Ee<6;Ee++)!ge&&!_e?O[Ee]=M(T.image[Ee],!0,s.maxCubemapSize):O[Ee]=_e?T.image[Ee].image:T.image[Ee],O[Ee]=Ge(T,O[Ee]);let ne=O[0],he=r.convert(T.format,T.colorSpace),me=r.convert(T.type),Te=w(T.internalFormat,he,me,T.normalized,T.colorSpace),Ae=T.isVideoTexture!==!0,He=de.__version===void 0||ce===!0,se=re.dataReady,ot=S(T,ne);Qe(i.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(Te=x(T.format===Fi,T.type),He)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Te,ne.width,ne.height,0,he,me,null)}else if(ge){Ae&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Te,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){Oe=O[Ee].mipmaps;for(let st=0;st<Oe.length;st++){let zt=Oe[st];T.format!==gi?he!==null?Ae?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,st,0,0,zt.width,zt.height,he,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,st,Te,zt.width,zt.height,0,zt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,st,0,0,zt.width,zt.height,he,me,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,st,Te,zt.width,zt.height,0,he,me,zt.data)}}}else{if(Oe=T.mipmaps,Ae&&He){Oe.length>0&&ot++;let Ee=Ze(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Te,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(_e){Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,O[Ee].width,O[Ee].height,he,me,O[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Te,O[Ee].width,O[Ee].height,0,he,me,O[Ee].data);for(let st=0;st<Oe.length;st++){let an=Oe[st].image[Ee].image;Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,st+1,0,0,an.width,an.height,he,me,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,st+1,Te,an.width,an.height,0,he,me,an.data)}}else{Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,he,me,O[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Te,he,me,O[Ee]);for(let st=0;st<Oe.length;st++){let zt=Oe[st];Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,st+1,0,0,he,me,zt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,st+1,Te,he,me,zt.image[Ee])}}}C(T)&&T.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),de.__version=re.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function xe(L,T,q,ce,re,de){let ye=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),te=w(q.internalFormat,ye,Q,q.normalized,q.colorSpace),ge=n.get(T),_e=n.get(q);if(_e.__renderTarget=T,!ge.__hasExternalTextures){let O=Math.max(1,T.width>>de),ne=Math.max(1,T.height>>de);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,de,te,O,ne,T.depth,0,ye,Q,null):t.texImage2D(re,de,te,O,ne,0,ye,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),k(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,re,_e.__webglTexture,0,et(T)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,re,_e.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(L,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let ce=T.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,de=x(T.stencilBuffer,re),ye=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;k(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(T),de,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(T),de,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,de,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,L)}else{let ce=T.textures;for(let re=0;re<ce.length;re++){let de=ce[re],ye=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),te=w(de.internalFormat,ye,Q,de.normalized,de.colorSpace);k(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(T),te,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(T),te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,te,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(L,T,q){let ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(T.depthTexture);re.__renderTarget=T;let de=ce?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||de.width!==T.width||de.height!==T.height)&&(de.width=T.width,de.height=T.height,T.depthTexture.needsUpdate=!0),ce?we(T.depthTexture,0):Se(T.depthTexture,0);let ye=re.__webglTexture,Q=et(T),te=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ge=T.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Di)k(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,ye,0);else if(T.depthTexture.format===Fi)k(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,ye,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(L){let T=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ce}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ce=0;ce<6;ce++)Ve(T.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?Ve(T.__webglFramebuffer[0],L,0):Ve(T.__webglFramebuffer,L,0);else if(q){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=i.createRenderbuffer(),at(T.__webglDepthbuffer[ce],L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,de)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),at(T.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(L,T,q){let ce=n.get(L);T!==void 0&&xe(ce.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&nt(L)}function yt(L){let T=L.texture,q=n.get(L),ce=n.get(T);L.addEventListener("dispose",b),F(L);let re=L.textures,de=L.isWebGLCubeRenderTarget===!0,ye=re.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,a.memory.textures++),de){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let te=0;te<T.mipmaps.length;te++)q.__webglFramebuffer[Q][te]=i.createFramebuffer()}else q.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)q.__webglFramebuffer[Q]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Q=0,te=re.length;Q<te;Q++){let ge=n.get(re[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&k(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<re.length;Q++){let te=re[Q];q.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let ge=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),O=w(te.internalFormat,ge,_e,te.normalized,te.colorSpace,L.isXRRenderTarget===!0),ne=et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,O,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),at(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)xe(q.__webglFramebuffer[Q][te],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else xe(q.__webglFramebuffer[Q],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);C(T)?A(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,te=re.length;Q<te;Q++){let ge=re[Q],_e=n.get(ge),O=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,_e.__webglTexture),Qe(O,ge),xe(q.__webglFramebuffer,L,ge,i.COLOR_ATTACHMENT0+Q,O,0),C(ge)&&A(O)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ce.__webglTexture),Qe(Q,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)xe(q.__webglFramebuffer[te],L,T,i.COLOR_ATTACHMENT0,Q,te);else xe(q.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,Q,0);C(T)?A(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&nt(L)}function W(L){let T=L.textures;for(let q=0,ce=T.length;q<ce;q++){let re=T[q];if(C(re)&&re.mipmapsAutoUpdate===!0){let de=N(L),ye=n.get(re).__webglTexture;t.bindTexture(de,ye),A(de),t.unbindTexture()}}}let pe=[];function dt(L){if(L.samples>0){if(k(L)===!1){let T=L.textures,q=L.width,ce=L.height,re=i.COLOR_BUFFER_BIT,de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(L),Q=T.length>1;if(Q)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let _e=n.get(T[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,q,ce,0,0,q,ce,re,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&pe.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let _e=n.get(T[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function et(L){return Math.min(s.maxSamples,L.samples)}function k(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ge(L,T){let q=L.colorSpace,ce=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==pa&&q!==ns&&(xt.getTransfer(q)===Et?(ce!==gi||re!==Ln)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",q)),T}function Ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=K,this.getTextureUnits=ue,this.setTextureUnits=Re,this.setTexture2D=Se,this.setTexture2DArray=De,this.setTexture3D=Ye,this.setTextureCube=we,this.rebindTextures=ft,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=k,this.dispose=I}function yv(i,e){function t(n,s=ns){let r,a=xt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===jh)return i.RGB;if(n===gi)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Kh)return i.RED;if(n===Bl)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===Qa||n===eo||n===to||n===no)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Vl||n===Wl||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===Yl||n===Zl||n===$l||n===Jl||n===io||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===Yl)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===io)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===fc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===so||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:Mv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new _u,m={},M=t.getContextAttributes(),C=null,A=null,N=[],w=[],x=new le,S=null,F=null,D=new fn;D.viewport=new Rt;let _=new fn;_.viewport=new Rt;let b=[D,_],v=new Nl,P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let Se=N[ie];return Se===void 0&&(Se=new Er,N[ie]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ie){let Se=N[ie];return Se===void 0&&(Se=new Er,N[ie]=Se),Se.getGripSpace()},this.getHand=function(ie){let Se=N[ie];return Se===void 0&&(Se=new Er,N[ie]=Se),Se.getHandSpace()};function B(ie){let Se=w.indexOf(ie.inputSource);if(Se===-1)return;let De=N[Se];De!==void 0&&(De.update(ie.inputSource,ie.frame,c||a),De.dispatchEvent({type:ie.type,data:ie.inputSource}))}function U(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let ie=0;ie<N.length;ie++){let Se=w[ie];Se!==null&&(w[ie]=null,N[ie].disconnect(Se))}P=null,I=null,g.reset();for(let ie in m)delete m[ie];if(e.setRenderTarget(C),f=null,d=null,u=null,s=null,A=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),F!==null){let ie=F.camera;ie.fov=F.fov,ie.zoom=F.zoom,ie.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ye=null,we=null;M.depth&&(we=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=M.stencil?Fi:Di,Ye=M.stencil?qs:mi);let Le={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new Wt(d.textureWidth,d.textureHeight,{format:gi,type:Ln,depthTexture:new Qi(d.textureWidth,d.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Wt(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(ie){for(let Se=0;Se<ie.removed.length;Se++){let De=ie.removed[Se],Ye=w.indexOf(De);Ye>=0&&(w[Ye]=null,N[Ye].disconnect(De))}for(let Se=0;Se<ie.added.length;Se++){let De=ie.added[Se],Ye=w.indexOf(De);if(Ye===-1){for(let Le=0;Le<N.length;Le++)if(Le>=w.length){w.push(De),Ye=Le;break}else if(w[Le]===null){w[Le]=De,Ye=Le;break}if(Ye===-1)break}let we=N[Ye];we&&we.connect(De)}}function Y(ie,Se){Se===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(Se.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let Se=ie.near,De=ie.far;g.texture!==null&&(g.depthNear>0&&(Se=g.depthNear),g.depthFar>0&&(De=g.depthFar)),v.near=_.near=D.near=Se,v.far=_.far=D.far=De,(P!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,I=v.far),v.layers.mask=ie.layers.mask|6,D.layers.mask=v.layers.mask&-5,_.layers.mask=v.layers.mask&-3;let Ye=ie.parent,we=v.cameras;Y(v,Ye);for(let Le=0;Le<we.length;Le++)Y(we[Le],Ye);v.projectionMatrix.copy(D.projectionMatrix),v.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&ie.isPerspectiveCamera&&(F={camera:ie,fov:ie.fov,zoom:ie.zoom}),K(ie,v,Ye)};function K(ie,Se,De){De===null?ie.matrix.copy(Se.matrixWorld):(ie.matrix.copy(De.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(Se.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(Se.projectionMatrix),ie.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=hl*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)},this.getCameraTexture=function(ie){return m[ie]};let ue=null;function Re(ie,Se){if(h=Se.getViewerPose(c||a),p=Se,h!==null){let De=h.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let Ye=!1;De.length!==v.cameras.length&&(v.cameras.length=0,Ye=!0);for(let qe=0;qe<De.length;qe++){let Qe=De[qe],tt=null;if(f!==null)tt=f.getViewport(Qe);else{let ve=u.getViewSubImage(d,Qe);tt=ve.viewport,qe===0&&(e.setRenderTargetTextures(A,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(A))}let oe=b[qe];oe===void 0&&(oe=new fn,oe.layers.enable(qe),oe.viewport=new Rt,b[qe]=oe),oe.matrix.fromArray(Qe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Qe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(tt.x,tt.y,tt.width,tt.height),qe===0&&(v.matrix.copy(oe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Ye===!0&&v.cameras.push(oe)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let qe=u.getDepthInformation(De[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,s.renderState)}if(we&&we.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let qe=0;qe<De.length;qe++){let Qe=De[qe].camera;if(Qe){let tt=m[Qe];tt||(tt=new wa,m[Qe]=tt);let oe=u.getCameraImage(Qe);tt.sourceTexture=oe}}}}for(let De=0;De<N.length;De++){let Ye=w[De],we=N[De];Ye!==null&&we!==void 0&&we.update(Ye,Se,c||a)}ue&&ue(ie,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),p=null}let $e=new Uf;$e.setAnimationLoop(Re),this.setAnimationLoop=function(ie){ue=ie},this.dispose=function(){}}},bv=new wt,qf=new lt;qf.set(-1,0,0,0,1,0,0,0,1);function Tv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ru(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,C,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,A)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,C):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),C=M.envMap,A=M.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=C*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ev(i,e,t,n){let s={},r={};function a(M,C){let A=C.program;n.uniformBlockBinding(M,A,s[M.id])}function o(M,C){let A=s[M.id];A===void 0&&(p(M),A=l(M),s[M.id]=A,M.addEventListener("dispose",g));let N=C.program;n.updateUBOMapping(M,N);let w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let C=i.createBuffer(),A=M.__size,N=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,A,N),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],A=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let w=0,x=A.length;w<x;w++){let S=A[w];if(Array.isArray(S))for(let F=0,D=S.length;F<D;F++)h(S[F],w,F,N);else h(S,w,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,C,A,N){if(d(M,C,A,N)===!0){let w=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let F=0;F<x.length;F++){let D=x[F],_=y(D,!0);u(D,M.__data,S),S+=_.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function u(M,C,A){typeof M=="number"||typeof M=="boolean"?C[A]=M:M.isMatrix3?(C[A]=M.elements[0],C[A+1]=M.elements[1],C[A+2]=M.elements[2],C[A+3]=0,C[A+4]=M.elements[3],C[A+5]=M.elements[4],C[A+6]=M.elements[5],C[A+7]=0,C[A+8]=M.elements[6],C[A+9]=M.elements[7],C[A+10]=M.elements[8],C[A+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-A),A):M.toArray(C,A)}function d(M,C,A,N){let w=M.value,x=C+"_"+A;if(Array.isArray(w)){N[x]===void 0&&(N[x]=[]);let S=N[x],F=!1;for(let D=0;D<w.length;D++)f(w[D],S,D)===!0&&(F=!0);return F}return f(w,N,x)}function f(M,C,A){if(C[A]===void 0)return typeof M=="number"||typeof M=="boolean"?C[A]=M:ArrayBuffer.isView(M)?C[A]=M.slice():C[A]=M.clone(),!0;{let N=C[A];if(typeof M=="number"||typeof M=="boolean"){if(N!==M)return C[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(N.equals(M)===!1)return N.copy(M),!0}}return!1}function p(M){let C=M.uniforms,A=0,N=16;for(let x=0,S=C.length;x<S;x++){let F=Array.isArray(C[x])?C[x]:[C[x]];for(let D=0,_=F.length;D<_;D++){let b=F[D],v=Array.isArray(b.value)?b.value:[b.value],P=Array.isArray(C[x])||Array.isArray(b.value),I=A;for(let U=0,X=v.length;U<X;U++){let Y=v[U],K=y(Y,P),ue=A%N,Re=ue%K.boundary,$e=ue+Re;A+=Re,$e!==0&&N-$e<K.storage&&(A+=N-$e),U===0&&(I=A),A+=K.storage}let B=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new B((A-I)/Float32Array.BYTES_PER_ELEMENT),b.__offset=I}}let w=A%N;return w>0&&(A+=N-w),M.__size=A,M.__cache={},this}function y(M,C){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):it("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(M){let C=M.target;C.removeEventListener("dispose",g),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var Av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function wv(){return Oi===null&&(Oi=new pl(Av,16,16,ys,$t),Oi.name="DFG_LUT",Oi.minFilter=En,Oi.magFilter=En,Oi.wrapS=Ii,Oi.wrapT=Ii,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Ec=class{constructor(e={}){let{canvas:t=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,g=new Set([Gl,kl,Bl]),m=new Set([Ln,mi,Br,qs,Ol,zl]),M=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,w=null,x=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,_=!1,b=null,v=null,P=null,I=null;this._outputColorSpace=Xt;let B=0,U=0,X=null,Y=-1,K=null,ue=new Rt,Re=new Rt,$e=null,ie=new We(0),Se=0,De=t.width,Ye=t.height,we=1,Le=null,vt=null,qe=new Rt(0,0,De,Ye),Qe=new Rt(0,0,De,Ye),tt=!1,oe=new ds,ve=new ml,fe=!1,Ne=!1,xe=new wt,at=new H,Ve=new Rt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function yt(){return X===null?we:1}let W=n;function pe(E,V){return t.getContext(E,V)}let dt,et,k,_t,Ge,Ze,L,T,q,ce,re,de,ye,Q,te,ge,_e,O,ne,he,me,Te,Ae;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),W===null){let V="webgl2";if(W=pe(V,E),W===null)throw pe(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(E){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),je("WebGLRenderer: "+E.message),E}function He(){dt=new zx(W),dt.init(),me=new yv(W,dt),et=new wx(W,dt,e,me),k=new _v(W,dt),et.reversedDepthBuffer&&d&&k.buffers.depth.setReversed(!0),v=W.createFramebuffer(),P=W.createFramebuffer(),I=W.createFramebuffer(),_t=new Gx(W),Ge=new sv,Ze=new vv(W,dt,k,Ge,et,me,_t),L=new Ox(D),T=new k0(W),Te=new Ex(W,T),q=new Bx(W,T,_t,Te),ce=new Vx(W,q,T,Te,_t),O=new Hx(W,et,Ze),te=new Rx(Ge),re=new iv(D,L,dt,et,Te,te),de=new Tv(D,Ge),ye=new av,Q=new dv(dt),_e=new Tx(D,L,k,ce,p,l),ge=new xv(D,ce,et),Ae=new Ev(W,_t,et,k),ne=new Ax(W,dt,_t),he=new kx(W,dt,_t),_t.programs=re.programs,D.capabilities=et,D.extensions=dt,D.properties=Ge,D.renderLists=ye,D.shadowMap=ge,D.state=k,D.info=_t}y!==Ln&&(F=new qx(y,t.width,t.height,o,s,r));let se=new vu(D,W);this.xr=se,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(E){E===void 0||E===we||(we=E,this.setSize(De,Ye,!1))},this.getSize=function(E){return E.set(De,Ye)},this.setSize=function(E,V,j=!0){if(se.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}De=E,Ye=V,t.width=Math.floor(E*we),t.height=Math.floor(V*we),j===!0&&(t.style.width=E+"px",t.style.height=V+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(De*we,Ye*we).floor()},this.setDrawingBufferSize=function(E,V,j){De=E,Ye=V,we=j,t.width=Math.floor(E*j),t.height=Math.floor(V*j),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(y===Ln){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ue)},this.getViewport=function(E){return E.copy(qe)},this.setViewport=function(E,V,j,Z){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,V,j,Z),k.viewport(ue.copy(qe).multiplyScalar(yt()).round())},this.getScissor=function(E){return E.copy(Qe)},this.setScissor=function(E,V,j,Z){E.isVector4?Qe.set(E.x,E.y,E.z,E.w):Qe.set(E,V,j,Z),k.scissor(Re.copy(Qe).multiplyScalar(yt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(E){k.setScissorTest(tt=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){vt=E},this.getClearColor=function(E){return E.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,j=!0){let Z=0;if(E){let $=!1;if(X!==null){let Me=X.texture.format;$=g.has(Me)}if($){let Me=X.texture.type,Fe=m.has(Me),be=_e.getClearColor(),Ce=_e.getClearAlpha(),Xe=be.r,Je=be.g,gt=be.b;Fe?(M[0]=Xe,M[1]=Je,M[2]=gt,M[3]=Ce,W.clearBufferuiv(W.COLOR,0,M)):(C[0]=Xe,C[1]=Je,C[2]=gt,C[3]=Ce,W.clearBufferiv(W.COLOR,0,C))}else Z|=W.COLOR_BUFFER_BIT}V&&(Z|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&W.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),b=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),F!==null&&F.dispose(),_e.dispose(),ye.dispose(),Q.dispose(),Ze.dispose(),Ge.dispose(),L.dispose(),ce.dispose(),q.dispose(),Te.dispose(),Ae.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Kr),se.removeEventListener("sessionend",_o),Si.stop()};function ot(E){E.preventDefault(),xa("WebGLRenderer: Context Lost."),_=!0}function Oe(){xa("WebGLRenderer: Context Restored."),_=!1;let E=_t.autoReset,V=ge.enabled,j=ge.autoUpdate,Z=ge.needsUpdate,$=ge.type;He(),_t.autoReset=E,ge.enabled=V,ge.autoUpdate=j,ge.needsUpdate=Z,ge.type=$}function Ee(E){je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function st(E){let V=E.target;V.removeEventListener("dispose",st),zt(V)}function zt(E){an(E),Ge.remove(E)}function an(E){let V=Ge.get(E).programs;V!==void 0&&(V.forEach(function(j){re.releaseProgram(j)}),(E.isShaderMaterial||E.isNodeMaterial)&&re.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,j,Z,$,Me){V===null&&(V=nt);let Fe=$.isMesh&&$.matrixWorld.determinantAffine()<0,be=Ti(E,V,j,Z,$);k.setMaterial(Z,Fe);let Ce=j.index,Xe=1;if(Z.wireframe===!0){if(Ce=q.getWireframeAttribute(j),Ce===void 0)return;Xe=2}let Je=j.drawRange,gt=j.attributes.position,Ue=Je.start*Xe,rt=(Je.start+Je.count)*Xe;Me!==null&&(Ue=Math.max(Ue,Me.start*Xe),rt=Math.min(rt,(Me.start+Me.count)*Xe)),Ce!==null?(Ue=Math.max(Ue,0),rt=Math.min(rt,Ce.count)):gt!=null&&(Ue=Math.max(Ue,0),rt=Math.min(rt,gt.count));let It=rt-Ue;if(It<0||It===1/0)return;Te.setup($,Z,be,j,Ce);let At,Ct=ne;if(Ce!==null&&(At=T.get(Ce),Ct=he,Ct.setIndex(At)),$.isMesh)Z.wireframe===!0?(k.setLineWidth(Z.wireframeLinewidth*yt()),Ct.setMode(W.LINES)):Ct.setMode(W.TRIANGLES);else if($.isLine){let on=Z.linewidth;on===void 0&&(on=1),k.setLineWidth(on*yt()),$.isLineSegments?Ct.setMode(W.LINES):$.isLineLoop?Ct.setMode(W.LINE_LOOP):Ct.setMode(W.LINE_STRIP)}else $.isPoints?Ct.setMode(W.POINTS):$.isSprite&&Ct.setMode(W.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Ct.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let on=$._multiDrawStarts,ze=$._multiDrawCounts,tn=$._multiDrawCount,bt=Ce?T.get(Ce).bytesPerElement:1,qi=Ge.get(Z).currentProgram.getUniforms();for(let nn=0;nn<tn;nn++)qi.setValue(W,"_gl_DrawID",nn),Ct.render(on[nn]/bt,ze[nn])}else if($.isInstancedMesh)Ct.renderInstances(Ue,It,$.count);else if(j.isInstancedBufferGeometry){let on=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ze=Math.min(j.instanceCount,on);Ct.renderInstances(Ue,It,ze)}else Ct.render(Ue,It)};function ri(E,V,j,Z){b!==null&&E.isNodeMaterial&&b.setObject(Z,E),fe===!0&&te.setState(E,j,!1),E.transparent===!0&&E.side===Kt&&E.forceSinglePass===!1?(E.side=wn,E.needsUpdate=!0,ws(E,V,Z),E.side=_s,E.needsUpdate=!0,ws(E,V,Z),E.side=Kt):ws(E,V,Z)}this.compile=function(E,V,j=null){j===null&&(j=E),b!==null&&b.renderStart(E,V,j),w=Q.get(j),w.init(V),S.push(w),j.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),E!==j&&E.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),b!==null&&b.updateLights(w.state.lightsArray),Ne=this.localClippingEnabled,fe=te.init(this.clippingPlanes,Ne),fe===!0&&te.setGlobalState(this.clippingPlanes,V),b!==null&&ge.render(w.state.shadowsArray,j,V);let Z=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Me=$.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let be=Me[Fe];ri(be,j,V,$),Z.add(be)}else ri(Me,j,V,$),Z.add(Me)}),w=S.pop(),b!==null&&b.renderEnd(),Z},this.compileAsync=function(E,V,j=null){let Z=this.compile(E,V,j);return new Promise($=>{function Me(){if(Z.forEach(function(Fe){let Ce=Ge.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&Z.delete(Fe)}),Z.size===0){$(E);return}setTimeout(Me,10)}dt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Xn=null;function js(E){Xn&&Xn(E)}function Kr(){Si.stop()}function _o(){Si.start()}let Si=new Uf;Si.setAnimationLoop(js),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(E){Xn=E,se.setAnimationLoop(E),E===null?Si.stop():Si.start()},se.addEventListener("sessionstart",Kr),se.addEventListener("sessionend",_o),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;b!==null&&b.renderStart(E,V);let j=se.enabled===!0&&se.isPresenting===!0,Z=F!==null&&(X===null||j)&&F.begin(D,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(V),V=se.getCamera()),E.isScene===!0&&E.onBeforeRender(D,E,V,X),w=Q.get(E,S.length),w.init(V),w.state.textureUnits=Ze.getTextureUnits(),S.push(w),xe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ve.setFromArrayCamera(V):oe.setFromProjectionMatrix(xe,$n,V.reversedDepth),Ne=this.localClippingEnabled,fe=te.init(this.clippingPlanes,Ne),N=ye.get(E,x.length),N.init(),x.push(N),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Fe=D.xr.getDepthSensingMesh();Fe!==null&&Ks(Fe,V,-1/0,D.sortObjects)}Ks(E,V,0,D.sortObjects),N.finish(),b!==null&&b.updateLights(w.state.lightsArray),D.sortObjects===!0&&N.sort(Le,vt),ft=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ft&&_e.addToRenderList(N,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&te.beginShadows();let $=w.state.shadowsArray;if(ge.render($,E,V),fe===!0&&te.endShadows(),(Z&&F.hasRenderPass())===!1){let Fe=N.opaque,be=N.transmissive;if(w.setupLights(),V.isArrayCamera){let Ce=V.cameras;if(be.length>0)for(let Xe=0,Je=Ce.length;Xe<Je;Xe++){let gt=Ce[Xe];bi(Fe,be,E,gt)}ft&&_e.render(E);for(let Xe=0,Je=Ce.length;Xe<Je;Xe++){let gt=Ce[Xe];vo(N,E,gt,gt.viewport)}}else be.length>0&&bi(Fe,be,E,V),ft&&_e.render(E),vo(N,E,V)}X!==null&&U===0&&(Ze.updateMultisampleRenderTarget(X),Ze.updateRenderTargetMipmap(X)),Z&&F.end(D),E.isScene===!0&&E.onAfterRender(D,E,V),Te.resetDefaultState(),Y=-1,K=null,S.pop(),S.length>0?(w=S[S.length-1],Ze.setTextureUnits(w.state.textureUnits),fe===!0&&te.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?N=x[x.length-1]:N=null,b!==null&&b.renderEnd()};function Ks(E,V,j,Z){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Fe=V.isArrayCamera?ve:oe;if(!E.frustumCulled||E.intersectsFrustum(Fe)){Z&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);let be=ce.update(E),Ce=E.material;Ce.visible&&N.push(E,be,Ce,j,Ve.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let Fe=V.isArrayCamera?ve:oe;if(!E.frustumCulled||E.intersectsFrustum(Fe)){let be=ce.update(E),Ce=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ve.copy(be.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(Ce)){let Xe=be.groups;for(let Je=0,gt=Xe.length;Je<gt;Je++){let Ue=Xe[Je],rt=Ce[Ue.materialIndex];rt&&rt.visible&&N.push(E,be,rt,j,Ve.z,Ue,V)}}else Ce.visible&&N.push(E,be,Ce,j,Ve.z,null,V)}}}let Me=E.children;for(let Fe=0,be=Me.length;Fe<be;Fe++)Ks(Me[Fe],V,j,Z)}function vo(E,V,j,Z){let{opaque:$,transmissive:Me,transparent:Fe}=E;w.setupLightsView(j),fe===!0&&te.setGlobalState(D.clippingPlanes,j),Z&&k.viewport(ue.copy(Z)),$.length>0&&Un($,V,j),Me.length>0&&Un(Me,V,j),Fe.length>0&&Un(Fe,V,j),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function bi(E,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Ue=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Wt(1,1,{generateMipmaps:!0,type:Ue?$t:Ln,minFilter:Ws,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Me=w.state.transmissionRenderTarget[Z.id],Fe=Z.viewport||ue;Me.setSize(Fe.z*D.transmissionResolutionScale,Fe.w*D.transmissionResolutionScale);let be=D.getRenderTarget(),Ce=D.getActiveCubeFace(),Xe=D.getActiveMipmapLevel();D.setRenderTarget(Me),D.getClearColor(ie),Se=D.getClearAlpha(),Se<1&&D.setClearColor(16777215,.5),D.clear(),ft&&_e.render(j);let Je=D.toneMapping;D.toneMapping=Ui;let gt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),fe===!0&&te.setGlobalState(D.clippingPlanes,Z),Un(E,j,Z),Ze.updateMultisampleRenderTarget(Me),Ze.updateRenderTargetMipmap(Me),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let rt=0,It=V.length;rt<It;rt++){let At=V[rt],{object:Ct,geometry:on,material:ze,group:tn}=At;if(ze.side===Kt&&Ct.layers.test(Z.layers)){let bt=ze.side;ze.side=wn,ze.needsUpdate=!0,Qs(Ct,j,Z,on,ze,tn),ze.side=bt,ze.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ze.updateMultisampleRenderTarget(Me),Ze.updateRenderTargetMipmap(Me))}D.setRenderTarget(be,Ce,Xe),D.setClearColor(ie,Se),gt!==void 0&&(Z.viewport=gt),D.toneMapping=Je}function Un(E,V,j){let Z=V.isScene===!0?V.overrideMaterial:null;for(let $=0,Me=E.length;$<Me;$++){let Fe=E[$],{object:be,geometry:Ce,group:Xe}=Fe,Je=Fe.material;Je.allowOverride===!0&&Z!==null&&(Je=Z),be.layers.test(j.layers)&&Qs(be,V,j,Ce,Je,Xe)}}function Qs(E,V,j,Z,$,Me){b!==null&&$.isNodeMaterial&&b.setObject(E,$),E.onBeforeRender(D,V,j,Z,$,Me),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(D,V,j,Z,E,Me),$.transparent===!0&&$.side===Kt&&$.forceSinglePass===!1?($.side=wn,$.needsUpdate=!0,D.renderBufferDirect(j,V,Z,$,E,Me),$.side=_s,$.needsUpdate=!0,D.renderBufferDirect(j,V,Z,$,E,Me),$.side=Kt):D.renderBufferDirect(j,V,Z,$,E,Me),E.onAfterRender(D,V,j,Z,$,Me)}function Fn(E){let V=0;for(let j of E)j.texture!==null&&V++;return V}function ws(E,V,j){V.isScene!==!0&&(V=nt);let Z=Ge.get(E),$=w.state.lights,Me=w.state.shadowsArray,Fe=$.state.version,be=re.getParameters(E,$.state,Me,V,j,w.state.lightProbeGridArray),Ce=re.getProgramCacheKey(be),Xe=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let Je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=L.get(E.envMap||Z.environment,Je),Z.envMapRotation=Z.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",st),Xe=new Map,Z.programs=Xe,Z.programVariants=new Map);let gt=Xe.get(Ce);if(gt!==void 0){if(Z.currentProgram===gt&&Z.lightsStateVersion===Fe)return yo(E,be),gt}else be.uniforms=re.getUniforms(E),b!==null&&E.isNodeMaterial&&b.build(E,j,be),E.onBeforeCompile(be,D),gt=re.acquireProgram(be,Ce),Xe.set(Ce,gt),Z.uniforms=be.uniforms;let Ue=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=te.uniform),yo(E,be),Z.needsLights=ea(E),Z.lightsStateVersion=Fe,Z.needsLights&&(Ue.ambientLightColor.value=$.state.ambient,Ue.sunLights.value=$.state.sun,Ue.sunLightShadows.value=$.state.sunShadow,Ue.directionalLights.value=$.state.directional,Ue.directionalLightShadows.value=$.state.directionalShadow,Ue.spotLights.value=$.state.spot,Ue.spotLightShadows.value=$.state.spotShadow,Ue.rectAreaLights.value=$.state.rectArea,Ue.ltc_1.value=$.state.rectAreaLTC1,Ue.ltc_2.value=$.state.rectAreaLTC2,Ue.pointLights.value=$.state.point,Ue.pointLightShadows.value=$.state.pointShadow,Ue.hemisphereLights.value=$.state.hemi,Ue.sunShadowMatrix.value=$.state.sunShadowMatrix,Ue.sunShadowCascade.value=$.state.sunShadowCascade,Ue.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ue.spotLightMatrix.value=$.state.spotLightMatrix,Ue.spotLightMap.value=$.state.spotLightMap,Ue.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Fn(w.state.lightProbeGridArray),Z.currentProgram=gt,Z.uniformsList=null,gt}function $c(E,V,j,Z,$){let Me=Ge.get(E),Fe=Me.currentProgram.id+","+Z+","+$,be=Me.programVariants.get(Fe);return be===void 0?(be=ws(E,V,j),Me.programVariants.set(Fe,be)):(Me.currentProgram=be,Me.uniformsList=null,Me.outputColorSpace=Z,Me.toneMapping=$),be}function rs(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=kr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function yo(E,V){let j=Ge.get(E);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Ti(E,V,j,Z,$){V.isScene!==!0&&(V=nt),Ze.resetTextureUnits();let Me=V.fog,Fe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,be=X===null?D.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:xt.workingColorSpace,Ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Xe=L.get(Z.envMap||Fe,Ce),Je=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,gt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ue=!!j.morphAttributes.position,rt=!!j.morphAttributes.normal,It=!!j.morphAttributes.color,At=Ui;Z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(At=D.toneMapping);let Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,on=Ct!==void 0?Ct.length:0,ze=Ge.get(Z),tn=w.state.lights;if(fe===!0&&(Ne===!0||E!==K)){let Pt=E===K&&Z.id===Y;te.setState(Z,E,Pt)}let bt=!1,qi=!1;Z.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==tn.state.version||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==Xe||Z.fog===!0&&ze.fog!==Me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==te.numPlanes||ze.numIntersection!==te.numIntersection)||ze.vertexAlphas!==Je||ze.vertexTangents!==gt||ze.morphTargets!==Ue||ze.morphNormals!==rt||ze.morphColors!==It||ze.morphTargetsCount!==on||ze.numLightProbeGrids!==Fn(w.state.lightProbeGridArray)?bt=!0:(ze.outputColorSpace!==be||ze.toneMapping!==At)&&(qi=!0):(bt=!0,ze.__version=Z.version);let nn=ze.currentProgram;(bt===!0||qi===!0)&&(nn=qi===!0?$c(Z,V,$,be,At):ws(Z,V,$),b&&Z.isNodeMaterial&&b.onUpdateProgram(Z,nn,ze));let Ai=!1,ai=!1,wi=!1,Mt=nn.getUniforms(),qt=ze.uniforms;if(k.useProgram(nn.program)&&(Ai=!0,ai=!0,wi=!0),Z.id!==Y&&(Y=Z.id,ai=!0),Ai||K!==E){k.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Mt.setValue(W,"projectionMatrix",E.projectionMatrix),Mt.setValue(W,"viewMatrix",E.matrixWorldInverse);let kt=Mt.map.cameraPosition;kt!==void 0&&kt.setValue(W,at.setFromMatrixPosition(E.matrixWorld)),et.logarithmicDepthBuffer&&Mt.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Mt.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,ai=!0,wi=!0)}if(ze.needsLights&&(tn.state.sunShadowMap.length>0&&Mt.setValue(W,"sunShadowMap",tn.state.sunShadowMap,Ze),tn.state.directionalShadowMap.length>0&&Mt.setValue(W,"directionalShadowMap",tn.state.directionalShadowMap,Ze),tn.state.spotShadowMap.length>0&&Mt.setValue(W,"spotShadowMap",tn.state.spotShadowMap,Ze),tn.state.pointShadowMap.length>0&&Mt.setValue(W,"pointShadowMap",tn.state.pointShadowMap,Ze)),$.isSkinnedMesh){Mt.setOptional(W,$,"bindMatrix"),Mt.setOptional(W,$,"bindMatrixInverse");let Pt=$.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),Mt.setValue(W,"boneTexture",Pt.boneTexture,Ze))}$.isBatchedMesh&&(Mt.setOptional(W,$,"batchingTexture"),Mt.setValue(W,"batchingTexture",$._matricesTexture,Ze),Mt.setOptional(W,$,"batchingIdTexture"),Mt.setValue(W,"batchingIdTexture",$._indirectTexture,Ze),Mt.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&Mt.setValue(W,"batchingColorTexture",$._colorsTexture,Ze));let Mn=j.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&O.update($,j,nn),(ai||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,Mt.setValue(W,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(qt.envMapIntensity.value=V.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=wv()),ai){if(Mt.setValue(W,"toneMappingExposure",D.toneMappingExposure),ze.needsLights&&Qr(qt,wi),Me&&Z.fog===!0&&de.refreshFogUniforms(qt,Me),de.refreshMaterialUniforms(qt,Z,we,Ye,w.state.transmissionRenderTarget[E.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Pt=A,kt=0;for(let Zt of w.state.lightProbeGridArray)Zt.texture!==null&&(Pt.textures[kt]=Zt.texture,Pt.min[kt]=Zt.boundingBox.min,Pt.max[kt]=Zt.boundingBox.max,Pt.resolution[kt]=Zt.resolution,Pt.intensity[kt]=Zt.intensity,kt++);for(let Zt in Pt)Pt[Zt].length=kt;qt.probesSH.value=Pt.textures,qt.probesMin.value=Pt.min,qt.probesMax.value=Pt.max,qt.probesResolution.value=Pt.resolution,qt.probesIntensity.value=Pt.intensity}kr.upload(W,rs(ze),qt,Ze)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(kr.upload(W,rs(ze),qt,Ze),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Mt.setValue(W,"center",$.center),Mt.setValue(W,"modelViewMatrix",$.modelViewMatrix),Mt.setValue(W,"normalMatrix",$.normalMatrix),Mt.setValue(W,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let Pt=Z.uniformsGroups;for(let kt=0,Zt=Pt.length;kt<Zt;kt++){let er=Pt[kt];Ae.update(er,nn),Ae.bind(er,nn)}}return nn}function Qr(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function ea(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,V,j){let Z=Ge.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=V,Ge.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let j=Ge.get(E);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,j=0){X=E,B=V,U=j;let Z=null,$=!1,Me=!1;if(E){let be=Ge.get(E);if(be.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(W.FRAMEBUFFER,be.__webglFramebuffer),ue.copy(E.viewport),Re.copy(E.scissor),$e=E.scissorTest,k.viewport(ue),k.scissor(Re),k.setScissorTest($e),Y=-1;return}else if(be.__webglFramebuffer===void 0)Ze.setupRenderTarget(E);else if(be.__hasExternalTextures)Ze.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Je=E.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&Ge.has(Je)&&(E.width!==Je.image.width||E.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(E)}}let Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let Xe=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[V])?Z=Xe[V][j]:Z=Xe[V],$=!0):E.samples>0&&Ze.useMultisampledRTT(E)===!1?Z=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?Z=Xe[j]:Z=Xe,ue.copy(E.viewport),Re.copy(E.scissor),$e=E.scissorTest}else ue.copy(qe).multiplyScalar(we).round(),Re.copy(Qe).multiplyScalar(we).round(),$e=tt;if(j!==0&&(Z=v),k.bindFramebuffer(W.FRAMEBUFFER,Z)&&k.drawBuffers(E,Z),k.viewport(ue),k.scissor(Re),k.setScissorTest($e),$){let be=Ge.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,j)}else if(Me){let be=V;for(let Ce=0;Ce<E.textures.length;Ce++){let Xe=Ge.get(E.textures[Ce]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ce,Xe.__webglTexture,j,be)}}else if(E!==null&&j!==0){let be=Ge.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,be.__webglTexture,j)}Y=-1};function Ei(E){let V=Ge.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=et.textureFormatReadable(E.format),V.__typeReadable=et.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,j,Z,$,Me,Fe,be=0){if(!(E&&E.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Xe=k.getBoundFramebuffer(W.READ_FRAMEBUFFER);k.bindFramebuffer(W.READ_FRAMEBUFFER,Ce);try{let Je=E.textures[be],gt=Je.format,Ue=Je.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+be);let rt=Ei(Je);if(rt.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Z&&j>=0&&j<=E.height-$&&W.readPixels(V,j,Z,$,me.convert(gt),me.convert(Ue),Me)}finally{k.bindFramebuffer(W.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,V,j,Z,$,Me,Fe,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(V>=0&&V<=E.width-Z&&j>=0&&j<=E.height-$){let Xe=k.getBoundFramebuffer(W.READ_FRAMEBUFFER);k.bindFramebuffer(W.READ_FRAMEBUFFER,Ce);let Je=E.textures[be],gt=Je.format,Ue=Je.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+be);let rt=Ei(Je);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,It),W.bufferData(W.PIXEL_PACK_BUFFER,Me.byteLength,W.STREAM_READ),W.readPixels(V,j,Z,$,me.convert(gt),me.convert(Ue),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),k.bindFramebuffer(W.READ_FRAMEBUFFER,Xe);let At=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await tf(W,At,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,It),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Me),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(It),W.deleteSync(At),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,j=0){let Z=Math.pow(2,-j),$=Math.floor(E.image.width*Z),Me=Math.floor(E.image.height*Z),Fe=V!==null?V.x:0,be=V!==null?V.y:0;Ze.setTexture2D(E,0),k.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,j,0,0,Fe,be,$,Me),k.unbindTexture()},this.copyTextureToTexture=function(E,V,j=null,Z=null,$=0,Me=0){let Fe,be,Ce,Xe,Je,gt,Ue,rt,It,At=E.isCompressedTexture?E.mipmaps[Me]:E.image;if(j!==null)Fe=j.max.x-j.min.x,be=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,Je=j.min.y,gt=j.isBox3?j.min.z:0;else{let Mt=Math.pow(2,-$);Fe=Math.floor(E.width*Mt),be=Math.floor(E.height*Mt),E.isDataArrayTexture?Ce=At.depth:E.isData3DTexture?Ce=Math.floor(At.depth*Mt):Ce=1,Xe=0,Je=0,gt=0}Z!==null?(Ue=Z.x,rt=Z.y,It=Z.z):(Ue=0,rt=0,It=0);let Ct=me.convert(V.format),on=me.convert(V.type),ze;V.isData3DTexture?(Ze.setTexture3D(V,0),ze=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ze.setTexture2DArray(V,0),ze=W.TEXTURE_2D_ARRAY):(Ze.setTexture2D(V,0),ze=W.TEXTURE_2D),k.activeTexture(W.TEXTURE0),k.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let tn=k.getParameter(W.UNPACK_ROW_LENGTH),bt=k.getParameter(W.UNPACK_IMAGE_HEIGHT),qi=k.getParameter(W.UNPACK_SKIP_PIXELS),nn=k.getParameter(W.UNPACK_SKIP_ROWS),Ai=k.getParameter(W.UNPACK_SKIP_IMAGES);k.pixelStorei(W.UNPACK_ROW_LENGTH,At.width),k.pixelStorei(W.UNPACK_IMAGE_HEIGHT,At.height),k.pixelStorei(W.UNPACK_SKIP_PIXELS,Xe),k.pixelStorei(W.UNPACK_SKIP_ROWS,Je),k.pixelStorei(W.UNPACK_SKIP_IMAGES,gt);let ai=E.isDataArrayTexture||E.isData3DTexture,wi=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Mt=Ge.get(E),qt=Ge.get(V),Mn=Ge.get(Mt.__renderTarget),Pt=Ge.get(qt.__renderTarget);k.bindFramebuffer(W.READ_FRAMEBUFFER,Mn.__webglFramebuffer),k.bindFramebuffer(W.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let kt=0;kt<Ce;kt++)ai&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,$,gt+kt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.get(V).__webglTexture,Me,It+kt)),W.blitFramebuffer(Xe,Je,Xe+Fe,Je+be,Ue,rt,Ue+Fe,rt+be,W.DEPTH_BUFFER_BIT,W.NEAREST);k.bindFramebuffer(W.READ_FRAMEBUFFER,null),k.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||Ge.has(E)){let Mt=Ge.get(E),qt=Ge.get(V);k.bindFramebuffer(W.READ_FRAMEBUFFER,P),k.bindFramebuffer(W.DRAW_FRAMEBUFFER,I);for(let Mn=0;Mn<Ce;Mn++)ai?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mt.__webglTexture,$,gt+Mn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mt.__webglTexture,$),wi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.__webglTexture,Me,It+Mn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,qt.__webglTexture,Me),$!==0?W.blitFramebuffer(Xe,Je,Xe+Fe,Je+be,Ue,rt,Ue+Fe,rt+be,W.COLOR_BUFFER_BIT,W.NEAREST):wi?W.copyTexSubImage3D(ze,Me,Ue,rt,It+Mn,Xe,Je,Fe,be):W.copyTexSubImage2D(ze,Me,Ue,rt,Xe,Je,Fe,be);k.bindFramebuffer(W.READ_FRAMEBUFFER,null),k.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else wi?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(ze,Me,Ue,rt,It,Fe,be,Ce,Ct,on,At.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(ze,Me,Ue,rt,It,At.width,At.height,Ce,Ct,At.data):W.texSubImage3D(ze,Me,Ue,rt,It,Fe,be,Ce,Ct,on,At):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Me,Ue,rt,Fe,be,Ct,on,At.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Me,Ue,rt,At.width,At.height,Ct,At.data):W.texSubImage2D(W.TEXTURE_2D,Me,Ue,rt,Fe,be,Ct,on,At);k.pixelStorei(W.UNPACK_ROW_LENGTH,tn),k.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt),k.pixelStorei(W.UNPACK_SKIP_PIXELS,qi),k.pixelStorei(W.UNPACK_SKIP_ROWS,nn),k.pixelStorei(W.UNPACK_SKIP_IMAGES,Ai),Me===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(ze),k.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&Ze.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ze.setTextureCube(E,0):E.isData3DTexture?Ze.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ze.setTexture2DArray(E,0):Ze.setTexture2D(E,0),k.unbindTexture()},this.resetState=function(){B=0,U=0,X=null,k.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rv=new ks(-1,1,1,-1,0,1),yu=class extends Ut{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},Cv=new yu,Ss=class{constructor(e){this._mesh=new ut(Cv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Wr=class extends Wn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xi.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ss(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var co=class extends Wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rc=class extends Wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Cc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$t}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wr(Vr),this.copyPass.material.blending=es,this.timer=new Wa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}co!==void 0&&(a instanceof co?n=!0:a instanceof Rc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pc=class extends Wn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Xf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qr=class i extends Wn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(r,a,{type:$t,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Wt(r,a,{type:$t,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Wt(r,a,{type:$t,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Xf;this.highPassUniforms=xi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xi.clone(Vr.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader,premultipliedAlpha:!0,blending:Qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Pn,this._fsQuad=new Ss(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ft({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};qr.BlurDirectionX=new le(1,0);qr.BlurDirectionY=new le(0,1);var ho={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ic=class extends Wn{constructor(){super(),this.isOutputPass=!0,this.uniforms=xi.clone(ho.uniforms),this.material=new Nr({name:ho.name,uniforms:this.uniforms,vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader}),this._fsQuad=new Ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Za&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var uo=class i extends ut{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new We(t.color):new We(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Bn,u=new H,d=new H,f=new H,p=new wt,y=new H(0,0,-1),g=new Rt,m=new H,M=new H,C=new Rt,A=new wt,N=new Wt(r,a,{samples:c,type:$t}),w=new Ft({name:l.name!==void 0?l.name:"unspecified",uniforms:xi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=N.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=A,this.material=w,this.onBeforeRender=function(x,S,F){let D=this.getReflectionCamera(F);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(F.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(d,f),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(d),p.extractRotation(F.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(f),M.subVectors(d,y),M.reflect(u).negate(),M.add(d),D.position.copy(m),D.up.set(0,1,0),D.up.applyMatrix4(p),D.up.reflect(u),D.lookAt(M),D.far=F.far,D.updateMatrixWorld(),D.projectionMatrix.copy(F.projectionMatrix),D.projectionMatrix.elements[8]*=-1,D.projectionMatrix.elements[12]*=-1,A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(D.projectionMatrix),A.multiply(D.matrixWorldInverse),A.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(D.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let b=D.projectionMatrix;D.isOrthographicCamera?(C.x=(Math.sign(g.x)+b.elements[8])/b.elements[0],C.y=(Math.sign(g.y)+b.elements[9])/b.elements[5],C.z=-F.far,C.w=1):(C.x=(Math.sign(g.x)+b.elements[8])/b.elements[0],C.y=(Math.sign(g.y)+b.elements[9])/b.elements[5],C.z=-1,C.w=(1+b.elements[10])/b.elements[14]),g.multiplyScalar(2/g.dot(C)),b.elements[2]=g.x,b.elements[6]=g.y,D.isOrthographicCamera?(b.elements[10]=g.z-o,b.elements[14]=g.w-1):(b.elements[10]=g.z+1-o,b.elements[14]=g.w),n.visible=!1;let v=x.getRenderTarget(),P=x.xr.enabled,I=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(N),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(S,D),x.xr.enabled=P,x.shadowMap.autoUpdate=I,x.setRenderTarget(v);let B=F.viewport;B!==void 0&&x.state.viewport(B),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return N},this.dispose=()=>{super.dispose(),N.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let S=this._reflectionCameras.get(x);return S===void 0&&(S=x.clone(),this._reflectionCameras.set(x,S)),S}}};uo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Dc=7,xn=i=>{Dc=i},J=(i=1,e)=>{Dc=Dc*16807%2147483647;let t=(Dc-1)/2147483646;return e===void 0?t*i:i+t*(e-i)},ke=(i,e,t)=>new H(i,e,t),Bi=(i,e,t)=>Math.min(t,Math.max(e,i)),Ys=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Mu=i=>Math.atan2(Math.sin(i),Math.cos(i)),Lc=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Pv=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Lc(t,n)*(1-a)+Lc(t+1,n)*a)*(1-o)+(Lc(t,n+1)*(1-a)+Lc(t+1,n+1)*a)*o},_i=(i,e,t=5)=>{let n=.5,s=0;for(let r=0;r<t;r++)s+=n*Pv(i,e),i=i*2.03+7,e=e*2.03+3,n*=.5;return s},Lt=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d",{willReadFrequently:!0}),i,e),n},fo=i=>{let e=new In(i);return e.wrapS=e.wrapT=yr,e.anisotropy=8,e.colorSpace=Xt,e},ei=(i,e,t,n,s)=>{let r=i.getImageData(0,0,e,t),a=r.data,o=3,l=Math.ceil(e/o),c=new Float32Array(l*Math.ceil(t/o));for(let h=0;h<c.length;h++)c[h]=1-s+s*2*_i(h%l*o/n,Math.floor(h/l)*o/n,4);for(let h=0;h<t;h++)for(let u=0;u<e;u++){let d=c[(h/o|0)*l+(u/o|0)]+(Math.random()-.5)*.08,f=(h*e+u)*4;a[f]*=d,a[f+1]*=d,a[f+2]*=d}i.putImageData(r,0,0)};var _n={atelier:{x0:-4,x1:4,z0:.3,z1:7,alto:3.5},galeria:{x0:-2.6,x1:2.6,z0:-32,z1:0,alto:5.2},biblioteca:{x0:3,x1:10.6,z0:-9.8,z1:-2,alto:4.2},corredor:{x0:7,x1:9,z0:-17.8,z1:-10.2,alto:2.7},musica:{x0:3,x1:10.6,z0:-28,z1:-18.2,alto:4.4},jantar:{x0:11,x1:19,z0:-12,z1:-2,alto:4},quarto:{x0:11,x1:19,z0:-22,z1:-12.4,alto:3.5},espelhos:{x0:11,x1:19,z0:-32,z1:-22.4,alto:4.2},estufa:{x0:19.4,x1:29,z0:-12,z1:-2,alto:4.6},rouparia:{x0:19.4,x1:29,z0:-22,z1:-12.4,alto:3.2},arquivo:{x0:19.4,x1:29,z0:-32,z1:-22.4,alto:3.6}},Yr=[{x0:-.8,x1:.8,z0:0,z1:.3,eixo:"z",alto:2.4},{x0:2.6,x1:3,z0:-6.7,z1:-5.3,eixo:"x",alto:2.5},{x0:2.6,x1:3,z0:-22.7,z1:-21.3,eixo:"x",alto:2.5},{x0:7.3,x1:8.7,z0:-10.2,z1:-9.8,eixo:"z",alto:2.4},{x0:7.3,x1:8.7,z0:-18.2,z1:-17.8,eixo:"z",alto:2.4},{x0:10.6,x1:11,z0:-6.7,z1:-5.4,eixo:"x",alto:2.4},{x0:10.6,x1:11,z0:-24.7,z1:-23.3,eixo:"x",alto:2.4},{x0:14,x1:15.4,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:14,x1:15.4,z0:-22.4,z1:-22,eixo:"z",alto:2.4},{x0:19,x1:19.4,z0:-6.3,z1:-4.9,eixo:"x",alto:2.4},{x0:23.5,x1:24.9,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:23.5,x1:24.9,z0:-22.4,z1:-22,eixo:"z",alto:2.4},{x0:19,x1:19.4,z0:-27.9,z1:-26.5,eixo:"x",alto:2.4}],Xr=[],Tt=(i,e,t,n,s=!0)=>Xr.push({x0:i,x1:e,z0:t,z1:n,alto:s}),Zs=[{id:"quarto",chave:"bronze",x:14.7,z:-12.2,x0:14,x1:15.4,z0:-12.35,z1:-12.05,eixo:"z"},{id:"espelhosN",chave:"prata",x:14.7,z:-22.2,x0:14,x1:15.4,z0:-22.35,z1:-22.05,eixo:"z"},{id:"espelhosO",chave:"prata",x:10.8,z:-24,x0:10.65,x1:10.95,z0:-24.7,z1:-23.3,eixo:"x"},{id:"espelhosE",chave:"prata",x:19.2,z:-27.2,x0:19.05,x1:19.35,z0:-27.9,z1:-26.5,eixo:"x"},{id:"arquivo",chave:"ferro",x:24.2,z:-22.2,x0:23.5,x1:24.9,z0:-22.35,z1:-22.05,eixo:"z"}],Yf=i=>{i.bloco={x0:i.x0,x1:i.x1,z0:i.z0,z1:i.z1,alto:!0},Xr.push(i.bloco)},Zf=i=>{let e=Xr.indexOf(i.bloco);e>=0&&Xr.splice(e,1)},vn=(i,e)=>Object.keys(_n).find(t=>{let n=_n[t];return i>=n.x0&&i<=n.x1&&e>=n.z0&&e<=n.z1})??null,$f=(i,e,t)=>{for(let n in _n){let s=_n[n];if(i>=s.x0+t&&i<=s.x1-t&&e>=s.z0+t&&e<=s.z1-t)return!0}for(let n of Yr){let s=t+.02;if(n.eixo==="z"?i>=n.x0+t&&i<=n.x1-t&&e>=n.z0-s&&e<=n.z1+s:e>=n.z0+t&&e<=n.z1-t&&i>=n.x0-s&&i<=n.x1+s)return!0}return!1},$s=(i,e,t)=>{if(!$f(i,e,t))return!1;for(let n of Xr)if(i>n.x0-t&&i<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!1;return!0},Zr=(i,e,t,n)=>{let s=Math.hypot(t-i,n-e),r=Math.ceil(s/.08);for(let a=1;a<r;a++){let o=i+(t-i)*a/r,l=e+(n-e)*a/r;if(!$f(o,l,0))return!1;for(let c of Xr)if(c.alto&&o>c.x0&&o<c.x1&&l>c.z0&&l<c.z1)return!1}return!0},ss=.35,Su=-4.2,bu=-32.4,Dt=97,bs=113,Nc=class{static NX=Dt;constructor(e,t=()=>!0){this.ok=new Uint8Array(Dt*bs),this.d=new Uint16Array(Dt*bs),this.fila=new Int32Array(Dt*bs),this.raio=e,this.pode=t,this.refazer()}refazer(){let{raio:e,pode:t}=this;for(let n=0;n<bs;n++)for(let s=0;s<Dt;s++){let[r,a]=this.centro(s,n);this.ok[n*Dt+s]=$s(r,a,e)&&t(r,a)?1:0}}centro(e,t){return[Su+(e+.5)*ss,bu+(t+.5)*ss]}celula(e,t){let n=Math.floor((e-Su)/ss),s=Math.floor((t-bu)/ss),r=-1,a=1e9;for(let o=0;o<=4&&r<0;o++)for(let l=s-o;l<=s+o;l++)for(let c=n-o;c<=n+o;c++){if(c<0||l<0||c>=Dt||l>=bs||!this.ok[l*Dt+c])continue;let[h,u]=this.centro(c,l),d=Math.hypot(h-e,u-t);d<a&&(a=d,r=l*Dt+c)}return r}apontar(e,t){this.d.fill(65535);let n=this.celula(e,t);if(n<0)return;let s=0,r=0;for(this.fila[r++]=n,this.d[n]=0;s<r;){let a=this.fila[s++],o=a%Dt,l=this.d[a]+1;for(let c of[o>0?a-1:-1,o<Dt-1?a+1:-1,a-Dt,a+Dt])c>=0&&c<Dt*bs&&this.ok[c]&&this.d[c]===65535&&(this.d[c]=l,this.fila[r++]=c)}}seguinte(e,t){let n=this.celula(e,t);if(n<0)return null;let s=n,r=n%Dt,a=n/Dt|0;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=r+l,h=a+o;if(c<0||h<0||c>=Dt||h>=bs)continue;let u=h*Dt+c;!this.ok[u]||l&&o&&(!this.ok[a*Dt+c]||!this.ok[h*Dt+r])||this.d[u]<this.d[s]&&(s=u)}return this.centro(s%Dt,s/Dt|0)}sitio(e,t,n){let s=[];for(let r=0;r<Dt*bs;r++)if(this.ok[r]&&this.d[r]!==65535&&this.d[r]*ss>=e&&this.d[r]*ss<=t){let a=this.centro(r%Dt,r/Dt|0);n(...a)&&s.push(a)}return s.length?s[Math.floor(Math.random()*s.length)]:null}livreAqui(e,t){let n=Math.floor((e-Su)/ss),s=Math.floor((t-bu)/ss);return!!this.ok[s*Dt+n]}distancia(e,t){let n=this.celula(e,t);return n<0?1/0:this.d[n]*ss}};var ki=(i,e,t={})=>{let n=fo(i);t.espelhar&&(n.wrapS=n.wrapT=Mr),delete t.espelhar;let s=new ln({map:n,bumpMap:n,bumpScale:2,roughness:.85,shadowSide:Kt,...t});return s.userData.metros=e,s},vi=(i,e={})=>{let t=new ln({color:i,roughness:.6,...e});return t.userData.metros=1,t},Jf=()=>{xn(97);let i=Lt(512,512,l=>{l.fillStyle="#a39d90",l.fillRect(0,0,512,512);for(let c=0;c<9;c++){l.strokeStyle="rgba(50,44,36,.5)",l.lineWidth=J(.6,1.8);let h=J(512),u=J(512);l.beginPath(),l.moveTo(h,u);for(let d=0;d<9;d++)l.lineTo(h+=J(-26,26),u+=J(4,34));l.stroke()}ei(l,512,512,130,.42)}),e=(l,c)=>Lt(512,512,h=>{for(let u=0;u<8;u++){h.fillStyle=`hsl(${l} 32% ${J(c,c+6)}%)`,h.fillRect(u*64,0,62,512),h.globalAlpha=.35;for(let d=0;d<26;d++){h.strokeStyle=J()<.5?"#000":"#8a6238",h.lineWidth=J(.4,1.4);let f=u*64+J(62);h.beginPath(),h.moveTo(f,0),h.bezierCurveTo(f+J(-6,6),170,f+J(-6,6),340,f,512),h.stroke()}h.globalAlpha=1}ei(h,512,512,60,.35)}),t=Lt(512,512,l=>{l.fillStyle="#a89f8d",l.fillRect(0,0,512,512),ei(l,512,512,60,.28)}),n=Lt(1024,1024,l=>{for(let c=0;c<4;c++)for(let h=0;h<4;h++){let u=(c+h)%2;l.fillStyle=u?"#121318":"#bdb7a9",l.fillRect(c*256,h*256,256,256),l.save(),l.beginPath(),l.rect(c*256,h*256,256,256),l.clip();for(let d=0;d<7;d++){l.strokeStyle=u?"rgba(190,190,205,.16)":"rgba(70,64,60,.2)",l.lineWidth=J(.5,3);let f=c*256+J(256),p=h*256+J(256);l.beginPath(),l.moveTo(f,p);for(let y=0;y<6;y++)l.lineTo(f+=J(-50,50),p+=J(-50,50));l.stroke()}l.restore(),l.strokeStyle="#26241f",l.lineWidth=3,l.strokeRect(c*256,h*256,256,256)}ei(l,1024,1024,90,.35)}),s=Lt(1024,512,l=>{l.fillStyle="#0a0705",l.fillRect(0,0,1024,512);for(let c=0;c<2;c++){let h=4;for(;h<1016;){let u=J(16,46),d=J(165,226),f=c*256+240-d;if(J()<.05){h+=u;continue}l.fillStyle=`hsl(${[14,28,4,40,130,210][J(6)|0]} ${J(18,38)}% ${J(11,25)}%)`,l.fillRect(h,f,u-2,d),l.fillStyle="rgba(200,160,80,.55)";for(let p of[.14,.2,.8])l.fillRect(h+2,f+d*p,u-6,2.5);h+=u}l.fillStyle="#2a1a0f",l.fillRect(0,c*256+240,1024,16)}ei(l,1024,512,40,.4)}),r=Lt(512,512,l=>{for(let c=0;c<4;c++)for(let h=0;h<4;h++){let u=c*128,d=h*128;l.fillStyle=`hsl(210 14% ${J(80,89)}%)`,l.fillRect(u,d,128,128),l.strokeStyle="#1b3f91",l.lineWidth=7;for(let[f,p,y]of[[0,0,0],[128,0,1],[128,128,2],[0,128,3]])for(let g of[26,48])l.beginPath(),l.arc(u+f,d+p,g,y*Math.PI/2,(y+1)*Math.PI/2),l.stroke();l.fillStyle="#c99a2e",l.beginPath(),l.moveTo(u+64,d+46),l.lineTo(u+82,d+64),l.lineTo(u+64,d+82),l.lineTo(u+46,d+64),l.fill(),J()<.12&&(l.fillStyle="#8d8069",l.fillRect(u,d,128,128)),l.strokeStyle="rgba(50,50,60,.7)",l.lineWidth=3,l.strokeRect(u,d,128,128)}ei(l,512,512,60,.3)}),a=Lt(512,512,l=>{l.fillStyle="#5d6b5c",l.fillRect(0,0,512,512);for(let c=0;c<8;c++){l.fillStyle="rgba(20,28,22,.35)",l.fillRect(c*64,0,26,512);for(let h=0;h<8;h++)l.fillStyle="rgba(190,180,140,.4)",l.beginPath(),l.ellipse(c*64+45,h*64+32,6,12,.5,0,7),l.fill()}ei(l,512,512,90,.7)}),o=Lt(256,256,l=>{l.fillStyle="#b9b4a6",l.fillRect(0,0,256,256),ei(l,256,256,40,.4)});return{gesso:ki(i,3.4,{espelhar:!0}),madeira:ki(e(24,13),1.3,{roughness:.6}),soalho:ki(e(28,24),1.7,{roughness:.5}),movel:ki(e(18,16),.8,{roughness:.42}),pedra:ki(t,1.6,{roughness:.75,espelhar:!0}),xadrez:ki(n,2.6,{roughness:.32,bumpScale:.5}),livros:ki(s,1,{roughness:.8}),padrao:ki(r,.6,{roughness:.3,bumpScale:.6}),parede:ki(a,1.4,{roughness:1}),pano:ki(o,.8,{roughness:1,side:Kt}),ouro:vi("#a07a35",{metalness:.85,roughness:.38}),vidro:vi("#0b0f14",{roughness:.12,metalness:.6}),loica:vi("#d9dad2",{roughness:.25}),vermelho:vi("#4a0d0d",{roughness:.9}),preto:vi("#070606",{roughness:.9}),ferro:vi("#25252a",{metalness:.7,roughness:.5}),barro:vi("#8a5136",{roughness:.95}),papel:vi("#d8cba8",{roughness:.95,emissive:"#3a3222",emissiveIntensity:.55}),cera:vi("#efe3c4",{emissive:"#7a4a18",emissiveIntensity:.55}),tela:vi("#14100c",{roughness:.55}),ramo:vi("#2a2b1c",{roughness:.95})}};function Uc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=jf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let p=jf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function jf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Dn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new jt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let y=h.getComponent(d,p);o.setComponent(d+u,p,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Iv=new Float64Array(1),FS=new Int32Array(Iv.buffer);var po=new H;function ti(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;po.copy(e),po[n]=0,po.normalize();let c=.5*a/(a+o),h=1-po.angleTo(i)/l;return Math.sign(po[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Fc=class i extends cn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,c=new H,h=new H(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,y=new H,g=.5/a;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:y.set(1,0,0),f[M+0]=ti(y,c,"z","y",r,n),f[M+1]=1-ti(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),f[M+0]=1-ti(y,c,"z","y",r,n),f[M+1]=1-ti(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),f[M+0]=1-ti(y,c,"x","z",r,e),f[M+1]=ti(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[M+0]=1-ti(y,c,"x","z",r,e),f[M+1]=1-ti(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[M+0]=1-ti(y,c,"x","y",r,e),f[M+1]=1-ti(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),f[M+0]=ti(y,c,"x","y",r,e),f[M+1]=1-ti(y,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Qt=["#0d2a6b","#1b3f91","#3d66b4","#7c9cd1","#b7c9e6"],en=2048,yi=1024,Lv=868,yn=en/28,Ot={colunas:4,linhas:5,peca:yn*2,x:yn*10,y:yn*2.5},Dv=(i,e)=>{let t=(s,r,a,o,l,c=26)=>{i.fillStyle=o;for(let h=0;h<c;h++){i.globalAlpha=l*J(.4,1);let u=J(6.28),d=a*Math.sqrt(J());i.beginPath(),i.ellipse(s+Math.cos(u)*d,r+Math.sin(u)*d*.7,J(a*.12,a*.34),J(a*.07,a*.2),J(3),0,7),i.fill()}i.globalAlpha=1};i.fillStyle="#eceee9",i.fillRect(0,0,en,yi);for(let s=0;s<46;s++)t(J(150,en-150),J(140,390),J(40,110),Qt[4],.18,8);for(let s=0;s<3;s++){i.fillStyle=Qt[4-s],i.globalAlpha=.55,i.beginPath(),i.moveTo(130,yi);for(let r=130;r<=en-130;r+=14)i.lineTo(r,470+s*90+230*(_i(r/260+s*9+e*3,s,4)-.5));i.lineTo(en-130,yi),i.fill()}i.globalAlpha=1;let n=e%2?360:1430;if(e%3){i.fillStyle=Qt[3],i.fillRect(n,410,260,110),i.fillStyle=Qt[2];for(let s=0;s<9;s++)i.fillRect(n+15+s*27,430,12,28),i.fillRect(n+15+s*27,475,12,28);i.beginPath(),i.moveTo(n-10,410),i.lineTo(n+130,352),i.lineTo(n+270,410),i.fill()}else i.fillStyle=Qt[3],i.fillRect(n+90,330,70,200),i.beginPath(),i.moveTo(n+80,330),i.lineTo(n+125,260),i.lineTo(n+170,330),i.fill();for(let s of[240,1800,e%2?1500:560]){i.strokeStyle=Qt[0];for(let r=0;r<9;r++)i.lineWidth=J(5,20),i.globalAlpha=.7,i.beginPath(),i.moveTo(s+J(-14,14),850),i.quadraticCurveTo(s+J(-40,40),560,s+J(-110,110),J(220,400)),i.stroke();i.globalAlpha=1;for(let r=0;r<30;r++)t(s+J(-160,160),J(170,450),J(30,75),Qt[J(4)|0],.42,14)}for(let s=0;s<700;s++){i.strokeStyle=Qt[J(3)|0],i.globalAlpha=.4,i.lineWidth=J(1,4);let r=J(140,en-140),a=J(740,885);i.beginPath(),i.moveTo(r,a),i.lineTo(r+J(-9,9),a-J(8,34)),i.stroke()}i.globalAlpha=1},Nv=i=>{i.fillStyle="#dfe6ee",i.fillRect(0,0,en,128),i.fillRect(0,yi-128,en,128),i.fillRect(0,0,128,yi),i.fillRect(en-128,0,128,yi);let e=(t,n,s)=>{for(let r=0;r<3;r++){i.strokeStyle=Qt[r],i.lineWidth=13-r*4,i.beginPath();for(let a=0;a<9;a+=.15){let o=42*(1-a/10)-r*4;i.lineTo(t+s*Math.cos(a)*o,n+Math.sin(a)*o)}i.stroke()}for(let r=0;r<5;r++)i.fillStyle=Qt[1],i.globalAlpha=.5,i.beginPath(),i.ellipse(t+62+J(-10,10),n+J(-16,16),J(4,9),J(3,6),J(3),0,7),i.fill(),i.globalAlpha=1};for(let t=64;t<en;t+=128)for(let n of[64,yi-64])e(t,n,(t/128|0)%2?1:-1);for(let t=192;t<yi-128;t+=128)for(let n of[64,en-64])e(n,t,(t/128|0)%2?1:-1);i.strokeStyle=Qt[0],i.lineWidth=8,i.strokeRect(122,122,en-244,yi-244),i.lineWidth=5,i.strokeRect(6,6,en-12,yi-12)},Uv=(i,e)=>t=>{let n=new Path2D;n.moveTo(i(t[0][0]),e(t[0][1]));for(let s=1;s<t.length;s++){let r=t[s],a=t[s+1]||r;n.quadraticCurveTo(i(r[0]),e(r[1]),i((r[0]+a[0])/2),e((r[1]+a[1])/2))}return n.closePath(),n},Oc=[[[-6,190],[-34,190],[-30,95],[-22,20],[-48,4],[-46,0],[-8,0],[-10,90],[-4,190]],[[4,190],[34,190],[32,95],[26,20],[50,4],[46,0],[10,0],[10,90],[4,190]],[[-20,410],[-58,396],[-52,300],[-46,260],[-88,120],[-60,112],[0,150],[60,112],[90,120],[46,260],[52,300],[58,396],[20,410]],[[42,398],[68,388],[92,300],[126,264],[120,246],[78,276],[46,330]],[[-42,398],[-68,380],[-78,290],[-50,240],[-40,262],[-54,300],[-44,350]],[[-26,470],[-34,430],[-24,408],[24,408],[34,430],[26,470]]],Fv=[[-74,474],[-30,484],[-26,516],[0,524],[26,516],[30,484],[74,474],[40,464],[-40,464]],Ov=[[[-26,258],[-96,226],[-150,150],[-164,40],[-172,0],[172,0],[164,40],[150,150],[96,226],[26,258]],[[-18,408],[-50,392],[-44,330],[-24,256],[24,256],[44,330],[50,392],[18,408]],[[42,394],[66,384],[92,306],[126,268],[120,250],[78,274],[44,330]],[[-42,394],[-62,376],[-74,312],[-88,262],[-52,238],[-20,246],[-44,276],[-50,330]]],zv=[[-30,462],[-36,430],[-22,404],[22,404],[36,430],[30,462],[34,520],[18,556],[-18,556],[-34,520]],Bv=[[-34,470],[-40,430],[-24,408],[24,408],[40,430],[34,470],[18,494],[-18,494]],kv=[[[-18,408],[-56,392],[-62,200],[-84,0],[84,0],[62,200],[56,392],[18,408]],Oc[3],Oc[4],Oc[5]],Gv={bengala:[[[118,300],[126,300],[124,0],[118,0]]],bordao:[[[116,420],[126,420],[128,0],[118,0]]],gaiola:[[[88,236],[160,236],[166,130],[82,130]],[[104,236],[124,268],[144,236]]],jarro:[[[104,250],[142,250],[134,222],[156,180],[138,130],[108,130],[90,180],[112,222]]],rosa:[[[118,200],[124,200],[126,300],[120,300]],[[104,312],[112,336],[130,340],[146,324],[138,302],[118,298]]],livro:[[[84,300],[146,306],[150,232],[88,226]]],leque:[[[118,252],[52,318],[74,356],[122,372],[170,356],[192,318],[126,252]]],boneca:[[[108,250],[136,250],[150,180],[94,180]],[[112,276],[132,276],[134,252],[110,252]]],alaude:[[[40,220],[90,200],[112,240],[84,290],[44,280]],[[98,256],[176,330],[184,320],[108,240]]],espingarda:[[[112,60],[126,60],[134,440],[126,440]]],colher:[[[118,240],[126,240],[130,360],[122,360]],[[112,356],[110,392],[126,404],[142,392],[140,356]]],pincel:[[[118,240],[124,240],[152,330],[146,332]],[[144,328],[154,326],[164,364],[150,350]]]},Tu=[null,{nome:"Fern\xE3o",m:1,objeto:"bengala",texto:"O fidalgo da bengala. O verniz do rosto est\xE1 gasto, como se muita gente lhe tivesse tocado."},{nome:"D. Constan\xE7a",objeto:"gaiola",texto:"Uma senhora com uma gaiola na m\xE3o. A gaiola est\xE1 vazia."},{nome:"Joaquina",criada:1,objeto:"jarro",texto:"A criada do jarro. Est\xE1 virada para a porta, n\xE3o para quem a pintou."},{nome:"Baltasar",m:1,venda:1,objeto:"bordao",texto:"Um homem vendado, com um bord\xE3o. Tem a cabe\xE7a inclinada. Est\xE1 a ouvir."},{nome:"D. Mariana",objeto:"rosa",texto:"Uma senhora com uma rosa. As p\xE9talas do ch\xE3o foram pintadas depois."},{nome:"Padre In\xE1cio",padre:1,objeto:"livro",texto:"Um padre com o livro fechado. Tem o dedo a marcar uma p\xE1gina."},{nome:"D. Leonor",objeto:"leque",texto:"Uma senhora com um leque aberto. \xC9 a \xFAnica que olha a direito para ti."},{nome:"Rosa",crianca:1,objeto:"boneca",texto:"Uma crian\xE7a com uma boneca. A boneca tem a cara mais acabada do que ela."},{nome:"Lu\xEDs",m:1,objeto:"alaude",texto:"Um m\xFAsico com um ala\xFAde. Faltam-lhe as cordas."},{nome:"Tom\xE9",m:1,objeto:"espingarda",texto:"Um ca\xE7ador. N\xE3o h\xE1 ca\xE7a nenhuma no painel."},{nome:"Benta",criada:1,objeto:"colher",texto:"Uma cozinheira com uma colher de pau. Tem a boca aberta."},{nome:"Gaspar Teles",m:1,objeto:"pincel",texto:"O mestre pintor, com o pincel na m\xE3o. A assinatura continua para fora do azulejo."}],Hv=i=>{let e=i.padre?kv:i.m?Oc:Ov,t=i.padre?[]:i.m?[Fv]:[i.criada||i.crianca?Bv:zv];return[...e,...t,...Gv[i.objeto]]},Vv=(i,e,t)=>{let n=e.crianca?.92:1.26,s=en/2,r=c=>s+c*n,a=c=>Lv-c*n,o=Uv(r,a),l=Hv(e).map(o);if(t){i.save(),i.fillStyle="#f6f5ec",i.shadowColor="#fff",i.shadowBlur=14;for(let c of l)i.fill(c);i.beginPath(),i.ellipse(r(0),a(438),22*n,30*n,0,0,7),i.fill(),i.restore(),i.save(),i.globalAlpha=.55,i.strokeStyle=Qt[1],i.lineWidth=5,i.setLineDash([46,16,14,12]);for(let c of l.slice(0,e.m?5:2))i.stroke(c);i.restore();return}for(let c of l){i.fillStyle="#d3deeb",i.fill(c),i.save(),i.clip(c);for(let h=0;h<40;h++){i.strokeStyle=Qt[J(4)|0],i.globalAlpha=J(.2,.6),i.lineWidth=J(3,14)*n;let u=J(-1,1),d=J(0,500);i.beginPath(),i.moveTo(r(u*40),a(d+130)),i.quadraticCurveTo(r(u*70+J(-14,14)),a(d+50),r(u*(e.m?90:150)),a(d-60)),i.stroke()}i.globalAlpha=.45,i.fillStyle=Qt[0],i.fillRect(r(-200),a(570),186*n,600*n),i.restore(),i.globalAlpha=.9,i.strokeStyle=Qt[0],i.lineWidth=J(2.4,4.2)*n,i.stroke(c)}if(i.globalAlpha=1,i.fillStyle="#f0f3f4",i.beginPath(),i.ellipse(r(1),a(440),20*n,28*n,0,0,7),i.fill(),i.strokeStyle=Qt[1],i.lineWidth=2.5,i.stroke(),i.fillStyle=Qt[0],i.strokeStyle=Qt[0],e.venda)i.fillRect(r(-20),a(454),42*n,13*n);else for(let c of[-1,1])i.beginPath(),i.ellipse(r(c*8+1),a(446),4.4*n,2.8*n,0,0,7),i.fill(),i.lineWidth=2,i.beginPath(),i.moveTo(r(c*13+1),a(455)),i.lineTo(r(c*4+1),a(454)),i.stroke();if(i.lineWidth=2.4,i.beginPath(),i.moveTo(r(1),a(446)),i.lineTo(r(5),a(434)),i.lineTo(r(0),a(432)),i.stroke(),i.fillRect(r(-5),a(424),11*n,3*n),e.objeto==="leque"){i.lineWidth=3;for(let c=0;c<9;c++){let h=.55+c/8*2.04;i.beginPath(),i.moveTo(r(122),a(254)),i.lineTo(r(122+Math.cos(h)*96),a(254+Math.sin(h)*112)),i.stroke()}}if(e.objeto==="gaiola"){i.lineWidth=3;for(let c=1;c<7;c++)i.beginPath(),i.moveTo(r(88+c*11),a(234)),i.lineTo(r(84+c*12),a(132)),i.stroke()}},Wv=i=>{for(let e=0;e<28;e++)for(let t=0;t<14;t++){let n=e*yn,s=t*yn;i.fillStyle=`rgba(${J()<.5?"20,30,60":"255,250,225"},${J(.09)})`,i.fillRect(n,s,yn,yn),J()<.045&&(i.strokeStyle="#3a3a44",i.lineWidth=1.8,i.beginPath(),i.moveTo(n+J(yn),s),i.lineTo(n+J(yn),s+yn/2),i.lineTo(n+J(yn),s+yn),i.stroke())}i.strokeStyle="rgba(60,60,70,.55)",i.lineWidth=2.6,i.beginPath();for(let e=0;e<=28;e++)i.moveTo(e*yn,0),i.lineTo(e*yn,yi);for(let e=0;e<=14;e++)i.moveTo(0,e*yn),i.lineTo(en,e*yn);i.stroke()},qv=(i,e,t,n)=>{i.save(),i.fillStyle="#7a6b54",i.fillRect(e,t,n,n),i.beginPath(),i.rect(e,t,n,n),i.clip();for(let s=0;s<40;s++)i.fillStyle=J()<.5?"rgba(40,30,20,.3)":"rgba(190,175,145,.3)",i.fillRect(e+J(n),t+J(n),J(3,16),J(2,7));i.strokeStyle="rgba(20,14,8,.8)",i.lineWidth=7,i.strokeRect(e,t,n,n),i.restore()},$r=class{constructor(e,t=1280){this.n=e,this.figura=Tu[e],this.buracos=new Set,this.vazio=!1,this.canvas=document.createElement("canvas"),this.canvas.width=t,this.canvas.height=t/2,this.desenhar()}inteira(e,t=!1){return Lt(e,e/2,n=>{n.scale(e/en,e/en),n.lineCap="round",xn(1e3+this.n*77),Dv(n,this.n),this.figura&&Vv(n,this.figura,t),xn(500+this.n),Nv(n),Wv(n)})}desenhar(){let e=this.canvas.getContext("2d"),t=this.canvas.width,n=this.vazio?"cv":"cc";this[n]??=this.inteira(t,this.vazio),e.setTransform(1,0,0,1,0,0),e.drawImage(this[n],0,0),e.scale(t/en,t/en),xn(33+this.n);for(let s of this.buracos)qv(e,Ot.x+s%Ot.colunas*Ot.peca,Ot.y+Math.floor(s/Ot.colunas)*Ot.peca,Ot.peca);this.textura&&(this.textura.needsUpdate=!0)}peca(e,t=180){return this.grande??=this.inteira(en),Lt(t,t,n=>n.drawImage(this.grande,Ot.x+e%Ot.colunas*Ot.peca,Ot.y+Math.floor(e/Ot.colunas)*Ot.peca,Ot.peca,Ot.peca,0,0,t,t))}};var Rn=(i,e,t,n,s,r)=>Math.exp(-(((i-t)/s)**2+((e-n)/r)**2)),ii=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},zc=({boca:i=0,buraco:e=0,oca:t=!1,lagrimas:n=0,malha:s=120}={})=>{let r=new Hn(1,s,s),a=r.attributes.position,o=[];for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),u=a.getZ(l),d=1,f=0;if(u>0){let y=c,g=h,m=Rn(Math.abs(c),h,.34,.1,.18,.16),M=Rn(c,h,0,-.5-i*.12,.15+i*.17,.05+i*.3),C=Rn(c,h,0,-.13,.09,.24),A=Rn(Math.abs(c),h,.5,-.32,.17,.27),N=Rn(Math.abs(c),h,.3,.32,.26,.08),w=Rn(Math.abs(c),h,.1,-.27,.07,.05),x=Rn(c,h,0,-.66-i*.34,.2,.07);if(u+=u*(-m*.5-M*(.1+i*.85)+C*.25-A*.24+N*.12+w*.07+x*.05),d=1-Math.min(.985,m*1.7+ii(.24,.42,M)*Math.min(1,.55+i)+A*.35),f=Math.min(1,Rn(c,h,0,-.55-i*.12,.27+i*.1,.16+i*.34)*1.1+Rn(Math.abs(c),h,.34,.06,.26,.22)*.55),n)for(let D of[-.36,-.27,.3,.38])g<.08&&(d*=1-n*.9*Math.exp(-(((y-D-Math.sin(g*9+D*20)*.02)/.028)**2))*ii(-.5-Math.abs(D),-.2,g));let S=!t&&!e?1:1+.32*(_i(y*5+3,g*5,2)-.4)+.12*Math.sign(Math.sin(Math.atan2(g,y)*9)),F=t?Math.hypot(y/.62,(g+.12)/.78)/S:e?Math.hypot(y-.36,g-.2)/(e*S):9;F<1?(u=u*.15-.25,d=.012):F<1.1?d=1.25:F<1.45&&(f=Math.max(f,(1.45-F)*2.6))}let p=h<0?1+h*.42:1;c*=.72*p,h*=h<0?1.2+i*.22:1,u*=.9,a.setXYZ(l,c,h,u),o.push(d,d*(1-f*.68),d*(1-f*.72))}return r.setAttribute("color",new ht(o,3)),r.computeVertexNormals(),r},Qf=()=>{xn(63);let i=Lt(1024,1024,n=>{n.fillStyle="#c9cbc4",n.fillRect(0,0,1024,1024);for(let s=0;s<520;s++){n.strokeStyle=Qt[J(4)|0],n.globalAlpha=J(.2,.6),n.lineWidth=J(2,13);let r=J(1024),a=J(1024);n.beginPath(),n.moveTo(r,a),n.quadraticCurveTo(r+J(-30,30),a+90,r+J(-16,16),a+J(80,260)),n.stroke()}n.globalAlpha=.9,n.strokeStyle="#07080d";for(let s=0;s<34;s++){let r=J(1024),a=J(1024),o=J(6.3);for(let l=0;l<12;l++)n.lineWidth=Math.max(.8,5-l*.4),n.beginPath(),n.moveTo(r,a),o+=J(-.7,.7),n.lineTo(r+=Math.cos(o)*26,a+=Math.sin(o)*26),n.stroke()}for(let s=0;s<40;s++){let r=J(1024),a=J(700),o=J(80,320),l=n.createLinearGradient(0,a,0,a+o);l.addColorStop(0,"rgba(4,6,16,.8)"),l.addColorStop(1,"rgba(4,6,16,0)"),n.fillStyle=l,n.fillRect(r,a,J(3,11),o)}for(let s=0;s<46;s++){let r=J(1024),a=J(1024),o=J(120,420),l=n.createLinearGradient(0,a,0,a+o);l.addColorStop(0,"rgba(58,6,6,.75)"),l.addColorStop(1,"rgba(40,4,4,0)"),n.fillStyle=l,n.fillRect(r,a,J(4,22),o)}n.globalAlpha=1,n.strokeStyle="#2f323c",n.lineWidth=3,n.beginPath();for(let s=0;s<=1024;s+=128)n.moveTo(s,0),n.lineTo(s,1024),n.moveTo(0,s),n.lineTo(1024,s);n.stroke(),ei(n,1024,1024,150,.75)}),e=Lt(1024,1024,n=>{n.fillStyle="#dcdcd4",n.fillRect(0,0,1024,1024),n.strokeStyle="#0a0b10";for(let s=0;s<46;s++){let r=J(1024),a=J(1024),o=J(6.3);for(let l=0;l<9;l++)n.lineWidth=J(.6,3),n.beginPath(),n.moveTo(r,a),o+=J(-.8,.8),n.lineTo(r+=Math.cos(o)*30,a+=Math.sin(o)*30),n.stroke()}ei(n,1024,1024,120,.45)}),t=new Pn({color:new We(2.2,2.1,1.8),fog:!1});return{pano:new ln({map:fo(i),roughness:.3,side:Kt,vertexColors:!0}),pele:new ln({map:fo(e),roughness:.24,vertexColors:!0,side:Kt}),cabelo:new ln({color:"#11131a",roughness:.45}),dente:new ln({vertexColors:!0,roughness:.3}),ferro:new ln({color:"#3a2c1c",metalness:.8,roughness:.45}),ponto:t}},Eu=(i,e)=>{for(let t of["position","normal","color"])i.attributes[t]&&e.attributes[t]&&(i.morphAttributes[t]=[e.attributes[t]]);return i},mo=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new jt(n,3)),i},Gi=i=>Uc(i.map(e=>{let t=e.index?e.toNonIndexed():e;return t.attributes.color?t:mo(t,[1,1,1])})),ni=(i,e,t,n)=>new Bs(new ps(i),e,t,n),Ts=(i,e)=>new Hn(i,14,12).translate(e.x,e.y,e.z),Au=(i,e,t,n)=>{let s=Math.abs(t.y)>.8?ke(0,0,1):ke(1,0,0);for(let r=0;r<5;r++){let a=r-2,o=e.clone().addScaledVector(s,a*.013),l=o.clone().addScaledVector(t,n*.45).addScaledVector(s,a*.02).add(ke(0,.028,0)),c=l.clone().addScaledVector(t,n*(r%4?.62:.4)).addScaledVector(s,a*.008).add(ke(0,-.055,0));i.push(ni([o,l],4,.0075,6),Ts(.0105,l),new hn(.0012,.0072,l.distanceTo(c),7).applyQuaternion(new kn().setFromUnitVectors(ke(0,1,0),c.clone().sub(l).normalize())).translate((l.x+c.x)/2,(l.y+c.y)/2,(l.z+c.z)/2))}},Kf=i=>{xn(5);let e=[],t=.076*(.15+.17*i),n=(.05+.3*i)*(1.2+.22*i)*.128,s=Math.max(.3,1-.36*(.1+.85*i)),r=(-.5-i*.12)*(1.2+.22*i)*.135;for(let o=0;o<2;o++)for(let l=0;l<24;l++){let c=(l+o*.5)/24*6.283,h=1-o*.2,u=J(.006,.0155)*(.55+i*.45),d=.135*(1.2+.22*i),f=Math.max(-.88*d,r+Math.sin(c)*n*h),p=Math.abs(f)/d,y=.8*.0972*(1-.42*p)*Math.sqrt(1-p*p),g=Math.max(-y,Math.min(y,Math.cos(c)*t*h));e.push(mo(new fs(.0027,u,7).translate(0,u*.35,0).rotateZ(c+Math.PI/2).rotateX(J(-.3,.3)).translate(g,f,.1215*Math.sqrt(1-p*p)*s-o*.012),o?[.4,.27,.16]:[.78,.66,.44]))}let a=Gi(e);return a.computeVertexNormals(),a},Hi=(i,e,{maos:t,rosto:n={},boca:s=.1,curva:r=0,dedos:a=.24})=>{xn(71);let o=[],l=[],c=[],h=[],u=[],d=[],f=[],p=ke(0,1.81,.03),y=[[.52,0],[.5,.1],[.43,.4],[.33,.78],[.17,1.02],[.115,1.1],[.14,1.27],[.185,1.39],[.11,1.47],[.042,1.53],[.03,1.63],[.034,1.75]],g=new jn(new Jn(y.map(v=>new le(...v))).getPoints(64),150,Math.PI),m=g.attributes.position,M=[];for(let v=0;v<m.count;v++){let P=m.getX(v),I=m.getY(v),B=m.getZ(v),U=Math.atan2(P,B),X=Math.max(0,1-I/1.05),Y=1+X*(.1*Math.sin(U*11+I*2)+.06*Math.sin(U*23+3));m.setXYZ(v,P*Y*(I>1.15&&I<1.46?1.12:1),I<.06?I+.12*Math.max(0,Math.sin(U*17)+Math.sin(U*7)):I,B*Y*.88);let K=ii(0,.55,I)*.75+.25,ue=I>1.1?1-.8*ii(.35,.6,_i(U*3+9,I*5,3))*ii(1.05,1.45,I):1;M.push(K*ue,K*ue,K*ue*1.04)}g.setAttribute("color",new ht(M,3)),g.computeVertexNormals(),o.push(g);let C={lagrimas:1,buraco:e==="constanca"?.5:0,oca:e==="mariana"},A=Math.max(1.15,s+.25),N=Eu(zc({boca:s,...C}).scale(.135,.135,.135),zc({boca:A,...C}).scale(.135,.135,.135));if(e!=="mariana")for(let v of e==="constanca"?[-1]:[-1,1])d.push(new Hn(.0036,8,6).translate(v*.034,.013,.074));if(e==="mariana")for(let v=0;v<9;v++){let P=v/9*6.283+J(.4),I=.045+J(.02),B=ke(Math.cos(P)*I*.4,-.015+Math.sin(P)*I*.5,-.02),U=ke(Math.cos(P)*I,-.015+Math.sin(P)*I*1.15,.075),X=ke(Math.cos(P)*(I+.036),-.02+Math.sin(P)*(I+.05),.085+J(.03));f.push(ni([B,U,X],9,.0062,6),Ts(.0075,U),new fs(.0055,.02,6).rotateX(1.9).translate(X.x,X.y,X.z+.006))}if(e==="constanca")for(let[v,P]of[[.75,-.12],[-.6,-.05],[2.2,.02],[-2.4,-.1],[.15,-.2]]){let I=ke(Math.sin(v)*.19,P,Math.cos(v)*.19);f.push(ni([ke(Math.sin(v)*.06,P-.12,Math.cos(v)*.05),ke(Math.sin(v)*.13,P-.09,Math.cos(v)*.13),I],9,.009,7)),Au(f,I,ke(Math.sin(v)*.25,.95,Math.cos(v)*.25).normalize(),.075)}let w=new Hn(1,60,40),x=w.attributes.position;for(let v=0;v<x.count;v++){let P=x.getX(v),I=x.getY(v),B=x.getZ(v),U=Math.atan2(P,B),X=1+.09*Math.sin(U*13+I*7)+.14*(_i(P*3+5,I*3+B,3)-.5);x.setXYZ(v,P*X*.118+I*.03,I*(e==="constanca"?.12:.17),B*X*.118)}w.computeVertexNormals(),c.push(w.rotateX(-.25).translate(0,e==="constanca"?.085:.125,-.062));for(let v=0;v<130;v++){let P=J(-1.9,1.9)+(J()<.5?Math.PI:0),I=Math.cos(P)>.2,B=Math.sin(P)*.1,U=Math.cos(P)*.1,X=J(.25,.8);I&&Math.abs(B)<.05&&J()<.9||h.push(ni([ke(B*.7,.13,U*.7),ke(B*1.12,.05,U*1.18),ke(B*1.25+J(-.02,.02),-X*.45,U*1.2),ke(B*1.4+J(-.05,.05),-X,U*1.15+J(-.03,.03))],9,.0028,4))}if(e==="constanca"){for(let v=0;v<14;v++){let P=v/14*6.283,I=Math.cos(P),B=Math.sin(P);u.push(ni([ke(I*.2,-.2,B*.2),ke(I*.205,.05,B*.205),ke(I*.15,.24,B*.15),ke(0,.33,0)],14,.005,5))}for(let[v,P]of[[-.2,.2],[-.02,.205],[.15,.186]])u.push(new Kn(P,.0065,6,40).rotateX(Math.PI/2).translate(0,v,0));u.push(new Kn(.03,.006,6,16).translate(0,.36,0))}t.forEach((v,P)=>{let I=P?1:-1,B=ke(I*.185,1.4,0),U=ke(...v),X=B.clone().lerp(U,.48).add(ke(I*.13,.02,-.07)),Y=X.clone().lerp(U,.45);o.push(ni([B,X,Y],22,.042,12),Ts(.052,B)),l.push(ni([Y,U],6,.019,9),Ts(.03,U),Ts(.034,X)),Au(l,U,U.clone().sub(X).normalize(),a)});let S=ke(...t[1]);if(e==="leonor"){let v=new Oa(.03,.27,44,1,.35,2.45),P=v.attributes.position;for(let I=0;I<P.count;I++)P.setZ(I,I%2*.014),I>44&&J()<.16&&P.setXYZ(I,P.getX(I)*.7,P.getY(I)*.7,0);v.computeVertexNormals(),o.push(v.translate(S.x,S.y+.02,S.z+.06))}if(e==="mariana"){l.push(mo(ni([S.clone().add(ke(0,-.12,.04)),S.clone().add(ke(.01,.16,.06))],6,.004,5),[.03,.05,.03]));for(let v=0;v<16;v++){let P=v*2.4,I=.006+v*.0019;l.push(mo(new Hn(.02,9,7).scale(1,.75,.45).rotateY(-P+1.57).translate(S.x+.01+Math.cos(P)*I,S.y+.18-v*.0012,S.z+.06+Math.sin(P)*I),[.42,.012,.016]))}}let F=new Ht,D=(v,P,I)=>{let B=new ut(v,P);return B.castShadow=B.receiveShadow=P!==i.ponto,I.add(B),B};for(let[v,P]of[[o,i.pano],[l,i.pele]]){let I=Gi(v),B=I.attributes.position;if(r){for(let U=0;U<B.count;U++){let X=B.getY(U),Y=B.getZ(U),K=r*ii(.95,1.3,X),ue=Math.cos(K),Re=Math.sin(K),$e=X-1.02;X>.95&&B.setXYZ(U,B.getX(U),1.02+$e*ue-Y*Re,Y*ue+$e*Re)}I.computeVertexNormals()}D(I,P,F)}let _=new Ht,b=p.y-1.02;return _.name="cabeca",_.position.set(0,1.02+b*Math.cos(r)-p.z*Math.sin(r),p.z*Math.cos(r)+b*Math.sin(r)),_.rotation.set((n.x??0)+r*.4,n.y??0,n.z??0),_.userData.z=_.rotation.z,_.userData.x=_.rotation.x,D(N,i.pele,_),D(Gi(c),i.cabelo,_),D(Gi(h),i.cabelo,_).name="madeixas",e!=="mariana"&&D(Eu(Kf(s),Kf(A)),i.dente,_),u.length&&D(Gi(u),i.ferro,_),d.length&&D(Gi(d),i.ponto,_),f.length&&(D(Gi(f),i.pele,_).name="extra"),F.add(_),F.scale.setScalar(1.12),F},ep=(i,e,{alcance:t=0,boca:n=.5,inclina:s=0,curva:r=.2})=>{xn(19+Math.round(n*10));let a=2.02,o=d=>{let f=new jn(new Jn([[.4,0],[.31,.45],[.24,.95],[.225,1.3],[.2,1.5],[.085,1.62],[.082,1.72],[.108,1.84],[.1,1.94],[.068,2],[.001,a]].map(g=>new le(...g))).getPoints(150),190,Math.PI),p=f.attributes.position,y=[];for(let g=0;g<p.count;g++){let m=p.getX(g),M=p.getY(g),C=p.getZ(g),A=1,N=Math.atan2(m,C),w=Math.max(0,1-M/1.62),x=Math.sin(N*9+_i(N*2+9,M,2)*5)*.5+Math.sin(N*21+M*2)*.25,S=1+(.05+w*.2)*x;if(m*=S*(M>1.25&&M<1.6?1.12:1),C*=S*.8,A-=.28*Math.max(0,-x),C>0){let I=Rn(Math.abs(m),M,.038,1.865,.021,.026),B=Rn(m,M,0,1.745-d*.02,.022+d*.004,.016+d*.034),U=Rn(m,M,0,1.815,.012,.03),X=Rn(Math.abs(m),M,.055,1.77,.02,.045);C+=U*.022-I*.05-B*.075-X*.022,A-=Math.min(.975,ii(.2,.7,I)+ii(.25,.6,B)+X*.25);for(let[Y,K]of[[-.036,1.42],[.041,1.2],[.004,1]])M<(Y===.004?1.73:1.85)&&M>K&&(A*=1-.75*Math.exp(-(((m-Y-Math.sin(M*15+Y*90)*.006)/(.007+(1.85-M)*.022))**2))*ii(K,K+.35,M))}A*=(.25+.75*ii(0,.75,M))*(.72+.4*_i(N*4+3,M*4,3));let F=s*ii(1.5,1.72,M),D=m*Math.cos(F)-(M-1.6)*Math.sin(F)*(M>1.5?1:0),_=M<.05?M+.09*Math.max(0,Math.sin(N*9)+Math.sin(N*4)):M-Math.abs(m*Math.sin(F)),b=r*ii(1,1.5,M),v=_-1.1;if(M>1){let I=C;C=I*Math.cos(b)+v*Math.sin(b),_=1.1+v*Math.cos(b)-I*Math.sin(b)}A=Math.max(.015,A),p.setXYZ(g,D,_,C);let P=C>0?Math.min(.8,Rn(m,M,0,1.68-d*.03,.06,.12)+Rn(m,M,.01,1.45,.05,.2)*.6):0;y.push(A,A*(.97-P*.55),A*(.9-P*.6))}return f.setAttribute("color",new ht(y,3)),f.computeVertexNormals(),f},l=new ut(Eu(o(n),o(n+2)),i),c=[],h=[],u=new Ht;for(let d of[-1,1]){let f=ke(d*.17,1.4,.1),p=t?ke(d*.17,1.3+d*.06,.24+t*.42):ke(d*.3,.72,.16),y=f.clone().lerp(p,.5).add(ke(d*.07,-.05,-.02)),g=ni([f,y,p.clone().lerp(y,.25)],20,.05,14),m=g.attributes.position;for(let M=0;M<m.count;M++){let C=Math.floor(M/15)/20;m.setY(M,m.getY(M)-(m.getY(M)<1.4,0)-(M%15>6?C*(t?.13:.02):0))}g.computeVertexNormals(),h.push(mo(g,[.6,.58,.54])),c.push(ni([y,p],6,.018,8)),Au(c,p,p.clone().sub(y).normalize(),.27)}for(let[d,f]of[[Gi(c),e],[Gi(h),i]]){let p=new ut(d,f);p.castShadow=p.receiveShadow=!0,u.add(p)}return l.castShadow=l.receiveShadow=!0,u.add(l),u},tp=i=>{xn(29);let e=new Ht;for(let t of[-1,1]){let n=[],s=ke(t*.27,-.07,-.34),r=ke(t*.5,-.42,-.12);n.push(ni([r,ke(t*.43,-.24,-.24),s],14,.021,10),Ts(.031,s));for(let o=0;o<5;o++){let l=-.35+o*.33,c=Math.cos(l),h=Math.sin(l),u=s.clone().add(ke(0,o*.012-.02,0)),d=u.clone().add(ke(-t*.035*c,.12*h+.045,-.02)),f=d.clone().add(ke(-t*.085*c,.035*h,.02)),p=f.clone().add(ke(-t*.075,-.012,.05));n.push(ni([u,d,f],12,.0085,7),Ts(.0125,d),Ts(.0105,f),new hn(8e-4,.0078,f.distanceTo(p),7).applyQuaternion(new kn().setFromUnitVectors(ke(0,1,0),p.clone().sub(f).normalize())).translate((f.x+p.x)/2,(f.y+p.y)/2,(f.z+p.z)/2))}let a=new ut(Gi(n),i.pele);a.userData.q=t,e.add(a)}return e};var Ru=ke(-1,.56,.22).normalize(),np=[[12.6,-25.4,0],[15.4,-24.6,0],[17.4,-25.8,1],[13.2,-27.6,1],[15.4,-27.2,0],[17.4,-28.4,1],[12.4,-29.8,0],[15,-29.6,1],[16.8,-30.6,0]],ip=np.flatMap(([i,e,t])=>[[i,e,t,1],[i,e,t,-1]]),Jr={},sp=[1,5];{let i=1;for(let e=0;e<8;e++)for(let t of[-1,1]){if(t>0&&sp.includes(e))continue;let n=e===7?t<0?"tapado":"vazio":null;Jr[n??i++]={lado:t,x:t*2.58,z:-2-4*e}}}var Xv=(i,e,t,n,s,r)=>{let a=i.distanceTo(e),o=new hn(n,t,a,24,1,!0);o.translate(0,a/2,0);let l=new Ft({transparent:!0,depthWrite:!1,side:Kt,blending:Qn,uniforms:{c:{value:new We(s)},o:{value:r},L:{value:a}},vertexShader:"varying vec3 n,v;varying float h;uniform float L;void main(){h=position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v;varying float h;uniform vec3 c;uniform float o;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.8);float a=e*pow(clamp(1.-h,0.,1.),1.1)*o*smoothstep(.3,1.6,length(v));gl_FragColor=vec4(c*a,a);}"}),c=new ut(o,l);return c.position.copy(i),c.quaternion.setFromUnitVectors(ke(0,1,0),e.clone().sub(i).normalize()),c},wu=class{constructor(){this.lotes=new Map}por(e,t,n){let s=e+t.uuid;this.lotes.has(s)||this.lotes.set(s,{zona:e,mat:t,geos:[]}),this.lotes.get(s).geos.push(n.index?n.toNonIndexed():n)}caixa(e,t,n,s,r,a,o,l,c={}){let h=c.redondo?new Fc(n,s,r,2,c.redondo):new cn(n,s,r),u=h.attributes.uv,d=t.userData.metros;if(!c.redondo){let f=[[r,s],[r,s],[n,r],[n,r],[n,s],[n,s]];for(let p=0;p<u.count;p++){let y=f[p/4|0];u.setXY(p,u.getX(p)*y[0]/d+a*.13,u.getY(p)*y[1]/d)}}c.rx&&h.rotateX(c.rx),c.rz&&h.rotateZ(c.rz),c.ry&&h.rotateY(c.ry),h.translate(a,o,l),this.por(e,t,h)}forma(e,t,n,s,r,a,o=0){o&&n.rotateY(o),n.translate(s,r,a),this.por(e,t,n)}fechar(e){let t={};for(let{zona:n,mat:s,geos:r}of this.lotes.values()){let a=new ut(Uc(r),s);a.castShadow=n!=="chao",a.receiveShadow=!0,(t[n]??=new Ht).add(a)}for(let n of Object.values(t))e.add(n);return t}},Bc=(i,e,t,n,s,r,a,o,l,c=[])=>{let u=[r,a,...c.flatMap(f=>[f.a0,f.a1])].sort((f,p)=>f-p),d=(f,p,y,g)=>{if(p-f<.001||g-y<.001)return;let m=(f+p)/2,M=p-f,C=g-y,A=s+l*.14/2;n==="x"?i.caixa(e,t,M,C,.14,m,y+C/2,A):i.caixa(e,t,.14,C,M,A,y+C/2,m)};for(let f=0;f<u.length-1;f++){let p=u[f],y=u[f+1],g=c.find(m=>m.a0<=p+.001&&m.a1>=y-.001);g?(d(p,y,0,g.y0),d(p,y,g.y1,o)):d(p,y,0,o)}},Yv=()=>new Promise(i=>setTimeout(i)),rp=async(i,e,t,n)=>{xn(41);let s=new wu,r=s.caixa.bind(s),a=(_,b)=>Yr.flatMap(v=>{let P=_n[_],I=(B,U)=>Math.abs(B-U)<.45;return v.eixo==="z"&&(b==="n"||b==="s")&&v.x0>=P.x0&&v.x1<=P.x1&&I(b==="n"?P.z0:P.z1,(v.z0+v.z1)/2)?[{a0:v.x0,a1:v.x1,y0:0,y1:v.alto}]:v.eixo==="x"&&(b==="e"||b==="o")&&v.z0>=P.z0&&v.z1<=P.z1&&I(b==="o"?P.x0:P.x1,(v.x0+v.x1)/2)?[{a0:v.z0,a1:v.z1,y0:0,y1:v.alto}]:[]});for(let _ in _n){let b=_n[_],v=_==="galeria"?"galeria":"casa",P=_==="corredor"?e.padrao:_==="quarto"||_==="jantar"||_==="arquivo"?e.parede:e.gesso,I=_==="galeria"?Array.from({length:8},(K,ue)=>({a0:-2-4*ue-.7,a1:-2-4*ue+.7,y0:2.65,y1:4.75})):[];Bc(s,v,P,"x",b.z0,b.x0-.14,b.x1+.14,b.alto,-1,a(_,"n")),Bc(s,v,P,"x",b.z1,b.x0-.14,b.x1+.14,b.alto,1,a(_,"s")),Bc(s,v,P,"z",b.x0,b.z0,b.z1,b.alto,-1,[...a(_,"o"),...I]),Bc(s,v,P,"z",b.x1,b.z0,b.z1,b.alto,1,a(_,"e"));let B=b.x1-b.x0,U=b.z1-b.z0,X=(b.x0+b.x1)/2,Y=(b.z0+b.z1)/2;if(_==="estufa"){for(let K=b.x0;K<=b.x1+.1;K+=1.2)r(v,e.ferro,.05,.1,U+.2,K,b.alto+.05,Y);for(let K=b.z0;K<=b.z1+.1;K+=1)r(v,e.ferro,B+.2,.08,.04,X,b.alto+.05,K);r("chao",e.pedra,B,.1,U,X,-.05,Y);continue}if(r(v,_==="corredor"?e.gesso:e.madeira,B+.3,.14,U+.3,X,b.alto+.07,Y),_!=="galeria"&&r("chao",_==="corredor"?e.pedra:e.soalho,B,.1,U,X,-.05,Y),_!=="corredor")for(let K=b.z0+1.3;K<b.z1;K+=2)r(v,e.madeira,B,.18,.2,X,b.alto-.09,K);if(_!=="galeria"&&_!=="corredor")for(let[K,ue,Re,$e]of[[B,.04,X,b.z0+.02],[.04,U,b.x1-.02,Y]])r("casa",e.madeira,K,.16,ue,Re,.08,$e)}for(let _ of Yr){let b=_.x1-_.x0,v=_.z1-_.z0,P=(_.x0+_.x1)/2,I=(_.z0+_.z1)/2;if(r("chao",e.pedra,b+(_.eixo==="x"?.02:0),.1,v+(_.eixo==="z"?.02:0),P,-.047,I),_.eixo==="z"){for(let B of[-1,1])r("casa",e.pedra,.16,_.alto+.16,v+.1,P+B*(b/2+.07),_.alto/2+.08,I);r("casa",e.pedra,b+.3,.2,v+.12,P,_.alto+.1,I)}else{for(let B of[-1,1])r("casa",e.pedra,b+.1,_.alto+.16,.16,P,_.alto/2+.08,I+B*(v/2+.07));r("casa",e.pedra,b+.12,.2,v+.3,P,_.alto+.1,I)}}for(let _=0;_<8;_++){let b=-2-4*_;for(let v of[-1,1])_&&r("galeria",e.pedra,.12,5.2,.3,v*2.56,2.6,b+2),!(v>0&&sp.includes(_))&&(r("galeria",e.pedra,.08,.28,3.7,v*2.57,.14,b),r("galeria",e.pedra,.1,.1,3.7,v*2.56,2.24,b));for(let v of[-.35,0,.35])r("galeria",e.madeira,.05,2.1,.045,-2.68,3.7,b+v);for(let v=1;v<4;v++)r("galeria",e.madeira,.05,.045,1.4,-2.68,2.65+v*.52,b);r("galeria",e.ouro,.07,1.7,1.3,2.57,3.6,b),r("galeria",e.tela,.08,1.46,1.06,2.56,3.6,b)}for(let[_,b,v]of[[-32,1,"galeria"],[7,-1,"casa"]]){r(v,e.pedra,2.3,3,.1,0,1.5,_+b*.03);for(let P of[-1,1]){r(v,e.movel,.86,2.6,.1,P*.45,1.3,_+b*.09);for(let I of[.7,1.85])r(v,e.madeira,.58,.8,.04,P*.45,I,_+b*.15)}s.forma(v,e.ouro,new Hn(.05,14,10),.12,1.15,_+b*.2)}let o=new mn(3.7,2.5,90,12),l=o.attributes.position;for(let _=0;_<l.count;_++)l.setZ(_,.06+.035*Math.sin(l.getX(_)*9)+.02*Math.sin(l.getX(_)*23));o.computeVertexNormals();let c=new ut(o,e.pano);c.position.set(-2.58,1.25,Jr.tapado.z),c.rotation.y=Math.PI/2,c.receiveShadow=!0,i.add(c);let h=(_,b,v,P,I,B=e.movel)=>{r("casa",B,v,.06,P,_,I-.03,b);for(let U of[-1,1])for(let X of[-1,1])r("casa",B,.08,I-.06,.08,_+U*(v/2-.08),(I-.06)/2,b+X*(P/2-.08));r("casa",B,v-.16,.1,P-.16,_,I-.12,b),Tt(_-v/2,_+v/2,b-P/2,b+P/2,!1)};h(-1.9,3.4,1.8,.95,.86),h(3.35,4.2,.95,2.4,.86);for(let _=0;_<16;_++)r("casa",J()<.3?e.barro:e.padrao,.145,.016,.145,3.35+J(-.3,.3),.87+_%3*.017,4.2+J(-1,1),{ry:J(3)});let u=(_,b,v,P,I,B,U)=>s.forma("casa",_,new hn(v,b,P,20),I,B+P/2,U);for(let _=0;_<7;_++)u(_%2?e.barro:e.gesso,.05,.065,.13,-3.75,1.36,1.4+_*.36),u(e.barro,.07,.05,.2,-3.75,1.86,1.5+_*.42);for(let _ of[1.33,1.83])r("casa",e.movel,.34,.04,3,-3.82,_,2.6);r("casa",e.movel,.7,1.95,1.5,3.62,.98,1.6),Tt(3.2,4,.8,2.4),r("casa",e.movel,1,.5,2,-3.4,.25,5.6),r("casa",e.pano,.98,.16,1.96,-3.4,.56,5.6,{redondo:.07}),Tt(-4,-2.85,4.5,6.7,!1);let d=(_,b,v,P)=>{let I=P>v;r("casa",e.movel,v,.1,P,_,.05,b),r("casa",e.movel,v,.08,P,_,2.96,b);for(let B=0;B<3;B++)r("casa",e.livros,I?v*.8:v-.08,.9,I?P-.08:P*.8,_,.55+B*.96,b);for(let B=1;B<3;B++)r("casa",e.movel,v,.05,P,_,.06+B*.96,b);for(let B of[-1,1])r("casa",e.movel,I?v:.06,3,I?.06:P,_+(I?0:B*v/2),1.5,b+(I?B*P/2:0));Tt(_-v/2,_+v/2,b-P/2,b+P/2)};d(10.38,-3.75,.42,2.7),d(10.38,-8.35,.42,2.4),d(5.2,-2.22,3.4,.42),d(8.6,-2.22,2.6,.42),d(4.9,-9.58,3,.42),d(8.05,-5.7,.5,2.6),h(5.7,-6.1,2.1,1.05,.8),r("casa",e.movel,.5,.06,.5,5.6,.46,-7.1),r("casa",e.movel,.5,.65,.06,5.6,.8,-7.34),Tt(5.35,5.85,-7.38,-6.85,!1);for(let[_,b,v]of[[8.72,-12,.5],[8.68,-12.55,.42],[7.3,-15.4,.55]])r("casa",e.madeira,v,v,v,_,v/2,b,{ry:J(.3)}),Tt(_-v/2,_+v/2,b-v/2,b+v/2,!1);for(let _=0;_<6;_++)r("casa",e.ferro,.05,.05,.08,7.05,1.8,-11.4-_*.5),_%2&&r("casa",e.pano,.05,.9,.3,7.06,1.35,-11.4-_*.5,{redondo:.02});let f=new Lr([[0,0],[2.3,0],[2.2,.45],[1.2,.62],[.7,.95],[0,1]].map(_=>new le(..._))),p=new Fa(f,{depth:.24,bevelEnabled:!1});p.rotateX(-Math.PI/2),s.forma("casa",e.movel,p,6,.68,-24.6);for(let[_,b]of[[6.12,-24.72],[6.12,-25.45],[8.1,-24.75]])r("casa",e.movel,.08,.7,.08,_,.35,b);r("casa",e.cera,.18,.03,.84,5.9,.82,-25.1);for(let _=0;_<17;_++)r("casa",e.preto,.1,.03,.022,5.94,.845,-24.72-_*.046);Tt(5.75,8.35,-25.65,-24.55,!1),r("casa",e.movel,.4,.5,.75,5.2,.25,-25.1),Tt(5,5.4,-25.5,-24.7,!1);let y=(_,b,v,P)=>{let I=new jn(new Jn([[P*1.35,0],[P*1.12,v*.3],[P,v*.62],[P*.9,v*.76],[P*.36,v*.86],[P*.34,v*.95],[.001,v]].map(U=>new le(...U))).getPoints(40),64),B=I.attributes.position;for(let U=0;U<B.count;U++){let X=Math.atan2(B.getX(U),B.getZ(U)),Y=1+Math.max(0,1-B.getY(U)/v)*(.1*Math.sin(X*7)+.05*Math.sin(X*15+1));B.setX(U,B.getX(U)*Y),B.setZ(U,B.getZ(U)*Y*.86)}I.computeVertexNormals(),s.forma("casa",e.pano,I,_,0,b,J(3)),Tt(_-P,_+P,b-P,b+P)};y(4,-27.2,1.1,.5),y(18.2,-11.2,1.2,.55),r("casa",e.ouro,1.5,2.3,.08,6.4,1.6,-27.95),r("casa",e.preto,1.3,2.1,.1,6.4,1.6,-27.94);for(let[_,b,v]of[[4.2,-19.2,.3],[5.2,-19,-.2],[6.2,-19.3,.5]]){r("casa",e.movel,.46,.06,.46,_,.46,b,{ry:v}),r("casa",e.movel,.46,.6,.05,_,.78,b+.2);for(let P of[-1,1])for(let I of[-1,1])r("casa",e.movel,.05,.44,.05,_+P*.18,.22,b+I*.18);Tt(_-.25,_+.25,b-.25,b+.27,!1)}h(15,-6.6,1.35,5.4,.78);let g=(_,b,v)=>{let P=(U,X)=>[_+U*Math.cos(v)+X*Math.sin(v),b-U*Math.sin(v)+X*Math.cos(v)];r("casa",e.movel,.44,.05,.44,_,.46,b,{ry:v});let[I,B]=P(0,.2);r("casa",e.movel,.44,.72,.05,I,.84,B,{ry:v});for(let U of[-1,1])for(let X of[-1,1]){let[Y,K]=P(U*.18,X*.18);r("casa",e.movel,.045,.45,.045,Y,.22,K)}Tt(_-.22,_+.22,b-.22,b+.22,!1)};for(let _=0;_<6;_++)for(let b of[-1,1]){let v=-4.45-_*.86;_===3&&b>0||g(15+b*(.95+J(.12)),v,b*Math.PI/2+J(-.15,.15)),u(e.loica,.07,.13,.02,15+b*.42,.78,v),J()<.6&&u(e.vidro,.03,.035,.13,15+b*.2,.78,v+.13)}g(15,-9.75,Math.PI),r("casa",e.vermelho,.42,.004,5,15,.783,-6.6);for(let _ of[2.5,2.75])s.forma("casa",e.ferro,new Kn(_>2.6?.3:.6,.02,8,30).rotateX(1.57),15,_,-6.6);r("casa",e.ferro,.02,1.5,.02,15,3.25,-6.6);for(let _=0;_<8;_++)u(e.cera,.016,.014,.12,15+Math.cos(_*.785)*.6,2.5,-6.6+Math.sin(_*.785)*.6);r("casa",e.movel,.42,1.5,.55,18.74,.75,-4),r("casa",e.movel,.46,.75,.62,18.74,1.86,-4),r("casa",e.vidro,.02,1,.3,18.52,.85,-4),s.forma("casa",e.loica,new hn(.23,.23,.02,32).rotateZ(1.57),18.5,1.88,-4),r("casa",e.preto,.01,.17,.02,18.485,1.95,-4,{rx:.4}),r("casa",e.preto,.01,.12,.025,18.485,1.86,-4.05,{rx:1.2}),Tt(18.45,19,-4.35,-3.65),r("casa",e.pedra,.4,1.35,.3,18.8,.67,-7.2),r("casa",e.pedra,.4,1.35,.3,18.8,.67,-9),r("casa",e.pedra,.5,.25,2.3,18.75,1.45,-8.1),r("casa",e.preto,.1,1.3,1.5,18.94,.65,-8.1),Tt(18.5,19,-9.2,-7,!1),r("casa",e.movel,1.9,.95,.5,12.4,.48,-11.7),Tt(11.45,13.35,-11.95,-11.45,!1);for(let _=0;_<5;_++)u(e.loica,.05,.075,.13,11.8+_*.3,.955,-11.75);for(let _ of[12.2,17.8]){r("casa",e.pano,.85,.2,1.8,_,.5,-20.7,{redondo:.07});for(let b of[-19.75,-21.65]){for(let v of[-.45,-.22,0,.22,.45])r("casa",e.ferro,.025,1.05,.025,_+v,.52,b);r("casa",e.ferro,.95,.035,.035,_,1.05,b)}r("casa",e.ferro,.9,.05,1.9,_,.36,-20.7),Tt(_-.5,_+.5,-21.75,-19.65,!1)}r("casa",e.movel,.4,.05,4.2,18.78,1.3,-16),r("casa",e.movel,.4,.05,4.2,18.78,.7,-16),Tt(18.55,19,-18.1,-13.9,!1);for(let _=0;_<11;_++){let b=-14.2-_*.37,v=_%2?1.33:.73,P=J(.2,.3);s.forma("casa",_%3?e.pano:e.vermelho,new fs(P*.42,P,16),18.76,v+P/2,b);let I=zc({malha:44,boca:_%4?0:.4,buraco:_===6?.6:0});I.deleteAttribute("color"),I.scale(.075,.075,.075),I.rotateZ(J(-.4,.4)),s.forma("casa",e.loica,I,18.74,v+P+.05,b,-Math.PI/2+J(-.2,.2))}r("casa",e.movel,1.1,.7,.6,11.9,.35,-16),r("casa",e.gesso,.95,.8,.45,11.9,1.1,-16);for(let _ of[-1,1])r("casa",e.vermelho,.62,.04,.55,11.9+_*.25,1.66,-16,{rz:-_*.62});for(let _=0;_<6;_++)r("casa",e.preto,.14,.18,.02,11.6+_%3*.3,.92+(_/3|0)*.34,-15.77);Tt(11.35,12.45,-16.3,-15.7),h(15.8,-16.6,1,.7,.55);for(let[_,b]of[[15.2,-15.8],[16.5,-15.9]])r("casa",e.movel,.32,.05,.32,_,.32,b),r("casa",e.movel,.28,.3,.28,_,.15,b),Tt(_-.16,_+.16,b-.16,b+.16,!1);for(let[_,b,v]of np)r("casa",e.movel,v?.1:1.7,2.5,v?1.7:.1,_,1.25,b),r("casa",e.vidro,v?.12:1.7-.2,2.2,v?1.7-.2:.12,_,1.27,b),Tt(_-(v?.08:1.7/2),_+(v?.08:1.7/2),b-(v?1.7/2:.08),b+(v?1.7/2:.08));for(let _ of[-1,1])r("casa",e.pedra,2.2,.62,.22,24.2,.31,-7+_*.99),r("casa",e.pedra,.22,.62,2.2,24.2+_*.99,.31,-7);r("casa",e.preto,1.8,.02,1.8,24.2,.3,-7),u(e.pedra,.16,.12,1.25,24.2,.3,-7),u(e.pedra,.12,.42,.14,24.2,1.5,-7),Tt(23.1,25.3,-8.1,-5.9,!1);for(let _ of[23.75,24.2,24.65])r("casa",e.ferro,.04,.22,.04,_,.73,-5.98),s.forma("casa",e.ferro,new Kn(.075,.012,8,20).rotateX(Math.PI/2),_,.85,-5.98);r("casa",e.pedra,3.4,.5,.7,27.2,.25,-11.62),r("casa",e.barro,3.2,.04,.52,27.2,.51,-11.62),Tt(25.5,28.9,-11.97,-11.27,!1),r("casa",e.pedra,.7,.5,5,28.62,.25,-7.2),r("casa",e.barro,.52,.04,4.8,28.62,.51,-7.2),Tt(28.27,28.97,-9.7,-4.7,!1),h(21.4,-2.5,2.4,.75,.85);for(let _=0;_<6;_++)u(e.barro,.05,.075,.14,20.5+_*.32,.86,-2.45+J(-.12,.12));u(e.pedra,.42,.38,.3,20.2,0,-11.2);{let _=new jn(new Jn([[.36,0],[.27,.5],[.14,.95],[.2,1.3],[.07,1.45],[.06,1.52],[.001,1.5]].map(v=>new le(...v))).getPoints(40),60),b=_.attributes.position;for(let v=0;v<b.count;v++){let P=Math.atan2(b.getX(v),b.getZ(v)),I=1+.08*Math.max(0,1-b.getY(v))*Math.sin(P*13);b.setX(v,b.getX(v)*I),b.setZ(v,b.getZ(v)*I*.8)}_.computeVertexNormals(),s.forma("casa",e.pedra,_,20.2,.3,-11.2)}Tt(19.78,20.62,-11.62,-10.78);let m=(_,b,v=1)=>{s.forma("casa",e.barro,new jn(new Jn([[.001,0],[.17,0],[.24,.22],[.25,.42],[.17,.6],[.23,.68],[.2,.68],[.14,.6]].map(P=>new le(P[0]*v,P[1]*v))).getPoints(36),28),_,0,b),Tt(_-.24*v,_+.24*v,b-.24*v,b+.24*v,!1)};m(28.4,-2.8,1.15),m(20,-4,1),m(26.6,-2.5,.8),m(2.32,-12),m(-2.32,-24);let M=(_,b,v,P,I)=>{let B=new ps([ke(_,b,v),ke(_+I*.3,b-P*.3,v+J(-.15,.15)),ke(_-I*.2,b-P*.65,v+J(-.2,.2)),ke(_+I*.4,b-P,v)]);s.por("casa",e.ramo,new Bs(B,18,.013,5));for(let U=0;U<P*7;U++){let X=B.getPoint(J(.08,1));s.por("casa",e.ramo,new Hn(.06,6,5).scale(1,.12,.55).rotateZ(J(-1.2,1.2)).rotateY(J(6)).translate(X.x+J(-.05,.05),X.y,X.z+J(-.05,.05)))}};for(let _=0;_<24;_++)M(J(19.9,28.6),4.6,J(-11.6,-2.4),J(.7,2.1),J(-.7,.7));for(let _=0;_<13;_++){let b=_<6,v=b?25.8+_*.55:28.65,P=b?-11.65:-9.3+(_-6)*.72;M(v,.5+J(.7,1.5),P,J(.5,1),J(-.5,.5))}let C=(_,b,v,P)=>{let I=new mn(v,1.95,36,14),B=I.attributes.position;for(let U=0;U<B.count;U++){let X=1-(B.getY(U)+.975)/1.95;B.setZ(U,Math.sin(B.getX(U)*7+P*2)*.05*(.3+X)+Math.sin(B.getX(U)*17+P)*.015)}I.computeVertexNormals(),s.forma("casa",e.pano,I,_,1.14,b),Tt(_-v/2,_+v/2,b-.05,b+.05)};[[20.7,-14.7],[23.3,-14.7],[25.9,-14.7],[28.2,-14.7],[22,-17],[24.6,-17],[27.2,-17],[20.7,-19.4],[23.3,-19.4],[25.9,-19.4]].forEach(([_,b],v)=>C(_,b,v===3?1.3:1.6,v));for(let _ of[-14.7,-17,-19.4])r("casa",e.ferro,9.6,.012,.012,24.2,2.13,_);r("casa",e.movel,.6,2.1,1.5,28.68,1.05,-20.8),r("casa",e.madeira,.03,1.8,.65,28.37,1.1,-20.45),r("casa",e.madeira,.03,1.8,.65,28.37,1.1,-21.15),Tt(28.38,29,-21.55,-20.05),s.forma("casa",e.soalho,new hn(.42,.32,.55,22,1,!0),20,.28,-21.35),r("casa",e.pano,.6,.25,.6,20,.45,-21.35,{redondo:.1}),Tt(19.6,20.4,-21.75,-20.95,!1),h(20,-15.8,.55,1.5,.82),r("casa",e.pano,.5,.04,1.4,20,.83,-15.8),r("casa",e.ferro,.13,.1,.24,20,.9,-15.5),r("casa",e.ferro,.03,.03,.2,20,1,-15.5),r("casa",e.movel,1.3,.55,.65,28.2,.28,-12.9),r("casa",e.madeira,1.36,.08,.7,28.2,.59,-12.9);for(let _ of[-.45,.45])r("casa",e.ferro,.05,.57,.67,28.2+_,.29,-12.9);Tt(27.5,28.9,-13.25,-12.5,!1);for(let _ of[21.9,24.25,26.6])d(_,-28.4,.5,4.6);d(19.62,-30.2,.42,3);for(let _=0;_<4;_++){r("casa",e.ferro,.45,1.4,.6,28.75,.7,-27.6-_*.64);for(let b=0;b<4;b++)r("casa",e.preto,.015,.29,.5,28.52,.2+b*.34,-27.6-_*.64),r("casa",e.ouro,.03,.03,.12,28.505,.24+b*.34,-27.6-_*.64)}Tt(28.5,29,-29.85,-27.28,!1),h(28.1,-24.3,.85,1.7,.8),r("casa",e.movel,.45,.06,.45,27.1,.46,-24.3),r("casa",e.movel,.05,.65,.45,26.9,.8,-24.3),Tt(26.86,27.34,-24.54,-24.06,!1),r("casa",e.madeira,1.1,.5,.6,20.2,.25,-22.9),r("casa",e.movel,1.14,.1,.64,20.2,.55,-22.9),Tt(19.6,20.8,-23.25,-22.5,!1);for(let _=0;_<34;_++)r("chao",e.papel,.21,.004,.29,J(20,28.3),.004+_*4e-4,J(-31.5,-23),{ry:J(6)});r("casa",e.movel,.5,.95,1.1,11.28,.48,-26.6);for(let _=0;_<3;_++)for(let b of[-.25,.25])r("casa",e.ouro,.03,.03,.1,11.55,.22+_*.28,-26.6+b);Tt(11,11.55,-27.17,-26.03,!1),r("casa",e.movel,.75,.02,.16,11.5,.012,-31.4,{ry:.12});let A=(_,b,v,P=3)=>{for(let I=0;I<P;I++){let B=(I-(P-1)/2)*.13,U=.16+I%2*.05;u(e.ouro,.03,.02,.1,_+B,b+.02,v),u(e.cera,.018,.016,U,_+B,b+.12,v)}r("casa",e.ouro,P*.13,.025,.08,_,b+.012,v)};A(-2.4,.86,3.25),A(6.35,.8,-6.3);let N=s.fechar(i),w=new ut(new mn(5.2,32),e.xadrez),x=w.geometry.attributes.uv;for(let _=0;_<x.count;_++)x.setXY(_,x.getX(_)*2,x.getY(_)*(32/2.6));w.rotation.x=-Math.PI/2,w.position.set(0,0,-16),w.receiveShadow=!0,i.add(w);let S={};for(let _ of Zs){let b=new Ht,v=_.eixo==="z",P=new ut(new cn(v?1.4:.09,2.4,v?.09:1.4),e.movel);P.castShadow=P.receiveShadow=!0,b.add(P);for(let B of[-.55,.55]){let U=new ut(new cn(v?1.05:.13,.8,v?.13:1.05),e.madeira);U.position.y=B,U.receiveShadow=!0,b.add(U)}let I=new ut(new Hn(.05,14,10).scale(1,1,1),e.ouro);for(let B of[-1,1]){let U=I.clone();U.position.set(v?.55:B*.09,-.1,v?B*.09:.55),b.add(U)}b.position.set(_.x,1.2,_.z),i.add(b),Yf(_),S[_.id]=b}let F={},D=Object.keys(Jr);for(let[_,b]of D.entries()){let v=Jr[b],P=new $r(+b||0,t==="baixa"?768:1280);P.textura=new In(P.canvas),P.textura.colorSpace=Xt,P.textura.anisotropy=8;let I=new ut(new mn(3.68,1.84),new ln({map:P.textura,bumpMap:P.textura,bumpScale:.5,roughness:.27}));I.position.set(v.x,1.24,v.z),I.rotation.y=-v.lado*Math.PI/2,I.receiveShadow=!0,i.add(I),F[b]={painel:P,mesh:I,...v},n((_+1)/D.length),await Yv()}if(t!=="baixa"){e.xadrez.transparent=!0,e.xadrez.opacity=.8;let _=new Ht;_.scale.y=-1,_.add(N.galeria.clone(),...Object.values(F).map(b=>b.mesh.clone())),_.traverse(b=>{b.castShadow=!1}),i.add(_),i.userData.espelho=_}for(let _=0;_<8;_++){let b=-2-4*_,v=ke(-2.62,3.7,b);i.add(Xv(v,v.clone().addScaledVector(Ru,-5.9),.62,.8,"#7f9fee",.15))}return{paineis:F,panoMesh:c,grupos:N,portas:S}};var jr=class{constructor(e,{tipo:t,painel:n=0,zona:s=null,poses:r,cara:a,veloz:o=1,casa:l,reflete:c}){Object.assign(this,{tipo:t,painel:n,zona:s,cara:a,veloz:o,casa:l,pano:t==="coberto",x:l[0],z:l[1],ativa:!1,mexe:!1,vista:!1,graca:1,desde:0,espera:0,olhada:0,fora:0,susto:0}),this.corpo=new Ht,this.corpo.add(...r),e.add(this.corpo),c&&(this.reflexo=this.corpo.clone(),this.reflexo.traverse(h=>{h.castShadow=!1}),this.reflexo.scale.y=-1,e.add(this.reflexo)),this.vivas=[this.corpo,this.reflexo].filter(Boolean).map(h=>h.children.map(u=>{let d=[];u.traverse(p=>{p.morphTargetInfluences?.length&&d.push(p)});let f=u.getObjectByName("cabeca");return{bocas:d,cab:f,z:f?.rotation.z??0,x:f?.rotation.x??0,extra:u.getObjectByName("extra"),madeixas:u.getObjectByName("madeixas")}})),this.pose(0),this.corpo.visible=!1,this.reflexo&&(this.reflexo.visible=!1)}pose(e){this.atual=e;for(let t of[this.corpo,this.reflexo])t?.children.forEach((n,s)=>{n.visible=s===Math.min(e,t.children.length-1)})}expressao(e,t=0,n=0){this.abre=e;for(let s of this.vivas){let r=s[Math.min(this.atual,s.length-1)];for(let a of r.bocas)a.morphTargetInfluences[0]=e;r.cab&&(r.cab.rotation.z=r.z+t,r.cab.rotation.x=r.x+n,r.madeixas&&(r.madeixas.rotation.z=-r.cab.rotation.z*.92)),r.extra&&this.tipo==="mariana"&&r.extra.scale.set(1+e*.25,1+e*.25,1+e*.8)}}alturaCara(){let e=this.vivas[0][Math.min(this.atual,this.vivas[0].length-1)].cab;return e?(this.corpo.updateMatrixWorld(!0),e.getWorldPosition(new H).y-this.corpo.position.y-.03):this.cara}por(e,t){this.x=e,this.z=t,this.desde=0,this.olhada=0,this.corpo.position.set(e,0,t)}acordar(e=this.casa[0],t=this.casa[1],n=1.5){this.ativa=!0,this.espera=n,this.por(e,t),this.pose(0),this.corpo.visible=!0}adormecer(){this.ativa=!1,this.mexe=!1,this.corpo.visible=!1}olharPara(e,t){this.corpo.rotation.y=Math.atan2(e-this.x,t-this.z)}refletir(e){let t=this.reflexo;t&&(t.visible=e&&this.corpo.visible,t.position.copy(this.corpo.position).setY(-this.corpo.position.y),t.rotation.copy(this.corpo.rotation))}},ap=(i,e,t)=>{let n=Qf(),s=e.pano.clone();s.vertexColors=!0,s.side=Kt;let r={2:new jr(i,{tipo:"constanca",painel:2,cara:1.62,veloz:.95,casa:[17,-10.6],reflete:t,poses:[Hi(n,"constanca",{maos:[[-.27,.72,.12],[.25,.7,.16]],rosto:{z:.3}}),Hi(n,"constanca",{maos:[[-.3,1,.42],[.24,.75,.2]],rosto:{z:-.5,y:.25},boca:.4,curva:.18}),Hi(n,"constanca",{maos:[[-.2,1.42,.52],[.22,1.36,.55]],rosto:{z:.35,x:-.2},boca:1,curva:.3,dedos:.3})]}),5:new jr(i,{tipo:"mariana",painel:5,cara:1.62,veloz:.8,casa:[4.4,-25.6],reflete:t,poses:[Hi(n,"mariana",{maos:[[-.25,.66,.1],[.14,1.12,.3]],rosto:{x:.35}}),Hi(n,"mariana",{maos:[[-.42,.95,.3],[.2,1.05,.36]],rosto:{z:.6,x:.1},curva:.3,dedos:.32}),Hi(n,"mariana",{maos:[[-.24,1.4,.5],[.24,1.4,.5]],rosto:{z:-.25,x:-.25},curva:.35,dedos:.34})]}),7:new jr(i,{tipo:"leonor",painel:7,cara:1.62,veloz:1.2,casa:[0,-28],reflete:t,poses:[Hi(n,"leonor",{maos:[[-.3,.7,.1],[.24,1.2,.28]],rosto:{z:.18},boca:.15}),Hi(n,"leonor",{maos:[[-.34,1.05,.45],[.3,1,.25]],rosto:{z:.75},boca:.6,curva:.25,dedos:.3}),Hi(n,"leonor",{maos:[[-.2,1.42,.55],[.25,1.3,.42]],rosto:{z:-.3,x:-.22},boca:1.25,curva:.3,dedos:.32})]})},a=e.loica.clone();a.vertexColors=!0,a.color.set("#b9ab93");let o=[[{boca:.3,inclina:.25},{boca:.8,inclina:-.3,curva:.35},{alcance:1,boca:1.5,inclina:.2,curva:.4}],[{boca:.6,inclina:-.45,curva:.3},{alcance:.7,boca:1,inclina:.35,curva:.3},{alcance:1.1,boca:1.8,inclina:-.25,curva:.45}]].map(c=>c.map(h=>ep(s,a,h))),l=[["galeria",.3,-21],["biblioteca",9.6,-5.9],["musica",9.6,-20.4],["musica",4.2,-23.6],["jantar",12,-9.6],["espelhos",14.2,-31],["espelhos",18.2,-26],["rouparia",22.1,-20.7],["rouparia",26.2,-15.9],["estufa",26.4,-9.6],["arquivo",23.1,-25.2]].map(([c,h,u],d)=>new jr(i,{tipo:"coberto",zona:c,cara:1.68,veloz:.75,casa:[h,u],reflete:t,poses:o[d%2].map(f=>f.clone())}));return{damas:r,cobertos:l,garras:tp(n)}};var Mi={contrato:{titulo:"Contrato de restauro",pos:[-2.05,.875,3.68],texto:["Pal\xE1cio Avelar, 9 de novembro de 1987.","A senhora In\xEAs Valadas fica encarregada de recuperar os doze pain\xE9is da galeria em sete noites. Trabalhar\xE1 sozinha.","Todas as manh\xE3s contar\xE1 as figuras e escrever\xE1 o n\xFAmero no caderno. Se o n\xFAmero n\xE3o for doze, n\xE3o sair\xE1 do atelier at\xE9 anoitecer.","Comece pelo painel 3. Os azulejos ca\xEDdos est\xE3o no ch\xE3o, em frente.","N\xE3o levante os len\xE7\xF3is. N\xE3o s\xE3o m\xF3veis."]},avo:{titulo:"Postal da av\xF3",pos:[3.2,.93,3.3],memoria:!0,texto:["In\xEAs, disseste ao telefone que ias trabalhar para o Norte, para uma casa grande com azulejos.","N\xE3o me disseste o nome da casa. Diz-me o nome da casa."]},razao:{titulo:"Livro de contas da casa, 1761",pos:[5.25,.815,-6.2],texto:["Pago ao mestre Gaspar Teles, pelas senhoras da galeria:","A que traz a gaiola: D. Constan\xE7a.","A que traz a rosa e a que traz o leque: os nomes foram raspados do papel.","\xC0 margem, noutra letra: \xABEnquanto ningu\xE9m as chamar, n\xE3o descansam. Enquanto as olharem, n\xE3o andam.\xBB"]},leilao:{titulo:"Recorte de jornal",pos:[5.6,.505,-7.05],memoria:!0,texto:["\xABRestaurador desaparece no Pal\xE1cio Avelar.\xBB Fevereiro de 1954.","Algu\xE9m sublinhou uma frase: \xABOs pain\xE9is, segundo a fam\xEDlia, foram encontrados em perfeito estado.\xBB"]},criada:{titulo:"Bilhete da criada",pos:[8.72,.515,-12],memoria:!0,texto:["N\xE3o \xE9 preciso correr delas. \xC9 preciso n\xE3o lhes virar as costas.","Se ficar uma no caminho, olha para ela at\xE9 a chama tremer. Quando a luz volta, j\xE1 n\xE3o est\xE1 l\xE1. Est\xE1 noutro s\xEDtio."]},ementa:{titulo:"Ementa da ceia",pos:[15.3,.795,-8.9],texto:["Ceia de 2 de novembro de 1761. Treze lugares.","\xC0s dez para as tr\xEAs, o mestre veio buscar a \xFAltima senhora para posar. Ela n\xE3o acabou o vinho.","O lugar dela fica posto. Ordem da casa."]},relojoeiro:{titulo:"Recado do relojoeiro",pos:[6.75,.935,-24.85],texto:["O rel\xF3gio da sala de jantar n\xE3o est\xE1 avariado. Algu\xE9m o parou de prop\xF3sito.","A caixa s\xF3 abre com os ponteiros na hora em que a \xFAltima senhora se levantou da mesa. L\xE1 dentro est\xE1 a chave do quarto das crian\xE7as.","N\xE3o volto a esta casa. Mande-me o dinheiro pelo correio."]},menina:{titulo:"P\xE1gina de um caderno escolar",pos:[15.65,.565,-16.75],texto:["A senhora da rosa vem \xE0 noite ver se eu durmo. Chama-se Mariana, foi ela que me disse, antes de o mestre lhe acabar a cara.","Agora j\xE1 n\xE3o diz nada. J\xE1 n\xE3o tem com qu\xEA.","A minha caixa de m\xFAsica toca a mesma cantiga que o cravo. Se eu a tocar igual, o cravo abre a gaveta."]},pauta:{titulo:"Verso de uma pauta",pos:[5.2,.505,-19],memoria:!0,texto:["Treze lugares na parede. Doze encomendas.","Perguntei ao mestre para quem era o \xFAltimo. Respondeu que essa pessoa ainda n\xE3o tinha nascido."]},jardineiro:{titulo:"Caderno do jardineiro",pos:[20.9,.87,-2.55],texto:["O menino atirou a chave do arquivo ao tanque. Para o esvaziar \xE9 preciso acertar as tr\xEAs torneiras.","Ao todo s\xE3o cinco voltas. A do meio n\xE3o se abre nunca.","A do nascente leva mais uma volta do que a do poente.","\xC0 noite n\xE3o venho c\xE1. H\xE1 uma rosa que muda de vaso."]},registo:{titulo:"Livro de registos do arquivo",pos:[27.95,.82,-23.9],memoria:!0,texto:["Restauradores contratados pela casa: 1887, 1921, 1954, 1987.","\xC0 frente de cada ano h\xE1 um nome. \xC0 frente de cada nome h\xE1 um painel.","O \xFAltimo nome est\xE1 escrito a tinta fresca. \xC9 o teu."]},irma:{titulo:"Carta por acabar",pos:[18.4,.01,-31.2],texto:["Minha irm\xE3 Leonor,","Guarda o leque que te dei e abre-o no retrato, para eu saber que \xE9s tu.","O mestre diz que o quadro est\xE1 quase pronto. Diz tamb\xE9m que s\xF3 lhe falta partir um azulejo. N\xE3o percebi porqu\xEA.","N\xE3o v\xE1s sozinha \xE0 \xFAltima prova."]}},Yt={3:[{id:"a0",celula:5,giro:1,pos:[-1.95,.02,-5.2]},{id:"a1",celula:10,giro:2,pos:[-1.7,.02,-6.9]},{id:"a2",celula:12,giro:3,pos:[-2.1,.02,-6.2]}],2:[["c0p",1,2],["c1p",6,1],["c2p",11,3],["c3p",14,1],["c4p",9,2]].map(([i,e,t])=>({id:i,celula:e,giro:t})),5:[["m0",5,3],["m1",7,1],["m2",10,2],["m3",13,1],["m4",2,1]].map(([i,e,t])=>({id:i,celula:e,giro:t})),7:[["l0",1,2],["l1",6,1],["l2",9,3],["l3",11,1],["l4",14,2],["l5",18,3]].map(([i,e,t])=>({id:i,celula:e,giro:t}))},kc={c0:[4.95,.81,-5.8],c1:[7.3,.01,-13.6],c2:[4.2,.5,-19.2],c3:[-2.1,.01,-26],c4:[2.1,.01,-18.4],c5:[11.9,.965,-11.6],c6:[15.95,.56,-16.4],c7:[18.4,.01,-23.2],c8:[11.6,.01,-28.4],c9:[22.2,.87,-2.5],c10:[25.6,.01,-9.8],c11:[22.4,.01,-21.2],c12:[28.1,.82,-24.8],c13:[23.1,.01,-31.4]},op=["D. Mariana","D. Violante","D. Leonor","D. Constan\xE7a","D. In\xE1cia"],lp={2:"D. Constan\xE7a",5:"D. Mariana",7:"D. Leonor"},cp={2:"Quem \xE9 a senhora da gaiola?",5:"Quem \xE9 a senhora da rosa?",7:"Quem \xE9 a senhora do leque?"},hp={2:"\xABConstan\xE7a.\xBB A porta da gaiola abre-se sozinha. Ela voltou ao painel.",5:"\xABMariana.\xBB As p\xE9talas caem todas de uma vez. Ela voltou ao painel.",7:"\xABLeonor.\xBB O leque fecha-se devagar. Ela voltou ao painel."},Cu={h:2,m:50},up=[2,0,3],Js=["mi","sol","f\xE1","r\xE9","d\xF3"],dp=["Voltas a contar as figuras antes de descer.","Doze.","Escreves o n\xFAmero no caderno. A p\xE1gina de hoje j\xE1 estava preenchida."];var Es={bibEstante:{sala:"biblioteca",pos:[10.08,1.2,-3.75],acao:"Procurar atr\xE1s dos livros",charada:"Encostado ao nascente, atr\xE1s do que ningu\xE9m l\xEA."},bibMeio:{sala:"biblioteca",pos:[7.72,1.1,-5.7],acao:"Procurar entre os livros",charada:"No m\xF3vel que corta uma sala ao meio."},bibMesa:{sala:"biblioteca",pos:[5.7,.68,-5.52],acao:"Abrir a gaveta",charada:"Na gaveta de quem fazia as contas."},corCaixote:{sala:"corredor",pos:[7.32,.5,-15.4],acao:"Procurar no caixote",charada:"Num caixote, no caminho mais estreito da casa."},corAvental:{sala:"corredor",pos:[7.2,1.2,-12.4],acao:"Revistar os aventais",charada:"No bolso de quem servia \xE0 mesa."},musBanco:{sala:"musica",pos:[5.2,.45,-25.1],acao:"Levantar o tampo do banco",charada:"Debaixo de quem toca."},musLencol:{sala:"musica",pos:[4.6,.6,-26.6],acao:"Levantar o len\xE7ol",charada:"Debaixo de um len\xE7ol que n\xE3o anda, ao p\xE9 da m\xFAsica."},janAparador:{sala:"jantar",pos:[12.4,.75,-11.4],acao:"Abrir o aparador",charada:"Onde se guarda a loi\xE7a das visitas."},janLareira:{sala:"jantar",pos:[18.5,.3,-8.1],acao:"Remexer as cinzas",charada:"Onde o lume morreu."},janLencol:{sala:"jantar",pos:[17.5,.6,-10.6],acao:"Levantar o len\xE7ol",charada:"O convidado que nunca se destapou."},estCanteiro:{sala:"estufa",pos:[27.2,.5,-11.45],acao:"Remexer a terra",charada:"Enterrado, mas n\xE3o \xE9 uma campa."},estBanca:{sala:"estufa",pos:[21.4,.7,-2.95],acao:"Abrir a gaveta",charada:"Entre tesouras que j\xE1 n\xE3o cortam rosas."},estEstatua:{sala:"estufa",pos:[20.45,.25,-10.45],acao:"Procurar aos p\xE9s da est\xE1tua",charada:"Aos p\xE9s de quem perdeu a cabe\xE7a."},estVaso:{sala:"estufa",pos:[28.2,.6,-3],acao:"Meter a m\xE3o no vaso",charada:"Num vaso onde j\xE1 nada cresce, no canto do sol da manh\xE3."},rouArmario:{sala:"rouparia",pos:[28.35,1.1,-20.8],acao:"Abrir o arm\xE1rio",charada:"Fechado \xE0 chave por fora, e a chave ficou na porta."},rouCesto:{sala:"rouparia",pos:[20.1,.45,-21.2],acao:"Procurar no cesto",charada:"No fundo da roupa por lavar."},rouTabua:{sala:"rouparia",pos:[20.2,.8,-15.8],acao:"Procurar por baixo do ferro",charada:"Debaixo do que alisava os vincos."},rouArca:{sala:"rouparia",pos:[28.2,.5,-13.3],acao:"Abrir a arca",charada:"No enxoval de uma noiva que n\xE3o casou."},quaCama:{sala:"quarto",pos:[12.3,.25,-19.6],acao:"Espreitar debaixo da cama",charada:"Onde as crian\xE7as t\xEAm medo de olhar \xE0 noite."},quaBoneca:{sala:"quarto",pos:[18.5,1,-16.4],acao:"Mexer nas bonecas",charada:"Entre as que olham todas para o mesmo lado."},quaCasa:{sala:"quarto",pos:[11.9,1.1,-15.62],acao:"Abrir a casa de bonecas",charada:"Numa casa dentro da casa."},espCanto:{sala:"espelhos",pos:[11.5,.05,-31.4],acao:"Levantar a t\xE1bua solta",charada:"Debaixo do ch\xE3o, no canto onde os espelhos n\xE3o chegam."},espComoda:{sala:"espelhos",pos:[11.6,.7,-26.6],acao:"Abrir a c\xF3moda",charada:"No \xFAnico m\xF3vel que se v\xEA muitas vezes."},espCaixilho:{sala:"espelhos",pos:[16.8,.9,-30.45],acao:"Procurar atr\xE1s do caixilho",charada:"Atr\xE1s de ti, se te virasses para o \xFAltimo espelho."},arqGavetas:{sala:"arquivo",pos:[28.45,.9,-28.6],acao:"Abrir o ficheiro",charada:"Por ordem alfab\xE9tica, entre nomes que j\xE1 ningu\xE9m chama."},arqMesa:{sala:"arquivo",pos:[27.7,.7,-24.3],acao:"Abrir a gaveta",charada:"Na secret\xE1ria de quem escrevia as mortes."},arqBau:{sala:"arquivo",pos:[20.4,.45,-23.3],acao:"Abrir o ba\xFA",charada:"Num ba\xFA com cartas que nunca foram enviadas."},arqEstante:{sala:"arquivo",pos:[24.52,1.1,-30],acao:"Procurar atr\xE1s das pastas",charada:"Na fila do meio, onde a casa guarda os pap\xE9is."},galVasoA:{sala:"galeria",pos:[2.3,.7,-12],acao:"Meter a m\xE3o no vaso",charada:"Num vaso que a Lua v\xEA."},galVasoB:{sala:"galeria",pos:[-2.3,.7,-24],acao:"Meter a m\xE3o no vaso",charada:"Num vaso \xE0 sombra das janelas."}},Pu=["biblioteca","corredor","musica","jantar","estufa","rouparia"],Zv={2:[["biblioteca"],["estufa"],["rouparia"],["jantar","musica"],Pu],5:[["quarto"],["arquivo"],["estufa","rouparia"],["musica","corredor"],Pu],7:[["espelhos"],["espelhos"],["arquivo"],["galeria"],["quarto"],Pu]},fp=(i,e)=>{let t=[...i];for(let n=t.length-1;n>0;n--){let s=Math.floor(e()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t},pp=(i=Math.random)=>{let e={},t=new Set,n=[];for(let a of[2,5,7])Yt[a].forEach((o,l)=>n.push({id:o.id,salas:Zv[a][l]}));n.sort((a,o)=>a.salas.length-o.salas.length);for(let a of n){let[o]=fp(Object.keys(Es).filter(l=>!t.has(l)&&a.salas.includes(Es[l].sala)),i);t.add(o),e[a.id]=o}let s=fp(Object.keys(Es).filter(a=>!t.has(a)),i),r={};return s.forEach((a,o)=>{o<5?r[a]="coto":o<10&&(r[a]="susto")}),{onde:e,surpresas:r}};var Iu=(i,e,t)=>Math.max(i,Math.min(e,t)),qn=(i,e,t)=>{let n=Iu(0,1,.5+.5*(e-i)/t);return e+(i-e)*n-t*n*(1-n)};var Gc=(i,e,t)=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2])-t;var Nn=(i,e,t,n,s)=>{let r=t[0]-e[0],a=t[1]-e[1],o=t[2]-e[2],l=i[0]-e[0],c=i[1]-e[1],h=i[2]-e[2],u=Iu(0,1,(l*r+c*a+h*o)/(r*r+a*a+o*o||1));return Math.hypot(l-r*u,c-a*u,h-o*u)-(n+(s-n)*u)},go=(i,e,t,n)=>{let s=1e9;for(let r=0;r<e.length-1;r++)s=qn(s,Nn(i,e[r],e[r+1],t[r],t[r+1]),n);return s},Lu=(i,e,t,n,s)=>{let r=[0,1,2].map(S=>Math.ceil((t[S]-e[S])/n)+1),[a,o,l]=r,c=new Float32Array(a*o*l),h=[0,0,0],u=4;for(let S=0;S<l;S+=u)for(let F=0;F<o;F+=u)for(let D=0;D<a;D+=u){h[0]=e[0]+(D+u/2)*n,h[1]=e[1]+(F+u/2)*n,h[2]=e[2]+(S+u/2)*n;let _=i(h),b=Math.abs(_)>n*u*1.9;for(let v=S;v<Math.min(l,S+u);v++)for(let P=F;P<Math.min(o,F+u);P++)for(let I=D;I<Math.min(a,D+u);I++){if(b){c[(v*o+P)*a+I]=_;continue}h[0]=e[0]+I*n,h[1]=e[1]+P*n,h[2]=e[2]+v*n,c[(v*o+P)*a+I]=i(h)}}let d=new Int32Array(a*o*l).fill(-1),f=[],p=[],y=[1,a,a*o],g=[0,1,a,a+1,a*o,a*o+1,a*o+a,a*o+a+1],m=[];for(let S=0;S<8;S++)for(let F of[1,2,4])S&F||m.push([S,S|F]);for(let S=0;S<l-1;S++)for(let F=0;F<o-1;F++)for(let D=0;D<a-1;D++){let _=(S*o+F)*a+D,b=0;for(let U=0;U<8;U++)c[_+g[U]]<0&&(b|=1<<U);if(!b||b===255)continue;let v=0,P=0,I=0,B=0;for(let[U,X]of m){let Y=c[_+g[U]],K=c[_+g[X]];if(Y<0==K<0)continue;let ue=Y/(Y-K);v+=(U&1)+((X&1)-(U&1))*ue,P+=(U>>1&1)+((X>>1&1)-(U>>1&1))*ue,I+=(U>>2)+((X>>2)-(U>>2))*ue,B++}d[_]=f.length/3,f.push(e[0]+(D+v/B)*n,e[1]+(F+P/B)*n,e[2]+(S+I/B)*n)}for(let S=1;S<l-1;S++)for(let F=1;F<o-1;F++)for(let D=1;D<a-1;D++){let _=(S*o+F)*a+D,b=c[_]<0;for(let v=0;v<3;v++)if(b!==c[_+y[v]]<0){let P=y[(v+1)%3],I=y[(v+2)%3],B=d[_],U=d[_-P],X=d[_-P-I],Y=d[_-I];b?p.push(B,U,X,B,X,Y):p.push(B,X,U,B,Y,X)}}let M=f.length/3,C=new Float32Array(M*3),A=new Float32Array(M*3),N=n*.7,w=[0,0,0];for(let S=0;S<M;S++){w[0]=f[S*3],w[1]=f[S*3+1],w[2]=f[S*3+2];let F=[0,0,0];for(let v=0;v<3;v++){let P=w[v];w[v]=P+N,F[v]=i(w),w[v]=P-N,F[v]-=i(w),w[v]=P}let D=Math.hypot(...F)||1;for(let v=0;v<3;v++)C[S*3+v]=F[v]/=D;let _=0,b=1;for(let v of[2,5,11]){let P=v*n;_+=Math.max(0,P-i([w[0]+F[0]*P,w[1]+F[1]*P,w[2]+F[2]*P]))/P*b,b*=.7}A.set(s(w,F,Iu(0,1,1-_*.62)),S*3)}let x=new Ut;return x.setAttribute("position",new ht(f,3)),x.setAttribute("normal",new jt(C,3)),x.setAttribute("color",new jt(A,3)),x.setIndex(p),x};var mp=(i,e,t,n)=>(s,r,a)=>{let o=[i[0]-s[0],i[1]-s[1],i[2]-s[2]],l=Math.hypot(...o),c=(r[0]*o[0]+r[1]*o[1]+r[2]*o[2])/l,h=t/(.35+(l/.13)**2),u=(Math.max(0,c*.85+.15)+.04)*h*a*a,d=Math.max(0,.4-Math.abs(c))*h*.28*a,f=.72+.5*_i(s[0]*90,s[1]*90+s[2]*70,3);if(n(s)){let y=.75+.25*Math.sin((s[0]+s[1]-s[2])*1500);return[u*.1*y+.004,u*.085*y+.005,u*.09*y+.008]}let p=[.78*f,.47*f,.31*f];for(let[y,g]of e){let m=Gc(s,y,g);m<0&&(p=m>-g*.22?[.22,.1,.06]:[.86,.6,.46])}return[p[0]*u+d*.75+.006,p[1]*u+d*.16+.005,p[2]*u+d*.06+.007]},gp=()=>{let i=[[[[.168,.02,0],[.156,.026,-.044],[.118,.021,-.052],[.093,.015,-.026]],[.0115,.0098,.0088,.0076]],[[[.172,-.004,.004],[.157,-.008,-.05],[.112,-.013,-.06],[.076,-.011,-.04]],[.0118,.01,.009,.0078]],[[[.174,-.027,.01],[.159,-.032,-.042],[.117,-.034,-.053],[.085,-.03,-.032]],[.0112,.0096,.0086,.0075]],[[[.174,-.048,.018],[.162,-.054,-.024],[.129,-.055,-.036],[.102,-.05,-.019]],[.0098,.0084,.0076,.0068]]],e=[[.196,-.03,.074],[.17,.022,.062],[.132,.05,.036],[.1,.052,.01]],t=[.218,-.055,.118],n=[.35,-.21,.36];return Lu(a=>{let o=1e9;for(let[c]of i)o=qn(o,Nn(a,t,c[0],.02,.0125),.014);o=qn(o,Nn(a,t,e[1],.018,.0125),.016);for(let[c,h]of i)o=qn(o,go(a,c,h,.004),.0045),o=qn(o,Gc(a,c[1],h[1]*1.08),.004);o=qn(o,go(a,e,[.016,.0125,.0108,.0092],.006),.009),o=qn(o,Nn(a,t,n,.021,.03),.018);let l=Math.max(Nn(a,[.232,-.072,.146],n,.0335,.044),-Nn(a,[.215,-.05,.11],[.232,-.072,.146],.0275,.0275))+Math.sin((a[0]-a[2])*420)*7e-4;return Math.min(o,l)},[.055,-.27,-.085],[.42,.085,.4],.0036,mp([0,.2,0],[[[.0965,.0625,.008],.0075]],1.75,a=>Nn(a,[.232,-.072,.146],n,.031,.0415)<.004&&Nn(a,t,n,.021,.03)>.0045))},xp=()=>{let i=[[[[.03,.004,-.09],[.036,.008,-.132],[.036,-.004,-.158],[.034,-.018,-.176]],[.0112,.0095,.0085,.0074]],[[[.009,.007,-.096],[.011,.013,-.143],[.011,.001,-.172],[.01,-.014,-.192]],[.0116,.0098,.0087,.0075]],[[[-.012,.005,-.092],[-.015,.009,-.136],[-.016,-.004,-.163],[-.016,-.02,-.18]],[.011,.0094,.0084,.0073]],[[[-.031,-.001,-.082],[-.039,0,-.114],[-.042,-.012,-.134],[-.043,-.026,-.147]],[.0098,.0083,.0075,.0066]]],e=[[.022,-.008,-.022],[.053,-.012,-.058],[.066,-.022,-.09],[.066,-.032,-.114]],t=[0,0,0],n=[-.03,-.045,.26],s=o=>{let l=1e9;for(let[c]of i)l=qn(l,Nn(o,t,c[0],.019,.0125),.014);for(let[c,h]of i)l=qn(l,go(o,c,h,.004),.0045),l=qn(l,Gc(o,c[1],h[1]*1.08),.004);return l=qn(l,go(o,e,[.0165,.0125,.0105,.009],.006),.012),l=qn(l,Nn(o,t,n,.0215,.03),.018),Math.min(l,Math.max(Nn(o,[-.004,-.006,.036],n,.0335,.045),-Nn(o,[0,0,-.02],[-.004,-.006,.036],.0275,.0275))+Math.sin(o[2]*480)*7e-4)},r=o=>o[2]>0&&Nn(o,t,n,.0215,.03)>.0045,a=i.map(([o])=>{let[l,c]=[o[2],o[3]];return[[c[0],c[1]+.0085,c[2]-.003+(l[2]-c[2])*.05],.0066]});return Lu(s,[-.09,-.11,-.21],[.09,.045,.3],.0036,mp([.22,.14,-.06],a,1.9,r))},_p=()=>new Pn({vertexColors:!0});var As=(i,e,t,n,s,r)=>{i.fillStyle=r,i.font=`${s}px Bodoni, serif`;for(let a of n)i.save(),i.translate(e+J(-3,3),t+J(-6,6)),i.rotate(J(-.12,.12)),i.fillText(a,0,0),i.restore(),J()<.35&&i.fillRect(e+s*.2,t,J(1.5,4),J(20,110)),e+=i.measureText(a).width*J(.95,1.08)},vp=(i,e,t,n,s)=>{i.save(),i.translate(e,t),i.scale(n,n),i.rotate(J(-.4,.4)),i.fillStyle="rgba(52,7,5,.8)",i.beginPath(),i.ellipse(0,0,26,32,0,0,7),i.fill();for(let a=0;a<5;a++){let o=-.75+a*.36,l=a?74-Math.abs(a-2.4)*9:48;i.save(),i.rotate(o),i.beginPath(),i.ellipse(0,-28-l/2,7.5,l/2,0,0,7),i.fill(),i.restore()}let r=i.createLinearGradient(0,0,0,s);r.addColorStop(0,"rgba(52,7,5,.7)"),r.addColorStop(1,"rgba(52,7,5,0)"),i.fillStyle=r;for(let a=-2;a<3;a++)i.fillRect(a*11-4,10,7,s*J(.6,1));i.restore()},$v=[[7.02,1.6,-15.8,Math.PI/2,1.9,1.3,i=>{for(let e=0;e<5;e++)vp(i,90+e*85,130+J(-40,60),J(.75,1.05),J(120,260))}],[8.98,1.5,-15.6,-Math.PI/2,2,1,i=>As(i,20,150,"n\xE3o corras",84,"rgba(48,8,6,.85)")],[3.02,1.9,-25.6,Math.PI/2,3,1.5,i=>{As(i,20,110,"ela canta quando",58,"rgba(20,14,12,.85)"),As(i,40,210,"apagas a luz",66,"rgba(48,8,6,.85)")}],[17,1.8,-11.98,0,2.6,1.3,i=>{As(i,20,130,"treze \xE0 mesa",78,"rgba(48,8,6,.85)"),vp(i,430,170,.7,180)}],[11.02,1.75,-17.9,Math.PI/2,2.4,1.6,i=>{i.strokeStyle="rgba(200,190,170,.75)",i.lineWidth=6;for(let e=0;e<6;e++){let t=50+e*80,n=e===4?210:95;i.beginPath(),i.arc(t,330-n,17,0,7),i.moveTo(t,347-n),i.lineTo(t,300),i.moveTo(t-26,380-n*1),i.lineTo(t+26,370-n),i.moveTo(t,300),i.lineTo(t-16,340),i.moveTo(t,300),i.lineTo(t+16,340),i.stroke(),e===4&&(i.fillStyle="rgba(48,8,6,.9)",i.beginPath(),i.arc(t,330-n,17,0,7),i.fill())}}],[-1.6,1.7,6.98,Math.PI,2.6,1.2,i=>{i.strokeStyle="rgba(20,14,12,.8)",i.lineWidth=4;for(let e=0;e<9;e++)for(let t=0;t<5;t++){let n=40+e%5*92,s=40+(e/5|0)*90;i.beginPath(),t<4?(i.moveTo(n+t*14,s),i.lineTo(n+t*14+J(-4,4),s+60)):(i.moveTo(n-8,s+48),i.lineTo(n+52,s+10)),i.stroke()}}],[28.98,1.7,-17.4,-Math.PI/2,3,1.4,i=>{As(i,20,130,"um deles",72,"rgba(48,8,6,.85)"),As(i,60,220,"respira",72,"rgba(48,8,6,.85)")}],[22.4,1.9,-31.98,0,2.8,1.5,i=>{for(let e=0;e<5;e++)As(i,20+J(60),60+e*52,"In\xEAs In\xEAs In\xEAs",44,e===4?"rgba(48,8,6,.9)":"rgba(20,14,12,.8)")}],[18.98,1.6,-25.2,-Math.PI/2,2.8,1.4,i=>As(i,20,160,"olha outra vez",78,"rgba(48,8,6,.85)")]],Hc=class{constructor(e,{lua:t,ceu:n,som:s,qualidade:r,reduzir:a,vulto:o}){Object.assign(this,{lua:t,ceu:n,som:s,reduzir:a,vulto:o,base:t.intensity,prox:14,fase:-1}),xn(91);for(let[u,d,f,p,y,g,m]of $v){let M=new In(Lt(512,Math.round(512*g/y),m));M.colorSpace=Xt;let C=new ut(new mn(y,g),new ln({map:M,transparent:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2}));C.position.set(u,d,f),C.rotation.y=p,C.translateZ(.012),C.receiveShadow=!0,e.add(C)}if(this.u={t:{value:0},vela:{value:new H},luz:{value:0},raio:{value:0}},r!=="baixa"){let u=new Ft({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 p;uniform float t,luz,raio;uniform vec3 vela;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=p.xz*.55+vec2(t*.05,t*.035)+p.y*3.;float k=n(q)*.55+n(q*2.3-t*.06)*.3+n(q*5.1)*.15;k=smoothstep(.36,.8,k);float d=distance(p,vela),perto=smoothstep(.5,2.2,distance(p,cameraPosition));vec3 c=vec3(.028,.036,.06)*(1.+raio*3.)+vec3(.5,.22,.07)*luz*exp(-d*.75);gl_FragColor=vec4(c,k*.34*perto);}"});for(let d in _n){let f=_n[d];if(d!=="atelier")for(let p of[.09,.2,.34]){let y=new ut(new mn(f.x1-f.x0,f.z1-f.z0).rotateX(-Math.PI/2),u);y.position.set((f.x0+f.x1)/2,p,(f.z0+f.z1)/2),y.renderOrder=2,e.add(y)}}}let l=r==="baixa"?120:320,c=new Float32Array(l*3);for(let u=0;u<l*3;u++)c[u]=J(6);let h=new Ut;h.setAttribute("position",new jt(c,3)),this.uc={...this.u,centro:{value:new H}},this.po=new Ta(h,new Ft({transparent:!0,depthWrite:!1,blending:Qn,uniforms:this.uc,vertexShader:"uniform float t;uniform vec3 centro,vela;varying float k;void main(){vec3 q=position+vec3(sin(t*.13+position.y*3.)*.4,-t*.035,cos(t*.11+position.x*3.)*.4);q=mod(q-centro,6.)-3.+centro;float d=distance(q,vela);k=exp(-d*1.1);vec4 v=viewMatrix*vec4(q,1.);gl_PointSize=clamp(9./-v.z,1.,5.);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float k;uniform float luz;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.62,.3)*k*luz*.75*smoothstep(.5,.1,r),1.);}"})),this.po.frustumCulled=!1,e.add(this.po)}relampago(){this.fase=0,this.trovao=.7+Math.random()*1.8}atualizar(e,t,n,s,r,a){this.u.t.value+=e,this.u.vela.value.copy(s),this.u.luz.value=r,this.uc.centro.value.copy(n.position),a&&(this.prox-=e)<=0&&(this.prox=22+Math.random()*34,this.relampago());let o=0;if(this.fase>=0){let c=this.fase+=e;o=this.reduzir?Math.max(0,Math.sin(Math.min(1,c/1.2)*Math.PI))*.4:Math.max(0,1-Math.abs(c-.07)/.12)+Math.max(0,1-Math.max(0,c-.6)/.5)*(c>.55?1:0),this.trovao&&c>this.trovao&&(this.som.trovao(),this.trovao=0),c>3&&(this.fase=-1)}let l=vn(t.x,t.z)==="galeria";this.vulto.visible=l&&t.z>-20&&this.fase>=0&&this.fase<.3&&o>0,this.vulto.position.set(.2,0,Math.max(-30,t.z-12)),this.lua.intensity=this.base*(1+o*4.5),this.u.raio.value=o,this.clarao=o}};var yp={atelier:"atelier",galeria:"galeria",biblioteca:"biblioteca",corredor:"corredor",musica:"sala de m\xFAsica",jantar:"sala de jantar",quarto:"quarto das crian\xE7as",espelhos:"sala dos espelhos",estufa:"estufa",rouparia:"rouparia",arquivo:"arquivo"},Du={atelier:"no atelier",galeria:"na galeria",biblioteca:"na biblioteca",corredor:"no corredor",musica:"na sala de m\xFAsica",jantar:"na sala de jantar",quarto:"no quarto das crian\xE7as",espelhos:"na sala dos espelhos",estufa:"na estufa",rouparia:"na rouparia",arquivo:"no arquivo"},Jv={2:["a senhora da gaiola","razao"],5:["a senhora da rosa","menina"],7:["a senhora do leque","irma"]},jv=i=>i.length<2?i.join(""):`${i.slice(0,-1).join(", ")} e ${i.at(-1)}`,Kv=([i,,e])=>vn(i,e),Vc=(i,e)=>{if(e==="espelhos"&&!i.abertas.some(t=>t.startsWith("espelhos"))){if(i.chaves.includes("prata"))return{dica:"Tens a chave de prata. Abre a sala dos espelhos, pela sala de m\xFAsica, pelo quarto ou pelo arquivo.",salas:["espelhos"]};let t=Vc(i,"quarto");return t||{dica:"A sala dos espelhos est\xE1 trancada. D\xE1 corda \xE0 caixa de m\xFAsica do quarto das crian\xE7as e toca as mesmas notas no cravo da sala de m\xFAsica.",salas:["quarto","musica"]}}return e==="quarto"&&!i.abertas.includes("quarto")?i.chaves.includes("bronze")?{dica:"Tens a chave de bronze. Abre o quarto das crian\xE7as, ao fundo da sala de jantar.",salas:["quarto"]}:i.docs.includes("ementa")?{dica:"Acerta o rel\xF3gio da sala de jantar pela hora escrita na ementa. Podes rel\xEA-la no caderno, aqui em baixo.",salas:["jantar"]}:{dica:"O quarto das crian\xE7as est\xE1 trancado. A chave est\xE1 dentro do rel\xF3gio da sala de jantar. L\xEA a ementa que est\xE1 na mesa para saberes a hora.",salas:["jantar"]}:e==="arquivo"&&!i.abertas.includes("arquivo")&&!(i.abertas.includes("espelhosE")&&i.abertas.length>1)?i.chaves.includes("ferro")?{dica:"Tens a chave de ferro. Abre o arquivo, ao fundo da rouparia.",salas:["arquivo"]}:i.docs.includes("jardineiro")?{dica:"A chave do arquivo est\xE1 no fundo do tanque da estufa. Acerta as torneiras como diz o caderno do jardineiro.",salas:["estufa"]}:{dica:"O arquivo est\xE1 trancado. Quem tratava da estufa sabia da chave.",salas:["estufa"]}:null},Nu=i=>{let e=["vela","contrato","tres","damas","pano","chave","porta"],t=e.indexOf(i.passo),n=a=>t>e.indexOf(a),s=Yt[3].filter(a=>!i.pecas.includes(a.id)).length,r=[{titulo:"Pega na vela",dica:"Est\xE1 em cima da mesa do atelier.",salas:["atelier"],feita:n("vela")},{titulo:"Repara o painel 3",dica:s?`Apanha os ${s} azulejos ca\xEDdos no ch\xE3o da galeria, \xE0 esquerda.`.replace("os 1 azulejos ca\xEDdos","o azulejo ca\xEDdo"):"Tens os azulejos todos. Vai ao painel 3, na parede da esquerda da galeria.",salas:["galeria"],feita:n("tres")}];for(let a of[2,5,7]){let[o,l]=Jv[a],c={titulo:`Devolve ${o} ao painel ${a}`,feita:i.nomes.includes(a)||n("damas")};if(r.push(c),c.feita)continue;let h=Yt[a].filter(m=>!i.pecas.includes(m.id)),u=h.map(m=>Es[i.onde[m.id]]),d=[...new Set(u.map(m=>m.sala))],f=i.docs.includes(l),p=Kv(Mi[l].pos),y=d.filter(m=>!Vc(i,m)),g=m=>`\xAB${m.charada}\xBB${i.ajuda?` (${yp[m.sala]})`:""}`;if(y.length){let m=u.filter(M=>y.includes(M.sala));Object.assign(c,{dica:`Falta${h.length>1?"m":""} ${h.length} azulejo${h.length>1?"s":""}. ${g(m[0])}`,pistas:m.slice(1).map(g).concat(u.length>m.length?[`${u.length-m.length>1?"Os outros est\xE3o":"O outro est\xE1"} atr\xE1s de uma porta trancada.`]:[]),salas:i.ajuda?y:[]})}else d.length?Object.assign(c,Vc(i,d[0])):f?Object.assign(c,{dica:`Vai ao painel ${a}, na galeria. Encaixa os azulejos e escolhe o nome que leste.`,salas:["galeria"]}):Object.assign(c,Vc(i,p)??{dica:`Tens os azulejos todos. Falta o nome dela: est\xE1 num papel ${Du[p]}.`,salas:[p]})}return r.push({titulo:"V\xEA o que estava debaixo do pano",dica:"Fica ao fundo da galeria, \xE0 esquerda.",salas:["galeria"],feita:n("pano")},{titulo:"Vai buscar a chave das caves",dica:"Est\xE1 em cima da mesa do atelier.",salas:["atelier"],feita:n("chave")},{titulo:"Foge",dica:"Atravessa a galeria at\xE9 \xE0 porta do fundo. Vai olhando para tr\xE1s.",salas:["galeria"],feita:!!i.feito}),r},Mp=(i,e,t,n)=>{let s=i.getContext("2d"),r=18.2,a=l=>38+(l+4.2)*r,o=l=>14+(l+32.4)*r;s.clearRect(0,0,i.width,i.height);for(let l in _n){let c=_n[l],h=n?.salas?.includes(l);s.fillStyle=h?"rgba(255,190,100,.24)":"rgba(238,241,245,.07)",s.strokeStyle=h?"#ffbe64":"rgba(238,241,245,.6)",s.lineWidth=h?4:2,s.beginPath(),s.rect(a(c.x0),o(c.z0),(c.x1-c.x0)*r,(c.z1-c.z0)*r),s.fill(),s.stroke(),s.fillStyle=h?"#ffd9a0":"#dfe4ec",s.font="22px Newsreader, serif",s.textAlign="center",s.textBaseline="middle";let u=a((c.x0+c.x1)/2),d=o((c.z0+c.z1)/2),f=l==="galeria"||l==="corredor";s.save(),s.translate(u,d),f&&s.rotate(-Math.PI/2);let p=yp[l].split(/ (?=das|dos)/);p.forEach((y,g)=>s.fillText(y,0,(g-(p.length-1)/2)*23)),s.restore()}for(let l of[2,3,5,7]){let c=Jr[l],h=Yt[l].some(u=>t.pecas.includes(u.id)&&!t.feitas[l].includes(u.id));s.fillStyle=h?"#ffbe64":"rgba(238,241,245,.75)",s.beginPath(),s.arc(a(c.x)-Math.sign(c.x)*15,o(c.z),12,0,7),s.fill(),s.fillStyle="#0b0e16",s.font="17px Newsreader, serif",s.fillText(l,a(c.x)-Math.sign(c.x)*15,o(c.z)+1)}for(let l of Yr){let c=Zs.find(u=>Math.abs(u.x-(l.x0+l.x1)/2)<.6&&Math.abs(u.z-(l.z0+l.z1)/2)<.6),h=c&&!t.abertas.includes(c.id);s.fillStyle=h?"#c9483a":"#0b0e16",s.fillRect(a(l.x0)-2,o(l.z0)-2,(l.x1-l.x0)*r+4,(l.z1-l.z0)*r+4)}s.save(),s.translate(a(e.x),o(e.z)),s.rotate(-e.yaw),s.fillStyle="#fff",s.strokeStyle="#05070d",s.lineWidth=2,s.beginPath(),s.moveTo(0,-16),s.lineTo(11,11),s.lineTo(0,5),s.lineTo(-11,11),s.closePath(),s.fill(),s.stroke(),s.restore(),i.setAttribute("aria-label",`Planta da casa. Est\xE1s ${Du[vn(e.x,e.z)]??"numa passagem"}. ${n?.salas?.length?`Tens de ir ${jv(n.salas.map(l=>Du[l])).replace(/\bno\b/g,"ao").replace(/\bna\b/g,"\xE0")}.`:""}`)};var Uu={d\u00F3:261.6,r\u00E9:293.7,mi:329.6,f\u00E1:349.2,sol:392,l\u00E1:440,si:493.9},St=(i,e)=>i+Math.random()*(e-i),Wc=class{constructor(){this.pronto=!1,this.volume=.8}ligar(){if(this.pronto){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.geral=e.createGain(),this.geral.gain.value=this.volume;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=8,this.saida=e.createGain(),this.saida.gain.value=.55,this.geral.connect(t).connect(this.saida).connect(e.destination);let n=e.sampleRate*2;this.ruido=e.createBuffer(1,n,e.sampleRate);let s=this.ruido.getChannelData(0);for(let o=0;o<n;o++)s[o]=Math.random()*2-1;let r=e.createBuffer(2,e.sampleRate*4.5,e.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o),c=0;for(let h=0;h<l.length;h++){let u=h/l.length;c+=(Math.random()*2-1-c)*(1-u*.85),l[h]=c*Math.pow(1-u,2.6)}}this.eco=e.createConvolver(),this.eco.buffer=r;let a=e.createGain();a.gain.value=.7,this.eco.connect(a).connect(this.geral),this.ambiente(),this.pronto=!0,this.proximo=e.currentTime+6}definirVolume(e){this.volume=e,this.pronto&&this.geral.gain.setTargetAtTime(e,this.c.currentTime,.05)}pausar(e){this.pronto&&(e?this.c.suspend():this.c.resume())}fonte(e=!1){let t=this.c.createBufferSource();return t.buffer=this.ruido,t.loop=e,t}filtro(e,t,n=1){let s=this.c.createBiquadFilter();return s.type=e,s.frequency.value=t,s.Q.value=n,s}ganho(e=0){let t=this.c.createGain();return t.gain.value=e,t}osc(e,t,n){let s=this.c.createOscillator();return s.type=e,s.frequency.value=t,s.connect(n),s.start(),s}onda(e,t,n){let s=this.ganho(t);this.osc("sine",e,s),s.connect(n)}ambiente(){let e=this.filtro("lowpass",210,3);this.fundo=this.ganho(.04);for(let C of[36.7,37.2,55,58.3,73.4,77.9,110.6])this.osc("sawtooth",C,e);this.onda(.043,95,e.frequency),e.connect(this.fundo).connect(this.geral),this.fundo.connect(this.eco);let t=this.fonte(!0),n=this.filtro("bandpass",340,1.3),s=this.ganho(.07),r=this.filtro("bandpass",640,26),a=this.ganho(.32);this.onda(.07,170,n.frequency),this.onda(.11,130,r.frequency),this.onda(.053,.2,a.gain),t.connect(n).connect(s).connect(this.geral),t.connect(r).connect(a).connect(this.eco),t.start();let o=this.fonte(!0),l=this.filtro("highpass",1400,.4),c=this.filtro("lowpass",5200,.4);this.chuva=this.ganho(.02),o.connect(l).connect(c).connect(this.chuva).connect(this.geral),o.start(0,.7),this.cordas=this.ganho(0);let h=this.filtro("bandpass",1500,.8),u=this.ganho(.6);this.onda(11.3,.4,u.gain);for(let C=0;C<9;C++)this.osc("sawtooth",980*2**(C/24)*(1+Math.random()*.004),h);h.connect(u).connect(this.cordas),this.cordas.connect(this.geral),this.cordas.connect(this.eco),this.folego=this.ganho(0);let d=this.fonte(!0),f=this.filtro("bandpass",900,1.6),p=this.ganho(.5);this.onda(.42,.5,p.gain),this.onda(.42,420,f.frequency),d.connect(f).connect(p).connect(this.folego).connect(this.geral),d.start(),this.pan=this.c.createPanner(),this.pan.panningModel="HRTF",this.pan.refDistance=1.8,this.pan.rolloffFactor=1,this.raspa=this.ganho(0),this.raspa1=this.filtro("bandpass",2300,6);let y=this.fonte(!0),g=this.filtro("bandpass",620,8),m=this.ganho(.6),M=this.ganho(.5);this.osc("square",6.1,M),M.connect(m.gain),y.connect(this.raspa1).connect(m),y.connect(g).connect(m),m.connect(this.raspa).connect(this.pan),this.pan.connect(this.geral),this.pan.connect(this.eco),y.start()}ouvinte(e,t){if(!this.pronto)return;let n=this.c.listener,s=this.c.currentTime;n.positionX?(n.positionX.setTargetAtTime(e.x,s,.02),n.positionY.setTargetAtTime(e.y,s,.02),n.positionZ.setTargetAtTime(e.z,s,.02),n.forwardX.setTargetAtTime(t.x,s,.02),n.forwardY.setTargetAtTime(t.y,s,.02),n.forwardZ.setTargetAtTime(t.z,s,.02)):(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,t.y,t.z,0,1,0))}figura(e,t,n){if(!this.pronto)return;let s=this.c.currentTime;this.pan.positionX.setTargetAtTime(e.x,s,.03),this.pan.positionY.setTargetAtTime(.4,s,.03),this.pan.positionZ.setTargetAtTime(e.z,s,.03),this.raspa1.frequency.setTargetAtTime(n?900:2300,s,.05),this.raspa.gain.setTargetAtTime(t?n?1.3:2.2:0,s,t?.05:.015)}perigo(e,t){if(!this.pronto)return;let n=this.c.currentTime;if(this.fundo.gain.setTargetAtTime(t?.025:.05+e*.07,n,.8),this.cordas.gain.setTargetAtTime(e*e*.085,n,.35),this.folego.gain.setTargetAtTime(Math.max(0,e-.35)*.3,n,.5),t||n<this.proximo)return;this.proximo=n+St(5,13)*(1-e*.4);let s=["arco","arco","pancada","gemido","vozes","emCima","range","coro","cantiga","unhas","pingos"],r;do r=s[Math.floor(Math.random()*s.length)];while(r===this.anterior);this.anterior=r,this[r]()}desliza({tipo:e="sawtooth",de:t,ate:n,vol:s,dur:r,f:a,q:o=4,lado:l=St(-.9,.9),treme:c=0,atraso:h=0}){if(!this.pronto)return;let u=this.c,d=u.currentTime+h,f=u.createOscillator(),p=this.filtro("bandpass",a??t*2,o),y=this.ganho(0),g=u.createStereoPanner();if(f.type=e,g.pan.value=l,f.frequency.setValueAtTime(t,d),f.frequency.exponentialRampToValueAtTime(n,d+r),c){let M=u.createOscillator(),C=this.ganho(c);M.frequency.value=St(4.5,6.5),M.connect(C).connect(f.frequency),M.start(d),M.stop(d+r)}y.gain.setValueAtTime(0,d),y.gain.linearRampToValueAtTime(s,d+r*.45),y.gain.linearRampToValueAtTime(0,d+r),f.connect(p).connect(y).connect(g),g.connect(this.eco);let m=this.ganho(.35);g.connect(m).connect(this.geral),f.start(d),f.stop(d+r+.05)}arco(){let e=St(420,980),t=St(-.9,.9);for(let n of[1,1.06,1.414])this.desliza({de:e*n,ate:e*n*St(.86,1.2),vol:.11,dur:St(2.6,4.6),f:1900,q:3,lado:t,treme:9})}pancada(){let e=Math.random()<.5?1:3;for(let t=0;t<e;t++)this.nota(48,.55,.7,"sine",t*.62,.004),setTimeout(()=>this.sopro("lowpass",260,2,.6,.22,.9),t*620)}gemido(){let e=St(190,300);for(let[t,n]of[[700,.24],[1150,.12]])this.desliza({de:e*1.1,ate:e*.68,vol:n,dur:2.8,f:t,q:7,lado:.6,treme:8})}vozes(){let e=Math.random()<.5?-1:1;for(let t=0;t<9;t++)setTimeout(()=>this.sopro("bandpass",St(1300,4200),5,.5,St(.08,.26),.25,void 0,e),t*St(95,150))}emCima(){for(let e=0;e<5;e++)setTimeout(()=>{this.nota(66,.2,.2),this.sopro("lowpass",190,3,.5,.16,.7,void 0,-.8+e*.4)},e*560)}range(){let e=St(150,260);for(let t=0;t<4;t++)this.desliza({de:e*(1+t*.07),ate:e*(1.35+t*.1),vol:.2,dur:.55,f:1100,q:9,lado:-.5,atraso:t*.4,treme:22})}coro(){for(let e of[1,1.0595,1.189,1.498])for(let t of[620,1040])this.desliza({de:220*e,ate:220*e*.985,vol:.055,dur:6,f:t,q:6,treme:3})}cantiga(){let e=St(-.8,.8);["mi","sol","f\xE1","r\xE9","d\xF3"].forEach((t,n)=>{let s=Uu[t]*1.5*(1-n*.012);for(let[r,a]of[[820,.16],[1500,.08]])this.desliza({tipo:"triangle",de:s*.96,ate:s,vol:a,dur:.95,f:r,q:3,lado:e,treme:5,atraso:n*.8})})}unhas(){let e=Math.random()<.5?-.8:.8;for(let t=0;t<4;t++)this.desliza({de:St(1700,2300),ate:St(2600,3300),vol:.09,dur:.6,f:3100,q:12,lado:e,treme:130,atraso:t*.13})}pingos(){for(let e=0;e<5;e++)this.nota(St(900,1500),.05,.12,"sine",e*St(.7,1))}trovao(){for(let e=0;e<4;e++)setTimeout(()=>this.sopro("lowpass",St(90,210),.8,St(.9,1.6),St(1.2,2.8),.9,48,St(-.5,.5)),e*St(120,420));this.sopro("bandpass",900,.5,.45,.35,.9,200)}em(e,t,n,{f:s,q:r=1.4,vol:a,dur:o,tipo:l="lowpass"}){if(!this.pronto)return;let c=this.c,h=c.currentTime+n,u=this.fonte(),d=this.filtro(l,s,r),f=this.ganho(0),p=c.createPanner();p.panningModel="HRTF",p.refDistance=2.4,p.rolloffFactor=.9,p.positionX.value=e,p.positionY.value=.1,p.positionZ.value=t,f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(a,h+.006),f.gain.exponentialRampToValueAtTime(1e-4,h+o),u.connect(d).connect(f).connect(p),p.connect(this.geral);let y=this.ganho(.55);p.connect(y).connect(this.eco),u.start(h,Math.random()),u.stop(h+o+.05)}passos(e,t,n,s){for(let r=0;r<n;r++){let a=r/Math.max(1,n-1),o=e.x+(t.x-e.x)*a+(r%2?.18:-.18),l=e.z+(t.z-e.z)*a,c=s*(a*.94)+St(0,.02);this.em(o,l,c,{f:210,q:2.2,vol:2.6,dur:.17}),this.em(o,l,c+.012,{f:1900,q:3,vol:1.5,dur:.05,tipo:"bandpass"}),r%3===1&&this.em(o,l,c+.05,{f:3300,q:7,vol:.8,dur:.1,tipo:"bandpass"})}}bafo(e,t,n=0){this.em(e,t,n,{f:1150,q:1.6,vol:1.7,dur:.75,tipo:"bandpass"}),this.em(e,t,n+.1,{f:480,q:4,vol:1.6,dur:.6,tipo:"bandpass"})}estala(e=1){for(let t=0;t<5;t++){let n=t*St(.018,.05);this.nota(St(700,2600),.09*e,.03,"square",n,.001)}this.sopro("bandpass",1500,2,.7*e,.06,.5)}silencio(e){if(!this.pronto)return;let t=this.geral.gain,n=this.c.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(this.volume*.12,n,.03),t.setTargetAtTime(this.volume,n+e,.008)}grito(){if(!this.pronto)return;let e=this.c,t=e.currentTime,n=e.createWaveShaper(),s=new Float32Array(512);for(let a=0;a<512;a++)s[a]=Math.tanh((a/256-1)*5);n.curve=s;let r=this.ganho(0);r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.75,t+.02),r.gain.setValueAtTime(.75,t+.75),r.gain.exponentialRampToValueAtTime(.001,t+1.55),n.connect(r),r.connect(this.geral),r.connect(this.eco);for(let[a,o]of[[520,.35],[787,.3],[1130,.24],[1490,.2]]){let l=e.createOscillator(),c=this.ganho(o),h=e.createOscillator(),u=this.ganho(a*.13);l.type="sawtooth",l.frequency.setValueAtTime(a*.7,t),l.frequency.exponentialRampToValueAtTime(a*1.75,t+.16),l.frequency.exponentialRampToValueAtTime(a*.8,t+1.5),h.type="square",h.frequency.value=St(38,71),h.connect(u).connect(l.frequency),l.connect(c).connect(n);for(let d of[l,h])d.start(t),d.stop(t+1.6)}this.sopro("bandpass",2600,.6,1.6,1.3,.8,700),this.nota(33,1,2.2,"sine",0,.004),this.nota(41,.8,1.6,"triangle",0,.004)}arrastada(){for(let e=0;e<3;e++)setTimeout(()=>this.sopro("bandpass",420,1.2,.9,.4,.7,210),e*260);this.nota(39,.7,1.1,"sine",.02)}sopro(e,t,n,s,r,a=.3,o,l=0){if(!this.pronto)return;let c=this.c.currentTime,h=this.fonte(),u=this.filtro(e,t,n),d=this.ganho(0),f=this.c.createStereoPanner();if(f.pan.value=l,o&&u.frequency.exponentialRampToValueAtTime(o,c+r),d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(s,c+Math.min(.012,r/4)),d.gain.exponentialRampToValueAtTime(1e-4,c+r),h.connect(u).connect(d).connect(f),f.connect(this.geral),a){let p=this.ganho(a);f.connect(p).connect(this.eco)}h.start(c,Math.random()),h.stop(c+r+.05)}nota(e,t,n,s="sine",r=0,a=.005){if(!this.pronto)return;let o=this.c.currentTime+r,l=this.c.createOscillator(),c=this.ganho(0);l.type=s,l.frequency.value=e,c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(t,o+a),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.geral),c.connect(this.eco),l.start(o),l.stop(o+n+.05)}passo(e,t){let n=t?.4:.2;this.sopro("lowpass",e?260:560,1.6,n,.15,.5),this.sopro("bandpass",e?800:2300,1.5,n*.25,.05,.4),e&&Math.random()<.09&&this.desliza({de:170,ate:240,vol:.12,dur:.5,f:900,q:9,lado:0,treme:20})}papel(){for(let e=0;e<26;e++)setTimeout(()=>this.sopro("bandpass",St(1600,7e3),St(1,5),St(.08,.36),St(.012,.06),.35,void 0,St(-.4,.4)),e<17?St(0,380):St(450,720));for(let e of[51.9,55,77.8])this.nota(e,.3,3.6,"triangle",.12,.03);this.nota(415,.05,3,"sine",.2,.4),this.nota(440,.05,3,"sine",.2,.4),setTimeout(()=>this.vozes(),850)}azulejo(e){for(let t of e?[2100,3370,5200]:[1450,2300])this.nota(t,.06,e?.35:.12);this.sopro("highpass",3e3,1,.14,.04),e&&this.nota(61.7,.3,1.6,"triangle",.05,.02)}partir(){for(let e=0;e<16;e++)this.nota(1300+Math.random()*4600,.1,St(.2,.8),"sine",Math.random()*.55);this.sopro("highpass",1700,1,.8,.4,.9),this.nota(44,.5,1.2)}sino(){for(let e of[0,2.1])[[82,.4,7],[164.6,.22,5],[195,.17,4.5],[246,.12,3],[331,.1,2.2]].forEach(([t,n,s])=>this.nota(t,n,s,"sine",e));this.sopro("lowpass",500,1,.4,.1)}coracao(e){for(let[t,n]of[[0,1],[.19,.7]])this.nota(48,e*n,.2,"sine",t,.015),this.nota(96,e*n*.35,.1,"sine",t,.01)}sussurro(){this.vozes()}avistada(e=1){for(let t of[233,247,349,370,988,1046])this.nota(t,.13*e,2.2,"sawtooth",0,.012);this.nota(41,.7*e,1.8),this.sopro("bandpass",1800,.8,.5*e,.5,.9,300)}apaga(){this.sopro("bandpass",700,.8,.8,.5,.6,160),this.nota(36,.6,1.2,"sine",0,.02)}susto(){for(let e of[196,208,277,294,415,440,622,659,1244,1318])this.nota(e*2,.12,1.9,"sawtooth",0,.006);this.desliza({de:1500,ate:420,vol:.9,dur:1.5,f:1700,q:1,lado:0,treme:90}),this.sopro("bandpass",2500,.5,1.4,1.4,.9,400),this.nota(34,1,2,"sine",0,.005)}lencol(){this.sopro("lowpass",1400,.8,.9,.7,.6,200),this.avistada(.8)}acende(){this.sopro("bandpass",3e3,.8,.25,.35,.1,900)}chave(){[3100,4200,3700].forEach((e,t)=>this.nota(e,.06,.25,"sine",t*.07)),this.nota(58,.35,2,"triangle",.1)}porta(){this.range(),this.sopro("lowpass",220,4,.9,1.8,.8,90),this.nota(52,.4,1.6,"triangle",1.5,.01)}trancada(){this.sopro("lowpass",400,2,.6,.09,.6),setTimeout(()=>this.sopro("lowpass",350,2,.55,.09,.6),130)}revirar(){for(let e of[0,.22,.5,.78])setTimeout(()=>this.sopro("bandpass",500+Math.random()*900,1.4,.5,.16,.5),e*1e3);this.nota(70,.2,.5,"triangle")}tique(){this.sopro("bandpass",2600,6,.6,.03,.5),this.nota(190,.12,.08)}cravo(e,t=.12){let n=Uu[e];for(let[s,r]of[[1,1],[2,.6],[3,.4],[1.004,.7]])this.nota(n*s,t*r,1.5,"sawtooth",0,.002);this.sopro("highpass",4e3,1,.1,.02)}caixinha(e,t=.7){e.forEach((n,s)=>{let r=Uu[n]*4*(1-s*.006);this.nota(r,.13,2.4,"sine",s*t),this.nota(r*2.76,.035,.8,"sine",s*t),this.nota(r*1.018,.05,2,"sine",s*t+.03)})}};var si=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n},Fu=(i,e,t)=>{let n=si("button",i,e);return n.append(si("span","tecla",` (${t})`)),n},qc=class{constructor(e,t,n){this.raiz=e,this.som=t,this.aoFechar=n,this.aberto=!1,this.espreitar=!1}abrir(e,t,n,{aoColocar:s,aoNome:r,podeNome:a=!0}){this.podeNome=a,this.aberto=!0,this.n=e,this.feitas=n,this.giros={},this.postas={},this.sel=null,this.aoColocar=s,this.aoNome=r,this.painel=t;let o=180,l=o/Ot.peca,c=Lt(o*4,o*5,m=>{t.grande??=t.inteira(2048),m.drawImage(t.vazio?t.grandeVazia??=t.inteira(2048,!0):t.grande,-Ot.x*l,-Ot.y*l,2048*l,1024*l)});this.raiz.replaceChildren(),this.raiz.hidden=!1,this.raiz.className="restauro";let h=si("div","restauro-caixa");this.grelha=si("div","restauro-grelha");let u=Yt[e];for(let m=0;m<20;m++){let M=u.find(x=>x.celula===m),C=si(M?"button":"div","celula"),A=m%4,N=Math.floor(m/4),w=Lt(o,o,x=>x.drawImage(c,-A*o,-N*o));C.append(w),M&&(C.type="button",C.dataset.celula=m,C.setAttribute("aria-label",`Falha na linha ${N+1}, coluna ${A+1}`),n.includes(M.id)?this.fixar(C,m):(C.classList.add("falha"),C.addEventListener("click",()=>this.postas[m]?this.rodarPosta(m):this.colocar(this.sel,m)))),this.grelha.append(C)}this.lado=si("div","restauro-lado"),this.titulo=si("h2","",`Painel ${e}`),this.nota=si("p","restauro-nota","Arrasta a pe\xE7a para um buraco da parede."),this.nota.setAttribute("role","status"),this.tabuleiro=si("div","tabuleiro");let d=si("div","restauro-acoes"),f=Fu("botao","Rodar","R");f.type="button",f.addEventListener("click",()=>this.rodar());let p=Fu("botao","Olhar para tr\xE1s","Espa\xE7o");p.type="button";let y=m=>M=>{M.preventDefault(),this.espreitar=m,m&&p.setPointerCapture?.(M.pointerId)};p.addEventListener("pointerdown",y(!0)),p.addEventListener("pointerup",y(!1)),p.addEventListener("pointercancel",y(!1));let g=Fu("botao fraco","Afastar-te","Esc");g.type="button",g.addEventListener("click",()=>this.fechar()),d.append(f,p,g),this.acoes=d,this.lado.append(this.titulo,this.nota,this.tabuleiro,d),h.append(this.grelha,this.lado),this.raiz.append(h),this.pecas(),this.verFim(),(this.tabuleiro.querySelector("button")??g).focus()}fixar(e,t){e.replaceChildren(this.painel.peca(t)),e.classList.remove("falha","erro","posta"),e.classList.add("certa")}pecas(){let e=Yt[this.n].filter(t=>!this.feitas.includes(t.id)&&this.tenho?.includes(t.id)&&!Object.values(this.postas).includes(t.id));e.some(t=>t.id===this.sel)||(this.sel=e[0]?.id??null),this.grelha.classList.toggle("a-espera",!!this.sel),this.tabuleiro.replaceChildren(...e.map(t=>{this.giros[t.id]??=t.giro;let n=si("button","peca"+(this.sel===t.id?" escolhida":""));n.type="button",n.dataset.id=t.id,n.setAttribute("aria-label",`Pe\xE7a ${Yt[this.n].indexOf(t)+1}`),n.setAttribute("aria-pressed",String(this.sel===t.id));let s=this.painel.peca(t.celula);return s.style.transform=`rotate(${this.giros[t.id]*90}deg)`,n.append(s),n.addEventListener("click",()=>{if(this.arrastou){this.arrastou=!1;return}this.sel=t.id,this.som.azulejo(!1),this.nota.textContent="Agora escolhe o buraco.",this.pecas(),this.tabuleiro.querySelector(".escolhida")?.focus()}),n.addEventListener("pointerdown",r=>this.arrastar(r,n,t.id)),n}))}arrastar(e,t,n){if(e.button)return;let s=e.clientX,r=e.clientY,a=!1,o=null;this.arrastou=!1;let l=u=>{t.style.pointerEvents="none";let d=document.elementFromPoint(u.clientX,u.clientY)?.closest?.(".celula");return t.style.pointerEvents="",d},c=u=>{if(u.pointerId!==e.pointerId)return;let d=u.clientX-s,f=u.clientY-r;if(!a&&Math.hypot(d,f)<6)return;a=!0,t.classList.add("no-ar"),t.style.transform=`translate(${d}px,${f}px)`;let p=l(u);p!==o&&(o?.classList.remove("por-cima"),o=p?.classList.contains("falha")?p:null,o?.classList.add("por-cima"))},h=u=>{if(u.pointerId!==e.pointerId)return;for(let[f,p]of[["pointermove",c],["pointerup",h],["pointercancel",h]])removeEventListener(f,p);if(t.classList.remove("no-ar"),t.style.transform="",o?.classList.remove("por-cima"),!a)return;this.arrastou=!0,setTimeout(()=>{this.arrastou=!1});let d=u.type==="pointerup"?l(u):null;d?.classList.contains("falha")?this.colocar(n,Number(d.dataset.celula)):this.nota.textContent="Larga a pe\xE7a em cima de um buraco."};addEventListener("pointermove",c),addEventListener("pointerup",h),addEventListener("pointercancel",h)}celula(e){return this.grelha.querySelector(`[data-celula="${e}"]`)}colocar(e,t){let n=Yt[this.n].find(a=>a.id===e),s=this.celula(t);if(this.postas[t])return;if(!n){this.nota.textContent=this.feitas.length+Object.keys(this.postas).length<Yt[this.n].length?"A pe\xE7a que falta aqui ainda est\xE1 na casa.":"Roda as pe\xE7as que j\xE1 puseste.";return}if(n.celula!==t){this.sel=e,this.som.azulejo(!1),this.nota.textContent="Esta pe\xE7a n\xE3o \xE9 daqui. Experimenta outro buraco.",s.classList.remove("erro"),s.offsetWidth,s.classList.add("erro"),this.pecas();return}this.postas[t]=e;let r=this.painel.peca(t);r.style.transform=`rotate(${this.giros[e]*90}deg)`,s.replaceChildren(r),s.classList.remove("erro"),s.classList.add("posta"),this.som.azulejo(!1),this.ultima=t,this.pecas(),this.giros[e]%4?(this.nota.textContent="\xC9 aqui, mas est\xE1 virada. Clica nela para a rodar.",s.setAttribute("aria-label","Pe\xE7a virada. Rodar"),s.focus()):this.assenta(t)}rodarPosta(e){let t=this.postas[e],n=this.celula(e);this.ultima=e,this.giros[t]++,n.firstChild.style.transform=`rotate(${this.giros[t]*90}deg)`,this.som.azulejo(!1),this.giros[t]%4===0&&this.assenta(e)}assenta(e){this.feitas.push(this.postas[e]),delete this.postas[e],this.ultima=null;let t=this.celula(e);this.som.azulejo(!0),this.fixar(t,e),t.disabled=!0,t.setAttribute("aria-label","Pe\xE7a encaixada"),this.nota.textContent="Encaixou.",this.pecas(),this.aoColocar([...this.feitas]),this.verFim(),(this.tabuleiro.querySelector("button")??this.grelha.querySelector(".posta"))?.focus()}rodar(){if(this.ultima!=null&&this.postas[this.ultima]){this.rodarPosta(this.ultima);return}let e=Object.keys(this.postas)[0];if(e){this.rodarPosta(Number(e));return}if(!this.sel){this.nota.textContent="N\xE3o tens pe\xE7as para rodar.";return}this.giros[this.sel]++;let t=this.tabuleiro.querySelector(`[data-id="${this.sel}"] canvas`);t&&(t.style.transform=`rotate(${this.giros[this.sel]*90}deg)`),this.som.azulejo(!1)}verFim(){if(this.feitas.length<Yt[this.n].length){!this.tabuleiro.children.length&&!Object.keys(this.postas).length&&(this.nota.textContent="Ainda faltam pe\xE7as. Procura-as pela casa.");return}if(this.n!==3){if(!this.podeNome){this.nota.textContent="O painel est\xE1 inteiro. Falta reparar o painel 3.";return}[...this.grelha.children].forEach((e,t)=>e.replaceChildren(this.painel.peca(t))),this.grelha.classList.add("inteira"),this.titulo.textContent="Diz-lhe o nome",this.nota.textContent=`O retrato est\xE1 inteiro. ${cp[this.n]}`,this.tabuleiro.replaceChildren(...op.map(e=>{let t=si("button","botao nome",e);return t.type="button",t.addEventListener("click",()=>{this.aoNome(e)||(t.disabled=!0,this.nota.textContent="N\xE3o \xE9 esse o nome. Atr\xE1s de ti, a loi\xE7a estala.")}),t})),this.acoes.firstChild.hidden=!0,this.tabuleiro.querySelector("button").focus()}}fechar(){this.aberto&&(this.aberto=!1,this.espreitar=!1,this.raiz.hidden=!0,this.raiz.replaceChildren(),this.aoFechar())}};var Wi=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n},Vi=(i,e,t)=>{let n=Wi("button",`botao ${e}`,i);return n.type="button",n.addEventListener("click",t),n},Qv=["d\xF3","r\xE9","mi","f\xE1","sol","l\xE1","si"],Xc=class{constructor(e,t,n){this.raiz=e,this.som=t,this.aoFechar=n,this.aberto=!1,this.espreitar=!1}montar(e,t,n,s){this.aberto=!0,this.raiz.hidden=!1,this.raiz.className="restauro",this.nota=Wi("p","restauro-nota",t),this.nota.setAttribute("role","status");let r=Vi("Olhar para tr\xE1s","",()=>{});r.append(Wi("span","tecla"," (Espa\xE7o)"));let a=h=>u=>{u.preventDefault(),this.espreitar=h,h&&r.setPointerCapture?.(u.pointerId)};r.addEventListener("pointerdown",a(!0)),r.addEventListener("pointerup",a(!1)),r.addEventListener("pointercancel",a(!1));let o=Wi("div","restauro-acoes"),l=Wi("div","restauro-lado"),c=Wi("div","restauro-caixa");o.append(...s,r,Vi("Afastar-te","fraco",()=>this.fechar())),l.append(Wi("h2","",e),this.nota,o),c.append(n,l),this.raiz.replaceChildren(c)}relogio(e){let t=11,n=25,s=Lt(520,520,()=>{});s.className="relogio",s.setAttribute("role","img");let r=()=>{let o=s.getContext("2d");o.setTransform(1,0,0,1,260,260),o.clearRect(-260,-260,520,520);let l=o.createRadialGradient(-60,-80,20,0,0,260);l.addColorStop(0,"#e9e2cb"),l.addColorStop(1,"#8d8060"),o.fillStyle="#2a1a0c",o.beginPath(),o.arc(0,0,256,0,7),o.fill(),o.fillStyle=l,o.beginPath(),o.arc(0,0,236,0,7),o.fill(),o.fillStyle=o.strokeStyle="#1b1510",o.font="40px Bodoni, serif",o.textAlign="center",o.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((c,h)=>{let u=h/6*Math.PI;o.save(),o.translate(Math.sin(u)*190,-Math.cos(u)*190),o.rotate(u),o.fillText(c,0,0),o.restore()});for(let c=0;c<60;c++){let h=c/30*Math.PI;o.lineWidth=c%5?1.5:5,o.beginPath(),o.moveTo(Math.sin(h)*218,-Math.cos(h)*218),o.lineTo(Math.sin(h)*230,-Math.cos(h)*230),o.stroke()}for(let[c,h,u]of[[(t%12+n/60)/6*Math.PI,118,13],[n/30*Math.PI,182,8]])o.lineWidth=u,o.lineCap="round",o.beginPath(),o.moveTo(-Math.sin(c)*26,Math.cos(c)*26),o.lineTo(Math.sin(c)*h,-Math.cos(c)*h),o.stroke();o.beginPath(),o.arc(0,0,14,0,7),o.fill(),s.setAttribute("aria-label",`Rel\xF3gio a marcar ${t} horas e ${n} minutos`)},a=(o,l)=>{t=(t+o+11)%12+1,n=(n+l+60)%60,this.som.tique(),this.nota.textContent=`${t} h ${String(n).padStart(2,"0")}`,r()};r(),this.montar("O rel\xF3gio parado","Os ponteiros mexem-se. O p\xEAndulo n\xE3o.",s,[Vi("Hora: avan\xE7ar","",()=>a(1,0)),Vi("Hora: recuar","",()=>a(-1,0)),Vi("Minutos: avan\xE7ar","",()=>a(0,5)),Vi("Minutos: recuar","",()=>a(0,-5)),Vi("Abrir a caixa","largo",()=>{t===Cu.h&&n===Cu.m?(this.fechar(),e()):(this.som.trancada(),this.nota.textContent="A caixa n\xE3o abre. N\xE3o \xE9 esta a hora.")})]),this.raiz.querySelector("button").focus()}cravo(e,t){let n=[],s=Wi("div","cravo");for(let r of Qv)s.append(Vi(r,"tecla-cravo",()=>{if(this.som.cravo(r),n.push(r),Js[n.length-1]!==r){n=[],this.nota.textContent="N\xE3o \xE9 assim. Algu\xE9m na sala suspirou.",t();return}this.nota.textContent=n.join(", "),n.length===Js.length&&(s.querySelectorAll("button").forEach(a=>{a.disabled=!0}),setTimeout(()=>{this.aberto&&(this.fechar(),e())},700))}));this.montar("O cravo","Falta-lhe a cantiga. S\xE3o cinco notas.",s,[]),s.querySelector("button").focus()}torneiras(e){let t=[1,1,1],n=Wi("div","torneiras"),s=["Poente","Meio","Nascente"],r=(a,o)=>{a.firstChild.style.transform=`rotate(${t[o]*90}deg)`,a.lastChild.textContent=`${s[o]}: ${t[o]}`,a.setAttribute("aria-label",`Torneira ${["do poente","do meio","do nascente"][o]}, ${t[o]} voltas`)};s.forEach((a,o)=>{let l=Vi("","torneira",()=>{t[o]=(t[o]+1)%5,r(l,o),this.som.tique(),this.nota.textContent=t[o]?"A \xE1gua mexe-se l\xE1 em baixo.":"Fechada."});l.append(Lt(200,200,c=>{c.translate(100,100),c.strokeStyle="#6b7078",c.lineWidth=20,c.beginPath(),c.arc(0,0,78,0,7),c.stroke(),c.strokeStyle="#868c95",c.lineWidth=14;for(let h=0;h<4;h++)c.rotate(Math.PI/2),c.beginPath(),c.moveTo(0,0),c.lineTo(0,-74),c.stroke();c.fillStyle="#b5482c",c.beginPath(),c.arc(0,-78,13,0,7),c.fill(),c.fillStyle="#3a3e45",c.beginPath(),c.arc(0,0,22,0,7),c.fill()}),Wi("span","")),r(l,o),n.append(l)}),this.montar("As tr\xEAs torneiras","Cada clique d\xE1 uma volta. Depois da quarta, fecha.",n,[Vi("Abrir o ralo","largo",()=>{t.every((a,o)=>a===up[o])?(this.fechar(),e()):(this.som.trancada(),this.nota.textContent="A \xE1gua sobe em vez de descer. N\xE3o s\xE3o estas as voltas.")})]),n.querySelector("button").focus()}fechar(){this.aberto&&(this.aberto=!1,this.espreitar=!1,this.raiz.hidden=!0,this.raiz.replaceChildren(),this.aoFechar())}};var Yc=class{constructor(e,t){this.tela=e,this.teclas=new Set,this.dx=this.dy=0,this.manipulo={x:0,y:0},this.correrToque=!1,this.toque=t,this.sens=1,this.ativo=!1,this.aoTecla=()=>{},this.aoPrender=()=>{},addEventListener("keydown",a=>{a.target.closest?.("input,select")||(a.repeat||this.aoTecla(a),this.ativo&&(this.teclas.add(a.code),/^(Arrow|Space)/.test(a.code)&&a.preventDefault()))}),addEventListener("keyup",a=>{this.teclas.delete(a.code),this.aoLargar?.(a)}),addEventListener("blur",()=>{this.teclas.clear(),this.arrasta=null}),document.addEventListener("pointerlockchange",()=>{let a=!this.preso&&this.largado;this.largado=!1,a||this.aoPrender(this.preso)}),addEventListener("mousemove",a=>{this.ativo&&(this.preso||this.arrasta==="rato")&&(this.dx+=a.movementX,this.dy+=a.movementY)}),e.addEventListener("mousedown",()=>{!this.ativo||this.toque||(this.preso?this.aoClique?.():(this.arrasta="rato",this.prender()))}),addEventListener("mouseup",()=>{this.arrasta==="rato"&&(this.arrasta=null)});let n=null,s=0,r=0;e.addEventListener("pointerdown",a=>{a.pointerType==="mouse"||n!==null||(n=a.pointerId,s=a.clientX,r=a.clientY)}),addEventListener("pointermove",a=>{a.pointerId===n&&(this.ativo&&(this.dx+=(a.clientX-s)*2.4,this.dy+=(a.clientY-r)*2.4),s=a.clientX,r=a.clientY)});for(let a of["pointerup","pointercancel"])addEventListener(a,o=>{o.pointerId===n&&(n=null)})}get preso(){return document.pointerLockElement===this.tela}prender(){if(!this.toque)try{this.tela.requestPointerLock()?.catch?.(()=>{})}catch{}}soltar(){this.preso&&(this.largado=!0,document.exitPointerLock())}ligarManipulo(e){let t=e.firstElementChild,n=null,s=r=>{let a=e.getBoundingClientRect(),o=a.width/2,l=(r.clientX-a.left-o)/o,c=(r.clientY-a.top-o)/o,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),this.manipulo={x:l,y:c},t.style.transform=`translate(${l*o*.6}px,${c*o*.6}px)`};e.addEventListener("pointerdown",r=>{n=r.pointerId,e.setPointerCapture(n),s(r)}),e.addEventListener("pointermove",r=>{r.pointerId===n&&s(r)});for(let r of["pointerup","pointercancel"])e.addEventListener(r,a=>{a.pointerId===n&&(n=null,this.manipulo={x:0,y:0},t.style.transform="")})}ler(e){let t=(...l)=>l.some(c=>this.teclas.has(c))?1:0,n=t("KeyD")-t("KeyA")+this.manipulo.x,s=t("KeyS","ArrowDown")-t("KeyW","ArrowUp")+this.manipulo.y,r=Math.hypot(n,s);r>1&&(n/=r,s/=r);let a=.0021*this.sens,o={x:n,z:s,correr:!!t("ShiftLeft","ShiftRight")||this.correrToque,yaw:-this.dx*a+(t("ArrowLeft")-t("ArrowRight"))*1.9*e*this.sens,pitch:-this.dy*a};return this.dx=this.dy=0,o}};var Sp="figuras.cap1.v3",xo=[3,2,5,7],Zc=[2,5,7],Ou={calmo:{meigos:!0,veloz:.95,graca:3,vela:600,regresso:100,apagao:[45,80]},normal:{veloz:1.6,graca:1.5,vela:420,regresso:100,apagao:[18,34]},terror:{veloz:2,graca:1,vela:240,regresso:70,apagao:[14,28],todas:!0}},e1=()=>({passo:"vela",vela:100,pecas:[],feitas:{2:[],3:[],5:[],7:[]},nomes:[],chaves:[],abertas:[],docs:[],cotos:[],vistos:[],mortes:0,tempo:0,...pp()}),Ke=i=>document.querySelector(i);async function Yb({novo:i,opcoes:e,progresso:t,aoSair:n}){let s=matchMedia("(prefers-reduced-motion: reduce)").matches,r=matchMedia("(pointer: coarse)").matches,a={...Ou[e.dificuldade]??Ou.normal},o=e1();if(!i)try{o={...o,...JSON.parse(localStorage.getItem(Sp))}}catch{}o.ajuda=!!a.meigos;let l=()=>{try{localStorage.setItem(Sp,JSON.stringify(o))}catch{}},c=e.qualidade==="auto"?r?"baixa":"alta":e.qualidade,h=Ke("#mundo"),u=new Ec({antialias:c==="baixa",powerPreference:"high-performance"}),d=Math.min(devicePixelRatio,c==="alta"?1.5:1);u.shadowMap.enabled=!0,u.shadowMap.type=Gs,u.toneMapping=Vs,h.replaceChildren(u.domElement);let f=new Ma;f.background=new We("#0a1226"),f.fog=new ya("#05070e",.03);let p=new fn(66,1,.05,80);p.rotation.order="YXZ",f.add(p);let y=new ka("#6d86c4","#1a120c",.24);f.add(y);let g=new Va("#8fb0ff",4.2);g.position.set(12.5,0,-16).addScaledVector(Ru,32),g.target.position.set(12.5,0,-16),Object.assign(g.shadow.camera,{left:-21,right:21,top:13,bottom:-13,near:1,far:70}),g.castShadow=!0,g.shadow.mapSize.set(c==="baixa"?1024:3072,c==="baixa"?1024:2048),g.shadow.bias=-.0012,g.shadow.normalBias=.03,g.shadow.autoUpdate=!1,f.add(g,g.target);let m=new pi("#ffa04a",9,9,1.6);m.position.set(-2.4,1.35,3.25);let M=new pi("#ff9238",2.2,5,1.7);M.position.set(6.35,1.35,-6.3),f.add(m,M);let C=new pi("#ff8a30",5,8,1.6);C.position.set(15,1.45,-6.6);let A=new pi("#ff7a3a",4.5,7,1.6);A.position.set(15.8,1.1,-16.5),c!=="baixa"&&f.add(C,A);let N=new pi("#ff8a38",4,7,1.6);N.position.set(28.1,1.25,-23.75);let w=new pi("#ff9040",3.6,7.5,1.6);w.position.set(20,1.3,-16.3),c!=="baixa"&&f.add(N,w);let x=Jf();t(.1,"A abrir o pal\xE1cio");let{paineis:S,panoMesh:F,portas:D}=await rp(f,x,c,R=>t(.1+R*.7,"A limpar os azulejos")),_=!1,b=[];if(c!=="baixa")for(let[R,G,ee,z]of ip){let ae=new uo(new mn(1.44,2.14),{textureWidth:512,textureHeight:760,color:"#8a9099",clipBias:.003,multisample:0});ae.position.set(R+(ee?z*.066:0),1.27,G+(ee?0:z*.066)),ae.rotation.y=ee?z*Math.PI/2:z>0?0:Math.PI,ae.visible=!1,ae.userData.f=ke(ee?z:0,0,ee?0:z);let Be=ae.onBeforeRender;ae.onBeforeRender=(...Ie)=>{_||(_=!0,Be.call(ae,...Ie),_=!1)},f.add(ae),b.push(ae)}let v=new Ht;v.position.set(.3,-.33,-.6),p.add(v);let P={ouro:new za({matcap:new In(Lt(128,128,R=>{R.fillStyle="#120a03",R.fillRect(0,0,128,128);let G=R.createRadialGradient(50,26,2,60,46,74);G.addColorStop(0,"#ffe2a0"),G.addColorStop(.18,"#c08a3a"),G.addColorStop(.55,"#4a2d0e"),G.addColorStop(1,"#120a03"),R.fillStyle=G,R.fillRect(0,0,128,128)}))}),cera:new Pn({color:"#ffffff",vertexColors:!0})},I=(R,G,ee)=>{let z=new ut(R,G);return z.position.y=ee,v.add(z),z};I(new jn([[0,0],[.045,0],[.066,.008],[.076,.022],[.072,.023],[.06,.013],[0,.009]].map(R=>new le(...R)),40),P.ouro,0),I(new hn(.022,.026,.05,18),P.ouro,.03);let B=I(new Kn(.026,.006,8,20),P.ouro,.015);B.position.x=.095;let U=new hn(.0155,.0165,.15,16,8).translate(0,.075,0);U.setAttribute("color",new ht(Array.from({length:U.attributes.position.count},(R,G)=>{let ee=(U.attributes.position.getY(G)/.15)**2;return[.2+.75*ee,.12+.36*ee,.05+.1*ee]}).flat(),3));let X=I(U,P.cera,.05),Y=new In(Lt(64,128,R=>{let G=R.createRadialGradient(32,84,0,32,80,44);G.addColorStop(0,"rgba(255,250,225,1)"),G.addColorStop(.35,"rgba(255,190,90,.95)"),G.addColorStop(.7,"rgba(255,110,30,.35)"),G.addColorStop(1,"rgba(255,80,10,0)"),R.fillStyle=G,R.beginPath(),R.moveTo(32,2),R.bezierCurveTo(52,60,58,90,32,124),R.bezierCurveTo(6,90,12,60,32,2),R.fill()}));Y.colorSpace=Xt;let K=(R,G=2.4)=>{let ee=new Pr(new Os({map:Y,color:new We(G,G,G),blending:Qn,depthWrite:!1,transparent:!0,fog:!1}));return ee.scale.set(R/2,R,1),ee},ue=K(.075,1.8);v.add(ue);let Re=_p(),$e=new ut(gp(),Re),ie=new ut(xp(),Re);v.add($e),ie.visible=!1,p.add(ie);let Se=0,De=()=>{Se=1},Ye=[[-2.53,1.17],[-2.4,1.22],[-2.27,1.17]].map(([R,G])=>[R,G,3.25]).concat([[6.22,1.11,-6.3],[6.35,1.16,-6.3],[6.48,1.11,-6.3],[15,.98,-6.45],[15,.94,-6.75],[15.98,.7,-16.45],[28.1,1,-23.75],[20,1.04,-16.3]]).map(R=>{let G=K(.085);return G.position.set(...R),f.add(G),G}),we=()=>{for(let[R,G,ee]of[[28.1,.82,-23.75],[20,.86,-16.3]]){let z=new ut(new hn(.018,.022,.14,14).translate(0,.07,0),x.cera);z.position.set(R,G,ee),f.add(z)}},Le=new pi("#ffa04a",0,15,1.55);Le.castShadow=!0,Le.shadow.mapSize.setScalar(c==="alta"?768:384),Le.shadow.bias=-.004,Le.shadow.normalBias=.02,Le.shadow.camera.near=.12,f.add(Le),v.traverse(R=>{R.castShadow=!1}),we();let{damas:vt,cobertos:qe,garras:Qe}=ap(f,x,!!f.userData.espelho),tt=[...Object.values(vt),...qe];Qe.visible=!1,Qe.scale.setScalar(.55),p.add(Qe);let oe=vt[7].corpo.children[1].clone(),ve=new Pn({color:"#010103"});oe.traverse(R=>{R.isMesh&&(R.material=ve,R.castShadow=!1)}),oe.visible=!1,f.add(oe);let fe=new Map,Ne=new In(Lt(64,64,R=>{let G=R.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,"rgba(255,240,205,.9)"),G.addColorStop(.08,"rgba(255,220,160,.4)"),G.addColorStop(.4,"rgba(255,205,130,.1)"),G.addColorStop(1,"rgba(255,200,120,0)"),R.fillStyle=G,R.fillRect(0,0,64,64)})),xe=(R,G,ee)=>{let z=new Ht;G.castShadow=!0,G.receiveShadow=!0;let ae=new Pr(new Os({map:Ne,blending:Qn,depthWrite:!1,transparent:!0}));ae.position.y=.05,z.add(G,ae),z.position.set(...ee),z.userData.brilho=ae,f.add(z),fe.set(R,z)},at=new Ht;for(let R of v.children.slice(0,4))at.add(R.clone());xe("vela",at,[-1.45,.875,3.55]);for(let[R,G]of Object.entries(Mi))xe(R,new ut(new cn(.2,.006,.28).rotateY(R.length*.7),x.papel),G.pos);for(let[R,G]of Object.entries(kc))xe(R,new ut(new hn(.018,.02,.09,12).rotateZ(1.57).translate(0,.02,0),x.cera),G);for(let R of xo)for(let G of Yt[R].filter(ee=>ee.pos)){let ee=new In(S[R].painel.peca(G.celula,128));ee.colorSpace=Xt;let z=new ut(new cn(.2,.016,.2),[x.barro,x.barro,new ln({map:ee,roughness:.25}),x.barro,x.barro,x.barro]);z.rotation.y=G.celula,xe(G.id,z,G.pos)}xe("chaveCaves",(()=>{let R=new Ht,G=new ut(new Kn(.03,.007,8,20),x.ouro),ee=new ut(new cn(.1,.012,.012),x.ouro),z=new ut(new cn(.02,.012,.035),x.ouro);return G.rotation.x=1.57,ee.position.x=.08,z.position.set(.12,0,.02),R.add(G,ee,z),R})(),[-2,.885,3.3]),S.tapado.painel.figura={objeto:"pincel",criada:1},S.tapado.painel.vazio=!0,S.tapado.painel.desenhar();let nt=null,ft=null,yt=null;c!=="baixa"&&(nt=new Cc(u,new Wt(4,4,{type:$t,samples:c==="alta"?4:2})),yt=new qr(new le(4,4),.28,.6,.9),ft=new Wr({uniforms:{tDiffuse:{value:null},t:{value:0},medo:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,medo;float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=u-.5;float k=.0016+medo*.004;vec3 c=vec3(texture2D(tDiffuse,u+d*k).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*k).b);float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.92,.97,1.1),medo*.45);c*=1.-(.85+medo*.5)*smoothstep(.28,.95,length(d*vec2(1.15,1.)));c+=(H(u*vec2(1613.,911.)+fract(t))-.5)*(.035+medo*.03)*(.4+l);gl_FragColor=vec4(c,1.);}"}),nt.addPass(new Pc(f,p)),nt.addPass(yt),nt.addPass(new Ic),nt.addPass(ft));let W=()=>{let R=innerWidth,G=innerHeight;u.setPixelRatio(d),u.setSize(R,G),p.aspect=R/G,p.fov=R<G?78:66,p.updateProjectionMatrix(),nt&&(nt.setPixelRatio(d),nt.setSize(R,G),yt.setSize(R*d/2,G*d/2))};addEventListener("resize",W),W();let pe=new Wc;pe.volume=e.volume,pe.ligar();let dt=new Hc(f,{lua:g,ceu:y,som:pe,qualidade:c,reduzir:s,vulto:oe}),et=new Yc(u.domElement,r);et.sens=e.sensibilidade,u.toneMappingExposure=e.brilho*1.15;let k={x:.6,z:5.6,yaw:.35,pitch:-.05,passoD:0,bob:0,giro:0},_t=new Nc(.34,(R,G)=>G<.05),Ge=new qc(Ke("#restauro"),pe,()=>ri()),Ze=new Xc(Ke("#restauro"),pe,()=>ri()),L=()=>Ge.aberto?Ge:Ze.aberto?Ze:null,T=()=>!!L()?.espreitar,q="jogo",ce=null,re=0,de=0,ye=0,Q=0,te=0,ge=!0,_e=0,O=30,ne=0,he=null,me=null,Te=6,Ae=0,He=null,se=(R,G=4.5)=>{Ke("#legenda").textContent=R,Ke("#legenda").classList.add("ver"),re=Q+G},ot=(R,G=2.5)=>{e.legendas&&Q>re-.2&&se(`[${R}]`,G)},Oe=()=>o.passo!=="vela"&&o.vela>0,Ee=()=>{let R=Nu(o).find(G=>!G.feita);Ke("#objetivo").textContent=R?.titulo??"",Ke("#pecas").textContent=R?.dica??"",Ke("#vela").hidden=o.passo==="vela"},st=R=>{o.passo=R,Ee(),Ke("#objetivo").classList.remove("novo"),Ke("#objetivo").offsetWidth,Ke("#objetivo").classList.add("novo"),l(),zt(4)},zt=R=>{for(let G of tt)G.ativa&&(G.espera=Math.max(G.espera,R));O=Math.max(O,R+6)},an=R=>{for(let G of["documento","pausa","morte","fim"])Ke(`#${G}`).hidden=G!==R;Ke("#hud").classList.toggle("longe",!!R)};function ri(){q="jogo",et.ativo=!0,an(null),et.prender(),pe.pausar(!1)}let Xn=R=>{q=R,et.ativo=!1,et.teclas.clear(),et.soltar()},js=()=>{q==="jogo"&&(Xn("pausa"),Ke("#legenda").classList.remove("ver"),re=0,_o(),an("pausa"),pe.pausar(!0),l(),Ke("#continuar-jogo").focus())},Kr=R=>{let G=Mi[R];Xn("documento"),pe.papel(),Ke("#documento h2").textContent=G.titulo,Ke("#documento-texto").replaceChildren(...G.texto.map(ee=>Object.assign(document.createElement("p"),{textContent:ee}))),an("documento"),Ke("#fechar-documento").focus()},_o=()=>{let R=Nu(o),G=R.findIndex(ae=>!ae.feita);Ke("#missoes").replaceChildren(...R.map((ae,Be)=>{let Ie=document.createElement("li");if(Ie.className=ae.feita?"feita":Be===G?"agora":"",Ie.append(Object.assign(document.createElement("strong"),{textContent:ae.titulo})),ae.feita?Ie.append(Object.assign(document.createElement("span"),{className:"so-leitor",textContent:" (feita)"})):Be===G&&Ie.append(Object.assign(document.createElement("p"),{textContent:ae.dica})),Be===G&&ae.pistas?.length){let ct=document.createElement("ul");ct.className="pistas",ct.append(...ae.pistas.map(Bt=>Object.assign(document.createElement("li"),{textContent:Bt}))),Ie.append(ct)}return Ie})),Mp(Ke("#planta"),k,o,R[G]),Ke("#caderno").replaceChildren(...o.docs.map(ae=>{let Be=document.createElement("li"),Ie=document.createElement("button");return Ie.type="button",Ie.textContent=Mi[ae].titulo,Ie.addEventListener("click",()=>{pe.pausar(!1),Kr(ae)}),Be.append(Ie),Be}));let z=Object.entries(Mi).filter(([,ae])=>ae.memoria);Ke("#memorias").textContent=`Mem\xF3rias encontradas: ${z.filter(([ae])=>o.docs.includes(ae)).length} de ${z.length}.${o.chaves.length?` Chaves no bolso: ${o.chaves.join(" e ")}.`:""}`},Si=(R,G)=>{o.pecas.push(G),pe.azulejo(!0),Fn(),R===3&&o.passo==="contrato"?st("tres"):(Ee(),l());let ee=Yt[R].filter(z=>!o.pecas.includes(z.id)).length;se(`Azulejo do painel ${R}. ${ee?`Falta${ee>1?"m":""} ${ee}. `:"J\xE1 os tens todos. "}Leva-o ao painel ${R}, na parede ${S[R].lado<0?"esquerda":"direita"} da galeria.`,5)},Ks=["Nada. S\xF3 p\xF3.","Nada. Algu\xE9m procurou aqui antes de ti.","Est\xE1 vazio. E morno.","Nada. Os teus dedos v\xEAm pretos.","S\xF3 cacos, e nenhum \xE9 teu."],vo=R=>{o.vistos.push(R);let G=Object.keys(o.onde).find(z=>o.onde[z]===R),ee=o.surpresas[R];if(G){Si(xo.find(z=>Yt[z].some(ae=>ae.id===G)),G);return}if(l(),ee==="coto")o.vela=Math.min(100,o.vela+35),pe.acende(),se("Um coto de vela. A chama fica mais alta.",3);else if(ee==="susto"){de=1,_e=Math.max(_e,1.1),pe.apaga();let z=k.yaw+Math.PI;pe.bafo(k.x-Math.sin(z)*1.2,k.z-Math.cos(z)*1.2),setTimeout(()=>{ge&&q==="jogo"&&(pe.avistada(.9),se("Uma m\xE3o fria agarrou a tua. J\xE1 largou.",4))},700)}else se(Ks[o.vistos.length%Ks.length],3)},bi=()=>["chave","porta"].includes(o.passo),Un=(R=!1)=>{for(let G of Zc){let ee=vt[G];o.passo==="damas"&&!o.nomes.includes(G)&&(a.todas?G!==7||o.nomes.length>0||o.abertas.includes("quarto"):G===Zc.find(ae=>!o.nomes.includes(ae)))?(!ee.ativa||R)&&ee.acordar(...ee.casa,4):ee.adormecer()}qe.forEach((G,ee)=>{if(o.passo==="vela"||bi()&&ee>6){G.adormecer();return}G.zona=bi()?"galeria":G.zonaInicial??=G.zona,G.veloz=bi()?.95:.75,(!G.ativa||R)&&(bi()?G.acordar(ee%2?1.5:-1.4,-4.5-ee*3.4,1):G.acordar(...G.casa,.5),G.olharPara(k.x,k.z))})},Qs=(R,G)=>{let ee=D[R],z=Zs.find(ae=>ae.id===R);Zf(z),z.eixo==="z"?(ee.position.set(z.x-.68,1.2,z.z-.75),ee.rotation.y=Math.PI/2):(ee.position.set(z.x+.8,1.2,z.z-.68),ee.rotation.y=Math.PI/2),G&&(_t.refazer(),g.shadow.needsUpdate=!0)},Fn=()=>{for(let[G,ee]of fe)ee.visible=G==="vela"?o.passo==="vela":G==="chaveCaves"?o.passo==="chave":Mi[G]?!0:kc[G]?!o.cotos.includes(G):!o.pecas.includes(G);for(let G of xo){let ee=S[G].painel,z=o.feitas[G];ee.buracos=new Set(Yt[G].filter(ae=>!z.includes(ae.id)).map(ae=>ae.celula)),ee.vazio=G!==3&&o.passo==="damas"&&!o.nomes.includes(G),ee.desenhar()}let R=["pano","chave","porta"].includes(o.passo);F.position.y=R?.12:1.25,F.scale.y=R?.1:1,F.position.x=R?-2.45:-2.58,g.shadow.needsUpdate=!0},ws=()=>{st("damas"),Ge.fechar(),pe.sino(),ot("um rel\xF3gio bate as duas"),Fn(),Un(),setTimeout(()=>{ge&&(pe.partir(),se("Alguma coisa se partiu. H\xE1 tr\xEAs lugares vazios na parede. Carrega em Tab para veres as miss\xF5es com calma.",8))},3e3)},$c=R=>G=>{o.feitas[R]=G,l(),Fn(),R===3&&G.length===3&&setTimeout(ws,900)},rs=(R,G,ee)=>{_t.apontar(k.x,k.z);let z=_t.sitio(G,ee,(ae,Be)=>!Zr(k.x,k.z,ae,Be)&&(!R.zona||vn(ae,Be)===R.zona)&&!tt.some(Ie=>Ie!==R&&Ie.ativa&&Math.hypot(Ie.x-ae,Ie.z-Be)<.9));if(z){let ae={x:R.x,z:R.z};R.por(...z),R.espera=Math.max(R.espera,4),pe.passos(ae,{x:R.x,z:R.z},7,1.3),R.olharPara(k.x,k.z),R.graca=a.graca}return!!z},yo=R=>G=>G!==lp[R]?(o.vela=Math.max(6,o.vela-20),pe.partir(),vt[R].ativa&&rs(vt[R],10,20),zt(3),!1):(o.nomes.push(R),Ge.fechar(),pe.caixinha([...Js,"mi"],.42),se(hp[R],7),o.nomes.length===3?(st("pano"),setTimeout(()=>{ge&&(pe.lencol(),se("Ao fundo da galeria, o pano caiu da parede.",6))},7200)):(l(),Ee()),Fn(),Un(),!0),Ti=null,Qr=new $r(0,1024);Qr.figura={objeto:"pincel",criada:1};let ea=null,Ei=(R,G)=>{Ti.feito.has(R)||(Ti.feito.add(R),G())},E=1,V=1.17,j=2,Z=2.75,$=R=>{let G=he,ee=te+=R,z=Ti,ae=(as,Cs)=>{let Yn=Bi((ee-as)/(Cs-as),0,1);return Yn*Yn*(3-2*Yn)},Be=ae(j,Z-.1),Ie=s?0:ee>V&&ee<j?1-(ee-V)*.55:0,ct=z.yaw+z.giro*ae(0,.3);ee>.42&&Ei("t1",()=>pe.estala(1)),ee>.66&&Ei("t2",()=>pe.estala(1.2)),ee>.84&&Ei("t3",()=>pe.estala(1.4)),ee>E&&Ei("grito",()=>{G.pose(2),pe.grito(),pe.susto(),Qe.visible=!0}),ee>j&&Ei("queda",()=>pe.arrastada());let Bt=(ee>.42)*.3+(ee>.66)*.3+(ee>.84)*.35;G.expressao(ee<E?ae(.3,.95)*.6:.94+Math.sin(ee*29)*.08*Ie,ee<E?Bt:Math.sin(ee*41)*.22*Ie,ee<E?0:-.1);let Cn=G.painel===5?.62:.54,Sn=Bi((ee-E)/(V-E),0,1),oi=ee<V?z.D0+(Cn-z.D0)*Sn*Sn:Cn+Math.sin(ee*33)*.018*Ie+Be*.75;p.position.set(z.x-Math.sin(z.alvoYaw)*Be*.35,1.6-Be*1.33,z.z-Math.cos(z.alvoYaw)*Be*.35),p.rotation.set(z.pitch*(1-ae(0,.3))+Be*.72+Math.sin(ee*61)*.018*Ie,ct+Math.sin(ee*53)*.02*Ie,(s?.15:1.1)*Be+Math.sin(ee*47)*.045*Ie);let Ri=G.alturaCara(),bn=ee<E?Math.min(0,1.56-Ri):(G.pano?1.6:1.635)-Ri;G.corpo.position.set(z.x-Math.sin(z.alvoYaw)*oi,bn*(1-Be)+Be*Math.min(0,bn),z.z-Math.cos(z.alvoYaw)*oi),G.corpo.rotation.y=z.alvoYaw;let Rs=ae(E,V+.06),ta=ae(j,j+.35);Qe.children.forEach(as=>{let Cs=as.userData.q;as.position.set(Cs*((1-Rs+ta)*.42-.03),-(1-Rs+ta)*.28+Math.sin(ee*37+Cs)*.006*Ie,(1-Rs)*.16),as.rotation.z=Cs*(1-Rs)*-.5}),ta>=1&&(Qe.visible=!1),p.fov=(innerWidth<innerHeight?78:66)+(s?0:17*Rs*(1-Be)),p.updateProjectionMatrix(),p.updateMatrixWorld(),p.getWorldDirection(Ue),Le.position.copy(p.position).addScaledVector(Ue,ee<E?.16:.05),Le.position.y-=ee<E?.32:.2*(1-Be),Le.intensity=ee<.28?.2:ee<E?3.4:(G.pano?1.1:.7)+Be*.9,de=ee>E?.8:.3,v.visible=ee<.3,ue.visible&&ee>.3&&(ue.visible=!1);let li=1-.9*Math.max(0,1-Math.abs(ee-.24)/.1)-.85*(s?0:Math.max(0,1-Math.abs(ee-1.62)/.09));if(u.toneMappingExposure=e.brilho*1.15*Math.max(.02,li)*(1-ae(j+.35,Z)),ee>Z){Ei("parede",()=>{ea??=Qr.inteira(1024),an("morte"),Ke("#morte").classList.remove("escrito");let na=Ke("#azulejada").getContext("2d");na.fillStyle="#05070d",na.fillRect(0,0,1024,512),z.ordem=Array.from({length:98},(jc,Mo)=>Mo).sort(()=>Math.random()-.5),z.postos=0});let as=Math.min(98,Math.floor((ee-Z)/1.5*98)),Cs=Ke("#azulejada").getContext("2d"),Yn=1024/14;for(;z.postos<as;){let na=z.ordem[z.postos++],jc=na%14,Mo=na/14|0;Cs.drawImage(ea,jc*Yn,Mo*Yn,Yn,Yn,jc*Yn,Mo*Yn,Yn,Yn),z.postos%5===0&&pe.azulejo(!1)}ee>Z+1.7&&Ei("texto",()=>{Ke("#morte").classList.add("escrito"),pe.sino(),Ke("#outra-vez").focus()})}},Me=()=>{q!=="morte"||!Ti||Ti.feito.has("texto")||(o.mortes>1&&te>.2||te>j)&&(te=Math.max(te,Z+1.6))},Fe=R=>{Xn("morte"),he=R,te=1e-4,_e=0,Ke("#hud").classList.add("longe"),re=0,o.mortes++,o.vela=Math.max(o.vela,a.regresso);let G=L();G&&(G.aberto=!1,G.espreitar=!1,Ke("#restauro").hidden=!0),l();for(let ae of tt)ae!==R&&(ae.corpo.visible=!1);dt.vulto.visible=!1,Ke("#legenda").classList.remove("ver");let ee=Math.atan2(-(R.x-k.x),-(R.z-k.z)),z=1.75;for(;z>.85&&!$s(k.x-Math.sin(ee)*z,k.z-Math.cos(ee)*z,.2);)z-=.1;Ti={yaw:p.rotation.y,giro:Mu(ee-p.rotation.y),pitch:p.rotation.x,D0:z,alvoYaw:ee,x:p.position.x,z:p.position.z,feito:new Set},R.pose(1),pe.silencio(1.02),pe.estala(1)},be=R=>{o.vela=Math.max(0,o.vela-25),pe.lencol(),de=1,_e=.5,se("O len\xE7ol fecha-se \xE0 tua volta e cai vazio. Levou-te um quarto da vela.",5),rs(R,9,60)||(R.por(...R.casa),R.espera=12),R.graca=a.graca,l()},Ce=()=>{Object.assign(k,{x:.6,z:4.6,yaw:0,pitch:0,giro:0}),te=0,he=null,Ti=null,Qe.visible=!1,W(),Un(!0),zt(8),O=a.apagao[1],ri(),se("Acordas no atelier. Aqui elas n\xE3o entram. Carrega em Tab para veres as miss\xF5es.",6)},Xe=()=>{Xn("fim"),pe.porta(),o.feito=!0,o.passo="porta",l(),an("fim");let R=Math.max(1,Math.round(o.tempo/60));Ke("#fim-texto").replaceChildren(...dp.map((ee,z)=>{let ae=Object.assign(document.createElement("p"),{textContent:ee});return ae.style.animationDelay=`${.6+z*1.7}s`,ae}));let G=Object.entries(Mi).filter(([,ee])=>ee.memoria);Ke("#fim-resumo").textContent=`Demoraste ${R} min. Mem\xF3rias: ${G.filter(([ee])=>o.docs.includes(ee)).length} de ${G.length}.`,Ke("#fim-sair").focus()},Je=()=>{let R=[],G=(z,ae,Be,Ie,ct=1.9)=>R.push({id:z,p:ae,texto:Be,acao:Ie,raio:ct});if(o.passo==="vela")return G("vela",fe.get("vela").position,"Pegar na vela",()=>{pe.acende(),st("contrato"),Fn(),Un(),se("Primeira noite. Sozinha, como diz o contrato.")}),R;if(o.passo!=="contrato"){for(let z in Es)if(!o.vistos.includes(z)){let ae=Es[z];G(z,ke(...ae.pos),ae.acao,()=>{He={k:z,falta:1.1},De(),pe.revirar()},1.6)}}for(let z in Mi)G(z,fe.get(z).position,`Ler: ${Mi[z].titulo.toLowerCase()}`,()=>{o.docs.includes(z)||o.docs.push(z),z==="contrato"&&o.passo==="contrato"&&st("tres"),l(),Kr(z)});for(let z in kc)o.cotos.includes(z)||G(z,fe.get(z).position,"Apanhar um coto de vela",()=>{o.cotos.push(z),o.vela=Math.min(100,o.vela+35),pe.acende(),Fn(),l(),se("A chama fica mais alta.",2.5)});o.vela<96&&G("castical",ke(-2.4,1.05,3.25),"Trocar a vela",()=>{o.vela=100,pe.acende(),l(),se("Vela nova.",2)},2.1);for(let z of xo)for(let ae of Yt[z])o.pecas.includes(ae.id)||ae.pos&&G(ae.id,fe.get(ae.id).position,"Apanhar o azulejo",()=>{De(),Si(z,ae.id)});for(let z=1;z<=12;z++){let ae=S[z],Be=ke(ae.x,1.35,ae.z),Ie=Zc.includes(z);if(z===3?["contrato","tres"].includes(o.passo):Ie&&["contrato","tres","damas"].includes(o.passo)&&!o.nomes.includes(z)){let Bt=Yt[z].some(Sn=>o.pecas.includes(Sn.id)),Cn=Yt[z].some(Sn=>o.pecas.includes(Sn.id)&&!o.feitas[z].includes(Sn.id));G(`p${z}`,Be,Cn?`Colocar os azulejos no painel ${z}`:Bt?`Reparar o painel ${z}`:`Ver o painel ${z}`,()=>{if(!Bt){se("Faltam azulejos. Est\xE3o escondidos pela casa. Carrega em Tab para veres as pistas.",4);return}gt(z)},2.2)}else G(`p${z}`,Be,`Ver o painel ${z}`,()=>se(Tu[z].texto,5.5),2.2)}for(let z of Zs)if(!o.abertas.includes(z.id)){let ae=z.eixo==="z",Be=ke(ae?z.x:z.x+Math.sign(k.x-z.x)*.3,1.25,ae?z.z+Math.sign(k.z-z.z)*.3:z.z),Ie=o.chaves.includes(z.chave);G(z.id,Be,Ie?`Abrir com a chave de ${z.chave}`:"Abrir a porta",()=>{if(!Ie){pe.trancada(),se(z.chave==="bronze"?"Trancada. H\xE1 um desenho de crian\xE7a colado na madeira.":z.chave==="ferro"?"Trancada. Na chapa de ferro l\xEA-se: arquivo.":"Trancada. A fechadura \xE9 de prata.",4);return}o.abertas.push(z.id),Qs(z.id,!0),pe.porta(),l(),Un(),se(z.id==="quarto"?"Cheira a p\xF3 e a rosas. Atr\xE1s de ti, na galeria, abriu-se um leque.":z.id==="arquivo"?"Pap\xE9is at\xE9 ao teto. L\xE1 ao fundo, algu\xE9m vira uma p\xE1gina.":"Uma sala de espelhos. N\xE3o te v\xEAs em nenhum deles.",6)},1.7)}o.chaves.includes("bronze")||G("relogio",ke(18.45,1.6,-4),"Mexer no rel\xF3gio",()=>{Xn("restauro"),Ke("#hud").classList.add("longe"),re=0,Ze.relogio(()=>{o.chaves.push("bronze"),l(),pe.sino(),pe.chave(),se("A caixa abre-se. L\xE1 dentro h\xE1 uma chave de bronze.",5)})},2),o.chaves.includes("ferro")||G("torneiras",ke(24.2,.86,-5.98),"Mexer nas torneiras",()=>{Xn("restauro"),Ke("#hud").classList.add("longe"),re=0,Ze.torneiras(()=>{o.chaves.push("ferro"),l(),pe.chave(),se("A \xE1gua desce devagar. No fundo est\xE1 uma chave de ferro, presa a uma madeixa de cabelo.",6)})},2),G("caixinha",ke(15.8,.7,-16.95),"Dar corda \xE0 caixa de m\xFAsica",()=>{pe.caixinha(Js),se(`A caixa toca devagar: ${Js.join(", ")}.`,7)},1.8),o.chaves.includes("prata")||G("cravo",ke(7.1,.95,-24.55),"Tocar o cravo",()=>{Xn("restauro"),Ke("#hud").classList.add("longe"),re=0,Ze.cravo(()=>{o.chaves.push("prata"),l(),pe.chave(),se("Abre-se uma gaveta por baixo das teclas. Tem uma chave de prata.",5)},()=>{let z=qe.find(ae=>ae.zona==="musica"&&!ae.vista);z&&pe.bafo(z.x,z.z),pe.vozes()})},2.1),o.passo==="chave"&&G("chaveCaves",fe.get("chaveCaves").position,"Pegar na chave",()=>{pe.chave(),st("porta"),Fn(),se("A porta fica ao fundo da galeria. Eles est\xE3o todos l\xE1.",6)},2);let ee=S.tapado;return G("tapado",ke(ee.x,1.35,ee.z),["pano","chave","porta"].includes(o.passo)?"Ver o \xFAltimo painel":"Ver o pano",()=>{o.passo==="pano"?(st("chave"),Fn(),_e=.9,pe.apaga(),Un(!0),qe.forEach(z=>{Math.hypot(z.x-k.x,z.z-k.z)<4&&z.por(z.x,-14)}),se("O espa\xE7o vazio tem a tua altura. Algu\xE9m riscou por baixo: \xABa chave est\xE1 onde dormes\xBB.",8)):se(bi()?"O espa\xE7o vazio tem a tua altura.":"Est\xE1 pregado com for\xE7a. O contrato n\xE3o fala deste painel.",5)},2.3),G("porta",ke(0,1.25,-31.9),o.passo==="porta"?"Descer \xE0s caves":"Abrir a porta",()=>{o.passo==="porta"?Xe():(pe.trancada(),se("Trancada. \xC9 a porta das caves.",3))},2),G("rua",ke(0,1.25,6.95),"Sair",()=>{pe.trancada(),se("Fecharam-na por fora.",3)},1.9),R},gt=R=>{let G=S[R];Xn("restauro"),re=0,k.x=G.x-G.lado*1.15,k.z=G.z,k.yaw=-G.lado*Math.PI/2,k.pitch=-.08,k.giro=0,Ke("#hud").classList.add("longe"),Ge.tenho=o.pecas,Ge.abrir(R,G.painel,[...o.feitas[R]],{aoColocar:$c(R),aoNome:yo(R),podeNome:o.passo==="damas"})},Ue=ke(0,0,0),rt=ke(0,0,0),It=ke(0,0,0),At=R=>{if(_e>0)return!1;let G=Math.hypot(R.x-k.x,R.z-k.z),ee=vn(R.x,R.z),z=Oe()?ee==="galeria"?24:9:ee==="galeria"?6:2.2;if(G>(R.tipo==="mariana"?Math.min(z,6.5):z))return!1;let ae=-(R.z-k.z)/(G||1),Be=(R.x-k.x)/(G||1),Ie=!1;for(let ct of[-.45,0,.45])for(let Bt of[.1,.9,1.8])It.set(R.x+ae*ct,Bt,R.z+Be*ct).project(p),It.z<1&&Math.abs(It.x)<.94&&Math.abs(It.y)<1.03&&(Ie=!0);return Ie&&[-.35,0,.35].some(ct=>Zr(k.x,k.z,R.x+ae*ct,R.z+Be*ct))},Ct=(R,G,ee)=>{if(R.mexe=!1,!R.ativa)return;if(R.susto-=G,R.espera>0){R.espera-=G;return}let z=Math.hypot(R.x-k.x,R.z-k.z),ae=!R.pano||bi()||!a.meigos,Be=k.z>.1;if(At(R)){!R.vista&&R.desde>.5&&(z<4&&R.susto<=0&&(pe.avistada(R.pano?.6:1),R.susto=12,de=Math.max(de,.9)),R.desde=0),R.vista=!0,R.graca=Math.min(a.graca,R.graca+G*.8),z<5&&(R.olhada+=G,R.olhada>5&&!_e&&(R.olhada=0,_e=1.3,pe.apaga(),!rs(R,11,26)&&!rs(R,9,60)&&(pe.passos({x:R.x,z:R.z},{x:R.casa[0],z:R.casa[1]},7,1.3),R.por(...R.casa),R.espera=8)));return}if(R.vista=!1,R.pano&&vn(k.x,k.z)!==R.zona){if(R.fora+=G,R.fora>5){R.fora=0,R.olharPara(k.x,k.z),R.pose(Math.random()<.5?0:1);let Ie=_n[R.zona];if(Math.hypot((Ie.x0+Ie.x1)/2-k.x,(Ie.z0+Ie.z1)/2-k.z)>7){let ct=Ie.x0+1+Math.random()*(Ie.x1-Ie.x0-2),Bt=Ie.z0+1+Math.random()*(Ie.z1-Ie.z0-2);_t.livreAqui(ct,Bt)&&!Zr(k.x,k.z,ct,Bt)&&(R.por(ct,Bt),R.olharPara(k.x,k.z))}}return}if(R.fora=0,!Be&&z<1.15&&Zr(k.x,k.z,R.x,R.z)){if(!R.aviso){let Ie=Mu(Math.atan2(-(R.x-k.x),-(R.z-k.z))-k.yaw);pe.bafo(R.x,R.z),se(Math.abs(Ie)>2.2?"Est\xE1 mesmo atr\xE1s de ti. Vira-te!":Ie>0?"Est\xE1 \xE0 tua esquerda. Olha!":"Est\xE1 \xE0 tua direita. Olha!",1.8),R.aviso=!0,R.pose(2),o.avisado||(o.avisado=!0,R.graca=Math.max(R.graca,3))}if(R.graca-=G,de=1,R.graca<=0){if(ae){Fe(R);return}be(R)}}else{R.aviso=!1;let Ie=_t.seguinte(R.x,R.z);if(Ie&&_t.distancia(R.x,R.z)>.3){let ct=z<1.6&&!Be,Bt=ct?k.x:Ie[0],Cn=ct?k.z:Ie[1],Sn=Math.hypot(Bt-R.x,Cn-R.z)||1,oi=Math.min(Sn,a.veloz*R.veloz*ee*(!R.pano&&_t.distancia(R.x,R.z)>12?1.5:1)*(Oe()?1:1.35)*G),Ri=R.x+(Bt-R.x)/Sn*oi,bn=R.z+(Cn-R.z)/Sn*oi,Rs=tt.some(li=>li!==R&&li.ativa&&li.pano===R.pano&&Math.hypot(li.x-Ri,li.z-bn)<.75&&Math.hypot(li.x-Ri,li.z-bn)<Math.hypot(li.x-R.x,li.z-R.z)),ta=R.pano&&vn(Ri,bn)!==R.zona;!Rs&&!ta&&(R.x=Ri,R.z=bn,R.mexe=!0,R.desde+=oi,R.desde>.5&&R.pose(z<3.4?2:z<9?1:Math.floor(R.x*3+R.z*2)&1))}}R.corpo.position.set(R.x,0,R.z),R.olharPara(k.x,k.z)},on=R=>{(ne-=R)<=0&&(ne=.3,k.z>.1?_t.apontar(0,-13):_t.apontar(k.x,k.z)),Ae-=R;for(let z of tt)if(z.ativa){let ae=Math.hypot(z.x-k.x,z.z-k.z),Be=Bi(z.olhada/5,0,1),Ie=z.vista&&!_e?.08+Be*.85:ae<4?.75:.05;z.boca=Ys(z.boca??0,Ie,3,R);let ct=!s&&Be>.75?Math.sin(Q*43)*.03:0;z.expressao(z.boca,(z.painel===5?-1:1)*Be*Be*.7+ct,-Be*.12),Be>.25&&z.vista&&Ae<=0&&(Ae=1.25-Be*.8,pe.estala(.35+Be*.6))}let G=null,ee=1e9;for(let z of Zc)if(vt[z].ativa){let ae=_t.distancia(vt[z].x,vt[z].z);ae<ee&&(ee=ae,G=vt[z])}for(let z of tt)if(Ct(z,R,z.pano||z===G?1:.55),q==="morte")return;if(_e>0&&(_e-=R,_e<=0&&(_e=0,tt.find(ae=>At(ae)&&Math.hypot(ae.x-k.x,ae.z-k.z)<6)&&(pe.avistada(.8),de=1))),!Oe()&&o.passo!=="vela"&&k.z<0&&(Te-=R)<=0){Te=3.5+Math.random()*4;let z=Math.random()*6.28,ae=z+1+Math.random();pe.passos({x:k.x+Math.cos(z)*5,z:k.z+Math.sin(z)*5},{x:k.x+Math.cos(ae)*2.2,z:k.z+Math.sin(ae)*2.2},6,1.6),ot("passos \xE0 tua volta",1.6)}if(q==="jogo"&&Oe()&&(O-=R)<=0){let z=tt.filter(ae=>ae.ativa&&ae.vista&&Math.hypot(ae.x-k.x,ae.z-k.z)>3.6&&Math.hypot(ae.x-k.x,ae.z-k.z)<12)[0];if(!z)O=1;else{O=a.apagao[0]+Math.random()*(a.apagao[1]-a.apagao[0]),_e=1.7,pe.apaga();let ae={x:z.x,z:z.z};_t.apontar(k.x,k.z);for(let Be=0;Be<30&&Math.hypot(z.x-k.x,z.z-k.z)>2.7;Be++){let Ie=_t.seguinte(z.x,z.z);if(!Ie||z.pano&&vn(...Ie)!==z.zona||Be>14)break;[z.x,z.z]=Ie}z.corpo.position.set(z.x,0,z.z),z.olharPara(k.x,k.z),z.pose(2),z.espera=1.9,pe.passos(ae,{x:z.x,z:z.z},9,1.35),pe.bafo(z.x,z.z,1.42),ot("passos a correr no escuro",1.6)}}},ze=R=>{let G=et.ler(R);k.vira=G.yaw/R,k.yaw+=G.yaw,k.pitch=Bi(k.pitch+G.pitch,-1.35,1.35);let ee=(He?0:G.correr?3.3:1.95)*R,z=Math.sin(k.yaw),ae=Math.cos(k.yaw),Be=(G.x*ae+G.z*z)*ee,Ie=(G.z*ae-G.x*z)*ee,ct=(oi,Ri)=>tt.some(bn=>bn.ativa&&Math.hypot(oi-bn.x,Ri-bn.z)<.5&&Math.hypot(oi-bn.x,Ri-bn.z)<Math.hypot(k.x-bn.x,k.z-bn.z)),Bt=k.x,Cn=k.z;$s(k.x+Be,k.z,.27)&&!ct(k.x+Be,k.z)&&(k.x+=Be),$s(k.x,k.z+Ie,.27)&&!ct(k.x,k.z+Ie)&&(k.z+=Ie);let Sn=Math.hypot(k.x-Bt,k.z-Cn);if(k.passoD+=Sn,k.bob+=Sn*4.6,k.passoD>(G.correr?1.05:.74)){k.passoD=0;let oi=vn(k.x,k.z);pe.passo(!["galeria","corredor","estufa"].includes(oi),G.correr)}k.corre=G.correr&&Sn>.001},tn=()=>{let R=s?0:1;p.position.set(k.x,1.6+Math.sin(k.bob)*.022*R,k.z),p.rotation.set(k.pitch*(1-k.giro),k.yaw+k.giro*Math.PI*.94,Math.cos(k.bob/2)*.004*R),p.updateMatrixWorld()},bt=R=>{let G=Oe()&&!_e,ee=s?1:.9+.07*Math.sin(Q*9.1)+.05*Math.sin(Q*23.7)+(de>.5?.12*Math.sin(Q*31)*de:0),z=o.vela<18?.45+o.vela/18*.55:1,ae=.4;for(;ae<1.8&&$s(k.x-Math.sin(k.yaw)*ae,k.z-Math.cos(k.yaw)*ae,.05);)ae+=.1;let Be=Bi(((ae-.3)/1.5)**1.5,.07,1);v.visible=o.passo!=="vela",Le.intensity=Ys(Le.intensity,G?9.4*ee*z*Be:0,_e?40:9,R),rt.set(.2,-.02,-.38).applyMatrix4(p.matrixWorld),Le.position.copy(rt),X.scale.y=.25+o.vela/100*.75,ue.position.y=.05+.15*X.scale.y+.03,ue.visible=G,ue.scale.set(.034*(.95+ee*.1),.075*ee*z,1),v.position.y=-.305+Math.sin(k.bob)*(s?0:.006),v.position.x=(innerWidth<innerHeight?.06:.265)+Math.cos(k.bob/2)*(s?0:.005),v.rotation.z=Ys(v.rotation.z,Bi(-(k.vira??0)*.05,-.14,.14),6,R);let Ie=G?.86*ee*(.55+.45*z):.07;Re.color.setScalar(Ie),P.ouro.color.setScalar(Ie),P.cera.color.setScalar(Ie),!s&&de>.45&&(v.position.x+=Math.sin(Q*47)*.0016*de,v.position.y+=Math.sin(Q*39)*.0016*de),Se=Math.max(0,Se-R/1.1);let ct=Math.sin(Math.min(1,(1-Se)*1.15)*Math.PI);ie.visible=Se>0&&o.passo!=="vela",ie.position.set((innerWidth<innerHeight?-.1:-.17)+ct*.05,-.46+ct*.24,-.26-ct*.2),ie.rotation.set(.35-ct*.25,-.3,He?Math.sin(Q*13)*.09:0),Ye.forEach((Bt,Cn)=>{Bt.scale.y=.085*(.93+.08*Math.sin(Q*8+Cn*2))}),m.intensity=9*(.95+.05*Math.sin(Q*7)),Ke("#vela-nivel").style.transform=`scaleY(${o.vela/100})`,Ke("#vela").classList.toggle("fraca",o.vela<18),u.toneMappingExposure=e.brilho*1.15*(_e?.025:1),dt.atualizar(R,k,p,Le.position,Le.intensity/9,q==="jogo"&&k.z<0&&!_e),pe.chuva&&(pe.chuva.gain.value=vn(k.x,k.z)==="galeria"?.05:.018),y.intensity=Ys(y.intensity,G||o.passo==="vela"?.36:.5,2,R)},qi=xo.flatMap(R=>Yt[R].map(G=>{let{width:ee,height:z}=S[R].mesh.geometry.parameters,ae=Ot.peca/2048*ee,Be=new ut(new mn(ae,ae),new Pn({color:"#ffb35c",transparent:!0,depthWrite:!1}));return Be.position.set(((Ot.x+(G.celula%4+.5)*Ot.peca)/2048-.5)*ee,(.5-(Ot.y+(Math.floor(G.celula/4)+.5)*Ot.peca)/1024)*z,.02),S[R].mesh.add(Be),{m:Be,n:R,id:G.id}})),nn=()=>{for(let G of qi)G.m.visible=o.pecas.includes(G.id)&&!o.feitas[G.n].includes(G.id)&&q!=="morte",G.m.material.opacity=_e?0:.3+.16*Math.sin(Q*3);if(ce=null,q!=="jogo"){Ke("#acao").hidden=!0;return}p.getWorldDirection(Ue);let R=.84;for(let G of Je()){rt.copy(G.p).sub(p.position);let ee=rt.length();if(Math.hypot(rt.x,rt.z)>G.raio)continue;let z=rt.dot(Ue)/ee;z>R&&Zr(k.x,k.z,G.p.x-Math.sign(rt.x)*.05,G.p.z-Math.sign(rt.z)*.05)&&(R=z,ce=G)}Ke("#clica").hidden=r||et.preso,Ke("#acao").hidden=!ce,ce&&(Ke("#acao-texto").textContent=ce.texto);for(let[,G]of fe){let ee=G.userData.brilho,z=Math.hypot(G.position.x-k.x,G.position.z-k.z);ee.scale.setScalar(.13+.03*Math.sin(Q*3+G.position.x)),ee.material.opacity=Bi(1.1-z/7,0,.5)}},Ai=()=>{q==="jogo"&&ce&&!He&&ce.acao()},ai=R=>{if(Q+=R,Q>re&&Ke("#legenda").classList.remove("ver"),q==="jogo"||q==="restauro"){if(o.tempo+=R,He){if(q!=="jogo")He=null;else if((He.falta-=R)<=0){let{k:ct}=He;He=null,vo(ct)}}if(q==="jogo"&&ze(R),k.giro=Ys(k.giro,q==="restauro"&&T()?1:0,13,R),Ke("#restauro").classList.toggle("espreita",T()||k.giro>.3),tn(),o.passo!=="vela"&&o.vela>0&&k.z<.3){let ct=o.vela;o.vela=Math.max(0,o.vela-R/a.vela*100*(k.corre?1.7:1)),ct>=18&&o.vela<18&&se("A vela est\xE1 quase no fim. H\xE1 mais no atelier.",4),o.vela||(pe.apaga(),se("A vela apagou-se. No escuro n\xE3o as v\xEAs, e elas sabem.",5))}if(on(R),q==="morte")return;nn();let ee=null,z=99,ae=null,Be=16;for(let ct of tt)if(ct.ativa){let Bt=Math.hypot(ct.x-k.x,ct.z-k.z),Cn=ct.pano&&!bi()?Bt*1.5:Bt;Cn<z&&(!ct.pano||ct.zona===vn(k.x,k.z))&&(z=Cn,ee=ct),ct.mexe&&Bt<Be&&(Be=Bt,ae=ct)}k.z>.1&&(z=99),ae&&Be<7&&ot(ae.pano?"um pano a arrastar no ch\xE3o":Be<3.5?"loi\xE7a a raspar, muito perto":"loi\xE7a a raspar no ch\xE3o",1.2);let Ie=Bi(1-(z-1)/8,0,1);de=Ys(de,Ie*.75,1.6,R),ye-=R,Ie>.25&&ye<=0&&(pe.coracao(.3+Ie*.5),ye=1.15-Ie*.6),p.getWorldDirection(Ue),pe.ouvinte(p.position,Ue),pe.figura(ae??{x:k.x,z:k.z},!!ae,ae?.pano),pe.perigo(Ie,k.z>.1),Ke("#restauro").style.setProperty("--sombra",Bi(1-(z-.8)/4.5,0,1).toFixed(2))}else q==="morte"&&te&&$(R);q!=="morte"&&bt(R);let G=vn(k.x,k.z)==="espelhos";if(G||b[0]?.userData.ligado){let ee=b.map(z=>[z,Math.hypot(z.position.x-k.x,z.position.z-k.z),(k.x-z.position.x)*z.userData.f.x+(k.z-z.position.z)*z.userData.f.z]).filter(([,z,ae])=>z<7&&ae>0).sort((z,ae)=>z[1]-ae[1]).slice(0,4).map(([z])=>z);for(let z of b)z.visible=G&&ee.includes(z);b[0].userData.ligado=G}for(let ee of tt)ee.refletir(vn(ee.x,ee.z)==="galeria"&&q!=="morte")},wi=0,Mt=0,qt=0,Mn=()=>{nt?(ft.uniforms.t.value=s?0:Q,ft.uniforms.medo.value=de,nt.render()):u.render(f,p)},Pt=R=>{if(!ge)return;let G=Math.min(.05,(R-wi)/1e3||.016);if(wi=R,q==="pausa"||q==="documento"){requestAnimationFrame(Pt);return}Jc?.parado||ai(G),Mn(),qt+=G,++Mt===90&&(qt/90>1/42&&d>.6&&(d*=.85,W()),Mt=qt=0),requestAnimationFrame(Pt)};et.aoClique=Ai,u.domElement.addEventListener("pointerdown",Me),addEventListener("keydown",R=>{["Enter","Space","KeyE","Escape"].includes(R.code)&&q==="morte"&&!Ti?.feito.has("texto")&&(R.preventDefault(),Me())}),et.aoPrender=R=>{!R&&q==="jogo"&&!r&&js()},et.aoTecla=R=>{q==="jogo"?R.code==="KeyE"||R.code==="Enter"?(R.preventDefault(),Ai()):(R.code==="KeyP"||R.code==="Tab"||R.code==="Escape"&&!et.preso)&&(R.preventDefault(),js()):q==="restauro"?R.code==="KeyR"&&Ge.aberto?Ge.rodar():R.code==="Space"?(R.preventDefault(),L()&&(L().espreitar=!0)):R.code==="Escape"&&L()?.fechar():q==="documento"&&(R.code==="Escape"||R.code==="KeyE")?(R.preventDefault(),ri()):q==="pausa"&&(R.code==="Escape"||R.code==="KeyP")&&ri()},et.aoLargar=R=>{R.code==="Space"&&(q==="restauro"&&R.preventDefault(),Ge.espreitar=Ze.espreitar=!1)};let kt=new AbortController,Zt=(R,G,ee)=>Ke(R).addEventListener(G,ee,{signal:kt.signal}),er=()=>{l(),ge=!1,kt.abort(),et.soltar(),pe.pausar(!0),n()};Zt("#fechar-documento","click",ri),Zt("#continuar-jogo","click",ri),Zt("#sair-jogo","click",er),Zt("#outra-vez","click",Ce),Zt("#morte-sair","click",er),Zt("#fim-sair","click",er),Zt("#botao-agir","click",Ai),Zt("#botao-pausa","click",js),Zt("#acao","click",Ai),Zt("#botao-correr","click",()=>{et.correrToque=!et.correrToque,Ke("#botao-correr").setAttribute("aria-pressed",et.correrToque)}),et.ligarManipulo(Ke("#manipulo")),Ke("#toque").hidden=!r,document.addEventListener("visibilitychange",()=>{document.hidden&&js()},{signal:kt.signal});let bp=R=>{Object.assign(e,R),pe.definirVolume(e.volume),et.sens=e.sensibilidade,u.toneMappingExposure=e.brilho*1.15;let G=Ou[e.dificuldade];G&&Object.assign(a,{meigos:!1,todas:!1},G),o.ajuda=!!a.meigos},Jc=new URLSearchParams(location.search).has("teste")?{parado:!1,cena:f,luzVela:Le,mao:v,avancar:ai,desenhar:Mn,S:o,J:k,damas:vt,cobertos:qe,todos:tt,ctl:et,restauro:Ge,enigma:Ze,soltar:Un,renovar:Fn,abrirPorta:Qs,apanhar:Fe,chamar:rs,encenar:$,ambiente:dt,garras:Qe,som:pe,procurar:nn,get morto(){return te},set apagao(R){_e=R},get apagao(){return _e},set proxApagao(R){O=R},agir:Ai,renascer:Ce,alvos:Je,get fase(){return q},get alvo(){return ce?.id},veFigura:At,r:u,cam:p,voltar:ri,camara:tn,rotas:_t,livre:$s}:null;Jc&&(window.__figuras=Jc),t(.86,"A acender as velas"),Fn(),Ee(),tn();for(let R of o.abertas)Qs(R);_t.refazer();for(let R of tt)R.corpo.visible=!0,R.por(...R.casa);Qe.visible=oe.visible=!0,ea=Qr.inteira(1024),await u.compileAsync(f,p),Mn();for(let R of tt)R.adormecer();return Qe.visible=oe.visible=!1,Un(!0),O=a.apagao[0],an(null),et.ativo=!0,Ke("#hud").hidden=!1,t(1,""),et.prender(),se(o.passo==="vela"?"Pal\xE1cio Avelar, novembro de 1987. Falta pouco para a meia-noite.":"A vela ficou acesa.",6),requestAnimationFrame(Pt),{aplicar:bp}}export{Yb as iniciar};
