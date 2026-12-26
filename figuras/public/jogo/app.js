var id=0,Sh=1,sd=2;var Ts=1,rd=2,xr=3,ts=0,Mn=1,qt=2,Oi=0,_r=1,Vn=2,bh=3,Th=4,ad=5;var Es=100,od=101,ld=102,cd=103,hd=104,ud=200,dd=201,fd=202,pd=203,Eh=204,Ah=205,md=206,gd=207,xd=208,_d=209,vd=210,yd=211,Md=212,Sd=213,bd=214,zo=0,Bo=1,ko=2,js=3,Go=4,Vo=5,Ho=6,Wo=7,wh=0,Td=1,Ed=2,vi=0,Ra=1,Ca=2,Pa=3,As=4,Ia=5,La=6,Da=7;var Rh=300,zi=301,ns=302,Na=303,Ua=304,Qs=1e3,fi=1001,er=1002,zt=1003,xl=1004;var Ch=1005;var _n=1006,Ad=1007;var ws=1008;var An=1009,Ph=1010,Ih=1011,vr=1012,_l=1013,ti=1014,wn=1015,Vt=1016,vl=1017,yl=1018,Rs=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,ni=1023,mi=1026,yi=1027,Fh=1028,Ml=1029,is=1030,Sl=1031;var bl=1033,Fa=33776,Oa=33777,za=33778,Ba=33779,Tl=35840,El=35841,Al=35842,wl=35843,Rl=36196,Cl=37492,Pl=37496,Il=37488,Ll=37489,ka=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,zl=37812,Bl=37813,kl=37814,Gl=37815,Vl=37816,Hl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,$l=36494,Jl=36495,Kl=36283,jl=36284,Ga=36285,Ql=36286;var $r=2300,Xo=2301,Fo=2302,hh=2303,uh=2400,dh=2401,fh=2402;var wd=3200;var Va=0,Rd=1,Bi="",Gt="srgb",Jr="srgb-linear",Kr="linear",Mt="srgb";var Oo=7680;var Cd=519,Pd=512,Id=513,Ld=514,Oh=515,Dd=516,Nd=517,zh=518,Bh=519,kh=35044;var Gh="300 es",kn=2e3,tr=2001;function Qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ep.Float16Array=Float16Array);function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=jr("canvas");return i.style.display="block",i}var yu={},nr=null;function Qr(...i){let e="THREE."+i.shift();nr?nr("log",e,...i):console.log(e,...i)}function Fd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Fd(i);let e="THREE."+i.shift();if(nr)nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Fd(i);let e="THREE."+i.shift();if(nr)nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pi(...i){let e=i.join(" ");e in yu||(yu[e]=!0,nt(...i))}function Od(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zd={[zo]:zo,[ko]:Ho,[Go]:Go,[js]:Vo,[Bo]:Bo,[Ho]:ko,[Wo]:Wo,[Vo]:js},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,qo=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function np(i,e){return(i%e+e)%e}function Oc(i,e,t){return(1-t)*i+t*e}function ec(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zc=new z,Mu=new Ln,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],M=s[1],w=s[4],T=s[7],L=s[2],A=s[5],_=s[8];return r[0]=a*v+o*M+l*L,r[3]=a*m+o*w+l*A,r[6]=a*g+o*T+l*_,r[1]=c*v+h*M+u*L,r[4]=c*m+h*w+u*A,r[7]=c*g+h*T+u*_,r[2]=d*v+f*M+p*L,r[5]=d*m+f*w+p*A,r[8]=d*g+f*T+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new at,Su=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var gt=ip();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=jr("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kc(s[a].image)):r.push(kc(s[a]))}else r=kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var rp=0,Gc=new z,vn=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=_n,a=ws,o=ni,l=An,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ss(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qs:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qs:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Rh;vn.DEFAULT_ANISOTROPY=1;var wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,T=(f+1)/2,L=(g+1)/2,A=(h+d)/4,_=(u+v)/4,x=(p+m)/4;return w>T&&w>L?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=_/n):T>L?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=x/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=_/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var At=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),a=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ap,e,op)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Xi.crossVectors(n,Cn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Xi.crossVectors(n,Cn)),Xi.normalize(),io.crossVectors(Cn,Xi),s[0]=Xi.x,s[4]=io.x,s[8]=Cn.x,s[1]=Xi.y,s[5]=io.y,s[9]=Cn.y,s[2]=Xi.z,s[6]=io.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],M=n[3],w=n[7],T=n[11],L=n[15],A=s[0],_=s[4],x=s[8],E=s[12],y=s[1],I=s[5],U=s[9],C=s[13],N=s[2],O=s[6],X=s[10],V=s[14],J=s[3],Z=s[7],re=s[11],de=s[15];return r[0]=a*A+o*y+l*N+c*J,r[4]=a*_+o*I+l*O+c*Z,r[8]=a*x+o*U+l*X+c*re,r[12]=a*E+o*C+l*V+c*de,r[1]=h*A+u*y+d*N+f*J,r[5]=h*_+u*I+d*O+f*Z,r[9]=h*x+u*U+d*X+f*re,r[13]=h*E+u*C+d*V+f*de,r[2]=p*A+v*y+m*N+g*J,r[6]=p*_+v*I+m*O+g*Z,r[10]=p*x+v*U+m*X+g*re,r[14]=p*E+v*C+m*V+g*de,r[3]=M*A+w*y+T*N+L*J,r[7]=M*_+w*I+T*O+L*Z,r[11]=M*x+w*U+T*X+L*re,r[15]=M*E+w*C+T*V+L*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],M=l*f-c*d,w=o*f-c*u,T=o*d-l*u,L=a*f-c*h,A=a*d-l*h,_=a*u-o*h;return t*(v*M-m*w+g*T)-n*(p*M-m*L+g*A)+s*(p*w-v*L+g*_)-r*(p*T-v*A+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],M=t*o-n*a,w=t*l-s*a,T=t*c-r*a,L=n*l-s*o,A=n*c-r*o,_=s*c-r*l,x=h*v-u*p,E=h*m-d*p,y=h*g-f*p,I=u*m-d*v,U=u*g-f*v,C=d*g-f*m,N=M*C-w*U+T*I+L*y-A*E+_*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return e[0]=(o*C-l*U+c*I)*O,e[1]=(s*U-n*C-r*I)*O,e[2]=(v*_-m*A+g*L)*O,e[3]=(d*A-u*_-f*L)*O,e[4]=(l*y-a*C-c*E)*O,e[5]=(t*C-s*y+r*E)*O,e[6]=(m*T-p*_-g*w)*O,e[7]=(h*_-d*T+f*w)*O,e[8]=(a*U-o*y+c*x)*O,e[9]=(n*y-t*U-r*x)*O,e[10]=(p*A-v*T+g*M)*O,e[11]=(u*T-h*A-f*M)*O,e[12]=(o*E-a*I-l*x)*O,e[13]=(t*I-n*E+s*x)*O,e[14]=(v*w-p*L-m*M)*O,e[15]=(h*L-u*w+d*M)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,v=a*h,m=a*u,g=o*u,M=l*c,w=l*h,T=l*u,L=n.x,A=n.y,_=n.z;return s[0]=(1-(v+g))*L,s[1]=(f+T)*L,s[2]=(p-w)*L,s[3]=0,s[4]=(f-T)*A,s[5]=(1-(d+g))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(p+w)*_,s[9]=(m-M)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===kn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===tr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===kn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===tr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Us=new z,Zn=new At,ap=new z(0,0,0),op=new z(1,1,1),Xi=new z,io=new z,Cn=new z,Tu=new At,Eu=new Ln,Ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lp=0,Au=new z,Fs=new Ln,Ri=new At,so=new z,Br=new z,cp=new z,hp=new Ln,wu=new z(1,0,0),Ru=new z(0,1,0),Cu=new z(0,0,1),Pu={type:"added"},up={type:"removed"},Os={type:"childadded",child:null},Vc={type:"childremoved",child:null},Hc=!0,Wc=!0,ln=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Ni,n=new Ln,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new at}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(wu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Cu,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Br,so,this.up):Ri.lookAt(so,Br,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),Os.child=e,this.dispatchEvent(Os),Os.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=e}};ln.DEFAULT_UP=new z(0,1,0);var Ot=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=np(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xc(a,r,e+1/3),this.g=Xc(a,r,e),this.b=Xc(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return gt.workingToColorSpace(an.copy(this),e),Math.round(pt(an.r*255,0,255))*65536+Math.round(pt(an.g*255,0,255))*256+Math.round(pt(an.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Gt){gt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(ps),$n.s===0&&($n.h=ps.h),ps.s===0&&(ps.h=$n.h);let n=Oc($n.h,ps.h,t),s=Oc($n.s,ps.s,t),r=Oc($n.l,ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new He;He.NAMES=Gd;var na=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ia=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new z,Ci=new z,qc=new z,Pi=new z,zs=new z,Bs=new z,Iu=new z,Yc=new z,Zc=new z,$c=new z,Jc=new wt,Kc=new wt,jc=new wt,rr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ci.subVectors(n,t),qc.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Ci),l=Jn.dot(qc),c=Ci.dot(Ci),h=Ci.dot(qc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jc.setScalar(0),Kc.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector(Kc,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ci.subVectors(e,t),Jn.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Jn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),Bs.subVectors(r,n),Yc.subVectors(e,n);let l=zs.dot(Yc),c=Bs.dot(Yc);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,s);let h=zs.dot(Zc),u=Bs.dot(Zc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(zs,a);$c.subVectors(e,r);let f=zs.dot($c),p=Bs.dot($c);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Iu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Iu,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(zs,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$i=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(e.matrixWorld),this.union(ro)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(kr),ao.subVectors(this.max,kr),ks.subVectors(e.a,kr),Gs.subVectors(e.b,kr),Vs.subVectors(e.c,kr),!Qc(fp,ks,Gs,Vs,ao)))return!1;qi.subVectors(Gs,ks),Yi.subVectors(Vs,Gs),ms.subVectors(ks,Vs);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ms.z,ms.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ms.z,0,-ms.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ms.y,ms.x,0];return Qc(t,ks,Gs,Vs,ao)?(oo.crossVectors(qi,Yi),t=[oo.x,oo.y,oo.z],Qc(t,ks,Gs,Vs,ao)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new z,new z,new z,new z,new z,new z,new z,new z],Kn=new z,ro=new $i,ks=new z,Gs=new z,Vs=new z,qi=new z,Yi=new z,ms=new z,kr=new z,ao=new z,oo=new z,gs=new z,fp=[1,0,0,0,1,0,0,0,1];function Qc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xt=new z,lo=new le,pp=0,tn=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kh,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kd(e,this.array)}};var ar=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},mp=new $i,Gr=new z,eh=new z,ys=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(eh)),this.expandByPoint(Gr.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gp=0,Bn=new At,th=new ln,Hs=new z,Pn=new $i,Vr=new $i,ui=new z,co=new z,ho=new z,kt=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?or:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,Pn.min),ho.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(co.addVectors(Pn.min,Vr.min),ho.addVectors(Pn.max,Vr.max),Pn.expandByPoint(co),Pn.expandByPoint(ho)):(Pn.expandByPoint(Vr.min),Pn.expandByPoint(Vr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ui.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),ui.add(Hs)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new z,l[E]=new z;let h=new z,u=new z,d=new z,f=new le,p=new le,v=new le,m=new z,g=new z;function M(E,y,I){c[E]=c[y]=c[I]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,y),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(U),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(U),o[E].add(m),o[y].add(m),o[I].add(m),l[E].add(g),l[y].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,y=w.length;E<y;++E){let I=w[E],U=I.start,C=I.count;for(let N=U,O=Math.min(e.count,U+C);N<O;N+=3)M(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let T=new z,L=new z,A=new z,_=new z;function x(E){A.fromBufferAttribute(s,E),_.copy(A);let y=o[E];T.copy(y),T.sub(A.multiplyScalar(A.dot(y))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),L.crossVectors(_,y);let U=L.dot(l[E])<0?-1:1;a.setXYZW(E,T.x,T.y,T.z,U)}for(let E=0,y=n.count;E<y;++E)c[E]&&x(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new tn(d,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kh,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var xn=new z,lr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kd(e,this.data.array)}},nh=new z,xp=new z,_p=new at,In=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nh.subVectors(n,t).cross(xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_p.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vp=0,jn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=_r,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Ah,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ms=class extends jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ws,Hr=new z,Xs=new z,qs=new z,Ys=new le,Wr=new le,Vd=new At,uo=new z,Xr=new z,fo=new z,Du=new le,ih=new le,Nu=new le,cr=class extends ln{constructor(e=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sa(t,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new lr(n,3,0,!1)),Ws.setAttribute("uv",new lr(n,2,3,!1))}this.geometry=Ws,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),Vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;po(uo.set(-.5,-.5,0),qs,a,Xs,s,r),po(Xr.set(.5,-.5,0),qs,a,Xs,s,r),po(fo.set(.5,.5,0),qs,a,Xs,s,r),Du.set(0,0),ih.set(1,0),Nu.set(1,1);let o=e.ray.intersectTriangle(uo,Xr,fo,!1,Hr);if(o===null&&(po(Xr.set(-.5,.5,0),qs,a,Xs,s,r),ih.set(0,1),o=e.ray.intersectTriangle(uo,fo,Xr,!1,Hr),o===null))return;let l=e.ray.origin.distanceTo(Hr);l<e.near||l>e.far||t.push({distance:l,point:Hr.clone(),uv:rr.getInterpolation(Hr,uo,Xr,fo,Du,ih,Nu,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function po(i,e,t,n,s,r){Ys.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*Ys.x-s*Ys.y,Wr.y=s*Ys.x+r*Ys.y):Wr.copy(Ys),i.copy(e),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4(Vd)}var Li=new z,sh=new z,mo=new z,go=new z,ra=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sh).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,w=n.z-a.z,T=Math.abs(l),L=Math.abs(c),A=Math.abs(h),_,x,E,y,I,U,C,N,O,X,V,J;if(T>=L&&T>=A?(E=l,U=u,O=p,J=g,l>=0?(_=c,x=h,y=d,I=f,C=v,N=m,X=M,V=w):(_=h,x=c,y=f,I=d,C=m,N=v,X=w,V=M)):L>=A?(E=c,U=d,O=v,J=M,c>=0?(_=h,x=l,y=f,I=u,C=m,N=p,X=w,V=g):(_=l,x=h,y=u,I=f,C=p,N=m,X=g,V=w)):(E=h,U=f,O=m,J=w,h>=0?(_=l,x=c,y=u,I=d,C=p,N=v,X=g,V=M):(_=c,x=l,y=d,I=u,C=v,N=p,X=M,V=g)),E===0)return null;let Z=_/E,re=x/E,de=1/E,Te=y-Z*U,$e=I-re*U,j=C-Z*O,ge=N-re*O,Ne=X-Z*J,qe=V-re*J,Me=Ne*ge-qe*j,Ye=Te*qe-$e*Ne,St=j*$e-ge*Te;if(s){if(Me<0||Ye<0||St<0)return null}else if((Me<0||Ye<0||St<0)&&(Me>0||Ye>0||St>0))return null;let Je=Me+Ye+St;if(Je===0)return null;let ut=de*(Me*U+Ye*O+St*J);return(Je>0?ut<0:ut>0)?null:this.at(ut/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Uu=new At,xs=new ra,xo=new ys,Fu=new z,_o=new z,vo=new z,yo=new z,Ou=new z,zu=new z,Bu=new z,Mo=new le,So=new le,bo=new le,rh=new wt,To=new wt,ku=new z,Eo=new z,mt=class extends ln{constructor(e=new kt,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){To.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(rh.fromBufferAttribute(a[c],t),o?To.addScaledVector(rh,u):To.addScaledVector(rh.sub(n),u))}n.add(To)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(xo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(xo,Fu)===null||xs.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,L=w;T<L;T+=3){let A=o.getX(T),_=o.getX(T+1),x=o.getX(T+2);s=Ao(this,g,e,n,c,h,u,A,_,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let M=o.getX(m),w=o.getX(m+1),T=o.getX(m+2);s=Ao(this,a,e,n,c,h,u,M,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,L=w;T<L;T+=3){let A=T,_=T+1,x=T+2;s=Ao(this,g,e,n,c,h,u,A,_,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let M=m,w=m+1,T=m+2;s=Ao(this,a,e,n,c,h,u,M,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function yp(i,e,t,n,s,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ts,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:i}}function Ao(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,_o),i.getVertexAttribute("position",l,vo),i.getVertexAttribute("position",c,yo);let h=yp(i,e,t,n,_o,vo,yo,ku);if(h){let u=new z;rr.getBarycoord(ku,_o,vo,yo,u),s&&(i.getVertexAttribute("uv",o,Mo),i.getVertexAttribute("uv",l,So),i.getVertexAttribute("uv",c,bo),h.uv=new le().addScaledVector(Mo,u.x).addScaledVector(So,u.y).addScaledVector(bo,u.z)),r&&(i.getVertexAttribute("uv1",o,Mo),i.getVertexAttribute("uv1",l,So),i.getVertexAttribute("uv1",c,bo),h.uv1=new le().addScaledVector(Mo,u.x).addScaledVector(So,u.y).addScaledVector(bo,u.z)),a&&(i.getVertexAttribute("normal",o,Ou),i.getVertexAttribute("normal",l,zu),i.getVertexAttribute("normal",c,Bu),h.normal=new z().addScaledVector(Ou,u.x).addScaledVector(zu,u.y).addScaledVector(Bu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};rr.getNormal(_o,vo,yo,d.normal),h.face=d,h.barycoord=u}return h}var Jo=class extends vn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=zt,h=zt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=new ys,Mp=new le(.5,.5),wo=new z,Ji=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],M=r[12],w=r[13],T=r[14],L=r[15];if(s[0].setComponents(c-a,f-h,g-p,L-M).normalize(),s[1].setComponents(c+a,f+h,g+p,L+M).normalize(),s[2].setComponents(c+o,f+u,g+v,L+w).normalize(),s[3].setComponents(c-o,f-u,g-v,L-w).normalize(),n)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,f-d,g-m,L-T).normalize();else if(s[4].setComponents(c-l,f-d,g-m,L-T).normalize(),t===kn)s[5].setComponents(c+l,f+d,g+m,L+T).normalize();else if(t===tr)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=Mp.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new At,Ko=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Gu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var jo=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vu=new At,ph=new ra,Ro=new ys,Co=new z,aa=class extends ln{constructor(e=new kt,t=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;Vu.copy(s).invert(),ph.copy(e.ray).applyMatrix4(Vu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let m=c.getX(p);Co.fromBufferAttribute(u,m),Hu(Co,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Co.fromBufferAttribute(u,p),Hu(Co,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hu(i,e,t,n,s,r,a){let o=ph.distanceSqToPoint(i);if(o<t){let l=new z;ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var oa=class extends vn{constructor(e=[],t=zi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tn=class extends vn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends vn{constructor(e,t,n=ti,s,r,a,o=zt,l=zt,c,h=mi,u=1){if(h!==mi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends Ui{constructor(e,t=ti,n=zi,s,r,a=zt,o=zt,l,c=mi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function p(v,m,g,M,w,T,L,A,_,x,E){let y=T/_,I=L/x,U=T/2,C=L/2,N=A/2,O=_+1,X=x+1,V=0,J=0,Z=new z;for(let re=0;re<X;re++){let de=re*I-C;for(let Te=0;Te<O;Te++){let $e=Te*y-U;Z[v]=$e*M,Z[m]=de*w,Z[g]=N,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[g]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Te/_),u.push(1-re/x),V+=1}}for(let re=0;re<x;re++)for(let de=0;de<_;de++){let Te=d+de+O*re,$e=d+de+O*(re+1),j=d+(de+1)+O*(re+1),ge=d+(de+1)+O*re;l.push(Te,$e,ge),l.push($e,j,ge),J+=6}o.addGroup(f,J,E),f+=J,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yn=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=n/2,g=0;M(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function M(){let T=new z,L=new z,A=0,_=(t-e)/n;for(let x=0;x<=r;x++){let E=[],y=x/r,I=y*(t-e)+e;for(let U=0;U<=s;U++){let C=U/s,N=C*l+o,O=Math.sin(N),X=Math.cos(N);L.x=I*O,L.y=-y*n+m,L.z=I*X,u.push(L.x,L.y,L.z),T.set(O,_,X).normalize(),d.push(T.x,T.y,T.z),f.push(C,1-y),E.push(p++)}v.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){let y=v[E][x],I=v[E+1][x],U=v[E+1][x+1],C=v[E][x+1];(e>0||E!==0)&&(h.push(y,I,C),A+=3),(t>0||E!==r-1)&&(h.push(I,U,C),A+=3)}c.addGroup(g,A,0),g+=A}function w(T){let L=p,A=new le,_=new z,x=0,E=T===!0?e:t,y=T===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),p++;let I=p;for(let U=0;U<=s;U++){let N=U/s*l+o,O=Math.cos(N),X=Math.sin(N);_.x=E*X,_.y=m*y,_.z=E*O,u.push(_.x,_.y,_.z),d.push(0,y,0),A.x=O*.5+.5,A.y=X*.5*y+.5,f.push(A.x,A.y),p++}for(let U=0;U<s;U++){let C=L+U,N=I+U;T===!0?h.push(N,N+1,C):h.push(N+1,N,C),x+=3}c.addGroup(g,x,T===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ki=class i extends yn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new At;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends hr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Wu=new z,Xu=new z,ah=new Vh,oh=new Vh,lh=new Vh,ur=class extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xu.subVectors(s[0],s[1]).add(s[0]),c=Xu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ah.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),oh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),lh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),oh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),lh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ah.calc(l),oh.calc(l),lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Sp(i,e){let t=1-i;return t*t*e}function bp(i,e){return 2*(1-i)*i*e}function Tp(i,e){return i*i*e}function Yr(i,e,t,n){return Sp(i,e)+bp(i,t)+Tp(i,n)}function Ep(i,e){let t=1-i;return t*t*t*e}function Ap(i,e){let t=1-i;return 3*t*t*i*e}function wp(i,e){return 3*(1-i)*i*i*e}function Rp(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return Ep(i,e)+Ap(i,t)+wp(i,n)+Rp(i,s)}var ha=class extends Dn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends Dn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(e,s.x,r.x,a.x,o.x),Zr(e,s.y,r.y,a.y,o.y),Zr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Dn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Dn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Dn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,s.x,r.x,a.x),Yr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Dn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,s.x,r.x,a.x),Yr(e,s.y,r.y,a.y),Yr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xi=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(qu(o,l.x,c.x,h.x,u.x),qu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:ur,CubicBezierCurve:ha,CubicBezierCurve3:el,EllipseCurve:hr,LineCurve:ua,LineCurve3:tl,QuadraticBezierCurve:da,QuadraticBezierCurve3:fa,SplineCurve:xi}),il=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pa=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ua(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new da(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ha(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xi(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new hr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dr=class extends pa{constructor(e){super(e),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new pa().fromJSON(s))}return this}};function Cp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Np(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ma(r,a,t,o,l,c,0),a}function Hd(i,e,t,n,s){let r;if(s===Xp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Yu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Yu(a/n|0,i[a],i[a+1],r);return r&&fr(r,r.next)&&(xa(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Bp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ip(i,n,s,r):Pp(i)){e.push(l.i,i.i,c.i),xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lp(Ss(i),e),ma(i,e,t,n,s,r,2)):a===2&&Dp(i,e,t,n,s,r):ma(Ss(i),e,t,n,s,r,1);break}}}function Pp(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&qr(s,o,r,l,a,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ip(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=mh(f,p,e,t,n),M=mh(v,m,e,t,n),w=i.prevZ,T=i.nextZ;for(;w&&w.z>=g&&T&&T.z<=M;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&qr(o,h,l,u,c,d,w.x,w.y)&&Ft(w.prev,w,w.next)>=0||(w=w.prevZ,T.x>=f&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&qr(o,h,l,u,c,d,T.x,T.y)&&Ft(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=v&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&qr(o,h,l,u,c,d,w.x,w.y)&&Ft(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;T&&T.z<=M;){if(T.x>=f&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&qr(o,h,l,u,c,d,T.x,T.y)&&Ft(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Lp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fr(n,s)&&Xd(n,t,t.next,s)&&ga(n,s)&&ga(s,n)&&(e.push(n.i,t.i,s.i),xa(t),xa(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function Dp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vp(a,o)){let l=qd(a,o);a=Ss(a,a.next),l=Ss(l,l.next),ma(a,e,t,n,s,r,0),ma(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Np(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Hd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gp(c))}s.sort(Up);for(let r=0;r<s.length;r++)t=Fp(s[r],t);return t}function Up(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fp(i,e){let t=Op(i,e);if(!t)return e;let n=qd(t,i);return Ss(n,n.next),Ss(t,t.next)}function Op(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(fr(i,t))return t;do{if(fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Wd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ga(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&zp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function zp(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Bp(i,e,t,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Gp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Wd(i,e,t,n,s,r,a,o)}function Vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hp(i,e)&&(ga(i,e)&&ga(e,i)&&Wp(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||fr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fr(i,e){return i.x===e.x&&i.y===e.y}function Xd(i,e,t,n){let s=Io(Ft(i,e,t)),r=Io(Ft(i,e,n)),a=Io(Ft(t,n,i)),o=Io(Ft(t,n,e));return!!(s!==r&&a!==o||s===0&&Po(i,t,e)||r===0&&Po(i,n,e)||a===0&&Po(t,i,n)||o===0&&Po(t,e,n))}function Po(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Io(i){return i>0?1:i<0?-1:0}function Hp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ga(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qd(i,e){let t=gh(i.i,i.x,i.y),n=gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yu(i,e,t,n){let s=gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xh=class{static triangulate(e,t,n=2){return Cp(e,t,n)}},vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zu(e),$u(n,e);let a=e.length;t.forEach(Zu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,$u(n,t[l]);let o=xh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $u(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _a=class i extends kt{constructor(e=new dr([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:qp,w,T=!1,L,A,_,x;if(g){w=g.getSpacedPoints(h),T=!0,d=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;L=g.computeFrenetFrames(h,oe),A=new z,_=new z,x=new z}d||(m=0,f=0,p=0,v=0);let E=o.extractPoints(c),y=E.shape,I=E.holes;!vs.isClockWise(y)&&(y=y.reverse());for(let oe=0,ye=I.length;oe<ye;oe++){let xe=I[oe];vs.isClockWise(xe)&&(I[oe]=xe.reverse())}function C(oe){let xe=10000000000000001e-36,ne=oe[0];for(let Se=1;Se<=oe.length;Se++){let Ue=Se%oe.length,H=oe[Ue],je=H.x-ne.x,it=H.y-ne.y,ft=je*je+it*it,G=Math.max(Math.abs(H.x),Math.abs(H.y),Math.abs(ne.x),Math.abs(ne.y)),Ut=xe*G*G;if(ft<=Ut){oe.splice(Ue,1),Se--;continue}ne=H}}C(y),I.forEach(C);let N=I.length,O=y;for(let oe=0;oe<N;oe++){let ye=I[oe];y=y.concat(ye)}function X(oe,ye,xe){return ye||Qe("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,xe)}let V=y.length;function J(oe,ye,xe){let ne,Se,Ue,H=oe.x-ye.x,je=oe.y-ye.y,it=xe.x-oe.x,ft=xe.y-oe.y,G=H*H+je*je,Ut=H*ft-je*it;if(Math.abs(Ut)>Number.EPSILON){let Oe=Math.sqrt(G),xt=Math.sqrt(it*it+ft*ft),me=ye.x-je/Oe,vt=ye.y+H/Oe,Ze=xe.x-ft/xt,Ge=xe.y+it/xt,P=((Ze-me)*ft-(Ge-vt)*it)/(H*ft-je*it);ne=me+H*P-oe.x,Se=vt+je*P-oe.y;let S=ne*ne+Se*Se;if(S<=2)return new le(ne,Se);Ue=Math.sqrt(S/2)}else{let Oe=!1;H>Number.EPSILON?it>Number.EPSILON&&(Oe=!0):H<-Number.EPSILON?it<-Number.EPSILON&&(Oe=!0):Math.sign(je)===Math.sign(ft)&&(Oe=!0),Oe?(ne=-je,Se=H,Ue=Math.sqrt(G)):(ne=H,Se=je,Ue=Math.sqrt(G/2))}return new le(ne/Ue,Se/Ue)}let Z=[];for(let oe=0,ye=O.length,xe=ye-1,ne=oe+1;oe<ye;oe++,xe++,ne++)xe===ye&&(xe=0),ne===ye&&(ne=0),Z[oe]=J(O[oe],O[xe],O[ne]);let re=[],de,Te=Z.concat();for(let oe=0,ye=N;oe<ye;oe++){let xe=I[oe];de=[];for(let ne=0,Se=xe.length,Ue=Se-1,H=ne+1;ne<Se;ne++,Ue++,H++)Ue===Se&&(Ue=0),H===Se&&(H=0),de[ne]=J(xe[ne],xe[Ue],xe[H]);re.push(de),Te=Te.concat(de)}let $e;if(m===0)$e=vs.triangulateShape(O,I);else{let oe=[],ye=[];for(let xe=0;xe<m;xe++){let ne=xe/m,Se=f*Math.cos(ne*Math.PI/2),Ue=p*Math.sin(ne*Math.PI/2)+v;for(let H=0,je=O.length;H<je;H++){let it=X(O[H],Z[H],Ue);Ye(it.x,it.y,-Se),ne===0&&oe.push(it)}for(let H=0,je=N;H<je;H++){let it=I[H];de=re[H];let ft=[];for(let G=0,Ut=it.length;G<Ut;G++){let Oe=X(it[G],de[G],Ue);Ye(Oe.x,Oe.y,-Se),ne===0&&ft.push(Oe)}ne===0&&ye.push(ft)}}$e=vs.triangulateShape(oe,ye)}let j=$e.length,ge=p+v;for(let oe=0;oe<V;oe++){let ye=d?X(y[oe],Te[oe],ge):y[oe];T?(_.copy(L.normals[0]).multiplyScalar(ye.x),A.copy(L.binormals[0]).multiplyScalar(ye.y),x.copy(w[0]).add(_).add(A),Ye(x.x,x.y,x.z)):Ye(ye.x,ye.y,0)}for(let oe=1;oe<=h;oe++)for(let ye=0;ye<V;ye++){let xe=d?X(y[ye],Te[ye],ge):y[ye];T?(_.copy(L.normals[oe]).multiplyScalar(xe.x),A.copy(L.binormals[oe]).multiplyScalar(xe.y),x.copy(w[oe]).add(_).add(A),Ye(x.x,x.y,x.z)):Ye(xe.x,xe.y,u/h*oe)}for(let oe=m-1;oe>=0;oe--){let ye=oe/m,xe=f*Math.cos(ye*Math.PI/2),ne=p*Math.sin(ye*Math.PI/2)+v;for(let Se=0,Ue=O.length;Se<Ue;Se++){let H=X(O[Se],Z[Se],ne);Ye(H.x,H.y,u+xe)}for(let Se=0,Ue=I.length;Se<Ue;Se++){let H=I[Se];de=re[Se];for(let je=0,it=H.length;je<it;je++){let ft=X(H[je],de[je],ne);T?Ye(ft.x,ft.y+w[h-1].y,w[h-1].x+xe):Ye(ft.x,ft.y,u+xe)}}}Ne(),qe();function Ne(){let oe=s.length/3;if(d){let ye=0,xe=V*ye;for(let ne=0;ne<j;ne++){let Se=$e[ne];St(Se[2]+xe,Se[1]+xe,Se[0]+xe)}ye=h+m*2,xe=V*ye;for(let ne=0;ne<j;ne++){let Se=$e[ne];St(Se[0]+xe,Se[1]+xe,Se[2]+xe)}}else{for(let ye=0;ye<j;ye++){let xe=$e[ye];St(xe[2],xe[1],xe[0])}for(let ye=0;ye<j;ye++){let xe=$e[ye];St(xe[0]+V*h,xe[1]+V*h,xe[2]+V*h)}}n.addGroup(oe,s.length/3-oe,0)}function qe(){let oe=s.length/3,ye=0;Me(O,ye),ye+=O.length;for(let xe=0,ne=I.length;xe<ne;xe++){let Se=I[xe];Me(Se,ye),ye+=Se.length}n.addGroup(oe,s.length/3-oe,1)}function Me(oe,ye){let xe=oe.length;for(;--xe>=0;){let ne=xe,Se=xe-1;Se<0&&(Se=oe.length-1);for(let Ue=0,H=h+m*2;Ue<H;Ue++){let je=V*Ue,it=V*(Ue+1),ft=ye+ne+je,G=ye+Se+je,Ut=ye+Se+it,Oe=ye+ne+it;Je(ft,G,Ut,Oe)}}}function Ye(oe,ye,xe){l.push(oe),l.push(ye),l.push(xe)}function St(oe,ye,xe){ut(oe),ut(ye),ut(xe);let ne=s.length/3,Se=M.generateTopUV(n,s,ne-3,ne-2,ne-1);ot(Se[0]),ot(Se[1]),ot(Se[2])}function Je(oe,ye,xe,ne){ut(oe),ut(ye),ut(ne),ut(ye),ut(xe),ut(ne);let Se=s.length/3,Ue=M.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);ot(Ue[0]),ot(Ue[1]),ot(Ue[3]),ot(Ue[1]),ot(Ue[2]),ot(Ue[3])}function ut(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function ot(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,e.options)}},qp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-p),new le(v,1-g)]:[new le(o,1-l),new le(h,1-u),new le(f,1-p),new le(m,1-g)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _i=class i extends kt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new z,d=new le,f=new z,p=new z,v=new z,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let M=0;M<=t;M++){let w=n+M*h*s,T=Math.sin(w),L=Math.cos(w);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*T,u.y=e[A].y,u.z=e[A].x*L,a.push(u.x,u.y,u.z),d.x=M/t,d.y=A/(e.length-1),o.push(d.x,d.y);let _=l[3*A+0]*T,x=l[3*A+1],E=l[3*A+0]*L;c.push(_,x,E)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){let T=w+M*e.length,L=T,A=T+e.length,_=T+e.length+1,x=T+1;r.push(L,A,x),r.push(_,x,A)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var En=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let M=g*d-a;for(let w=0;w<c;w++){let T=w*u-r;p.push(T,-M,0),v.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let w=M+c*g,T=M+c*(g+1),L=M+1+c*(g+1),A=M+1+c*g;f.push(w,T,A),f.push(T,L,A)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},va=class i extends kt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new z,p=new le;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let M=g+m,w=M,T=M+n+1,L=M+n+2,A=M+1;o.push(w,T,A),o.push(T,L,A)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gn=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,d=new z,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let M=[],w=g/n,T=a+w*o,L=e*Math.cos(T),A=Math.sqrt(e*e-L*L),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let x=0;x<=t;x++){let E=x/t,y=s+E*r;u.x=-A*Math.cos(y),u.y=L,u.z=A*Math.sin(y),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-w),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let w=h[g][M+1],T=h[g][M],L=h[g+1][M],A=h[g+1][M+1];(g!==0||a>0)&&f.push(w,T,A),(g!==n-1||l<Math.PI)&&f.push(T,L,A)}this.setIndex(f),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ei=class i extends kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new z,f=new z,p=new z;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let M=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,T=(s+1)*v+m;l.push(g,M,T),l.push(M,w,T)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ya=class i extends kt{constructor(e=new fa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new le,h=new z,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function v(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),M(),g()}function m(w){h=e.getPointAt(w/t,h);let T=a.normals[w],L=a.binormals[w];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,x=Math.sin(_),E=-Math.cos(_);l.x=E*T.x+x*L.x,l.y=E*T.y+x*L.y,l.z=E*T.z+x*L.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=t;w++)for(let T=1;T<=s;T++){let L=(s+1)*(w-1)+(T-1),A=(s+1)*w+(T-1),_=(s+1)*w+T,x=(s+1)*(w-1)+T;p.push(L,A,x),p.push(A,_,x)}}function M(){for(let w=0;w<=t;w++)for(let T=0;T<=s;T++)c.x=w/t,c.y=T/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ju(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var ii={clone:Cs,merge:cn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pr=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qt=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sl=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ma=class extends jn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new He(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Va,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=e,o=2*t-n;break;case fh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=e,l=2*n-t;break;case fh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,T=f*m-f*v;for(let L=0;L!==o;++L)r[L]=g*a[h+L]+M*a[c+L]+w*a[l+L]+T*a[u+L];return r}},ol=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ll=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cl=class extends ji{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*d+p*2,M=u[g],w=u[g+1],T=e*d+p*2,L=h[T],A=h[T+1],_=jp(n,t,M,L,s);r[p]=Yd(_,v,w,A,m)}return r}};function Yd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Yd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Lo(e.settings)&&(n.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case Fo:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Lo(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Lo(this.settings)&&(ju(this.settings.inTangents,e),ju(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[d+p]||v!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ju(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Xo;var Qi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=$r;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="color";var ul=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="number";var dl=class extends ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Nn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=$r;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zd=new pl,ml=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ba=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new At,Qu=new z,ed=new z,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qu),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Do=new z,No=new Ln,di=new z,Ea=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Do,No,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Do,No,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new z,td=new le,nd=new le,on=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,td,nd),t.subVectors(nd,td)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _h=class extends Ta{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Fi=class extends mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bs=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends Ta{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $s=-90,Js=1,gr=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on($s,Js,e,t);s.layers=this.layers,this.add(s);let r=new on($s,Js,e,t);r.layers=this.layers,this.add(r);let a=new on($s,Js,e,t);a.layers=this.layers,this.add(a);let o=new on($s,Js,e,t);o.layers=this.layers,this.add(o);let l=new on($s,Js,e,t);l.layers=this.layers,this.add(l);let c=new on($s,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Qp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qp(){this._document.hidden===!1&&this.reset()}var Wh="\\[\\]\\.:\\/",em=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",tm="[^"+Wh.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",Xh),im=/(WCOD+)?/.source.replace("WCOD",tm),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),am=new RegExp("^"+nm+im+sm+rm+"$"),om=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],yh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(em,"")}static parseTrackName(e){let t=am.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(n)||Uo.includes(t.objectIndex)||Uo.includes(s)||Uo.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=yh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var Mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function qh(i,e,t,n){let s=lm(n);switch(t){case Nh:return i*e;case Fh:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case Sl:return i*e*2/s.components*s.byteLength;case Uh:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case wl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Cl:case Il:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case ka:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case $l:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lm(i){switch(i){case An:case Ph:return{byteLength:1,components:1};case vr:case Ih:case Vt:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case ti:case _l:case wn:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ANISOTROPY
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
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
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform float backgroundBlurriness;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:_m,alphamap_pars_fragment:vm,alphatest_fragment:ym,alphatest_pars_fragment:Mm,aomap_fragment:Sm,aomap_pars_fragment:bm,batching_pars_vertex:Tm,batching_vertex:Em,begin_vertex:Am,beginnormal_vertex:wm,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Nm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:zm,common:Bm,defaultnormal_vertex:km,displacementmap_pars_vertex:Gm,displacementmap_vertex:Vm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Wm,colorspace_fragment:Xm,colorspace_pars_fragment:qm,envmap_fragment:Ym,envmap_common_pars_fragment:Zm,envmap_pars_fragment:$m,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:o0,envmap_vertex:Km,fog_vertex:jm,fog_pars_vertex:Qm,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:M0,map_fragment:S0,map_pars_fragment:b0,map_particle_fragment:T0,map_particle_pars_fragment:E0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:w0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:P0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:U0,normal_pars_vertex:F0,normal_vertex:O0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:H0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:eg,skinbase_vertex:tg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:ag,tonemapping_fragment:og,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:_g,cube_vert:vg,cube_frag:yg,depth_vert:Mg,depth_frag:Sg,distance_vert:bg,distance_frag:Tg,equirect_vert:Eg,equirect_frag:Ag,linedashed_vert:wg,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Ng,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:Og,meshphong_frag:zg,meshphysical_vert:Bg,meshphysical_frag:kg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Hg,points_frag:Wg,shadow_vert:Xg,shadow_frag:qg,sprite_vert:Yg,sprite_frag:Zg},Xa=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Oi});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===ws&&(t.minFilter=_n),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gr(1,10,null),this._boxMesh=new mt(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===zi||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,e,t){return new Xa(i,{minFilter:ws,generateMipmaps:e,type:Vt,colorSpace:Jr,depthBuffer:t})}function Mr(i,e,t){return new Dt({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Mn,blending:Oi,depthTest:!1,depthWrite:!1})}function $d(i){return Mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jd(i){return Mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $g=256,Kd=256,Jg=512,$h=class{constructor(e){this._cubeMapGenerator=new sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ec(6/r),16),$g),o=Math.min(2*a,Kd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rc(a,!1,!1),n.texture.minFilter=_n);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Kg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===zi||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ec(s),Kd),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Kg(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Si={basic:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:cn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:cn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new He(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:cn([De.points,De.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:cn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:cn([De.common,De.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:cn([De.sprite,De.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:cn([De.common,De.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:cn([De.lights,De.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Si.physical={uniforms:cn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var nc={r:0,b:0,g:0},jg=new At,_f=new at;_f.set(-1,0,0,0,1,0,0,0,1);function Qg(i,e,t,n,s,r){let a=new He(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function v(L){let A=L.isScene===!0?L.background:null;if(A&&A.isTexture){let _=A.mapping;(_===zi||_===ns||_===Na||_===Ua)&&L.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(L):A=e.get(A)}return A}function m(L){let A=L.background,_=f.get(L);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(L,_));let x=L.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==x){let E=A.image;if(!(E&&(A.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new $h(i)),_.renderTarget=p.fromTexture(A,x,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=x}return _.renderTarget.texture}function g(L){let A=!1,_=v(L);_===null?w(a,o):_&&_.isColor&&(w(_,1),A=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(L,A){let _=v(A);_&&_.isCubeTexture?(c===void 0&&(c=new mt(new nn(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Cs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_f),c.material.toneMapped=gt.getTransfer(_.colorSpace)!==Mt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new mt(new En(2,2),new Dt({name:"BackgroundMaterial",uniforms:Cs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=gt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function w(L,A){L.getRGB(nc,Hh(i)),t.buffers.color.setClear(nc.r,nc.g,nc.b,A,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(L,A=1){a.set(L),o=A,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,w(a,o)},render:g,addToRenderList:M,dispose:T}}function ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,U,C,N,O){let X=!1,V=u(I,N,C,U);r!==V&&(r=V,c(r.object)),X=f(I,N,C,O),X&&p(I,N,C,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,T(I,U,C,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,U,C,N){let O=N.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let V=I.isInstancedMesh===!0?I.id:0,J=X[V];J===void 0&&(J={},X[V]=J);let Z=J[C.id];Z===void 0&&(Z={},J[C.id]=Z);let re=Z[O];return re===void 0&&(re=d(l()),Z[O]=re),re}function d(I){let U=[],C=[],N=[];for(let O=0;O<t;O++)U[O]=0,C[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,U,C,N){let O=r.attributes,X=U.attributes,V=0,J=C.getAttributes();for(let Z in J)if(J[Z].location>=0){let de=O[Z],Te=X[Z];if(Te===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(Te=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(Te=I.instanceColor)),de===void 0||de.attribute!==Te||Te&&de.data!==Te.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function p(I,U,C,N){let O={},X=U.attributes,V=0,J=C.getAttributes();for(let Z in J)if(J[Z].location>=0){let de=X[Z];de===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(de=I.instanceColor));let Te={};Te.attribute=de,de&&de.data&&(Te.data=de.data),O[Z]=Te,V++}r.attributes=O,r.attributesNum=V,r.index=N}function v(){let I=r.newAttributes;for(let U=0,C=I.length;U<C;U++)I[U]=0}function m(I){g(I,0)}function g(I,U){let C=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;C[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),O[I]!==U&&(i.vertexAttribDivisor(I,U),O[I]=U)}function M(){let I=r.newAttributes,U=r.enabledAttributes;for(let C=0,N=U.length;C<N;C++)U[C]!==I[C]&&(i.disableVertexAttribArray(C),U[C]=0)}function w(I,U,C,N,O,X,V){V===!0?i.vertexAttribIPointer(I,U,C,O,X):i.vertexAttribPointer(I,U,C,N,O,X)}function T(I,U,C,N){v();let O=N.attributes,X=C.getAttributes(),V=U.defaultAttributeValues;for(let J in X){let Z=X[J];if(Z.location>=0){let re=O[J];if(re===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(re=I.instanceColor)),re!==void 0){let de=re.normalized,Te=re.itemSize,$e=e.get(re);if($e===void 0)continue;let j=$e.buffer,ge=$e.type,Ne=$e.bytesPerElement,qe=ge===i.INT||ge===i.UNSIGNED_INT||re.gpuType===_l;if(re.isInterleavedBufferAttribute){let Me=re.data,Ye=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,St=re.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Je=0;Je<Z.locationSize;Je++)g(Z.location+Je,Me.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Je=0;Je<Z.locationSize;Je++)m(Z.location+Je);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Je=0;Je<Z.locationSize;Je++)w(Z.location+Je,Te/Z.locationSize,ge,de,Ye*Ne,(St+Te/Z.locationSize*Je)*Ne,qe)}else{if(re.isInstancedBufferAttribute){for(let Me=0;Me<Z.locationSize;Me++)g(Z.location+Me,re.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Me=0;Me<Z.locationSize;Me++)m(Z.location+Me);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Me=0;Me<Z.locationSize;Me++)w(Z.location+Me,Te/Z.locationSize,ge,de,Te*Ne,Te/Z.locationSize*Me*Ne,qe)}}else if(V!==void 0){let de=V[J];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(Z.location,de);break;case 3:i.vertexAttrib3fv(Z.location,de);break;case 4:i.vertexAttrib4fv(Z.location,de);break;default:i.vertexAttrib1fv(Z.location,de)}}}}M()}function L(){E();for(let I in n){let U=n[I];for(let C in U){let N=U[C];for(let O in N){let X=N[O];for(let V in X)h(X[V].object),delete X[V];delete N[O]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let C in U){let N=U[C];for(let O in N){let X=N[O];for(let V in X)h(X[V].object),delete X[V];delete N[O]}}delete n[I.id]}function _(I){for(let U in n){let C=n[U];for(let N in C){let O=C[N];if(O[I.id]===void 0)continue;let X=O[I.id];for(let V in X)h(X[V].object),delete X[V];delete O[I.id]}}}function x(I){for(let U in n){let C=n[U],N=I.isInstancedMesh===!0?I.id:0,O=C[N];if(O!==void 0){for(let X in O){let V=O[X];for(let J in V)h(V[J].object),delete V[J];delete O[X]}delete C[N],Object.keys(C).length===0&&delete n[U]}}}function E(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function tx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ni&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==An&&_!==wn&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:T,maxSamples:L,samples:A}}function ix(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,w=M*4,T=g.clippingState||null;l.value=T,T=h(p,d,w,f);for(let L=0;L!==w;++L)T[L]=t[L];g.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,T=f;w!==v;++w,T+=4)a.copy(u[w]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var jd=256,sx=3,rx=20,vf=256,yf=16,ax=3,ox=new z,lx=new He,ac=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ox}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(lx));let m=new gr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jd,ec(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===ns?this._setSize(e.image.length===0?jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-sx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cx(),this._integrationMaterial=hx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ax)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ux());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function cx(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vf}u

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
	`)}function hx(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yf}},`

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
	`)}function ux(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rx}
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
	`)}function dx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Na||f===Ua)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Xa(p.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Na||f===Ua,v=f===zi||f===ns;if(p||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ac(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new ac(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Na?d.mapping=zi:f===Ua&&(d.mapping=ns),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=v!==null?v.count:m.count-1,w=m.count>=65535?or:ar,T=new w(Math.ceil(M/3)*6,1),L=T.array;if(v!==null){let _=v.array;g=v.version;for(let x=0,E=0;x<M;x+=3){let y=_[x+0],I=_[x+1],U=_[x+2];L[E++]=y,L[E++]=I,L[E++]=I,L[E++]=U,L[E++]=U,L[E++]=y}}else{g=m.version;for(let _=0,x=0;_<M;_+=3){let E=_+0,y=_+1,I=_+2;L[x++]=E,L[x++]=y,L[x++]=y,L[x++]=I,L[x++]=I,L[x++]=E}}T.version=g;let A=r.get(p);A&&e.remove(A),r.set(p,T)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function mx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xx(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let T=o.attributes.position.count*w,L=1;T>e.maxTextureSize&&(L=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let A=new Float32Array(T*L*4*u),_=new ea(A,T,L,u);_.type=wn,_.needsUpdate=!0;let x=w*4;for(let y=0;y<u;y++){let I=m[y],U=g[y],C=M[y],N=T*L*4*y;for(let O=0;O<I.count;O++){let X=O*x;f===!0&&(s.fromBufferAttribute(I,O),A[N+X+0]=s.x,A[N+X+1]=s.y,A[N+X+2]=s.z,A[N+X+3]=0),p===!0&&(s.fromBufferAttribute(U,O),A[N+X+4]=s.x,A[N+X+5]=s.y,A[N+X+6]=s.z,A[N+X+7]=0),v===!0&&(s.fromBufferAttribute(C,O),A[N+X+8]=s.x,A[N+X+9]=s.y,A[N+X+10]=s.z,A[N+X+11]=C.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new le(T,L)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _x(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var vx={[Ra]:"LINEAR_TONE_MAPPING",[Ca]:"REINHARD_TONE_MAPPING",[Pa]:"CINEON_TONE_MAPPING",[As]:"ACES_FILMIC_TONE_MAPPING",[La]:"AGX_TONE_MAPPING",[Da]:"NEUTRAL_TONE_MAPPING",[Ia]:"CUSTOM_TONE_MAPPING"};function yx(i,e,t,n,s,r){let a=new Bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new kt;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(h,u),f=new bs(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,M=null,w=[],T=!1,L=performance.now();this.setSize=function(A,_){a.setSize(A,_),o!==null&&o.setSize(A,_),l!==null&&l.setSize(A,_);for(let x=0;x<w.length;x++){let E=w[x];E.setSize&&E.setSize(A,_)}},this.setEffects=function(A){w=A,T=w.length>0&&w[0].isRenderPass===!0;let _=a.width,x=a.height;w.length>0&&o===null&&(o=new Bt(_,x,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(_,x,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(y=>y.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ui(_,x),r===!0&&(c.format=yi,c.type=Rs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let y=0;y<w.length;y++){let I=w[y];I.setSize&&I.setSize(_,x),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,_){if(m||A.toneMapping===vi&&w.length===0)return!1;if(M=_,_!==null){let x=_.width,E=_.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return T===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=vi,!0},this.hasRenderPass=function(){return T},this.end=function(A){A.toneMapping=g,m=!0;let _=performance.now(),x=(_-L)/1e3;L=_;let E=a,y=o;for(let I=0;I<w.length;I++){let U=w[I];U.enabled!==!1&&(U.render(A,y,E,x),U.needsSwap!==!1&&(E=y,y=y===o?l:o))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,u.defines={},gt.getTransfer(p)===Mt&&(u.defines.SRGB_TRANSFER="");let I=vx[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,A.setRenderTarget(M),A.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Mf=new vn,Sf=new Ui(1,1),bf=new la(1),Tf=new ea,Ef=new $o,Af=new oa,Qd=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;sf.set(n),i.uniformMatrix2fv(this.addr,!1,sf),Kt(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;nf.set(n),i.uniformMatrix3fv(this.addr,!1,nf),Kt(t,n)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;tf.set(n),i.uniformMatrix4fv(this.addr,!1,tf),Kt(t,n)}}function Rx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Bh,i.needsUpdate=!0),i}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(Sf):r=Mf,t.setTexture2D(e||r,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ef,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(bf):r=Af,t.setTextureCube(e||r,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tf,s)}function kx(i){switch(i){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return Tx;case 35674:return Ex;case 35675:return Ax;case 35676:return wx;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Bx}}function Gx(i,e){i.uniform1fv(this.addr,e)}function Vx(i,e){let t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hx(i,e){let t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){let t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xx(i,e){let t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qx(i,e){let t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yx(i,e){let t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zx(i,e){i.uniform1iv(this.addr,e)}function $x(i,e){i.uniform2iv(this.addr,e)}function Jx(i,e){i.uniform3iv(this.addr,e)}function Kx(i,e){i.uniform4iv(this.addr,e)}function jx(i,e){i.uniform1uiv(this.addr,e)}function Qx(i,e){i.uniform2uiv(this.addr,e)}function e_(i,e){i.uniform3uiv(this.addr,e)}function t_(i,e){i.uniform4uiv(this.addr,e)}function n_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(Sf):a=Mf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ef,r[a])}function s_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(bf):a=Af;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function r_(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tf,r[a])}function a_(i){switch(i){case 5126:return Gx;case 35664:return Vx;case 35665:return Hx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return $x;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Qx;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=a_(t.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function rf(i,e){i.seq.push(e),i.map[e.id]=e}function o_(i,e,t){let n=i.name,s=n.length;for(Yh.lastIndex=0;;){let r=Yh.exec(n),a=Yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rf(t,c===void 0?new Jh(o,i,e):new Kh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new jh(o),rf(t,u)),t=u}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);o_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function af(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var of=new at;function u_(i){gt._getMatrix(of,gt.workingColorSpace,i);let e=`mat3( ${of.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Kr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(e),o)}else return r}function d_(i,e){let t=u_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f_={[Ra]:"Linear",[Ca]:"Reinhard",[Pa]:"Cineon",[As]:"ACESFilmic",[La]:"AgX",[Da]:"Neutral",[Ia]:"Custom"};function p_(i,e){let t=f_[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new z;function m_(){gt.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function x_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function __(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wa(i){return i!==""}function cf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(v_,y_)}function y_(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qh(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(i){return i.replace(M_,S_)}function S_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var b_={[Ts]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function T_(i){return b_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[ns]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w_={[wh]:"ENVMAP_BLENDING_MULTIPLY",[Td]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function R_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=T_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(t),u=R_(t),d=g_(t),f=x_(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(v=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?dt.tonemapping_pars_fragment:"",t.toneMapping!==vi?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Qh(a),a=cf(a,t),a=hf(a,t),o=Qh(o),o=cf(o,t),o=hf(o,t),a=uf(a),o=uf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+v+a,w=g+m+o,T=af(s,s.VERTEX_SHADER,M),L=af(s,s.FRAGMENT_SHADER,w);s.attachShader(p,T),s.attachShader(p,L),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(y){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(T)||"",C=s.getShaderInfoLog(L)||"",N=I.trim(),O=U.trim(),X=C.trim(),V=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,L);else{let Z=lf(s,T,"vertex"),re=lf(s,L,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+N+`
`+Z+`
`+re)}else N!==""?nt("WebGLProgram: Program Info Log:",N):(O===""||X==="")&&(J=!1);J&&(y.diagnostics={runnable:V,programLog:N,vertexShader:{log:O,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(T),s.deleteShader(L),_=new yr(s,p),x=__(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,l_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=L,this}var P_=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tu(e),t.set(e,n)),n}},tu=class{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}};function I_(i){return i===is||i===ka||i===Ga}function L_(i,e,t,n,s,r){let a=new ta,o=new eu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,x,E,y,I,U){let C=y.fog,N=I.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?y.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||O,X),J=d[_.type],Z=n.precision;_.precision!==null&&(Z=n.getMaxPrecision(_.precision),Z!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let re=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=re!==void 0?re.length:0,Te=0;N.morphAttributes.position!==void 0&&(Te=1),N.morphAttributes.normal!==void 0&&(Te=2),N.morphAttributes.color!==void 0&&(Te=3);let $e,j,ge,Ne;if(J){let Pe=Si[J];$e=Pe.vertexShader,j=Pe.fragmentShader}else{$e=_.vertexShader,j=_.fragmentShader;let Pe=o.getVertexShaderStage(_),st=o.getFragmentShaderStage(_);o.update(_,Pe,st),ge=Pe.id,Ne=st.id}let qe=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ye=I.isInstancedMesh===!0,St=I.isBatchedMesh===!0,Je=!!_.map,ut=!!_.matcap,ot=!!V,oe=ot&&V.isPMREMTexture===!0,ye=!!_.aoMap,xe=!!_.lightMap,ne=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,Ue=!!_.displacementMap,H=!!_.emissiveMap,je=!!_.metalnessMap,it=!!_.roughnessMap,ft=_.anisotropy>0,G=_.clearcoat>0,Ut=_.diffuseRoughness>0,Oe=_.dispersion>0,xt=_.retroreflectivity>0,me=_.iridescence>0,vt=_.sheen>0,Ze=_.transmission>0,Ge=ft&&!!_.anisotropyMap,P=G&&!!_.clearcoatMap,S=G&&!!_.clearcoatNormalMap,W=G&&!!_.clearcoatRoughnessMap,ce=Ut&&!!_.diffuseRoughnessMap,ae=me&&!!_.iridescenceMap,ve=me&&!!_.iridescenceThicknessMap,Ce=vt&&!!_.sheenColorMap,ie=vt&&!!_.sheenRoughnessMap,se=!!_.specularMap,be=!!_.specularColorMap,_e=!!_.specularIntensityMap,F=Ze&&!!_.transmissionMap,Q=Ze&&!!_.thicknessMap,ue=!!_.gradientMap,fe=!!_.alphaMap,Ee=_.alphaTest>0,Ae=!!_.alphaHash,Ve=!!_.extensions,he=vi;_.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(he=i.toneMapping);let rt=oe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ke={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:$e,fragmentShader:j,defines:_.defines,customVertexShaderID:ge,customFragmentShaderID:Ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:St,batchingColor:St&&I._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&I.instanceColor!==null,instancingMorph:Ye&&I.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Je,matcap:ut,envMap:ot,envMapMode:ot&&V.mapping,envMapPMREM:oe,envMapMaxLod:oe?rt.length-1:null,envMapSize:oe?rt[0].width:null,aoMap:ye,lightMap:xe,bumpMap:ne,normalMap:Se,displacementMap:Ue,emissiveMap:H,normalMapObjectSpace:Se&&_.normalMapType===Rd,normalMapTangentSpace:Se&&_.normalMapType===Va,packedNormalMap:Se&&_.normalMapType===Va&&I_(_.normalMap.format),metalnessMap:je,roughnessMap:it,anisotropy:ft,anisotropyMap:Ge,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Ut,diffuseRoughnessMap:ce,dispersion:Oe,retroreflection:xt,iridescence:me,iridescenceMap:ae,iridescenceThicknessMap:ve,sheen:vt,sheenColorMap:Ce,sheenRoughnessMap:ie,specularMap:se,specularColorMap:be,specularIntensityMap:_e,transmission:Ze,transmissionMap:F,thicknessMap:Q,gradientMap:ue,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ee,alphaHash:Ae,combine:_.combine,mapUv:Je&&f(_.map.channel),aoMapUv:ye&&f(_.aoMap.channel),lightMapUv:xe&&f(_.lightMap.channel),bumpMapUv:ne&&f(_.bumpMap.channel),normalMapUv:Se&&f(_.normalMap.channel),displacementMapUv:Ue&&f(_.displacementMap.channel),emissiveMapUv:H&&f(_.emissiveMap.channel),metalnessMapUv:je&&f(_.metalnessMap.channel),roughnessMapUv:it&&f(_.roughnessMap.channel),anisotropyMapUv:Ge&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(_.sheenRoughnessMap.channel),specularMapUv:se&&f(_.specularMap.channel),specularColorMapUv:be&&f(_.specularColorMap.channel),specularIntensityMapUv:_e&&f(_.specularIntensityMap.channel),transmissionMapUv:F&&f(_.transmissionMap.channel),thicknessMapUv:Q&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Se||ft),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Je||fe),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Te,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Je&&_.map.isVideoTexture===!0&&gt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:H&&_.emissiveMap.isVideoTexture===!0&&gt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qt,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function v(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)x.push(E),x.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(m(x,_),g(x,_)),x.push(_.customProgramCacheKey),x.join()}function m(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function g(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let x=d[_.type],E;if(x){let y=Si[x];E=ii.clone(y.uniforms)}else E=_.uniforms;return E}function w(_,x){let E=h.get(x);return E!==void 0?++E.usedTimes:(E=new C_(i,x,_,s),c.push(E),h.set(x,E)),E}function T(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function L(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:w,releaseProgram:T,releaseShaderCache:L,programs:c,dispose:A}}function D_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function N_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ff(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,f,p,v,m,g,M){M.reversedDepth===!0&&(m=-m);let w=o(d,f,p,v,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,v,m,g){let M=o(d,f,p,v,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||N_),n.length>1&&n.sort(f||ff),s.length>1&&s.sort(f||ff)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function U_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new pf,i.set(n,[a])):s>=r.length?(a=new pf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function F_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new He};break;case"SpotLight":t={position:new z,direction:new z,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var z_=0;function B_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function k_(i){let e=new F_,t=O_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new At,a=new At;function o(c){let h=0,u=0,d=0,f=0,p=0,v=0,m=0,g=0,M=0,w=0,T=0,L=0,A=0,_=0,x=0,E=0;c.sort(B_);for(let I=0,U=c.length;I<U;I++){let C=c[I],N=C.color,O=C.intensity,X=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===is?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*O,u+=N.g*O,d+=N.b*O;else if(C.isSunLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,re=t.get(C);re.shadowIntensity=Z.intensity,re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=re,n.sunShadowMap[p]=V;let de=Z.getViewportCount();for(let Te=0;Te<de;Te++)n.sunShadowMatrix[v+Te]=Z.getMatrix(Te),n.sunShadowCascade[v+Te]=Z._cascadeData[Te];v+=de,p++}n.sun[f]=J,f++}else if(C.isDirectionalLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,re=t.get(C);re.shadowIntensity=Z.intensity,re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,n.directionalShadow[m]=re,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=C.shadow.matrix,L++}n.directional[m]=J,m++}else if(C.isSpotLight){let J=e.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(N).multiplyScalar(O),J.distance=X,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[M]=J;let Z=C.shadow;if(C.map&&(n.spotLightMap[x]=C.map,x++,Z.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[M]=Z.matrix,C.castShadow){let re=t.get(C);re.shadowIntensity=Z.intensity,re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,n.spotShadow[M]=re,n.spotShadowMap[M]=V,_++}M++}else if(C.isRectAreaLight){let J=e.get(C);J.color.copy(N).multiplyScalar(O),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=J,w++}else if(C.isPointLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){let Z=C.shadow,re=t.get(C);re.shadowIntensity=Z.intensity,re.shadowBias=Z.bias,re.shadowNormalBias=Z.normalBias,re.shadowRadius=Z.radius,re.shadowMapSize=Z.mapSize,re.shadowCameraNear=Z.camera.near,re.shadowCameraFar=Z.camera.far,n.pointShadow[g]=re,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=C.shadow.matrix,A++}n.point[g]=J,g++}else if(C.isHemisphereLight){let J=e.get(C);J.skyColor.copy(C.color).multiplyScalar(O),J.groundColor.copy(C.groundColor).multiplyScalar(O),n.hemi[T]=J,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let y=n.hash;(y.sunLength!==f||y.directionalLength!==m||y.pointLength!==g||y.spotLength!==M||y.rectAreaLength!==w||y.hemiLength!==T||y.numSunShadows!==p||y.numDirectionalShadows!==L||y.numPointShadows!==A||y.numSpotShadows!==_||y.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-E,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=E,y.sunLength=f,y.directionalLength=m,y.pointLength=g,y.spotLength=M,y.rectAreaLength=w,y.hemiLength=T,y.numSunShadows=p,y.numDirectionalShadows=L,y.numPointShadows=A,y.numSpotShadows=_,y.numSpotMaps=x,n.version=z_++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){let T=c[M];if(T.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(g),u++}else if(T.isDirectionalLight){let L=n.directional[d];L.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),d++}else if(T.isSpotLight){let L=n.spot[p];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let L=n.rectArea[v];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let L=n.point[f];L.position.setFromMatrixPosition(T.matrixWorld),L.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let L=n.hemi[m];L.direction.setFromMatrixPosition(T.matrixWorld),L.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function mf(i){let e=new k_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function G_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mf(i),e.set(s,[o])):r>=a.length?(o=new mf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,W_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],X_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],gf=new At,Ha=new z,Zh=new z;function q_(i,e,t){let n=new Ji,s=new le,r=new le,a=new wt,o=new sl,l=new rl,c={},h=t.maxTextureSize,u={[ts]:Mn,[Mn]:ts,[qt]:qt},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:V_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new kt;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(A,_,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===rd&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let E=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Oi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let C=g!==this.type;C&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=A.length;N<O;N++){let X=A[N],V=X.shadow;if(V===void 0){nt("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||C===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===xr){if(X.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Bt(s.x,s.y,{format:is,type:Vt,minFilter:_n,magFilter:_n,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new Ui(s.x,s.y,wn),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=mi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=zt,V.map.depthTexture.magFilter=zt}else X.isPointLight?(V.map=new Xa(s.x),V.map.depthTexture=new la(s.x,ti)):(V.map=new Bt(s.x,s.y),V.map.depthTexture=new Ui(s.x,s.y,ti)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=mi,this.type===Ts?(V.map.depthTexture.compareFunction=Z?zh:Oh,V.map.depthTexture.minFilter=_n,V.map.depthTexture.magFilter=_n):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=zt,V.map.depthTexture.magFilter=zt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let re=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,x);let de=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:x.layers;for(let Te=0;Te<re;Te++){let $e=V.getCamera(Te);if(X.isPointLight){let j=V.camera,ge=V.matrix,Ne=X.distance||j.far;Ne!==j.far&&(j.far=Ne,j.updateProjectionMatrix()),Ha.setFromMatrixPosition(X.matrixWorld),j.position.copy(Ha),Zh.copy(j.position),Zh.add(W_[Te]),j.up.copy(X_[Te]),j.lookAt(Zh),j.updateMatrixWorld(),ge.makeTranslation(-Ha.x,-Ha.y,-Ha.z),gf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(gf,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(Te);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}n=V.getFrustum(Te),T(_,x,$e,X,de,this.type)}V.isPointLightShadow!==!0&&this.type===xr&&M(V,x),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(E,y,I)};function M(A,_){let x=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Bt(s.x,s.y,{format:is,type:Vt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,x,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,x,f,v,null)}function w(A,_,x,E){let y=null,I=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=y.uuid,C=_.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let O=N[C];O===void 0&&(O=y.clone(),N[C]=O,_.addEventListener("dispose",L)),y=O}if(y.visible=_.visible,y.wireframe=_.wireframe,E===xr?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:u[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,x.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=i.properties.get(y);U.light=x}return y}function T(A,_,x,E,y,I){if(A.visible===!1)return;if(A.layers.test(y)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===xr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let N=e.update(A),O=A.material;if(Array.isArray(O)){let X=N.groups;for(let V=0,J=X.length;V<J;V++){let Z=X[V],re=O[Z.materialIndex];if(re&&re.visible){let de=w(A,re,E,I);A.onBeforeShadow(i,A,_,x,N,de,Z),i.renderBufferDirect(x,null,N,de,A,Z),A.onAfterShadow(i,A,_,x,N,de,Z)}}}else if(O.visible){let X=w(A,O,E,I);A.onBeforeShadow(i,A,_,x,N,X,null),i.renderBufferDirect(x,null,N,X,A,null),A.onAfterShadow(i,A,_,x,N,X,null)}}let C=A.children;for(let N=0,O=C.length;N<O;N++)T(C[N],_,x,E,y,I)}function L(A){A.target.removeEventListener("dispose",L);for(let x in c){let E=c[x],y=A.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}function Y_(i,e){function t(){let F=!1,Q=new wt,ue=null,fe=new wt(0,0,0,0);return{setMask:function(Ee){ue!==Ee&&!F&&(i.colorMask(Ee,Ee,Ee,Ee),ue=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,Ae,Ve,he,rt){rt===!0&&(Ee*=he,Ae*=he,Ve*=he),Q.set(Ee,Ae,Ve,he),fe.equals(Q)===!1&&(i.clearColor(Ee,Ae,Ve,he),fe.copy(Q))},reset:function(){F=!1,ue=null,fe.set(-1,0,0,0)}}}function n(){let F=!1,Q=!1,ue=null,fe=null,Ee=null;return{setReversed:function(Ae){if(Q!==Ae){let Ve=e.get("EXT_clip_control");Ae?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Q=Ae;let he=Ee;Ee=null,this.setClear(he)}},getReversed:function(){return Q},setTest:function(Ae){Ae?Me(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(Ae){ue!==Ae&&!F&&(i.depthMask(Ae),ue=Ae)},setFunc:function(Ae){if(Q&&(Ae=zd[Ae]),fe!==Ae){switch(Ae){case zo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case ko:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Ae}},setLocked:function(Ae){F=Ae},setClear:function(Ae){Ee!==Ae&&(Ee=Ae,Q&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){F=!1,ue=null,fe=null,Ee=null,Q=!1}}}function s(){let F=!1,Q=null,ue=null,fe=null,Ee=null,Ae=null,Ve=null,he=null,rt=null;return{setTest:function(ke){F||(ke?Me(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(ke){Q!==ke&&!F&&(i.stencilMask(ke),Q=ke)},setFunc:function(ke,Pe,st){(ue!==ke||fe!==Pe||Ee!==st)&&(i.stencilFunc(ke,Pe,st),ue=ke,fe=Pe,Ee=st)},setOp:function(ke,Pe,st){(Ae!==ke||Ve!==Pe||he!==st)&&(i.stencilOp(ke,Pe,st),Ae=ke,Ve=Pe,he=st)},setLocked:function(ke){F=ke},setClear:function(ke){rt!==ke&&(i.clearStencil(ke),rt=ke)},reset:function(){F=!1,Q=null,ue=null,fe=null,Ee=null,Ae=null,Ve=null,he=null,rt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,w=null,T=null,L=null,A=null,_=null,x=new He(0,0,0),E=0,y=!1,I=null,U=null,C=null,N=null,O=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=J>=1):Z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=J>=2);let re=null,de={},Te=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),j=new wt().fromArray(Te),ge=new wt().fromArray($e);function Ne(F,Q,ue,fe){let Ee=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(F,Ae),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ue;Ve++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Q+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ae}let qe={};qe[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(js),Se(!1),Ue(Sh),Me(i.CULL_FACE),xe(Oi);function Me(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ye(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function St(F,Q){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Q&&d[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),d[i.DRAW_FRAMEBUFFER]=Q,d[i.READ_FRAMEBUFFER]=Q,!0):d[F]===Q?!1:(i.bindFramebuffer(F,Q),d[F]=Q,!0)}function Je(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function ut(F,Q){let ue=p,fe=!1;if(F){ue=f.get(Q),ue===void 0&&(ue=[],f.set(Q,ue));let Ee=F.textures;if(ue.length!==Ee.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ve=Ee.length;Ae<Ve;Ae++)ue[Ae]=i.COLOR_ATTACHMENT0+Ae;ue.length=Ee.length,fe=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ue)}function ot(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let oe={[Es]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};oe[cd]=i.MIN,oe[hd]=i.MAX;let ye={[ud]:i.ZERO,[dd]:i.ONE,[fd]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[Ah]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[Sd]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(F,Q,ue,fe,Ee,Ae,Ve,he,rt,ke){if(F===Oi){m===!0&&(Ye(i.BLEND),m=!1);return}if(m===!1&&(Me(i.BLEND),m=!0),F!==ad){if(F!==g||ke!==y){if((M!==Es||L!==Es)&&(i.blendEquation(i.FUNC_ADD),M=Es,L=Es),ke)switch(F){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",F);break}else switch(F){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",F);break}w=null,T=null,A=null,_=null,x.set(0,0,0),E=0,g=F,y=ke}return}Ee=Ee||Q,Ae=Ae||ue,Ve=Ve||fe,(Q!==M||Ee!==L)&&(i.blendEquationSeparate(oe[Q],oe[Ee]),M=Q,L=Ee),(ue!==w||fe!==T||Ae!==A||Ve!==_)&&(i.blendFuncSeparate(ye[ue],ye[fe],ye[Ae],ye[Ve]),w=ue,T=fe,A=Ae,_=Ve),(he.equals(x)===!1||rt!==E)&&(i.blendColor(he.r,he.g,he.b,rt),x.copy(he),E=rt),g=F,y=!1}function ne(F,Q){F.side===qt?Ye(i.CULL_FACE):Me(i.CULL_FACE);let ue=F.side===Mn;Q&&(ue=!ue),Se(ue),F.blending===_r&&F.transparent===!1?xe(Oi):xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let fe=F.stencilWrite;o.setTest(fe),fe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),je(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Ue(F){F!==id?(Me(i.CULL_FACE),F!==U&&(F===Sh?i.cullFace(i.BACK):F===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),U=F}function H(F){F!==C&&(V&&i.lineWidth(F),C=F)}function je(F,Q,ue){F?(Me(i.POLYGON_OFFSET_FILL),(N!==Q||O!==ue)&&(N=Q,O=ue,a.getReversed()&&(Q=-Q,ue=-ue),i.polygonOffset(Q,ue))):Ye(i.POLYGON_OFFSET_FILL)}function it(F){F?Me(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function ft(F){F===void 0&&(F=i.TEXTURE0+X-1),re!==F&&(i.activeTexture(F),re=F)}function G(F,Q,ue){ue===void 0&&(re===null?ue=i.TEXTURE0+X-1:ue=re);let fe=de[ue];fe===void 0&&(fe={type:void 0,texture:void 0},de[ue]=fe),(fe.type!==F||fe.texture!==Q)&&(re!==ue&&(i.activeTexture(ue),re=ue),i.bindTexture(F,Q||qe[F]),fe.type=F,fe.texture=Q)}function Ut(){let F=de[re];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function me(){try{i.texSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function vt(){try{i.texSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function S(){try{i.texStorage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ce(){try{i.texImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ae(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ve(F,Q){u[F]!==Q&&(i.pixelStorei(F,Q),u[F]=Q)}function Ce(F){j.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function ie(F){ge.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ge.copy(F))}function se(F,Q){let ue=c.get(Q);ue===void 0&&(ue=new WeakMap,c.set(Q,ue));let fe=ue.get(F);fe===void 0&&(fe=i.getUniformBlockIndex(Q,F.name),i.uniformBlockBinding(Q,fe,fe),ue.set(F,fe))}function be(F,Q,ue){let Ee=c.get(Q).get(F);l[Ee]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,ue),l[Ee]=ue)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,de={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,w=null,T=null,L=null,A=null,_=null,x=new He(0,0,0),E=0,y=!1,I=null,U=null,C=null,N=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ye,bindFramebuffer:St,getBoundFramebuffer:Je,drawBuffers:ut,useProgram:ot,setBlending:xe,setMaterial:ne,setFlipSided:Se,setCullFace:Ue,setLineWidth:H,setPolygonOffset:je,setScissorTest:it,activeTexture:ft,bindTexture:G,unbindTexture:Ut,compressedTexImage2D:Oe,compressedTexImage3D:xt,texImage2D:W,texImage3D:ce,pixelStorei:ve,getParameter:ae,updateUBOMapping:se,uniformBlockBinding:be,texStorage2D:P,texStorage3D:S,texSubImage2D:me,texSubImage3D:vt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Ge,scissor:Ce,viewport:ie,reset:_e}}function Z_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return m?new OffscreenCanvas(P,S):jr("canvas")}function M(P,S,W){let ce=1,ae=Ge(P);if((ae.width>W||ae.height>W)&&(ce=W/Math.max(ae.width,ae.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ve=Math.floor(ce*ae.width),Ce=Math.floor(ce*ae.height);d===void 0&&(d=g(ve,Ce));let ie=S?g(ve,Ce):d;return ie.width=ve,ie.height=Ce,ie.getContext("2d").drawImage(P,0,0,ve,Ce),nt("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ve+"x"+Ce+")."),ie}else return"data"in P&&nt("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function w(P){return P.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function T(P){i.generateMipmap(P)}function L(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,S,W,ce,ae,ve=!1){if(P!==null){if(i[P]!==void 0)return i[P];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ce;ce&&(Ce=e.get("EXT_texture_norm16"),Ce||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=S;if(S===i.RED&&(W===i.FLOAT&&(ie=i.R32F),W===i.HALF_FLOAT&&(ie=i.R16F),W===i.UNSIGNED_BYTE&&(ie=i.R8),W===i.UNSIGNED_SHORT&&Ce&&(ie=Ce.R16_EXT),W===i.SHORT&&Ce&&(ie=Ce.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ie=i.R8UI),W===i.UNSIGNED_SHORT&&(ie=i.R16UI),W===i.UNSIGNED_INT&&(ie=i.R32UI),W===i.BYTE&&(ie=i.R8I),W===i.SHORT&&(ie=i.R16I),W===i.INT&&(ie=i.R32I)),S===i.RG&&(W===i.FLOAT&&(ie=i.RG32F),W===i.HALF_FLOAT&&(ie=i.RG16F),W===i.UNSIGNED_BYTE&&(ie=i.RG8),W===i.UNSIGNED_SHORT&&Ce&&(ie=Ce.RG16_EXT),W===i.SHORT&&Ce&&(ie=Ce.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ie=i.RG8UI),W===i.UNSIGNED_SHORT&&(ie=i.RG16UI),W===i.UNSIGNED_INT&&(ie=i.RG32UI),W===i.BYTE&&(ie=i.RG8I),W===i.SHORT&&(ie=i.RG16I),W===i.INT&&(ie=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),W===i.UNSIGNED_INT&&(ie=i.RGB32UI),W===i.BYTE&&(ie=i.RGB8I),W===i.SHORT&&(ie=i.RGB16I),W===i.INT&&(ie=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),W===i.UNSIGNED_INT&&(ie=i.RGBA32UI),W===i.BYTE&&(ie=i.RGBA8I),W===i.SHORT&&(ie=i.RGBA16I),W===i.INT&&(ie=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&Ce&&(ie=Ce.RGB16_EXT),W===i.SHORT&&Ce&&(ie=Ce.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),S===i.RGBA){let se=ve?Kr:gt.getTransfer(ae);W===i.FLOAT&&(ie=i.RGBA32F),W===i.HALF_FLOAT&&(ie=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ie=se===Mt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Ce&&(ie=Ce.RGBA16_EXT),W===i.SHORT&&Ce&&(ie=Ce.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(P,S){let W;return P?S===null||S===ti||S===Rs?W=i.DEPTH24_STENCIL8:S===wn?W=i.DEPTH32F_STENCIL8:S===vr&&(W=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ti||S===Rs?W=i.DEPTH_COMPONENT24:S===wn?W=i.DEPTH_COMPONENT32F:S===vr&&(W=i.DEPTH_COMPONENT16),W}function x(P,S){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==zt&&P.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){let S=new WeakRef(P);n.get(P).__ref=S,p.add(S),v.register(P,S,S)}function y(P){let S=n.get(P).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function I(P){C(P.target)}function U(P){N(P.target)}function C(P){P.removeEventListener("dispose",I),y(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",U),y(P),J(P)}function O(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):C(S))}p.clear(),u.clear()}function X(P){let S=n.get(P);if(S.__webglInit===void 0)return;let W=P.source,ce=f.get(W);if(ce){let ae=ce[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&V(P),Object.keys(ce).length===0&&f.delete(W)}n.remove(P)}function V(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let W=P.source,ce=f.get(W);delete ce[S.__cacheKey],a.memory.textures--}function J(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&C(W),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(S.__webglFramebuffer[ae]))for(let ve=0;ve<S.__webglFramebuffer[ae].length;ve++)i.deleteFramebuffer(S.__webglFramebuffer[ae][ve]);else i.deleteFramebuffer(S.__webglFramebuffer[ae]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ae])}else{if(Array.isArray(S.__webglFramebuffer))for(let ae=0;ae<S.__webglFramebuffer.length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[ae]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ae=0;ae<S.__webglColorRenderbuffer.length;ae++)S.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ae]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ce=P.textures;for(let ae=0,ve=ce.length;ae<ve;ae++){let Ce=n.get(ce[ae]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(ce[ae])}n.remove(P)}let Z=0;function re(){Z=0}function de(){return Z}function Te(P){Z=P}function $e(){let P=Z;return P>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,P}function j(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function ge(P,S){let W=n.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ce=P.image;if(ce===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(W,P,S);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function Ne(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){xe(W,P,S);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function qe(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){xe(W,P,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function Me(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){ne(W,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let Ye={[Qs]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[er]:i.MIRRORED_REPEAT},St={[zt]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[Ch]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ad]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},Je={[Pd]:i.NEVER,[Bh]:i.ALWAYS,[Id]:i.LESS,[Oh]:i.LEQUAL,[Ld]:i.EQUAL,[zh]:i.GEQUAL,[Dd]:i.GREATER,[Nd]:i.NOTEQUAL};function ut(P,S){let W=S.magFilter,ce=S.minFilter;if(S.type===wn&&S.format!==mi&&S.format!==yi&&e.has("OES_texture_float_linear")===!1&&((W!==zt||ce!==zt&&ce!==xl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=zt,ce=ce!==zt&&ce!==_n&&S.mipmaps.length>0?xl:zt),i.texParameteri(P,i.TEXTURE_WRAP_S,Ye[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ye[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ye[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,St[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,St[ce]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Je[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===zt||S.minFilter!==Ch&&S.minFilter!==ws||S.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ot(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",I),E(S));let ce=S.source,ae=f.get(ce);ae===void 0&&(ae={},f.set(ce,ae));let ve=j(S);if(ve!==P.__cacheKey){ae[ve]===void 0&&(ae[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ae[ve].usedTimes++;let Ce=ae[P.__cacheKey];Ce!==void 0&&(ae[P.__cacheKey].usedTimes--,Ce.usedTimes===0&&V(S)),P.__cacheKey=ve,P.__webglTexture=ae[ve].texture}return W}function oe(P,S,W){return Math.floor(Math.floor(P/W)/S)}function ye(P,S,W,ce){let ve=P.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,ce,S.data);else{ve.sort((_e,F)=>_e.start-F.start);let Ce=0;for(let _e=1;_e<ve.length;_e++){let F=ve[Ce],Q=ve[_e],ue=F.start+F.count,fe=oe(Q.start,S.width,4),Ee=oe(F.start,S.width,4);Q.start<=ue+1&&fe===Ee&&oe(Q.start+Q.count-1,S.width,4)===fe?F.count=Math.max(F.count,Q.start+Q.count-F.start):(++Ce,ve[Ce]=Q)}ve.length=Ce+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let _e=0,F=ve.length;_e<F;_e++){let Q=ve[_e],ue=Math.floor(Q.start/4),fe=Math.ceil(Q.count/4),Ee=ue%S.width,Ae=Math.floor(ue/S.width),Ve=fe,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ae,Ve,he,W,ce,S.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function xe(P,S,W){let ce=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=i.TEXTURE_3D);let ae=ot(P,S),ve=S.source;t.bindTexture(ce,P.__webglTexture,i.TEXTURE0+W);let Ce=n.get(ve);if(ve.version!==Ce.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let he=gt.getPrimaries(gt.workingColorSpace),rt=S.colorSpace===Bi?null:gt.getPrimaries(S.colorSpace),ke=S.colorSpace===Bi||he===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let se=M(S.image,!1,s.maxTextureSize);se=Ze(S,se);let be=r.convert(S.format,S.colorSpace),_e=r.convert(S.type),F=A(S.internalFormat,be,_e,S.normalized,S.colorSpace,S.isVideoTexture);ut(ce,S);let Q,ue=S.mipmaps,fe=S.isVideoTexture!==!0,Ee=Ce.__version===void 0||ae===!0,Ae=ve.dataReady,Ve=x(S,se);if(S.isDepthTexture)F=_(S.format===yi,S.type),Ee&&(fe?t.texStorage2D(i.TEXTURE_2D,1,F,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,F,se.width,se.height,0,be,_e,null));else if(S.isDataTexture)if(ue.length>0){fe&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ve,F,ue[0].width,ue[0].height);for(let he=0,rt=ue.length;he<rt;he++)Q=ue[he],fe?Ae&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,be,_e,Q.data):t.texImage2D(i.TEXTURE_2D,he,F,Q.width,Q.height,0,be,_e,Q.data);S.generateMipmaps=!1}else fe?(Ee&&t.texStorage2D(i.TEXTURE_2D,Ve,F,se.width,se.height),Ae&&ye(S,se,be,_e)):t.texImage2D(i.TEXTURE_2D,0,F,se.width,se.height,0,be,_e,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,F,ue[0].width,ue[0].height,se.depth);for(let he=0,rt=ue.length;he<rt;he++)if(Q=ue[he],S.format!==ni)if(be!==null)if(fe){if(Ae)if(S.layerUpdates.size>0){let ke=qh(Q.width,Q.height,S.format,S.type);for(let Pe of S.layerUpdates){let st=Q.data.subarray(Pe*ke/Q.data.BYTES_PER_ELEMENT,(Pe+1)*ke/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Pe,Q.width,Q.height,1,be,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Q.width,Q.height,se.depth,be,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,F,Q.width,Q.height,se.depth,0,Q.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Q.width,Q.height,se.depth,be,_e,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,F,Q.width,Q.height,se.depth,0,be,_e,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{fe&&Ee&&t.texStorage2D(i.TEXTURE_2D,Ve,F,ue[0].width,ue[0].height);for(let he=0,rt=ue.length;he<rt;he++)Q=ue[he],S.format!==ni?be!==null?fe?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,be,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,he,F,Q.width,Q.height,0,Q.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ae&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Q.width,Q.height,be,_e,Q.data):t.texImage2D(i.TEXTURE_2D,he,F,Q.width,Q.height,0,be,_e,Q.data)}else if(S.isDataArrayTexture)if(fe){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,F,se.width,se.height,se.depth),Ae)if(S.layerUpdates.size>0){let he=qh(se.width,se.height,S.format,S.type);for(let rt of S.layerUpdates){let ke=se.data.subarray(rt*he/se.data.BYTES_PER_ELEMENT,(rt+1)*he/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,se.width,se.height,1,be,_e,ke)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,_e,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,se.width,se.height,se.depth,0,be,_e,se.data);else if(S.isData3DTexture)fe?(Ee&&t.texStorage3D(i.TEXTURE_3D,Ve,F,se.width,se.height,se.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,_e,se.data)):t.texImage3D(i.TEXTURE_3D,0,F,se.width,se.height,se.depth,0,be,_e,se.data);else if(S.isFramebufferTexture){if(Ee)if(fe)t.texStorage2D(i.TEXTURE_2D,Ve,F,se.width,se.height);else{let he=se.width,rt=se.height;for(let ke=0;ke<Ve;ke++)t.texImage2D(i.TEXTURE_2D,ke,F,he,rt,0,be,_e,null),he>>=1,rt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==he){he.appendChild(se),u.add(S),he.onpaint=st=>{let Rt=st.changedElements;for(let pn of u)Rt.includes(pn.image)&&(pn.needsUpdate=!0)},he.requestPaint();return}let rt;try{rt=he.getElementImageDefaultSize(se)}catch(st){if(st.name!=="InvalidStateError")throw st;he.requestPaint();return}let ke=Math.ceil(rt.width),Pe=Math.ceil(rt.height);if(ke===0||Pe===0)return;(Ee||P.__width!==ke||P.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=ke,P.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:ke,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(fe&&Ee){let he=Ge(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ve,F,he.width,he.height)}for(let he=0,rt=ue.length;he<rt;he++)Q=ue[he],fe?Ae&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,be,_e,Q):t.texImage2D(i.TEXTURE_2D,he,F,be,_e,Q);S.generateMipmaps=!1}else if(fe){if(Ee){let he=Ge(se);t.texStorage2D(i.TEXTURE_2D,Ve,F,he.width,he.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,_e,se)}else t.texImage2D(i.TEXTURE_2D,0,F,be,_e,se);w(S)&&S.mipmapsAutoUpdate===!0&&T(ce),Ce.__version=ve.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ne(P,S,W){if(S.image.length!==6)return;let ce=ot(P,S),ae=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let ve=n.get(ae);if(ae.version!==ve.__version||ce===!0){t.activeTexture(i.TEXTURE0+W);let Ce=gt.getPrimaries(gt.workingColorSpace),ie=S.colorSpace===Bi?null:gt.getPrimaries(S.colorSpace),se=S.colorSpace===Bi||Ce===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let be=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,F=[];for(let Pe=0;Pe<6;Pe++)!be&&!_e?F[Pe]=M(S.image[Pe],!0,s.maxCubemapSize):F[Pe]=_e?S.image[Pe].image:S.image[Pe],F[Pe]=Ze(S,F[Pe]);let Q=F[0],ue=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),Ee=A(S.internalFormat,ue,fe,S.normalized,S.colorSpace),Ae=S.isVideoTexture!==!0,Ve=ve.__version===void 0||ce===!0,he=ae.dataReady,rt=x(S,Q);ut(i.TEXTURE_CUBE_MAP,S);let ke;if(S.isDepthTexture){if(Ee=_(S.format===yi,S.type),Ve)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,Q.width,Q.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,Q.width,Q.height,0,ue,fe,null)}else if(be){Ae&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ee,Q.width,Q.height);for(let Pe=0;Pe<6;Pe++){ke=F[Pe].mipmaps;for(let st=0;st<ke.length;st++){let Rt=ke[st];S.format!==ni?ue!==null?Ae?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,0,0,Rt.width,Rt.height,ue,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,Ee,Rt.width,Rt.height,0,Rt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,0,0,Rt.width,Rt.height,ue,fe,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,Ee,Rt.width,Rt.height,0,ue,fe,Rt.data)}}}else{if(ke=S.mipmaps,Ae&&Ve){ke.length>0&&rt++;let Pe=Ge(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ee,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(_e){Ae?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,F[Pe].width,F[Pe].height,ue,fe,F[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,F[Pe].width,F[Pe].height,0,ue,fe,F[Pe].data);for(let st=0;st<ke.length;st++){let pn=ke[st].image[Pe].image;Ae?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,0,0,pn.width,pn.height,ue,fe,pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,Ee,pn.width,pn.height,0,ue,fe,pn.data)}}else{Ae?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ue,fe,F[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,ue,fe,F[Pe]);for(let st=0;st<ke.length;st++){let Rt=ke[st];Ae?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,0,0,ue,fe,Rt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,Ee,ue,fe,Rt.image[Pe])}}}w(S)&&S.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ve.__version=ae.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Se(P,S,W,ce,ae,ve){let Ce=r.convert(W.format,W.colorSpace),ie=r.convert(W.type),se=A(W.internalFormat,Ce,ie,W.normalized,W.colorSpace),be=n.get(S),_e=n.get(W);if(_e.__renderTarget=S,!be.__hasExternalTextures){let F=Math.max(1,S.width>>ve),Q=Math.max(1,S.height>>ve);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ve,se,F,Q,S.depth,0,Ce,ie,null):t.texImage2D(ae,ve,se,F,Q,0,Ce,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ae,_e.__webglTexture,0,xt(S)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ae,_e.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(P,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let ce=S.depthTexture,ae=ce&&ce.isDepthTexture?ce.type:null,ve=_(S.stencilBuffer,ae),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(S),ve,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(S),ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ve,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,P)}else{let ce=S.textures;for(let ae=0;ae<ce.length;ae++){let ve=ce[ae],Ce=r.convert(ve.format,ve.colorSpace),ie=r.convert(ve.type),se=A(ve.internalFormat,Ce,ie,ve.normalized,ve.colorSpace);me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(S),se,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function H(P,S,W){let ce=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(S.depthTexture);ae.__renderTarget=S;let ve=ce?S.depthTexture.image[0]:S.depthTexture.image;(!ae.__webglTexture||ve.width!==S.width||ve.height!==S.height)&&(ve.width=S.width,ve.height=S.height,S.depthTexture.needsUpdate=!0),ce?Me(S.depthTexture,0):ge(S.depthTexture,0);let Ce=ae.__webglTexture,ie=xt(S),se=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,be=S.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===mi)me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,se,Ce,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,be,se,Ce,0);else if(S.depthTexture.format===yi)me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,se,Ce,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,be,se,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(P){let S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ce=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){let ae=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",ae)};ce.addEventListener("dispose",ae),S.__depthDisposeCallback=ae}S.__boundDepthTexture=ce}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)H(S.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?H(S.__webglFramebuffer[0],P,0):H(S.__webglFramebuffer,P,0);else if(W){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=i.createRenderbuffer(),Ue(S.__webglDepthbuffer[ce],P,!1);else{let ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ve)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ue(S.__webglDepthbuffer,P,!1);else{let ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(P,S,W){let ce=n.get(P);S!==void 0&&Se(ce.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&je(P)}function ft(P){let S=P.texture,W=n.get(P),ce=n.get(S);P.addEventListener("dispose",U),E(P);let ae=P.textures,ve=P.isWebGLCubeRenderTarget===!0,Ce=ae.length>1;if(Ce||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=S.version,a.memory.textures++),ve){W.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0){W.__webglFramebuffer[ie]=[];for(let se=0;se<S.mipmaps.length;se++)W.__webglFramebuffer[ie][se]=i.createFramebuffer()}else W.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)W.__webglFramebuffer[ie]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ie=0,se=ae.length;ie<se;ie++){let be=n.get(ae[ie]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&me(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let se=ae[ie];W.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ie]);let be=r.convert(se.format,se.colorSpace),_e=r.convert(se.type),F=A(se.internalFormat,be,_e,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),Q=xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,W.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ut(i.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Se(W.__webglFramebuffer[ie][se],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Se(W.__webglFramebuffer[ie],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);w(S)?T(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ie=0,se=ae.length;ie<se;ie++){let be=ae[ie],_e=n.get(be),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,_e.__webglTexture),ut(F,be),Se(W.__webglFramebuffer,P,be,i.COLOR_ATTACHMENT0+ie,F,0),w(be)&&T(F)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ce.__webglTexture),ut(ie,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)Se(W.__webglFramebuffer[se],P,S,i.COLOR_ATTACHMENT0,ie,se);else Se(W.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ie,0);w(S)?T(ie):S.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&je(P)}function G(P){let S=P.textures;for(let W=0,ce=S.length;W<ce;W++){let ae=S[W];if(w(ae)&&ae.mipmapsAutoUpdate===!0){let ve=L(P),Ce=n.get(ae).__webglTexture;t.bindTexture(ve,Ce),T(ve),t.unbindTexture()}}}let Ut=[];function Oe(P){if(P.samples>0){if(me(P)===!1){let S=P.textures,W=P.width,ce=P.height,ae=i.COLOR_BUFFER_BIT,ve=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(P),ie=S.length>1;if(ie)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let be=0;be<S.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[be]);let _e=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,W,ce,0,0,W,ce,ae,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ut.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[be]);let _e=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xt(P){return Math.min(s.maxSamples,P.samples)}function me(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Ze(P,S){let W=P.colorSpace,ce=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Jr&&W!==Bi&&(gt.getTransfer(W)===Mt?(ce!==ni||ae!==An)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",W)),S}function Ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=re,this.getTextureUnits=de,this.setTextureUnits=Te,this.setTexture2D=ge,this.setTexture2DArray=Ne,this.setTexture3D=qe,this.setTextureCube=Me,this.rebindTextures=it,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=me,this.dispose=O}function $_(i,e){function t(n,s=Bi){let r,a=gt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ph)return i.BYTE;if(n===Ih)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===ni)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Fh)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===za||n===Ba)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===El||n===Al||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===ka||n===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===$l||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===jl||n===Ga||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:J_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new nu,g={},M=t.getContextAttributes(),w=null,T=null,L=[],A=[],_=new le,x=null,E=null,y=new on;y.viewport=new wt;let I=new on;I.viewport=new wt;let U=[y,I],C=new gl,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ge=L[j];return ge===void 0&&(ge=new sr,L[j]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(j){let ge=L[j];return ge===void 0&&(ge=new sr,L[j]=ge),ge.getGripSpace()},this.getHand=function(j){let ge=L[j];return ge===void 0&&(ge=new sr,L[j]=ge),ge.getHandSpace()};function X(j){let ge=A.indexOf(j.inputSource);if(ge===-1)return;let Ne=L[ge];Ne!==void 0&&(Ne.update(j.inputSource,j.frame,c||a),Ne.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let j=0;j<L.length;j++){let ge=A[j];ge!==null&&(A[j]=null,L[j].disconnect(ge))}N=null,O=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,T=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),E!==null){let j=E.camera;j.fov=E.fov,j.zoom=E.zoom,j.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,qe=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=M.stencil?yi:mi,qe=M.stencil?Rs:ti);let Ye={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Bt(d.textureWidth,d.textureHeight,{format:ni,type:An,depthTexture:new Ui(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Bt(f.framebufferWidth,f.framebufferHeight,{format:ni,type:An,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(j){for(let ge=0;ge<j.removed.length;ge++){let Ne=j.removed[ge],qe=A.indexOf(Ne);qe>=0&&(A[qe]=null,L[qe].disconnect(Ne))}for(let ge=0;ge<j.added.length;ge++){let Ne=j.added[ge],qe=A.indexOf(Ne);if(qe===-1){for(let Ye=0;Ye<L.length;Ye++)if(Ye>=A.length){A.push(Ne),qe=Ye;break}else if(A[Ye]===null){A[Ye]=Ne,qe=Ye;break}if(qe===-1)break}let Me=L[qe];Me&&Me.connect(Ne)}}function Z(j,ge){ge===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ge.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ge=j.near,Ne=j.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(Ne=m.depthFar)),C.near=I.near=y.near=ge,C.far=I.far=y.far=Ne,(N!==C.near||O!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,O=C.far),C.layers.mask=j.layers.mask|6,y.layers.mask=C.layers.mask&-5,I.layers.mask=C.layers.mask&-3;let qe=j.parent,Me=C.cameras;Z(C,qe);for(let Ye=0;Ye<Me.length;Ye++)Z(Me[Ye],qe);C.projectionMatrix.copy(y.projectionMatrix),C.projectionMatrixInverse.copy(y.projectionMatrixInverse),E===null&&j.isPerspectiveCamera&&(E={camera:j,fov:j.fov,zoom:j.zoom}),re(j,C,qe)};function re(j,ge,Ne){Ne===null?j.matrix.copy(ge.matrixWorld):(j.matrix.copy(Ne.matrixWorld),j.matrix.invert(),j.matrix.multiply(ge.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ge.projectionMatrix),j.projectionMatrixInverse.copy(ge.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=qo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(j){return g[j]};let de=null;function Te(j,ge){if(h=ge.getViewerPose(c||a),p=ge,h!==null){let Ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let qe=!1;Ne.length!==C.cameras.length&&(C.cameras.length=0,qe=!0);for(let Je=0;Je<Ne.length;Je++){let ut=Ne[Je],ot=null;if(f!==null)ot=f.getViewport(ut);else{let ye=u.getViewSubImage(d,ut);ot=ye.viewport,Je===0&&(e.setRenderTargetTextures(T,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(T))}let oe=U[Je];oe===void 0&&(oe=new on,oe.layers.enable(Je),oe.viewport=new wt,U[Je]=oe),oe.matrix.fromArray(ut.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ut.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ot.x,ot.y,ot.width,ot.height),Je===0&&(C.matrix.copy(oe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),qe===!0&&C.cameras.push(oe)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Je=u.getDepthInformation(Ne[0]);Je&&Je.isValid&&Je.texture&&m.init(Je,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Je=0;Je<Ne.length;Je++){let ut=Ne[Je].camera;if(ut){let ot=g[ut];ot||(ot=new ca,g[ut]=ot);let oe=u.getCameraImage(ut);ot.sourceTexture=oe}}}}for(let Ne=0;Ne<L.length;Ne++){let qe=A[Ne],Me=L[Ne];qe!==null&&Me!==void 0&&Me.update(qe,ge,c||a)}de&&de(j,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let $e=new xf;$e.setAnimationLoop(Te),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}},j_=new At,wf=new at;wf.set(-1,0,0,0,1,0,0,0,1);function Q_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Hh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,w,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),w=M.envMap,T=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,e,t,n){let s={},r={};function a(M,w){let T=w.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,w){let T=s[M.id];T===void 0&&(p(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",m));let L=w.program;n.updateUBOMapping(M,L);let A=e.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let w=i.createBuffer(),T=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,L),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){let w=s[M.id],T=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,_=T.length;A<_;A++){let x=T[A];if(Array.isArray(x))for(let E=0,y=x.length;E<y;E++)h(x[E],A,E,L);else h(x,A,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,T,L){if(d(M,w,T,L)===!0){let A=M.__offset,_=M.value;if(Array.isArray(_)){let x=0;for(let E=0;E<_.length;E++){let y=_[E],I=v(y,!0);u(y,M.__data,x),x+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function u(M,w,T){typeof M=="number"||typeof M=="boolean"?w[T]=M:M.isMatrix3?(w[T]=M.elements[0],w[T+1]=M.elements[1],w[T+2]=M.elements[2],w[T+3]=0,w[T+4]=M.elements[3],w[T+5]=M.elements[4],w[T+6]=M.elements[5],w[T+7]=0,w[T+8]=M.elements[6],w[T+9]=M.elements[7],w[T+10]=M.elements[8],w[T+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-T),T):M.toArray(w,T)}function d(M,w,T,L){let A=M.value,_=w+"_"+T;if(Array.isArray(A)){L[_]===void 0&&(L[_]=[]);let x=L[_],E=!1;for(let y=0;y<A.length;y++)f(A[y],x,y)===!0&&(E=!0);return E}return f(A,L,_)}function f(M,w,T){if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:ArrayBuffer.isView(M)?w[T]=M.slice():w[T]=M.clone(),!0;{let L=w[T];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return w[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function p(M){let w=M.uniforms,T=0,L=16;for(let _=0,x=w.length;_<x;_++){let E=Array.isArray(w[_])?w[_]:[w[_]];for(let y=0,I=E.length;y<I;y++){let U=E[y],C=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(w[_])||Array.isArray(U.value),O=T;for(let V=0,J=C.length;V<J;V++){let Z=C[V],re=v(Z,N),de=T%L,Te=de%re.boundary,$e=de+Te;T+=Te,$e!==0&&L-$e<re.storage&&(T+=L-$e),V===0&&(O=T),T+=re.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((T-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let A=T%L;return A>0&&(T+=L-A),M.__size=T,M.__cache={},this}function v(M,w){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(M){let w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function nv(){return Mi===null&&(Mi=new Jo(tv,16,16,is,Vt),Mi.name="DFG_LUT",Mi.minFilter=_n,Mi.magFilter=_n,Mi.wrapS=fi,Mi.wrapT=fi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var oc=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=An}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([bl,Sl,Ml]),g=new Set([An,ti,vr,Rs,vl,yl]),M=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,A=null,_=[],x=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,I=!1,U=null,C=null,N=null,O=null;this._outputColorSpace=Gt;let X=0,V=0,J=null,Z=-1,re=null,de=new wt,Te=new wt,$e=null,j=new He(0),ge=0,Ne=t.width,qe=t.height,Me=1,Ye=null,St=null,Je=new wt(0,0,Ne,qe),ut=new wt(0,0,Ne,qe),ot=!1,oe=new Ji,ye=new Ko,xe=!1,ne=!1,Se=new At,Ue=new z,H=new wt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ft(){return J===null?Me:1}let G=n;function Ut(b,k){return t.getContext(b,k)}let Oe,xt,me,vt,Ze,Ge,P,S,W,ce,ae,ve,Ce,ie,se,be,_e,F,Q,ue,fe,Ee,Ae;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),G===null){let k="webgl2";if(G=Ut(k,b),G===null)throw Ut(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(b){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Qe("WebGLRenderer: "+b.message),b}function Ve(){Oe=new fx(G),Oe.init(),fe=new $_(G,Oe),xt=new nx(G,Oe,e,fe),me=new Y_(G,Oe),xt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),C=G.createFramebuffer(),N=G.createFramebuffer(),O=G.createFramebuffer(),vt=new gx(G),Ze=new D_,Ge=new Z_(G,Oe,me,Ze,xt,fe,vt),P=new dx(y),S=new mm(G),Ee=new ex(G,S),W=new px(G,S,vt,Ee),ce=new _x(G,W,S,Ee,vt),F=new xx(G,xt,Ge),se=new ix(Ze),ae=new L_(y,P,Oe,xt,Ee,se),ve=new Q_(y,Ze),Ce=new U_,ie=new G_(Oe),_e=new Qg(y,P,me,ce,p,l),be=new q_(y,ce,xt),Ae=new ev(G,vt,xt,me),Q=new tx(G,Oe,vt),ue=new mx(G,Oe,vt),vt.programs=ae.programs,y.capabilities=xt,y.extensions=Oe,y.properties=Ze,y.renderLists=Ce,y.shadowMap=be,y.state=me,y.info=vt}v!==An&&(E=new yx(v,t.width,t.height,o,s,r));let he=new iu(y,G);this.xr=he,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let b=Oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b===void 0||b===Me||(Me=b,this.setSize(Ne,qe,!1))},this.getSize=function(b){return b.set(Ne,qe)},this.setSize=function(b,k,$=!0){if(he.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,qe=k,t.width=Math.floor(b*Me),t.height=Math.floor(k*Me),$===!0&&(t.style.width=b+"px",t.style.height=k+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(Ne*Me,qe*Me).floor()},this.setDrawingBufferSize=function(b,k,$){Ne=b,qe=k,Me=$,t.width=Math.floor(b*$),t.height=Math.floor(k*$),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(v===An){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(de)},this.getViewport=function(b){return b.copy(Je)},this.setViewport=function(b,k,$,q){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,k,$,q),me.viewport(de.copy(Je).multiplyScalar(ft()).round())},this.getScissor=function(b){return b.copy(ut)},this.setScissor=function(b,k,$,q){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,k,$,q),me.scissor(Te.copy(ut).multiplyScalar(ft()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(b){me.setScissorTest(ot=b)},this.setOpaqueSort=function(b){Ye=b},this.setTransparentSort=function(b){St=b},this.getClearColor=function(b){return b.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,$=!0){let q=0;if(b){let Y=!1;if(J!==null){let we=J.texture.format;Y=m.has(we)}if(Y){let we=J.texture.type,ze=g.has(we),Re=_e.getClearColor(),Ie=_e.getClearAlpha(),Xe=Re.r,et=Re.g,lt=Re.b;ze?(M[0]=Xe,M[1]=et,M[2]=lt,M[3]=Ie,G.clearBufferuiv(G.COLOR,0,M)):(w[0]=Xe,w[1]=et,w[2]=lt,w[3]=Ie,G.clearBufferiv(G.COLOR,0,w))}else q|=G.COLOR_BUFFER_BIT}k&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),E!==null&&E.dispose(),_e.dispose(),Ce.dispose(),ie.dispose(),Ge.dispose(),Ze.dispose(),P.dispose(),ce.dispose(),W.dispose(),Ee.dispose(),Ae.dispose(),ae.dispose(),he.dispose(),he.removeEventListener("sessionstart",Vi),he.removeEventListener("sessionend",Qa),sn.stop()};function rt(b){b.preventDefault(),Qr("WebGLRenderer: Context Lost."),I=!0}function ke(){Qr("WebGLRenderer: Context Restored."),I=!1;let b=vt.autoReset,k=be.enabled,$=be.autoUpdate,q=be.needsUpdate,Y=be.type;Ve(),vt.autoReset=b,be.enabled=k,be.autoUpdate=$,be.needsUpdate=q,be.type=Y}function Pe(b){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){let k=b.target;k.removeEventListener("dispose",st),Rt(k)}function Rt(b){pn(b),Ze.remove(b)}function pn(b){let k=Ze.get(b).programs;k!==void 0&&(k.forEach(function($){ae.releaseProgram($)}),(b.isShaderMaterial||b.isNodeMaterial)&&ae.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,$,q,Y,we){k===null&&(k=je);let ze=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Re=Dc(b,k,$,q,Y);me.setMaterial(q,ze);let Ie=$.index,Xe=1;if(q.wireframe===!0){if(Ie=W.getWireframeAttribute($),Ie===void 0)return;Xe=2}let et=$.drawRange,lt=$.attributes.position,Be=et.start*Xe,ht=(et.start+et.count)*Xe;we!==null&&(Be=Math.max(Be,we.start*Xe),ht=Math.min(ht,(we.start+we.count)*Xe)),Ie!==null?(Be=Math.max(Be,0),ht=Math.min(ht,Ie.count)):lt!=null&&(Be=Math.max(Be,0),ht=Math.min(ht,lt.count));let It=ht-Be;if(It<0||It===1/0)return;Ee.setup(Y,q,Re,$,Ie);let Et,bt=Q;if(Ie!==null&&(Et=S.get(Ie),bt=ue,bt.setIndex(Et)),Y.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*ft()),bt.setMode(G.LINES)):bt.setMode(G.TRIANGLES);else if(Y.isLine){let Ht=q.linewidth;Ht===void 0&&(Ht=1),me.setLineWidth(Ht*ft()),Y.isLineSegments?bt.setMode(G.LINES):Y.isLineLoop?bt.setMode(G.LINE_LOOP):bt.setMode(G.LINE_STRIP)}else Y.isPoints?bt.setMode(G.POINTS):Y.isSprite&&bt.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ht=Y._multiDrawStarts,Fe=Y._multiDrawCounts,Ct=Y._multiDrawCount,_t=Ie?S.get(Ie).bytesPerElement:1,wi=Ze.get(q).currentProgram.getUniforms();for(let Wt=0;Wt<Ct;Wt++)wi.setValue(G,"_gl_DrawID",Wt),bt.render(Ht[Wt]/_t,Fe[Wt])}else if(Y.isInstancedMesh)bt.renderInstances(Be,It,Y.count);else if($.isInstancedBufferGeometry){let Ht=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,Ht);bt.renderInstances(Be,It,Fe)}else bt.render(Be,It)};function Rn(b,k,$,q){U!==null&&b.isNodeMaterial&&U.setObject(q,b),xe===!0&&se.setState(b,$,!1),b.transparent===!0&&b.side===qt&&b.forceSinglePass===!1?(b.side=Mn,b.needsUpdate=!0,Fn(b,k,q),b.side=ts,b.needsUpdate=!0,Fn(b,k,q),b.side=qt):Fn(b,k,q)}this.compile=function(b,k,$=null){$===null&&($=b),U!==null&&U.renderStart(b,k,$),A=ie.get($),A.init(k),x.push(A),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),b!==$&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),ne=this.localClippingEnabled,xe=se.init(this.clippingPlanes,ne),xe===!0&&se.setGlobalState(this.clippingPlanes,k),U!==null&&be.render(A.state.shadowsArray,$,k);let q=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let we=Y.material;if(we)if(Array.isArray(we))for(let ze=0;ze<we.length;ze++){let Re=we[ze];Rn(Re,$,k,Y),q.add(Re)}else Rn(we,$,k,Y),q.add(we)}),A=x.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(b,k,$=null){let q=this.compile(b,k,$);return new Promise(Y=>{function we(){if(q.forEach(function(ze){let Ie=Ze.get(ze).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(ze)}),q.size===0){Y(b);return}setTimeout(we,10)}Oe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Dr=null;function Lc(b){Dr&&Dr(b)}function Vi(){sn.stop()}function Qa(){sn.start()}let sn=new xf;sn.setAnimationLoop(Lc),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(b){Dr=b,he.setAnimationLoop(b),b===null?sn.stop():sn.start()},he.addEventListener("sessionstart",Vi),he.addEventListener("sessionend",Qa),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(b,k);let $=he.enabled===!0&&he.isPresenting===!0,q=E!==null&&(J===null||$)&&E.begin(y,J);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(k),k=he.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,k,J),A=ie.get(b,x.length),A.init(k),A.state.textureUnits=Ge.getTextureUnits(),x.push(A),Se.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ye.setFromArrayCamera(k):oe.setFromProjectionMatrix(Se,kn,k.reversedDepth),ne=this.localClippingEnabled,xe=se.init(this.clippingPlanes,ne),L=Ce.get(b,_.length),L.init(),_.push(L),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let ze=y.xr.getDepthSensingMesh();ze!==null&&us(ze,k,-1/0,y.sortObjects)}us(b,k,0,y.sortObjects),L.finish(),U!==null&&U.updateLights(A.state.lightsArray),y.sortObjects===!0&&L.sort(Ye,St),it=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,it&&_e.addToRenderList(L,b),this.info.autoReset===!0&&this.info.reset(),xe===!0&&se.beginShadows();let Y=A.state.shadowsArray;if(be.render(Y,b,k),xe===!0&&se.endShadows(),(q&&E.hasRenderPass())===!1){let ze=L.opaque,Re=L.transmissive;if(A.setupLights(),k.isArrayCamera){let Ie=k.cameras;if(Re.length>0)for(let Xe=0,et=Ie.length;Xe<et;Xe++){let lt=Ie[Xe];ai(ze,Re,b,lt)}it&&_e.render(b);for(let Xe=0,et=Ie.length;Xe<et;Xe++){let lt=Ie[Xe];Ds(L,b,lt,lt.viewport)}}else Re.length>0&&ai(ze,Re,b,k),it&&_e.render(b),Ds(L,b,k)}J!==null&&V===0&&(Ge.updateMultisampleRenderTarget(J),Ge.updateRenderTargetMipmap(J)),q&&E.end(y),b.isScene===!0&&b.onAfterRender(y,b,k),Ee.resetDefaultState(),Z=-1,re=null,x.pop(),x.length>0?(A=x[x.length-1],Ge.setTextureUnits(A.state.textureUnits),xe===!0&&se.setGlobalState(y.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?L=_[_.length-1]:L=null,U!==null&&U.renderEnd()};function us(b,k,$,q){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let ze=k.isArrayCamera?ye:oe;if(!b.frustumCulled||b.intersectsFrustum(ze)){q&&H.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Se);let Re=ce.update(b),Ie=b.material;Ie.visible&&L.push(b,Re,Ie,$,H.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let ze=k.isArrayCamera?ye:oe;if(!b.frustumCulled||b.intersectsFrustum(ze)){let Re=ce.update(b),Ie=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),H.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),H.copy(Re.boundingSphere.center)),H.applyMatrix4(b.matrixWorld).applyMatrix4(Se)),Array.isArray(Ie)){let Xe=Re.groups;for(let et=0,lt=Xe.length;et<lt;et++){let Be=Xe[et],ht=Ie[Be.materialIndex];ht&&ht.visible&&L.push(b,Re,ht,$,H.z,Be,k)}}else Ie.visible&&L.push(b,Re,Ie,$,H.z,null,k)}}}let we=b.children;for(let ze=0,Re=we.length;ze<Re;ze++)us(we[ze],k,$,q)}function Ds(b,k,$,q){let{opaque:Y,transmissive:we,transparent:ze}=b;A.setupLightsView($),xe===!0&&se.setGlobalState(y.clippingPlanes,$),q&&me.viewport(de.copy(q)),Y.length>0&&en(Y,k,$),we.length>0&&en(we,k,$),ze.length>0&&en(ze,k,$),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ai(b,k,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let Be=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Bt(1,1,{generateMipmaps:!0,type:Be?Vt:An,minFilter:ws,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let we=A.state.transmissionRenderTarget[q.id],ze=q.viewport||de;we.setSize(ze.z*y.transmissionResolutionScale,ze.w*y.transmissionResolutionScale);let Re=y.getRenderTarget(),Ie=y.getActiveCubeFace(),Xe=y.getActiveMipmapLevel();y.setRenderTarget(we),y.getClearColor(j),ge=y.getClearAlpha(),ge<1&&y.setClearColor(16777215,.5),y.clear(),it&&_e.render($);let et=y.toneMapping;y.toneMapping=vi;let lt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),xe===!0&&se.setGlobalState(y.clippingPlanes,q),en(b,$,q),Ge.updateMultisampleRenderTarget(we),Ge.updateRenderTargetMipmap(we),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ht=0,It=k.length;ht<It;ht++){let Et=k[ht],{object:bt,geometry:Ht,material:Fe,group:Ct}=Et;if(Fe.side===qt&&bt.layers.test(q.layers)){let _t=Fe.side;Fe.side=Mn,Fe.needsUpdate=!0,Hi(bt,$,q,Ht,Fe,Ct),Fe.side=_t,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(Ge.updateMultisampleRenderTarget(we),Ge.updateRenderTargetMipmap(we))}y.setRenderTarget(Re,Ie,Xe),y.setClearColor(j,ge),lt!==void 0&&(q.viewport=lt),y.toneMapping=et}function en(b,k,$){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,we=b.length;Y<we;Y++){let ze=b[Y],{object:Re,geometry:Ie,group:Xe}=ze,et=ze.material;et.allowOverride===!0&&q!==null&&(et=q),Re.layers.test($.layers)&&Hi(Re,k,$,Ie,et,Xe)}}function Hi(b,k,$,q,Y,we){U!==null&&Y.isNodeMaterial&&U.setObject(b,Y),b.onBeforeRender(y,k,$,q,Y,we),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(y,k,$,q,b,we),Y.transparent===!0&&Y.side===qt&&Y.forceSinglePass===!1?(Y.side=Mn,Y.needsUpdate=!0,y.renderBufferDirect($,k,q,Y,b,we),Y.side=ts,Y.needsUpdate=!0,y.renderBufferDirect($,k,q,Y,b,we),Y.side=qt):y.renderBufferDirect($,k,q,Y,b,we),b.onAfterRender(y,k,$,q,Y,we)}function oi(b){let k=0;for(let $ of b)$.texture!==null&&k++;return k}function Fn(b,k,$){k.isScene!==!0&&(k=je);let q=Ze.get(b),Y=A.state.lights,we=A.state.shadowsArray,ze=Y.state.version,Re=ae.getParameters(b,Y.state,we,k,$,A.state.lightProbeGridArray),Ie=ae.getProgramCacheKey(Re),Xe=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let et=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=P.get(b.envMap||q.environment,et),q.envMapRotation=q.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Xe===void 0&&(b.addEventListener("dispose",st),Xe=new Map,q.programs=Xe,q.programVariants=new Map);let lt=Xe.get(Ie);if(lt!==void 0){if(q.currentProgram===lt&&q.lightsStateVersion===ze)return Ur(b,Re),lt}else Re.uniforms=ae.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,$,Re),b.onBeforeCompile(Re,y),lt=ae.acquireProgram(Re,Ie),Xe.set(Ie,lt),q.uniforms=Re.uniforms;let Be=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=se.uniform),Ur(b,Re),q.needsLights=Nc(b),q.lightsStateVersion=ze,q.needsLights&&(Be.ambientLightColor.value=Y.state.ambient,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=oi(A.state.lightProbeGridArray),q.currentProgram=lt,q.uniformsList=null,lt}function eo(b,k,$,q,Y){let we=Ze.get(b),ze=we.currentProgram.id+","+q+","+Y,Re=we.programVariants.get(ze);return Re===void 0?(Re=Fn(b,k,$),we.programVariants.set(ze,Re)):(we.currentProgram=Re,we.uniformsList=null,we.outputColorSpace=q,we.toneMapping=Y),Re}function Nr(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=yr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Ur(b,k){let $=Ze.get(b);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Dc(b,k,$,q,Y){k.isScene!==!0&&(k=je),Ge.resetTextureUnits();let we=k.fog,ze=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Re=J===null?y.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:gt.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xe=P.get(q.envMap||ze,Ie),et=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,lt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Be=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,It=!!$.morphAttributes.color,Et=vi;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Et=y.toneMapping);let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ht=bt!==void 0?bt.length:0,Fe=Ze.get(q),Ct=A.state.lights;if(xe===!0&&(ne===!0||b!==re)){let pe=b===re&&q.id===Z;se.setState(q,b,pe)}let _t=!1,wi=!1;q.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Ct.state.version||Y.isBatchedMesh&&Fe.batching===!1||!Y.isBatchedMesh&&Fe.batching===!0||Y.isBatchedMesh&&Fe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Fe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Fe.instancing===!1||!Y.isInstancedMesh&&Fe.instancing===!0||Y.isSkinnedMesh&&Fe.skinning===!1||!Y.isSkinnedMesh&&Fe.skinning===!0||Y.isInstancedMesh&&Fe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Fe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Fe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Fe.instancingMorph===!1&&Y.morphTexture!==null||Fe.envMap!==Xe||q.fog===!0&&Fe.fog!==we||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==se.numPlanes||Fe.numIntersection!==se.numIntersection)||Fe.vertexAlphas!==et||Fe.vertexTangents!==lt||Fe.morphTargets!==Be||Fe.morphNormals!==ht||Fe.morphColors!==It||Fe.morphTargetsCount!==Ht||Fe.numLightProbeGrids!==oi(A.state.lightProbeGridArray)?_t=!0:(Fe.outputColorSpace!==Re||Fe.toneMapping!==Et)&&(wi=!0):(_t=!0,Fe.__version=q.version);let Wt=Fe.currentProgram;(_t===!0||wi===!0)&&(Wt=wi===!0?eo(q,k,Y,Re,Et):Fn(q,k,Y),U&&q.isNodeMaterial&&U.onUpdateProgram(q,Wt,Fe));let R=!1,B=!1,ee=!1,D=Wt.getUniforms(),te=Fe.uniforms;if(me.useProgram(Wt.program)&&(R=!0,B=!0,ee=!0),q.id!==Z&&(Z=q.id,B=!0),R||re!==b){me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),D.setValue(G,"projectionMatrix",b.projectionMatrix),D.setValue(G,"viewMatrix",b.matrixWorldInverse);let Ke=D.map.cameraPosition;Ke!==void 0&&Ke.setValue(G,Ue.setFromMatrixPosition(b.matrixWorld)),xt.logarithmicDepthBuffer&&D.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&D.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),re!==b&&(re=b,B=!0,ee=!0)}if(Fe.needsLights&&(Ct.state.sunShadowMap.length>0&&D.setValue(G,"sunShadowMap",Ct.state.sunShadowMap,Ge),Ct.state.directionalShadowMap.length>0&&D.setValue(G,"directionalShadowMap",Ct.state.directionalShadowMap,Ge),Ct.state.spotShadowMap.length>0&&D.setValue(G,"spotShadowMap",Ct.state.spotShadowMap,Ge),Ct.state.pointShadowMap.length>0&&D.setValue(G,"pointShadowMap",Ct.state.pointShadowMap,Ge)),Y.isSkinnedMesh){D.setOptional(G,Y,"bindMatrix"),D.setOptional(G,Y,"bindMatrixInverse");let pe=Y.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),D.setValue(G,"boneTexture",pe.boneTexture,Ge))}Y.isBatchedMesh&&(D.setOptional(G,Y,"batchingTexture"),D.setValue(G,"batchingTexture",Y._matricesTexture,Ge),D.setOptional(G,Y,"batchingIdTexture"),D.setValue(G,"batchingIdTexture",Y._indirectTexture,Ge),D.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&D.setValue(G,"batchingColorTexture",Y._colorsTexture,Ge));let Le=$.morphAttributes;if((Le.position!==void 0||Le.normal!==void 0||Le.color!==void 0)&&F.update(Y,$,Wt),(B||Fe.receiveShadow!==Y.receiveShadow)&&(Fe.receiveShadow=Y.receiveShadow,D.setValue(G,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(te.envMapIntensity.value=k.environmentIntensity),te.dfgLUT!==void 0&&(te.dfgLUT.value=nv()),B){if(D.setValue(G,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&to(te,ee),we&&q.fog===!0&&ve.refreshFogUniforms(te,we),ve.refreshMaterialUniforms(te,q,Me,qe,A.state.transmissionRenderTarget[b.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let pe=T,Ke=0;for(let Tt of A.state.lightProbeGridArray)Tt.texture!==null&&(pe.textures[Ke]=Tt.texture,pe.min[Ke]=Tt.boundingBox.min,pe.max[Ke]=Tt.boundingBox.max,pe.resolution[Ke]=Tt.resolution,pe.intensity[Ke]=Tt.intensity,Ke++);for(let Tt in pe)pe[Tt].length=Ke;te.probesSH.value=pe.textures,te.probesMin.value=pe.min,te.probesMax.value=pe.max,te.probesResolution.value=pe.resolution,te.probesIntensity.value=pe.intensity}yr.upload(G,Nr(Fe),te,Ge)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(yr.upload(G,Nr(Fe),te,Ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&D.setValue(G,"center",Y.center),D.setValue(G,"modelViewMatrix",Y.modelViewMatrix),D.setValue(G,"normalMatrix",Y.normalMatrix),D.setValue(G,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let pe=q.uniformsGroups;for(let Ke=0,Tt=pe.length;Ke<Tt;Ke++){let mn=pe[Ke];Ae.update(mn,Wt),Ae.bind(mn,Wt)}}return Wt}function to(b,k){b.ambientLightColor.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function Nc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(b,k,$){let q=Ze.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ze.get(b.texture).__webglTexture=k,Ze.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let $=Ze.get(b);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,$=0){J=b,X=k,V=$;let q=null,Y=!1,we=!1;if(b){let Re=Ze.get(b);if(Re.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(G.FRAMEBUFFER,Re.__webglFramebuffer),de.copy(b.viewport),Te.copy(b.scissor),$e=b.scissorTest,me.viewport(de),me.scissor(Te),me.setScissorTest($e),Z=-1;return}else if(Re.__webglFramebuffer===void 0)Ge.setupRenderTarget(b);else if(Re.__hasExternalTextures)Ge.rebindTextures(b,Ze.get(b.texture).__webglTexture,Ze.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let et=b.depthTexture;if(Re.__boundDepthTexture!==et){if(et!==null&&Ze.has(et)&&(b.width!==et.image.width||b.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(b)}}let Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);let Xe=Ze.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[k])?q=Xe[k][$]:q=Xe[k],Y=!0):b.samples>0&&Ge.useMultisampledRTT(b)===!1?q=Ze.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[$]:q=Xe,de.copy(b.viewport),Te.copy(b.scissor),$e=b.scissorTest}else de.copy(Je).multiplyScalar(Me).round(),Te.copy(ut).multiplyScalar(Me).round(),$e=ot;if($!==0&&(q=C),me.bindFramebuffer(G.FRAMEBUFFER,q)&&me.drawBuffers(b,q),me.viewport(de),me.scissor(Te),me.setScissorTest($e),Y){let Re=Ze.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Re.__webglTexture,$)}else if(we){let Re=k;for(let Ie=0;Ie<b.textures.length;Ie++){let Xe=Ze.get(b.textures[Ie]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ie,Xe.__webglTexture,$,Re)}}else if(b!==null&&$!==0){let Re=Ze.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,$)}Z=-1};function Fr(b){let k=Ze.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=xt.textureFormatReadable(b.format),k.__typeReadable=xt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,$,q,Y,we,ze,Re=0){if(!(b&&b.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Xe=me.getBoundFramebuffer(G.READ_FRAMEBUFFER);me.bindFramebuffer(G.READ_FRAMEBUFFER,Ie);try{let et=b.textures[Re],lt=et.format,Be=et.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let ht=Fr(et);if(ht.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-q&&$>=0&&$<=b.height-Y&&G.readPixels(k,$,q,Y,fe.convert(lt),fe.convert(Be),we)}finally{me.bindFramebuffer(G.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,k,$,q,Y,we,ze,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ze.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(k>=0&&k<=b.width-q&&$>=0&&$<=b.height-Y){let Xe=me.getBoundFramebuffer(G.READ_FRAMEBUFFER);me.bindFramebuffer(G.READ_FRAMEBUFFER,Ie);let et=b.textures[Re],lt=et.format,Be=et.type;b.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let ht=Fr(et);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,It),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(k,$,q,Y,fe.convert(lt),fe.convert(Be),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(G.READ_FRAMEBUFFER,Xe);let Et=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Od(G,Et,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,It),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(It),G.deleteSync(Et),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,$=0){let q=Math.pow(2,-$),Y=Math.floor(b.image.width*q),we=Math.floor(b.image.height*q),ze=k!==null?k.x:0,Re=k!==null?k.y:0;Ge.setTexture2D(b,0),me.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,ze,Re,Y,we),me.unbindTexture()},this.copyTextureToTexture=function(b,k,$=null,q=null,Y=0,we=0){let ze,Re,Ie,Xe,et,lt,Be,ht,It,Et=b.isCompressedTexture?b.mipmaps[we]:b.image;if($!==null)ze=$.max.x-$.min.x,Re=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Xe=$.min.x,et=$.min.y,lt=$.isBox3?$.min.z:0;else{let D=Math.pow(2,-Y);ze=Math.floor(b.width*D),Re=Math.floor(b.height*D),b.isDataArrayTexture?Ie=Et.depth:b.isData3DTexture?Ie=Math.floor(Et.depth*D):Ie=1,Xe=0,et=0,lt=0}q!==null?(Be=q.x,ht=q.y,It=q.z):(Be=0,ht=0,It=0);let bt=fe.convert(k.format),Ht=fe.convert(k.type),Fe;k.isData3DTexture?(Ge.setTexture3D(k,0),Fe=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),Fe=G.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),Fe=G.TEXTURE_2D),me.activeTexture(G.TEXTURE0),me.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),me.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),me.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let Ct=me.getParameter(G.UNPACK_ROW_LENGTH),_t=me.getParameter(G.UNPACK_IMAGE_HEIGHT),wi=me.getParameter(G.UNPACK_SKIP_PIXELS),Wt=me.getParameter(G.UNPACK_SKIP_ROWS),R=me.getParameter(G.UNPACK_SKIP_IMAGES);me.pixelStorei(G.UNPACK_ROW_LENGTH,Et.width),me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Et.height),me.pixelStorei(G.UNPACK_SKIP_PIXELS,Xe),me.pixelStorei(G.UNPACK_SKIP_ROWS,et),me.pixelStorei(G.UNPACK_SKIP_IMAGES,lt);let B=b.isDataArrayTexture||b.isData3DTexture,ee=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let D=Ze.get(b),te=Ze.get(k),Le=Ze.get(D.__renderTarget),pe=Ze.get(te.__renderTarget);me.bindFramebuffer(G.READ_FRAMEBUFFER,Le.__webglFramebuffer),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Ke=0;Ke<Ie;Ke++)B&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ze.get(b).__webglTexture,Y,lt+Ke),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ze.get(k).__webglTexture,we,It+Ke)),G.blitFramebuffer(Xe,et,Xe+ze,et+Re,Be,ht,Be+ze,ht+Re,G.DEPTH_BUFFER_BIT,G.NEAREST);me.bindFramebuffer(G.READ_FRAMEBUFFER,null),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Ze.has(b)){let D=Ze.get(b),te=Ze.get(k);me.bindFramebuffer(G.READ_FRAMEBUFFER,N),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let Le=0;Le<Ie;Le++)B?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,D.__webglTexture,Y,lt+Le):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,D.__webglTexture,Y),ee?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.__webglTexture,we,It+Le):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,te.__webglTexture,we),Y!==0?G.blitFramebuffer(Xe,et,Xe+ze,et+Re,Be,ht,Be+ze,ht+Re,G.COLOR_BUFFER_BIT,G.NEAREST):ee?G.copyTexSubImage3D(Fe,we,Be,ht,It+Le,Xe,et,ze,Re):G.copyTexSubImage2D(Fe,we,Be,ht,Xe,et,ze,Re);me.bindFramebuffer(G.READ_FRAMEBUFFER,null),me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ee?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(Fe,we,Be,ht,It,ze,Re,Ie,bt,Ht,Et.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Fe,we,Be,ht,It,Et.width,Et.height,Ie,bt,Et.data):G.texSubImage3D(Fe,we,Be,ht,It,ze,Re,Ie,bt,Ht,Et):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,Be,ht,ze,Re,bt,Ht,Et.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,Be,ht,Et.width,Et.height,bt,Et.data):G.texSubImage2D(G.TEXTURE_2D,we,Be,ht,ze,Re,bt,Ht,Et);me.pixelStorei(G.UNPACK_ROW_LENGTH,Ct),me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_t),me.pixelStorei(G.UNPACK_SKIP_PIXELS,wi),me.pixelStorei(G.UNPACK_SKIP_ROWS,Wt),me.pixelStorei(G.UNPACK_SKIP_IMAGES,R),we===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Fe),me.unbindTexture()},this.initRenderTarget=function(b){Ze.get(b).__webglFramebuffer===void 0&&Ge.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ge.setTextureCube(b,0):b.isData3DTexture?Ge.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ge.setTexture2DArray(b,0):Ge.setTexture2D(b,0),me.unbindTexture()},this.resetState=function(){X=0,V=0,J=null,me.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iv=new bs(-1,1,1,-1,0,1),su=class extends kt{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},sv=new su,rs=class{constructor(e){this._mesh=new mt(sv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Tr=class extends Un{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ii.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new rs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qa=class extends Un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hc=class extends Un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var uc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tr(br),this.copyPass.material.blending=Oi,this.timer=new wa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}qa!==void 0&&(a instanceof qa?n=!0:a instanceof hc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dc=class extends Un{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Rf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Er=class i extends Un{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,a,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Bt(r,a,{type:Vt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Bt(r,a,{type:Vt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Rf;this.highPassUniforms=ii.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ii.clone(br.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:br.vertexShader,fragmentShader:br.fragmentShader,premultipliedAlpha:!0,blending:Vn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new Qn,this._fsQuad=new rs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Dt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Er.BlurDirectionX=new le(1,0);Er.BlurDirectionY=new le(0,1);var Ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fc=class extends Un{constructor(){super(),this.isOutputPass=!0,this.uniforms=ii.clone(Ya.uniforms),this.material=new pr({name:Ya.name,uniforms:this.uniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader}),this._fsQuad=new rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ra?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===As?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===La?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ia&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Za=class i extends mt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new In,u=new z,d=new z,f=new z,p=new At,v=new z(0,0,-1),m=new wt,g=new z,M=new z,w=new wt,T=new At,L=new Bt(r,a,{samples:c,type:Vt}),A=new Dt({name:l.name!==void 0?l.name:"unspecified",uniforms:ii.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=L.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=T,this.material=A,this.onBeforeRender=function(_,x,E){let y=this.getReflectionCamera(E);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(E.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(d,f),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(d),p.extractRotation(E.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(f),M.subVectors(d,v),M.reflect(u).negate(),M.add(d),y.position.copy(g),y.up.set(0,1,0),y.up.applyMatrix4(p),y.up.reflect(u),y.lookAt(M),y.far=E.far,y.updateMatrixWorld(),y.projectionMatrix.copy(E.projectionMatrix),y.projectionMatrix.elements[8]*=-1,y.projectionMatrix.elements[12]*=-1,T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(y.projectionMatrix),T.multiply(y.matrixWorldInverse),T.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(y.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=y.projectionMatrix;y.isOrthographicCamera?(w.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],w.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],w.z=-E.far,w.w=1):(w.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],w.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],w.z=-1,w.w=(1+U.elements[10])/U.elements[14]),m.multiplyScalar(2/m.dot(w)),U.elements[2]=m.x,U.elements[6]=m.y,y.isOrthographicCamera?(U.elements[10]=m.z-o,U.elements[14]=m.w-1):(U.elements[10]=m.z+1-o,U.elements[14]=m.w),n.visible=!1;let C=_.getRenderTarget(),N=_.xr.enabled,O=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(L),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(x,y),_.xr.enabled=N,_.shadowMap.autoUpdate=O,_.setRenderTarget(C);let X=E.viewport;X!==void 0&&_.state.viewport(X),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return L},this.dispose=()=>{super.dispose(),L.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let x=this._reflectionCameras.get(_);return x===void 0&&(x=_.clone(),this._reflectionCameras.set(_,x)),x}}};Za.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var mc=7,hn=i=>{mc=i},K=(i=1,e)=>{mc=mc*16807%2147483647;let t=(mc-1)/2147483646;return e===void 0?t*i:i+t*(e-i)},We=(i,e,t)=>new z(i,e,t),as=(i,e,t)=>Math.min(t,Math.max(e,i)),Ar=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),ru=i=>Math.atan2(Math.sin(i),Math.cos(i)),pc=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},rv=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(pc(t,n)*(1-a)+pc(t+1,n)*a)*(1-o)+(pc(t,n+1)*(1-a)+pc(t+1,n+1)*a)*o},ki=(i,e,t=5)=>{let n=.5,s=0;for(let r=0;r<t;r++)s+=n*rv(i,e),i=i*2.03+7,e=e*2.03+3,n*=.5;return s},Pt=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d",{willReadFrequently:!0}),i,e),n},$a=i=>{let e=new Tn(i);return e.wrapS=e.wrapT=Qs,e.anisotropy=8,e.colorSpace=Gt,e},Hn=(i,e,t,n,s)=>{let r=i.getImageData(0,0,e,t),a=r.data,o=3,l=Math.ceil(e/o),c=new Float32Array(l*Math.ceil(t/o));for(let h=0;h<c.length;h++)c[h]=1-s+s*2*ki(h%l*o/n,Math.floor(h/l)*o/n,4);for(let h=0;h<t;h++)for(let u=0;u<e;u++){let d=c[(h/o|0)*l+(u/o|0)]+(Math.random()-.5)*.08,f=(h*e+u)*4;a[f]*=d,a[f+1]*=d,a[f+2]*=d}i.putImageData(r,0,0)};var un={atelier:{x0:-4,x1:4,z0:.3,z1:7,alto:3.5},galeria:{x0:-2.6,x1:2.6,z0:-32,z1:0,alto:5.2},biblioteca:{x0:3,x1:10.6,z0:-9.8,z1:-2,alto:4.2},corredor:{x0:7,x1:9,z0:-17.8,z1:-10.2,alto:2.7},musica:{x0:3,x1:10.6,z0:-28,z1:-18.2,alto:4.4},jantar:{x0:11,x1:19,z0:-12,z1:-2,alto:4},quarto:{x0:11,x1:19,z0:-22,z1:-12.4,alto:3.5},espelhos:{x0:11,x1:19,z0:-32,z1:-22.4,alto:4.2}},Rr=[{x0:-.8,x1:.8,z0:0,z1:.3,eixo:"z",alto:2.4},{x0:2.6,x1:3,z0:-6.7,z1:-5.3,eixo:"x",alto:2.5},{x0:2.6,x1:3,z0:-22.7,z1:-21.3,eixo:"x",alto:2.5},{x0:7.3,x1:8.7,z0:-10.2,z1:-9.8,eixo:"z",alto:2.4},{x0:7.3,x1:8.7,z0:-18.2,z1:-17.8,eixo:"z",alto:2.4},{x0:10.6,x1:11,z0:-6.7,z1:-5.4,eixo:"x",alto:2.4},{x0:10.6,x1:11,z0:-24.7,z1:-23.3,eixo:"x",alto:2.4},{x0:14,x1:15.4,z0:-12.4,z1:-12,eixo:"z",alto:2.4},{x0:14,x1:15.4,z0:-22.4,z1:-22,eixo:"z",alto:2.4}],wr=[],Yt=(i,e,t,n,s=!0)=>wr.push({x0:i,x1:e,z0:t,z1:n,alto:s}),Is=[{id:"quarto",chave:"bronze",x:14.7,z:-12.2,x0:14,x1:15.4,z0:-12.35,z1:-12.05,eixo:"z"},{id:"espelhosN",chave:"prata",x:14.7,z:-22.2,x0:14,x1:15.4,z0:-22.35,z1:-22.05,eixo:"z"},{id:"espelhosO",chave:"prata",x:10.8,z:-24,x0:10.65,x1:10.95,z0:-24.7,z1:-23.3,eixo:"x"}],Cf=i=>{i.bloco={x0:i.x0,x1:i.x1,z0:i.z0,z1:i.z1,alto:!0},wr.push(i.bloco)},Pf=i=>{let e=wr.indexOf(i.bloco);e>=0&&wr.splice(e,1)},dn=(i,e)=>Object.keys(un).find(t=>{let n=un[t];return i>=n.x0&&i<=n.x1&&e>=n.z0&&e<=n.z1})??null,If=(i,e,t)=>{for(let n in un){let s=un[n];if(i>=s.x0+t&&i<=s.x1-t&&e>=s.z0+t&&e<=s.z1-t)return!0}for(let n of Rr){let s=t+.02;if(n.eixo==="z"?i>=n.x0+t&&i<=n.x1-t&&e>=n.z0-s&&e<=n.z1+s:e>=n.z0+t&&e<=n.z1-t&&i>=n.x0-s&&i<=n.x1+s)return!0}return!1},Cr=(i,e,t)=>{if(!If(i,e,t))return!1;for(let n of wr)if(i>n.x0-t&&i<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!1;return!0},Pr=(i,e,t,n)=>{let s=Math.hypot(t-i,n-e),r=Math.ceil(s/.08);for(let a=1;a<r;a++){let o=i+(t-i)*a/r,l=e+(n-e)*a/r;if(!If(o,l,0))return!1;for(let c of wr)if(c.alto&&o>c.x0&&o<c.x1&&l>c.z0&&l<c.z1)return!1}return!0},Gi=.35,au=-4.2,ou=-32.4,Nt=67,os=113,gc=class{constructor(e,t=()=>!0){this.ok=new Uint8Array(Nt*os),this.d=new Uint16Array(Nt*os),this.fila=new Int32Array(Nt*os),this.raio=e,this.pode=t,this.refazer()}refazer(){let{raio:e,pode:t}=this;for(let n=0;n<os;n++)for(let s=0;s<Nt;s++){let[r,a]=this.centro(s,n);this.ok[n*Nt+s]=Cr(r,a,e)&&t(r,a)?1:0}}centro(e,t){return[au+(e+.5)*Gi,ou+(t+.5)*Gi]}celula(e,t){let n=Math.floor((e-au)/Gi),s=Math.floor((t-ou)/Gi),r=-1,a=1e9;for(let o=0;o<=4&&r<0;o++)for(let l=s-o;l<=s+o;l++)for(let c=n-o;c<=n+o;c++){if(c<0||l<0||c>=Nt||l>=os||!this.ok[l*Nt+c])continue;let[h,u]=this.centro(c,l),d=Math.hypot(h-e,u-t);d<a&&(a=d,r=l*Nt+c)}return r}apontar(e,t){this.d.fill(65535);let n=this.celula(e,t);if(n<0)return;let s=0,r=0;for(this.fila[r++]=n,this.d[n]=0;s<r;){let a=this.fila[s++],o=a%Nt,l=this.d[a]+1;for(let c of[o>0?a-1:-1,o<Nt-1?a+1:-1,a-Nt,a+Nt])c>=0&&c<Nt*os&&this.ok[c]&&this.d[c]===65535&&(this.d[c]=l,this.fila[r++]=c)}}seguinte(e,t){let n=this.celula(e,t);if(n<0)return null;let s=n,r=n%Nt,a=n/Nt|0;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=r+l,h=a+o;if(c<0||h<0||c>=Nt||h>=os)continue;let u=h*Nt+c;!this.ok[u]||l&&o&&(!this.ok[a*Nt+c]||!this.ok[h*Nt+r])||this.d[u]<this.d[s]&&(s=u)}return this.centro(s%Nt,s/Nt|0)}sitio(e,t,n){let s=[];for(let r=0;r<Nt*os;r++)if(this.ok[r]&&this.d[r]!==65535&&this.d[r]*Gi>=e&&this.d[r]*Gi<=t){let a=this.centro(r%Nt,r/Nt|0);n(...a)&&s.push(a)}return s.length?s[Math.floor(Math.random()*s.length)]:null}livreAqui(e,t){let n=Math.floor((e-au)/Gi),s=Math.floor((t-ou)/Gi);return!!this.ok[s*Nt+n]}distancia(e,t){let n=this.celula(e,t);return n<0?1/0:this.d[n]*Gi}};var bi=(i,e,t={})=>{let n=$a(i);t.espelhar&&(n.wrapS=n.wrapT=er),delete t.espelhar;let s=new Qt({map:n,bumpMap:n,bumpScale:2,roughness:.85,shadowSide:qt,...t});return s.userData.metros=e,s},Ti=(i,e={})=>{let t=new Qt({color:i,roughness:.6,...e});return t.userData.metros=1,t},Lf=()=>{hn(97);let i=Pt(512,512,l=>{l.fillStyle="#a39d90",l.fillRect(0,0,512,512);for(let c=0;c<9;c++){l.strokeStyle="rgba(50,44,36,.5)",l.lineWidth=K(.6,1.8);let h=K(512),u=K(512);l.beginPath(),l.moveTo(h,u);for(let d=0;d<9;d++)l.lineTo(h+=K(-26,26),u+=K(4,34));l.stroke()}Hn(l,512,512,130,.42)}),e=(l,c)=>Pt(512,512,h=>{for(let u=0;u<8;u++){h.fillStyle=`hsl(${l} 32% ${K(c,c+6)}%)`,h.fillRect(u*64,0,62,512),h.globalAlpha=.35;for(let d=0;d<26;d++){h.strokeStyle=K()<.5?"#000":"#8a6238",h.lineWidth=K(.4,1.4);let f=u*64+K(62);h.beginPath(),h.moveTo(f,0),h.bezierCurveTo(f+K(-6,6),170,f+K(-6,6),340,f,512),h.stroke()}h.globalAlpha=1}Hn(h,512,512,60,.35)}),t=Pt(512,512,l=>{l.fillStyle="#a89f8d",l.fillRect(0,0,512,512),Hn(l,512,512,60,.28)}),n=Pt(1024,1024,l=>{for(let c=0;c<4;c++)for(let h=0;h<4;h++){let u=(c+h)%2;l.fillStyle=u?"#121318":"#bdb7a9",l.fillRect(c*256,h*256,256,256),l.save(),l.beginPath(),l.rect(c*256,h*256,256,256),l.clip();for(let d=0;d<7;d++){l.strokeStyle=u?"rgba(190,190,205,.16)":"rgba(70,64,60,.2)",l.lineWidth=K(.5,3);let f=c*256+K(256),p=h*256+K(256);l.beginPath(),l.moveTo(f,p);for(let v=0;v<6;v++)l.lineTo(f+=K(-50,50),p+=K(-50,50));l.stroke()}l.restore(),l.strokeStyle="#26241f",l.lineWidth=3,l.strokeRect(c*256,h*256,256,256)}Hn(l,1024,1024,90,.35)}),s=Pt(1024,512,l=>{l.fillStyle="#0a0705",l.fillRect(0,0,1024,512);for(let c=0;c<2;c++){let h=4;for(;h<1016;){let u=K(16,46),d=K(165,226),f=c*256+240-d;if(K()<.05){h+=u;continue}l.fillStyle=`hsl(${[14,28,4,40,130,210][K(6)|0]} ${K(18,38)}% ${K(11,25)}%)`,l.fillRect(h,f,u-2,d),l.fillStyle="rgba(200,160,80,.55)";for(let p of[.14,.2,.8])l.fillRect(h+2,f+d*p,u-6,2.5);h+=u}l.fillStyle="#2a1a0f",l.fillRect(0,c*256+240,1024,16)}Hn(l,1024,512,40,.4)}),r=Pt(512,512,l=>{for(let c=0;c<4;c++)for(let h=0;h<4;h++){let u=c*128,d=h*128;l.fillStyle=`hsl(210 14% ${K(80,89)}%)`,l.fillRect(u,d,128,128),l.strokeStyle="#1b3f91",l.lineWidth=7;for(let[f,p,v]of[[0,0,0],[128,0,1],[128,128,2],[0,128,3]])for(let m of[26,48])l.beginPath(),l.arc(u+f,d+p,m,v*Math.PI/2,(v+1)*Math.PI/2),l.stroke();l.fillStyle="#c99a2e",l.beginPath(),l.moveTo(u+64,d+46),l.lineTo(u+82,d+64),l.lineTo(u+64,d+82),l.lineTo(u+46,d+64),l.fill(),K()<.12&&(l.fillStyle="#8d8069",l.fillRect(u,d,128,128)),l.strokeStyle="rgba(50,50,60,.7)",l.lineWidth=3,l.strokeRect(u,d,128,128)}Hn(l,512,512,60,.3)}),a=Pt(512,512,l=>{l.fillStyle="#5d6b5c",l.fillRect(0,0,512,512);for(let c=0;c<8;c++){l.fillStyle="rgba(20,28,22,.35)",l.fillRect(c*64,0,26,512);for(let h=0;h<8;h++)l.fillStyle="rgba(190,180,140,.4)",l.beginPath(),l.ellipse(c*64+45,h*64+32,6,12,.5,0,7),l.fill()}Hn(l,512,512,90,.7)}),o=Pt(256,256,l=>{l.fillStyle="#b9b4a6",l.fillRect(0,0,256,256),Hn(l,256,256,40,.4)});return{gesso:bi(i,3.4,{espelhar:!0}),madeira:bi(e(24,13),1.3,{roughness:.6}),soalho:bi(e(28,24),1.7,{roughness:.5}),movel:bi(e(18,16),.8,{roughness:.42}),pedra:bi(t,1.6,{roughness:.75,espelhar:!0}),xadrez:bi(n,2.6,{roughness:.32,bumpScale:.5}),livros:bi(s,1,{roughness:.8}),padrao:bi(r,.6,{roughness:.3,bumpScale:.6}),parede:bi(a,1.4,{roughness:1}),pano:bi(o,.8,{roughness:1,side:qt}),ouro:Ti("#a07a35",{metalness:.85,roughness:.38}),vidro:Ti("#0b0f14",{roughness:.12,metalness:.6}),loica:Ti("#d9dad2",{roughness:.25}),vermelho:Ti("#4a0d0d",{roughness:.9}),preto:Ti("#070606",{roughness:.9}),ferro:Ti("#25252a",{metalness:.7,roughness:.5}),barro:Ti("#8a5136",{roughness:.95}),papel:Ti("#d8cba8",{roughness:.95,emissive:"#3a3222",emissiveIntensity:.55}),cera:Ti("#efe3c4",{emissive:"#7a4a18",emissiveIntensity:.55}),tela:Ti("#14100c",{roughness:.55})}};function xc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new kt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Df(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let p=Df(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Df(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?wn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new tn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let v=h.getComponent(d,p);o.setComponent(d+u,p,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var av=new Float64Array(1),lS=new Int32Array(av.buffer);var Ja=new z;function Wn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ja.copy(e),Ja[n]=0,Ja.normalize();let c=.5*a/(a+o),h=1-Ja.angleTo(i)/l;return Math.sign(Ja[t])===1?h*c:o/(a+o)+c+c*(1-h)}var _c=class i extends nn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new z,c=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,v=new z,m=.5/a;for(let g=0,M=0;g<u.length;g+=3,M+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),f[M+0]=Wn(v,c,"z","y",r,n),f[M+1]=1-Wn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[M+0]=1-Wn(v,c,"z","y",r,n),f[M+1]=1-Wn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[M+0]=1-Wn(v,c,"x","z",r,e),f[M+1]=Wn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[M+0]=1-Wn(v,c,"x","z",r,e),f[M+1]=1-Wn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[M+0]=1-Wn(v,c,"x","y",r,e),f[M+1]=1-Wn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[M+0]=Wn(v,c,"x","y",r,e),f[M+1]=1-Wn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Zt=["#0d2a6b","#1b3f91","#3d66b4","#7c9cd1","#b7c9e6"],$t=2048,si=1024,ov=868,fn=$t/28,jt={colunas:4,linhas:5,peca:fn*2,x:fn*10,y:fn*2.5},lv=(i,e)=>{let t=(s,r,a,o,l,c=26)=>{i.fillStyle=o;for(let h=0;h<c;h++){i.globalAlpha=l*K(.4,1);let u=K(6.28),d=a*Math.sqrt(K());i.beginPath(),i.ellipse(s+Math.cos(u)*d,r+Math.sin(u)*d*.7,K(a*.12,a*.34),K(a*.07,a*.2),K(3),0,7),i.fill()}i.globalAlpha=1};i.fillStyle="#eceee9",i.fillRect(0,0,$t,si);for(let s=0;s<46;s++)t(K(150,$t-150),K(140,390),K(40,110),Zt[4],.18,8);for(let s=0;s<3;s++){i.fillStyle=Zt[4-s],i.globalAlpha=.55,i.beginPath(),i.moveTo(130,si);for(let r=130;r<=$t-130;r+=14)i.lineTo(r,470+s*90+230*(ki(r/260+s*9+e*3,s,4)-.5));i.lineTo($t-130,si),i.fill()}i.globalAlpha=1;let n=e%2?360:1430;if(e%3){i.fillStyle=Zt[3],i.fillRect(n,410,260,110),i.fillStyle=Zt[2];for(let s=0;s<9;s++)i.fillRect(n+15+s*27,430,12,28),i.fillRect(n+15+s*27,475,12,28);i.beginPath(),i.moveTo(n-10,410),i.lineTo(n+130,352),i.lineTo(n+270,410),i.fill()}else i.fillStyle=Zt[3],i.fillRect(n+90,330,70,200),i.beginPath(),i.moveTo(n+80,330),i.lineTo(n+125,260),i.lineTo(n+170,330),i.fill();for(let s of[240,1800,e%2?1500:560]){i.strokeStyle=Zt[0];for(let r=0;r<9;r++)i.lineWidth=K(5,20),i.globalAlpha=.7,i.beginPath(),i.moveTo(s+K(-14,14),850),i.quadraticCurveTo(s+K(-40,40),560,s+K(-110,110),K(220,400)),i.stroke();i.globalAlpha=1;for(let r=0;r<30;r++)t(s+K(-160,160),K(170,450),K(30,75),Zt[K(4)|0],.42,14)}for(let s=0;s<700;s++){i.strokeStyle=Zt[K(3)|0],i.globalAlpha=.4,i.lineWidth=K(1,4);let r=K(140,$t-140),a=K(740,885);i.beginPath(),i.moveTo(r,a),i.lineTo(r+K(-9,9),a-K(8,34)),i.stroke()}i.globalAlpha=1},cv=i=>{i.fillStyle="#dfe6ee",i.fillRect(0,0,$t,128),i.fillRect(0,si-128,$t,128),i.fillRect(0,0,128,si),i.fillRect($t-128,0,128,si);let e=(t,n,s)=>{for(let r=0;r<3;r++){i.strokeStyle=Zt[r],i.lineWidth=13-r*4,i.beginPath();for(let a=0;a<9;a+=.15){let o=42*(1-a/10)-r*4;i.lineTo(t+s*Math.cos(a)*o,n+Math.sin(a)*o)}i.stroke()}for(let r=0;r<5;r++)i.fillStyle=Zt[1],i.globalAlpha=.5,i.beginPath(),i.ellipse(t+62+K(-10,10),n+K(-16,16),K(4,9),K(3,6),K(3),0,7),i.fill(),i.globalAlpha=1};for(let t=64;t<$t;t+=128)for(let n of[64,si-64])e(t,n,(t/128|0)%2?1:-1);for(let t=192;t<si-128;t+=128)for(let n of[64,$t-64])e(n,t,(t/128|0)%2?1:-1);i.strokeStyle=Zt[0],i.lineWidth=8,i.strokeRect(122,122,$t-244,si-244),i.lineWidth=5,i.strokeRect(6,6,$t-12,si-12)},hv=(i,e)=>t=>{let n=new Path2D;n.moveTo(i(t[0][0]),e(t[0][1]));for(let s=1;s<t.length;s++){let r=t[s],a=t[s+1]||r;n.quadraticCurveTo(i(r[0]),e(r[1]),i((r[0]+a[0])/2),e((r[1]+a[1])/2))}return n.closePath(),n},vc=[[[-6,190],[-34,190],[-30,95],[-22,20],[-48,4],[-46,0],[-8,0],[-10,90],[-4,190]],[[4,190],[34,190],[32,95],[26,20],[50,4],[46,0],[10,0],[10,90],[4,190]],[[-20,410],[-58,396],[-52,300],[-46,260],[-88,120],[-60,112],[0,150],[60,112],[90,120],[46,260],[52,300],[58,396],[20,410]],[[42,398],[68,388],[92,300],[126,264],[120,246],[78,276],[46,330]],[[-42,398],[-68,380],[-78,290],[-50,240],[-40,262],[-54,300],[-44,350]],[[-26,470],[-34,430],[-24,408],[24,408],[34,430],[26,470]]],uv=[[-74,474],[-30,484],[-26,516],[0,524],[26,516],[30,484],[74,474],[40,464],[-40,464]],dv=[[[-26,258],[-96,226],[-150,150],[-164,40],[-172,0],[172,0],[164,40],[150,150],[96,226],[26,258]],[[-18,408],[-50,392],[-44,330],[-24,256],[24,256],[44,330],[50,392],[18,408]],[[42,394],[66,384],[92,306],[126,268],[120,250],[78,274],[44,330]],[[-42,394],[-62,376],[-74,312],[-88,262],[-52,238],[-20,246],[-44,276],[-50,330]]],fv=[[-30,462],[-36,430],[-22,404],[22,404],[36,430],[30,462],[34,520],[18,556],[-18,556],[-34,520]],pv=[[-34,470],[-40,430],[-24,408],[24,408],[40,430],[34,470],[18,494],[-18,494]],mv=[[[-18,408],[-56,392],[-62,200],[-84,0],[84,0],[62,200],[56,392],[18,408]],vc[3],vc[4],vc[5]],gv={bengala:[[[118,300],[126,300],[124,0],[118,0]]],bordao:[[[116,420],[126,420],[128,0],[118,0]]],gaiola:[[[88,236],[160,236],[166,130],[82,130]],[[104,236],[124,268],[144,236]]],jarro:[[[104,250],[142,250],[134,222],[156,180],[138,130],[108,130],[90,180],[112,222]]],rosa:[[[118,200],[124,200],[126,300],[120,300]],[[104,312],[112,336],[130,340],[146,324],[138,302],[118,298]]],livro:[[[84,300],[146,306],[150,232],[88,226]]],leque:[[[118,252],[52,318],[74,356],[122,372],[170,356],[192,318],[126,252]]],boneca:[[[108,250],[136,250],[150,180],[94,180]],[[112,276],[132,276],[134,252],[110,252]]],alaude:[[[40,220],[90,200],[112,240],[84,290],[44,280]],[[98,256],[176,330],[184,320],[108,240]]],espingarda:[[[112,60],[126,60],[134,440],[126,440]]],colher:[[[118,240],[126,240],[130,360],[122,360]],[[112,356],[110,392],[126,404],[142,392],[140,356]]],pincel:[[[118,240],[124,240],[152,330],[146,332]],[[144,328],[154,326],[164,364],[150,350]]]},lu=[null,{nome:"Fern\xE3o",m:1,objeto:"bengala",texto:"O fidalgo da bengala. O verniz do rosto est\xE1 gasto, como se muita gente lhe tivesse tocado."},{nome:"D. Constan\xE7a",objeto:"gaiola",texto:"Uma senhora com uma gaiola na m\xE3o. A gaiola est\xE1 vazia."},{nome:"Joaquina",criada:1,objeto:"jarro",texto:"A criada do jarro. Est\xE1 virada para a porta, n\xE3o para quem a pintou."},{nome:"Baltasar",m:1,venda:1,objeto:"bordao",texto:"Um homem vendado, com um bord\xE3o. Tem a cabe\xE7a inclinada. Est\xE1 a ouvir."},{nome:"D. Mariana",objeto:"rosa",texto:"Uma senhora com uma rosa. As p\xE9talas do ch\xE3o foram pintadas depois."},{nome:"Padre In\xE1cio",padre:1,objeto:"livro",texto:"Um padre com o livro fechado. Tem o dedo a marcar uma p\xE1gina."},{nome:"D. Leonor",objeto:"leque",texto:"Uma senhora com um leque aberto. \xC9 a \xFAnica que olha a direito para ti."},{nome:"Rosa",crianca:1,objeto:"boneca",texto:"Uma crian\xE7a com uma boneca. A boneca tem a cara mais acabada do que ela."},{nome:"Lu\xEDs",m:1,objeto:"alaude",texto:"Um m\xFAsico com um ala\xFAde. Faltam-lhe as cordas."},{nome:"Tom\xE9",m:1,objeto:"espingarda",texto:"Um ca\xE7ador. N\xE3o h\xE1 ca\xE7a nenhuma no painel."},{nome:"Benta",criada:1,objeto:"colher",texto:"Uma cozinheira com uma colher de pau. Tem a boca aberta."},{nome:"Gaspar Teles",m:1,objeto:"pincel",texto:"O mestre pintor, com o pincel na m\xE3o. A assinatura continua para fora do azulejo."}],xv=i=>{let e=i.padre?mv:i.m?vc:dv,t=i.padre?[]:i.m?[uv]:[i.criada||i.crianca?pv:fv];return[...e,...t,...gv[i.objeto]]},_v=(i,e,t)=>{let n=e.crianca?.92:1.26,s=$t/2,r=c=>s+c*n,a=c=>ov-c*n,o=hv(r,a),l=xv(e).map(o);if(t){i.save(),i.fillStyle="#f6f5ec",i.shadowColor="#fff",i.shadowBlur=14;for(let c of l)i.fill(c);i.beginPath(),i.ellipse(r(0),a(438),22*n,30*n,0,0,7),i.fill(),i.restore(),i.save(),i.globalAlpha=.55,i.strokeStyle=Zt[1],i.lineWidth=5,i.setLineDash([46,16,14,12]);for(let c of l.slice(0,e.m?5:2))i.stroke(c);i.restore();return}for(let c of l){i.fillStyle="#d3deeb",i.fill(c),i.save(),i.clip(c);for(let h=0;h<40;h++){i.strokeStyle=Zt[K(4)|0],i.globalAlpha=K(.2,.6),i.lineWidth=K(3,14)*n;let u=K(-1,1),d=K(0,500);i.beginPath(),i.moveTo(r(u*40),a(d+130)),i.quadraticCurveTo(r(u*70+K(-14,14)),a(d+50),r(u*(e.m?90:150)),a(d-60)),i.stroke()}i.globalAlpha=.45,i.fillStyle=Zt[0],i.fillRect(r(-200),a(570),186*n,600*n),i.restore(),i.globalAlpha=.9,i.strokeStyle=Zt[0],i.lineWidth=K(2.4,4.2)*n,i.stroke(c)}if(i.globalAlpha=1,i.fillStyle="#f0f3f4",i.beginPath(),i.ellipse(r(1),a(440),20*n,28*n,0,0,7),i.fill(),i.strokeStyle=Zt[1],i.lineWidth=2.5,i.stroke(),i.fillStyle=Zt[0],i.strokeStyle=Zt[0],e.venda)i.fillRect(r(-20),a(454),42*n,13*n);else for(let c of[-1,1])i.beginPath(),i.ellipse(r(c*8+1),a(446),4.4*n,2.8*n,0,0,7),i.fill(),i.lineWidth=2,i.beginPath(),i.moveTo(r(c*13+1),a(455)),i.lineTo(r(c*4+1),a(454)),i.stroke();if(i.lineWidth=2.4,i.beginPath(),i.moveTo(r(1),a(446)),i.lineTo(r(5),a(434)),i.lineTo(r(0),a(432)),i.stroke(),i.fillRect(r(-5),a(424),11*n,3*n),e.objeto==="leque"){i.lineWidth=3;for(let c=0;c<9;c++){let h=.55+c/8*2.04;i.beginPath(),i.moveTo(r(122),a(254)),i.lineTo(r(122+Math.cos(h)*96),a(254+Math.sin(h)*112)),i.stroke()}}if(e.objeto==="gaiola"){i.lineWidth=3;for(let c=1;c<7;c++)i.beginPath(),i.moveTo(r(88+c*11),a(234)),i.lineTo(r(84+c*12),a(132)),i.stroke()}},vv=i=>{for(let e=0;e<28;e++)for(let t=0;t<14;t++){let n=e*fn,s=t*fn;i.fillStyle=`rgba(${K()<.5?"20,30,60":"255,250,225"},${K(.09)})`,i.fillRect(n,s,fn,fn),K()<.045&&(i.strokeStyle="#3a3a44",i.lineWidth=1.8,i.beginPath(),i.moveTo(n+K(fn),s),i.lineTo(n+K(fn),s+fn/2),i.lineTo(n+K(fn),s+fn),i.stroke())}i.strokeStyle="rgba(60,60,70,.55)",i.lineWidth=2.6,i.beginPath();for(let e=0;e<=28;e++)i.moveTo(e*fn,0),i.lineTo(e*fn,si);for(let e=0;e<=14;e++)i.moveTo(0,e*fn),i.lineTo($t,e*fn);i.stroke()},yv=(i,e,t,n)=>{i.save(),i.fillStyle="#7a6b54",i.fillRect(e,t,n,n),i.beginPath(),i.rect(e,t,n,n),i.clip();for(let s=0;s<40;s++)i.fillStyle=K()<.5?"rgba(40,30,20,.3)":"rgba(190,175,145,.3)",i.fillRect(e+K(n),t+K(n),K(3,16),K(2,7));i.strokeStyle="rgba(20,14,8,.8)",i.lineWidth=7,i.strokeRect(e,t,n,n),i.restore()},Ir=class{constructor(e,t=1280){this.n=e,this.figura=lu[e],this.buracos=new Set,this.vazio=!1,this.canvas=document.createElement("canvas"),this.canvas.width=t,this.canvas.height=t/2,this.desenhar()}inteira(e,t=!1){return Pt(e,e/2,n=>{n.scale(e/$t,e/$t),n.lineCap="round",hn(1e3+this.n*77),lv(n,this.n),this.figura&&_v(n,this.figura,t),hn(500+this.n),cv(n),vv(n)})}desenhar(){let e=this.canvas.getContext("2d"),t=this.canvas.width,n=this.vazio?"cv":"cc";this[n]??=this.inteira(t,this.vazio),e.setTransform(1,0,0,1,0,0),e.drawImage(this[n],0,0),e.scale(t/$t,t/$t),hn(33+this.n);for(let s of this.buracos)yv(e,jt.x+s%jt.colunas*jt.peca,jt.y+Math.floor(s/jt.colunas)*jt.peca,jt.peca);this.textura&&(this.textura.needsUpdate=!0)}peca(e,t=180){return this.grande??=this.inteira($t),Pt(t,t,n=>n.drawImage(this.grande,jt.x+e%jt.colunas*jt.peca,jt.y+Math.floor(e/jt.colunas)*jt.peca,jt.peca,jt.peca,0,0,t,t))}};var Sn=(i,e,t,n,s,r)=>Math.exp(-(((i-t)/s)**2+((e-n)/r)**2)),qn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},yc=({boca:i=0,buraco:e=0,oca:t=!1,lagrimas:n=0,malha:s=120}={})=>{let r=new Gn(1,s,s),a=r.attributes.position,o=[];for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),u=a.getZ(l),d=1,f=0;if(u>0){let v=c,m=h,g=Sn(Math.abs(c),h,.34,.1,.18,.16),M=Sn(c,h,0,-.5-i*.12,.15+i*.17,.05+i*.3),w=Sn(c,h,0,-.13,.09,.24),T=Sn(Math.abs(c),h,.5,-.32,.17,.27),L=Sn(Math.abs(c),h,.3,.32,.26,.08),A=Sn(Math.abs(c),h,.1,-.27,.07,.05),_=Sn(c,h,0,-.66-i*.34,.2,.07);if(u+=u*(-g*.5-M*(.1+i*.85)+w*.25-T*.24+L*.12+A*.07+_*.05),d=1-Math.min(.985,g*1.7+qn(.24,.42,M)*Math.min(1,.55+i)+T*.35),f=Math.min(1,Sn(c,h,0,-.55-i*.12,.27+i*.1,.16+i*.34)*1.1+Sn(Math.abs(c),h,.34,.06,.26,.22)*.55),n)for(let y of[-.36,-.27,.3,.38])m<.08&&(d*=1-n*.9*Math.exp(-(((v-y-Math.sin(m*9+y*20)*.02)/.028)**2))*qn(-.5-Math.abs(y),-.2,m));let x=!t&&!e?1:1+.32*(ki(v*5+3,m*5,2)-.4)+.12*Math.sign(Math.sin(Math.atan2(m,v)*9)),E=t?Math.hypot(v/.62,(m+.12)/.78)/x:e?Math.hypot(v-.36,m-.2)/(e*x):9;E<1?(u=u*.15-.25,d=.012):E<1.1?d=1.25:E<1.45&&(f=Math.max(f,(1.45-E)*2.6))}let p=h<0?1+h*.42:1;c*=.72*p,h*=h<0?1.2+i*.22:1,u*=.9,a.setXYZ(l,c,h,u),o.push(d,d*(1-f*.68),d*(1-f*.72))}return r.setAttribute("color",new ct(o,3)),r.computeVertexNormals(),r},Uf=()=>{hn(63);let i=Pt(1024,1024,n=>{n.fillStyle="#c9cbc4",n.fillRect(0,0,1024,1024);for(let s=0;s<520;s++){n.strokeStyle=Zt[K(4)|0],n.globalAlpha=K(.2,.6),n.lineWidth=K(2,13);let r=K(1024),a=K(1024);n.beginPath(),n.moveTo(r,a),n.quadraticCurveTo(r+K(-30,30),a+90,r+K(-16,16),a+K(80,260)),n.stroke()}n.globalAlpha=.9,n.strokeStyle="#07080d";for(let s=0;s<34;s++){let r=K(1024),a=K(1024),o=K(6.3);for(let l=0;l<12;l++)n.lineWidth=Math.max(.8,5-l*.4),n.beginPath(),n.moveTo(r,a),o+=K(-.7,.7),n.lineTo(r+=Math.cos(o)*26,a+=Math.sin(o)*26),n.stroke()}for(let s=0;s<40;s++){let r=K(1024),a=K(700),o=K(80,320),l=n.createLinearGradient(0,a,0,a+o);l.addColorStop(0,"rgba(4,6,16,.8)"),l.addColorStop(1,"rgba(4,6,16,0)"),n.fillStyle=l,n.fillRect(r,a,K(3,11),o)}for(let s=0;s<46;s++){let r=K(1024),a=K(1024),o=K(120,420),l=n.createLinearGradient(0,a,0,a+o);l.addColorStop(0,"rgba(58,6,6,.75)"),l.addColorStop(1,"rgba(40,4,4,0)"),n.fillStyle=l,n.fillRect(r,a,K(4,22),o)}n.globalAlpha=1,n.strokeStyle="#2f323c",n.lineWidth=3,n.beginPath();for(let s=0;s<=1024;s+=128)n.moveTo(s,0),n.lineTo(s,1024),n.moveTo(0,s),n.lineTo(1024,s);n.stroke(),Hn(n,1024,1024,150,.75)}),e=Pt(1024,1024,n=>{n.fillStyle="#dcdcd4",n.fillRect(0,0,1024,1024),n.strokeStyle="#0a0b10";for(let s=0;s<46;s++){let r=K(1024),a=K(1024),o=K(6.3);for(let l=0;l<9;l++)n.lineWidth=K(.6,3),n.beginPath(),n.moveTo(r,a),o+=K(-.8,.8),n.lineTo(r+=Math.cos(o)*30,a+=Math.sin(o)*30),n.stroke()}Hn(n,1024,1024,120,.45)}),t=new Qn({color:new He(2.2,2.1,1.8),fog:!1});return{pano:new Qt({map:$a(i),roughness:.3,side:qt,vertexColors:!0}),pele:new Qt({map:$a(e),roughness:.24,vertexColors:!0,side:qt}),cabelo:new Qt({color:"#11131a",roughness:.45}),dente:new Qt({vertexColors:!0,roughness:.3}),ferro:new Qt({color:"#3a2c1c",metalness:.8,roughness:.45}),ponto:t}},cu=(i,e)=>{for(let t of["position","normal","color"])i.attributes[t]&&e.attributes[t]&&(i.morphAttributes[t]=[e.attributes[t]]);return i},Ka=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set(e,s*3);return i.setAttribute("color",new tn(n,3)),i},Ei=i=>xc(i.map(e=>{let t=e.index?e.toNonIndexed():e;return t.attributes.color?t:Ka(t,[1,1,1])})),Xn=(i,e,t,n)=>new ya(new ur(i),e,t,n),ls=(i,e)=>new Gn(i,14,12).translate(e.x,e.y,e.z),hu=(i,e,t,n)=>{let s=Math.abs(t.y)>.8?We(0,0,1):We(1,0,0);for(let r=0;r<5;r++){let a=r-2,o=e.clone().addScaledVector(s,a*.013),l=o.clone().addScaledVector(t,n*.45).addScaledVector(s,a*.02).add(We(0,.028,0)),c=l.clone().addScaledVector(t,n*(r%4?.62:.4)).addScaledVector(s,a*.008).add(We(0,-.055,0));i.push(Xn([o,l],4,.0075,6),ls(.0105,l),new yn(.0012,.0072,l.distanceTo(c),7).applyQuaternion(new Ln().setFromUnitVectors(We(0,1,0),c.clone().sub(l).normalize())).translate((l.x+c.x)/2,(l.y+c.y)/2,(l.z+c.z)/2))}},Nf=i=>{hn(5);let e=[],t=.076*(.15+.17*i),n=(.05+.3*i)*(1.2+.22*i)*.128,s=Math.max(.3,1-.36*(.1+.85*i)),r=(-.5-i*.12)*(1.2+.22*i)*.135;for(let o=0;o<2;o++)for(let l=0;l<24;l++){let c=(l+o*.5)/24*6.283,h=1-o*.2,u=K(.006,.0155)*(.55+i*.45),d=.135*(1.2+.22*i),f=Math.max(-.88*d,r+Math.sin(c)*n*h),p=Math.abs(f)/d,v=.8*.0972*(1-.42*p)*Math.sqrt(1-p*p),m=Math.max(-v,Math.min(v,Math.cos(c)*t*h));e.push(Ka(new Ki(.0027,u,7).translate(0,u*.35,0).rotateZ(c+Math.PI/2).rotateX(K(-.3,.3)).translate(m,f,.1215*Math.sqrt(1-p*p)*s-o*.012),o?[.4,.27,.16]:[.78,.66,.44]))}let a=Ei(e);return a.computeVertexNormals(),a},Ai=(i,e,{maos:t,rosto:n={},boca:s=.1,curva:r=0,dedos:a=.24})=>{hn(71);let o=[],l=[],c=[],h=[],u=[],d=[],f=[],p=We(0,1.81,.03),v=[[.52,0],[.5,.1],[.43,.4],[.33,.78],[.17,1.02],[.115,1.1],[.14,1.27],[.185,1.39],[.11,1.47],[.042,1.53],[.03,1.63],[.034,1.75]],m=new _i(new xi(v.map(C=>new le(...C))).getPoints(64),150,Math.PI),g=m.attributes.position,M=[];for(let C=0;C<g.count;C++){let N=g.getX(C),O=g.getY(C),X=g.getZ(C),V=Math.atan2(N,X),J=Math.max(0,1-O/1.05),Z=1+J*(.1*Math.sin(V*11+O*2)+.06*Math.sin(V*23+3));g.setXYZ(C,N*Z*(O>1.15&&O<1.46?1.12:1),O<.06?O+.12*Math.max(0,Math.sin(V*17)+Math.sin(V*7)):O,X*Z*.88);let re=qn(0,.55,O)*.75+.25,de=O>1.1?1-.8*qn(.35,.6,ki(V*3+9,O*5,3))*qn(1.05,1.45,O):1;M.push(re*de,re*de,re*de*1.04)}m.setAttribute("color",new ct(M,3)),m.computeVertexNormals(),o.push(m);let w={lagrimas:1,buraco:e==="constanca"?.5:0,oca:e==="mariana"},T=Math.max(1.15,s+.25),L=cu(yc({boca:s,...w}).scale(.135,.135,.135),yc({boca:T,...w}).scale(.135,.135,.135));if(e!=="mariana")for(let C of e==="constanca"?[-1]:[-1,1])d.push(new Gn(.0036,8,6).translate(C*.034,.013,.074));if(e==="mariana")for(let C=0;C<9;C++){let N=C/9*6.283+K(.4),O=.045+K(.02),X=We(Math.cos(N)*O*.4,-.015+Math.sin(N)*O*.5,-.02),V=We(Math.cos(N)*O,-.015+Math.sin(N)*O*1.15,.075),J=We(Math.cos(N)*(O+.036),-.02+Math.sin(N)*(O+.05),.085+K(.03));f.push(Xn([X,V,J],9,.0062,6),ls(.0075,V),new Ki(.0055,.02,6).rotateX(1.9).translate(J.x,J.y,J.z+.006))}if(e==="constanca")for(let[C,N]of[[.75,-.12],[-.6,-.05],[2.2,.02],[-2.4,-.1],[.15,-.2]]){let O=We(Math.sin(C)*.19,N,Math.cos(C)*.19);f.push(Xn([We(Math.sin(C)*.06,N-.12,Math.cos(C)*.05),We(Math.sin(C)*.13,N-.09,Math.cos(C)*.13),O],9,.009,7)),hu(f,O,We(Math.sin(C)*.25,.95,Math.cos(C)*.25).normalize(),.075)}let A=new Gn(1,60,40),_=A.attributes.position;for(let C=0;C<_.count;C++){let N=_.getX(C),O=_.getY(C),X=_.getZ(C),V=Math.atan2(N,X),J=1+.09*Math.sin(V*13+O*7)+.14*(ki(N*3+5,O*3+X,3)-.5);_.setXYZ(C,N*J*.118+O*.03,O*(e==="constanca"?.12:.17),X*J*.118)}A.computeVertexNormals(),c.push(A.rotateX(-.25).translate(0,e==="constanca"?.085:.125,-.062));for(let C=0;C<130;C++){let N=K(-1.9,1.9)+(K()<.5?Math.PI:0),O=Math.cos(N)>.2,X=Math.sin(N)*.1,V=Math.cos(N)*.1,J=K(.25,.8);O&&Math.abs(X)<.05&&K()<.9||h.push(Xn([We(X*.7,.13,V*.7),We(X*1.12,.05,V*1.18),We(X*1.25+K(-.02,.02),-J*.45,V*1.2),We(X*1.4+K(-.05,.05),-J,V*1.15+K(-.03,.03))],9,.0028,4))}if(e==="constanca"){for(let C=0;C<14;C++){let N=C/14*6.283,O=Math.cos(N),X=Math.sin(N);u.push(Xn([We(O*.2,-.2,X*.2),We(O*.205,.05,X*.205),We(O*.15,.24,X*.15),We(0,.33,0)],14,.005,5))}for(let[C,N]of[[-.2,.2],[-.02,.205],[.15,.186]])u.push(new ei(N,.0065,6,40).rotateX(Math.PI/2).translate(0,C,0));u.push(new ei(.03,.006,6,16).translate(0,.36,0))}t.forEach((C,N)=>{let O=N?1:-1,X=We(O*.185,1.4,0),V=We(...C),J=X.clone().lerp(V,.48).add(We(O*.13,.02,-.07)),Z=J.clone().lerp(V,.45);o.push(Xn([X,J,Z],22,.042,12),ls(.052,X)),l.push(Xn([Z,V],6,.019,9),ls(.03,V),ls(.034,J)),hu(l,V,V.clone().sub(J).normalize(),a)});let x=We(...t[1]);if(e==="leonor"){let C=new va(.03,.27,44,1,.35,2.45),N=C.attributes.position;for(let O=0;O<N.count;O++)N.setZ(O,O%2*.014),O>44&&K()<.16&&N.setXYZ(O,N.getX(O)*.7,N.getY(O)*.7,0);C.computeVertexNormals(),o.push(C.translate(x.x,x.y+.02,x.z+.06))}if(e==="mariana"){l.push(Ka(Xn([x.clone().add(We(0,-.12,.04)),x.clone().add(We(.01,.16,.06))],6,.004,5),[.03,.05,.03]));for(let C=0;C<16;C++){let N=C*2.4,O=.006+C*.0019;l.push(Ka(new Gn(.02,9,7).scale(1,.75,.45).rotateY(-N+1.57).translate(x.x+.01+Math.cos(N)*O,x.y+.18-C*.0012,x.z+.06+Math.sin(N)*O),[.42,.012,.016]))}}let E=new Ot,y=(C,N,O)=>{let X=new mt(C,N);return X.castShadow=X.receiveShadow=N!==i.ponto,O.add(X),X};for(let[C,N]of[[o,i.pano],[l,i.pele]]){let O=Ei(C),X=O.attributes.position;if(r){for(let V=0;V<X.count;V++){let J=X.getY(V),Z=X.getZ(V),re=r*qn(.95,1.3,J),de=Math.cos(re),Te=Math.sin(re),$e=J-1.02;J>.95&&X.setXYZ(V,X.getX(V),1.02+$e*de-Z*Te,Z*de+$e*Te)}O.computeVertexNormals()}y(O,N,E)}let I=new Ot,U=p.y-1.02;return I.name="cabeca",I.position.set(0,1.02+U*Math.cos(r)-p.z*Math.sin(r),p.z*Math.cos(r)+U*Math.sin(r)),I.rotation.set((n.x??0)+r*.4,n.y??0,n.z??0),I.userData.z=I.rotation.z,I.userData.x=I.rotation.x,y(L,i.pele,I),y(Ei(c),i.cabelo,I),y(Ei(h),i.cabelo,I).name="madeixas",e!=="mariana"&&y(cu(Nf(s),Nf(T)),i.dente,I),u.length&&y(Ei(u),i.ferro,I),d.length&&y(Ei(d),i.ponto,I),f.length&&(y(Ei(f),i.pele,I).name="extra"),E.add(I),E.scale.setScalar(1.12),E},Ff=(i,e,{alcance:t=0,boca:n=.5,inclina:s=0,curva:r=.2})=>{hn(19+Math.round(n*10));let a=2.02,o=d=>{let f=new _i(new xi([[.4,0],[.31,.45],[.24,.95],[.225,1.3],[.2,1.5],[.085,1.62],[.082,1.72],[.108,1.84],[.1,1.94],[.068,2],[.001,a]].map(m=>new le(...m))).getPoints(150),190,Math.PI),p=f.attributes.position,v=[];for(let m=0;m<p.count;m++){let g=p.getX(m),M=p.getY(m),w=p.getZ(m),T=1,L=Math.atan2(g,w),A=Math.max(0,1-M/1.62),_=Math.sin(L*9+ki(L*2+9,M,2)*5)*.5+Math.sin(L*21+M*2)*.25,x=1+(.05+A*.2)*_;if(g*=x*(M>1.25&&M<1.6?1.12:1),w*=x*.8,T-=.28*Math.max(0,-_),w>0){let O=Sn(Math.abs(g),M,.038,1.865,.021,.026),X=Sn(g,M,0,1.745-d*.02,.022+d*.004,.016+d*.034),V=Sn(g,M,0,1.815,.012,.03),J=Sn(Math.abs(g),M,.055,1.77,.02,.045);w+=V*.022-O*.05-X*.075-J*.022,T-=Math.min(.975,qn(.2,.7,O)+qn(.25,.6,X)+J*.25);for(let[Z,re]of[[-.036,1.42],[.041,1.2],[.004,1]])M<(Z===.004?1.73:1.85)&&M>re&&(T*=1-.75*Math.exp(-(((g-Z-Math.sin(M*15+Z*90)*.006)/(.007+(1.85-M)*.022))**2))*qn(re,re+.35,M))}T*=(.25+.75*qn(0,.75,M))*(.72+.4*ki(L*4+3,M*4,3));let E=s*qn(1.5,1.72,M),y=g*Math.cos(E)-(M-1.6)*Math.sin(E)*(M>1.5?1:0),I=M<.05?M+.09*Math.max(0,Math.sin(L*9)+Math.sin(L*4)):M-Math.abs(g*Math.sin(E)),U=r*qn(1,1.5,M),C=I-1.1;if(M>1){let O=w;w=O*Math.cos(U)+C*Math.sin(U),I=1.1+C*Math.cos(U)-O*Math.sin(U)}T=Math.max(.015,T),p.setXYZ(m,y,I,w);let N=w>0?Math.min(.8,Sn(g,M,0,1.68-d*.03,.06,.12)+Sn(g,M,.01,1.45,.05,.2)*.6):0;v.push(T,T*(.97-N*.55),T*(.9-N*.6))}return f.setAttribute("color",new ct(v,3)),f.computeVertexNormals(),f},l=new mt(cu(o(n),o(n+2)),i),c=[],h=[],u=new Ot;for(let d of[-1,1]){let f=We(d*.17,1.4,.1),p=t?We(d*.17,1.3+d*.06,.24+t*.42):We(d*.3,.72,.16),v=f.clone().lerp(p,.5).add(We(d*.07,-.05,-.02)),m=Xn([f,v,p.clone().lerp(v,.25)],20,.05,14),g=m.attributes.position;for(let M=0;M<g.count;M++){let w=Math.floor(M/15)/20;g.setY(M,g.getY(M)-(g.getY(M)<1.4,0)-(M%15>6?w*(t?.13:.02):0))}m.computeVertexNormals(),h.push(Ka(m,[.6,.58,.54])),c.push(Xn([v,p],6,.018,8)),hu(c,p,p.clone().sub(v).normalize(),.27)}for(let[d,f]of[[Ei(c),e],[Ei(h),i]]){let p=new mt(d,f);p.castShadow=p.receiveShadow=!0,u.add(p)}return l.castShadow=l.receiveShadow=!0,u.add(l),u},Of=i=>{hn(29);let e=new Ot;for(let t of[-1,1]){let n=[],s=We(t*.27,-.07,-.34),r=We(t*.5,-.42,-.12);n.push(Xn([r,We(t*.43,-.24,-.24),s],14,.021,10),ls(.031,s));for(let o=0;o<5;o++){let l=-.35+o*.33,c=Math.cos(l),h=Math.sin(l),u=s.clone().add(We(0,o*.012-.02,0)),d=u.clone().add(We(-t*.035*c,.12*h+.045,-.02)),f=d.clone().add(We(-t*.085*c,.035*h,.02)),p=f.clone().add(We(-t*.075,-.012,.05));n.push(Xn([u,d,f],12,.0085,7),ls(.0125,d),ls(.0105,f),new yn(8e-4,.0078,f.distanceTo(p),7).applyQuaternion(new Ln().setFromUnitVectors(We(0,1,0),p.clone().sub(f).normalize())).translate((f.x+p.x)/2,(f.y+p.y)/2,(f.z+p.z)/2))}let a=new mt(Ei(n),i.pele);a.userData.q=t,e.add(a)}return e};var du=We(-1,.56,.22).normalize(),zf=[[12.6,-25.4,0],[15.4,-24.6,0],[17.4,-25.8,1],[13.2,-27.6,1],[15.4,-27.2,0],[17.4,-28.4,1],[12.4,-29.8,0],[15,-29.6,1],[16.8,-30.6,0]],Bf=zf.flatMap(([i,e,t])=>[[i,e,t,1],[i,e,t,-1]]),Sc={},kf=[1,5];{let i=1;for(let e=0;e<8;e++)for(let t of[-1,1]){if(t>0&&kf.includes(e))continue;let n=e===7?t<0?"tapado":"vazio":null;Sc[n??i++]={lado:t,x:t*2.58,z:-2-4*e}}}var Mv=(i,e,t,n,s,r)=>{let a=i.distanceTo(e),o=new yn(n,t,a,24,1,!0);o.translate(0,a/2,0);let l=new Dt({transparent:!0,depthWrite:!1,side:qt,blending:Vn,uniforms:{c:{value:new He(s)},o:{value:r},L:{value:a}},vertexShader:"varying vec3 n,v;varying float h;uniform float L;void main(){h=position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,v;varying float h;uniform vec3 c;uniform float o;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.8);float a=e*pow(clamp(1.-h,0.,1.),1.1)*o*smoothstep(.3,1.6,length(v));gl_FragColor=vec4(c*a,a);}"}),c=new mt(o,l);return c.position.copy(i),c.quaternion.setFromUnitVectors(We(0,1,0),e.clone().sub(i).normalize()),c},uu=class{constructor(){this.lotes=new Map}por(e,t,n){let s=e+t.uuid;this.lotes.has(s)||this.lotes.set(s,{zona:e,mat:t,geos:[]}),this.lotes.get(s).geos.push(n.index?n.toNonIndexed():n)}caixa(e,t,n,s,r,a,o,l,c={}){let h=c.redondo?new _c(n,s,r,2,c.redondo):new nn(n,s,r),u=h.attributes.uv,d=t.userData.metros;if(!c.redondo){let f=[[r,s],[r,s],[n,r],[n,r],[n,s],[n,s]];for(let p=0;p<u.count;p++){let v=f[p/4|0];u.setXY(p,u.getX(p)*v[0]/d+a*.13,u.getY(p)*v[1]/d)}}c.rx&&h.rotateX(c.rx),c.rz&&h.rotateZ(c.rz),c.ry&&h.rotateY(c.ry),h.translate(a,o,l),this.por(e,t,h)}forma(e,t,n,s,r,a,o=0){o&&n.rotateY(o),n.translate(s,r,a),this.por(e,t,n)}fechar(e){let t={};for(let{zona:n,mat:s,geos:r}of this.lotes.values()){let a=new mt(xc(r),s);a.castShadow=n!=="chao",a.receiveShadow=!0,(t[n]??=new Ot).add(a)}for(let n of Object.values(t))e.add(n);return t}},Mc=(i,e,t,n,s,r,a,o,l,c=[])=>{let u=[r,a,...c.flatMap(f=>[f.a0,f.a1])].sort((f,p)=>f-p),d=(f,p,v,m)=>{if(p-f<.001||m-v<.001)return;let g=(f+p)/2,M=p-f,w=m-v,T=s+l*.14/2;n==="x"?i.caixa(e,t,M,w,.14,g,v+w/2,T):i.caixa(e,t,.14,w,M,T,v+w/2,g)};for(let f=0;f<u.length-1;f++){let p=u[f],v=u[f+1],m=c.find(g=>g.a0<=p+.001&&g.a1>=v-.001);m?(d(p,v,0,m.y0),d(p,v,m.y1,o)):d(p,v,0,o)}},Sv=()=>new Promise(i=>setTimeout(i)),Gf=async(i,e,t,n)=>{hn(41);let s=new uu,r=s.caixa.bind(s),a=(x,E)=>Rr.flatMap(y=>{let I=un[x],U=(C,N)=>Math.abs(C-N)<.45;return y.eixo==="z"&&(E==="n"||E==="s")&&y.x0>=I.x0&&y.x1<=I.x1&&U(E==="n"?I.z0:I.z1,(y.z0+y.z1)/2)?[{a0:y.x0,a1:y.x1,y0:0,y1:y.alto}]:y.eixo==="x"&&(E==="e"||E==="o")&&y.z0>=I.z0&&y.z1<=I.z1&&U(E==="o"?I.x0:I.x1,(y.x0+y.x1)/2)?[{a0:y.z0,a1:y.z1,y0:0,y1:y.alto}]:[]});for(let x in un){let E=un[x],y=x==="galeria"?"galeria":"casa",I=x==="corredor"?e.padrao:x==="quarto"||x==="jantar"?e.parede:e.gesso,U=x==="galeria"?Array.from({length:8},(V,J)=>({a0:-2-4*J-.7,a1:-2-4*J+.7,y0:2.65,y1:4.75})):[];Mc(s,y,I,"x",E.z0,E.x0-.14,E.x1+.14,E.alto,-1,a(x,"n")),Mc(s,y,I,"x",E.z1,E.x0-.14,E.x1+.14,E.alto,1,a(x,"s")),Mc(s,y,I,"z",E.x0,E.z0,E.z1,E.alto,-1,[...a(x,"o"),...U]),Mc(s,y,I,"z",E.x1,E.z0,E.z1,E.alto,1,a(x,"e"));let C=E.x1-E.x0,N=E.z1-E.z0,O=(E.x0+E.x1)/2,X=(E.z0+E.z1)/2;if(r(y,x==="corredor"?e.gesso:e.madeira,C+.3,.14,N+.3,O,E.alto+.07,X),x!=="galeria"&&r("chao",x==="corredor"?e.pedra:e.soalho,C,.1,N,O,-.05,X),x!=="corredor")for(let V=E.z0+1.3;V<E.z1;V+=2)r(y,e.madeira,C,.18,.2,O,E.alto-.09,V);if(x!=="galeria"&&x!=="corredor")for(let[V,J,Z,re]of[[C,.04,O,E.z0+.02],[.04,N,E.x1-.02,X]])r("casa",e.madeira,V,.16,J,Z,.08,re)}for(let x of Rr){let E=x.x1-x.x0,y=x.z1-x.z0,I=(x.x0+x.x1)/2,U=(x.z0+x.z1)/2;if(r("chao",e.pedra,E+(x.eixo==="x"?.02:0),.1,y+(x.eixo==="z"?.02:0),I,-.047,U),x.eixo==="z"){for(let C of[-1,1])r("casa",e.pedra,.16,x.alto+.16,y+.1,I+C*(E/2+.07),x.alto/2+.08,U);r("casa",e.pedra,E+.3,.2,y+.12,I,x.alto+.1,U)}else{for(let C of[-1,1])r("casa",e.pedra,E+.1,x.alto+.16,.16,I,x.alto/2+.08,U+C*(y/2+.07));r("casa",e.pedra,E+.12,.2,y+.3,I,x.alto+.1,U)}}for(let x=0;x<8;x++){let E=-2-4*x;for(let y of[-1,1])x&&r("galeria",e.pedra,.12,5.2,.3,y*2.56,2.6,E+2),!(y>0&&kf.includes(x))&&(r("galeria",e.pedra,.08,.28,3.7,y*2.57,.14,E),r("galeria",e.pedra,.1,.1,3.7,y*2.56,2.24,E));for(let y of[-.35,0,.35])r("galeria",e.madeira,.05,2.1,.045,-2.68,3.7,E+y);for(let y=1;y<4;y++)r("galeria",e.madeira,.05,.045,1.4,-2.68,2.65+y*.52,E);r("galeria",e.ouro,.07,1.7,1.3,2.57,3.6,E),r("galeria",e.tela,.08,1.46,1.06,2.56,3.6,E)}for(let[x,E,y]of[[-32,1,"galeria"],[7,-1,"casa"]]){r(y,e.pedra,2.3,3,.1,0,1.5,x+E*.03);for(let I of[-1,1]){r(y,e.movel,.86,2.6,.1,I*.45,1.3,x+E*.09);for(let U of[.7,1.85])r(y,e.madeira,.58,.8,.04,I*.45,U,x+E*.15)}s.forma(y,e.ouro,new Gn(.05,14,10),.12,1.15,x+E*.2)}let o=new En(3.7,2.5,90,12),l=o.attributes.position;for(let x=0;x<l.count;x++)l.setZ(x,.06+.035*Math.sin(l.getX(x)*9)+.02*Math.sin(l.getX(x)*23));o.computeVertexNormals();let c=new mt(o,e.pano);c.position.set(-2.58,1.25,Sc.tapado.z),c.rotation.y=Math.PI/2,c.receiveShadow=!0,i.add(c);let h=(x,E,y,I,U,C=e.movel)=>{r("casa",C,y,.06,I,x,U-.03,E);for(let N of[-1,1])for(let O of[-1,1])r("casa",C,.08,U-.06,.08,x+N*(y/2-.08),(U-.06)/2,E+O*(I/2-.08));r("casa",C,y-.16,.1,I-.16,x,U-.12,E),Yt(x-y/2,x+y/2,E-I/2,E+I/2,!1)};h(-1.9,3.4,1.8,.95,.86),h(3.35,4.2,.95,2.4,.86);for(let x=0;x<16;x++)r("casa",K()<.3?e.barro:e.padrao,.145,.016,.145,3.35+K(-.3,.3),.87+x%3*.017,4.2+K(-1,1),{ry:K(3)});let u=(x,E,y,I,U,C,N)=>s.forma("casa",x,new yn(y,E,I,20),U,C+I/2,N);for(let x=0;x<7;x++)u(x%2?e.barro:e.gesso,.05,.065,.13,-3.75,1.36,1.4+x*.36),u(e.barro,.07,.05,.2,-3.75,1.86,1.5+x*.42);for(let x of[1.33,1.83])r("casa",e.movel,.34,.04,3,-3.82,x,2.6);r("casa",e.movel,.7,1.95,1.5,3.62,.98,1.6),Yt(3.2,4,.8,2.4),r("casa",e.movel,1,.5,2,-3.4,.25,5.6),r("casa",e.pano,.98,.16,1.96,-3.4,.56,5.6,{redondo:.07}),Yt(-4,-2.85,4.5,6.7,!1);let d=(x,E,y,I)=>{let U=I>y;r("casa",e.movel,y,.1,I,x,.05,E),r("casa",e.movel,y,.08,I,x,2.96,E);for(let C=0;C<3;C++)r("casa",e.livros,U?y*.8:y-.08,.9,U?I-.08:I*.8,x,.55+C*.96,E);for(let C=1;C<3;C++)r("casa",e.movel,y,.05,I,x,.06+C*.96,E);for(let C of[-1,1])r("casa",e.movel,U?y:.06,3,U?.06:I,x+(U?0:C*y/2),1.5,E+(U?C*I/2:0));Yt(x-y/2,x+y/2,E-I/2,E+I/2)};d(10.38,-3.75,.42,2.7),d(10.38,-8.35,.42,2.4),d(5.2,-2.22,3.4,.42),d(8.6,-2.22,2.6,.42),d(4.9,-9.58,3,.42),d(8.05,-5.7,.5,2.6),h(5.7,-6.1,2.1,1.05,.8),r("casa",e.movel,.5,.06,.5,5.6,.46,-7.1),r("casa",e.movel,.5,.65,.06,5.6,.8,-7.34),Yt(5.35,5.85,-7.38,-6.85,!1);for(let[x,E,y]of[[8.72,-12,.5],[8.68,-12.55,.42],[7.3,-15.4,.55]])r("casa",e.madeira,y,y,y,x,y/2,E,{ry:K(.3)}),Yt(x-y/2,x+y/2,E-y/2,E+y/2,!1);for(let x=0;x<6;x++)r("casa",e.ferro,.05,.05,.08,7.05,1.8,-11.4-x*.5),x%2&&r("casa",e.pano,.05,.9,.3,7.06,1.35,-11.4-x*.5,{redondo:.02});let f=new dr([[0,0],[2.3,0],[2.2,.45],[1.2,.62],[.7,.95],[0,1]].map(x=>new le(...x))),p=new _a(f,{depth:.24,bevelEnabled:!1});p.rotateX(-Math.PI/2),s.forma("casa",e.movel,p,6,.68,-24.6);for(let[x,E]of[[6.12,-24.72],[6.12,-25.45],[8.1,-24.75]])r("casa",e.movel,.08,.7,.08,x,.35,E);r("casa",e.cera,.18,.03,.84,5.9,.82,-25.1);for(let x=0;x<17;x++)r("casa",e.preto,.1,.03,.022,5.94,.845,-24.72-x*.046);Yt(5.75,8.35,-25.65,-24.55,!1),r("casa",e.movel,.4,.5,.75,5.2,.25,-25.1),Yt(5,5.4,-25.5,-24.7,!1);let v=(x,E,y,I)=>{let U=new _i(new xi([[I*1.35,0],[I*1.12,y*.3],[I,y*.62],[I*.9,y*.76],[I*.36,y*.86],[I*.34,y*.95],[.001,y]].map(N=>new le(...N))).getPoints(40),64),C=U.attributes.position;for(let N=0;N<C.count;N++){let O=Math.atan2(C.getX(N),C.getZ(N)),X=1+Math.max(0,1-C.getY(N)/y)*(.1*Math.sin(O*7)+.05*Math.sin(O*15+1));C.setX(N,C.getX(N)*X),C.setZ(N,C.getZ(N)*X*.86)}U.computeVertexNormals(),s.forma("casa",e.pano,U,x,0,E,K(3)),Yt(x-I,x+I,E-I,E+I)};v(4,-27.2,1.1,.5),v(18.2,-11.2,1.2,.55),r("casa",e.ouro,1.5,2.3,.08,6.4,1.6,-27.95),r("casa",e.preto,1.3,2.1,.1,6.4,1.6,-27.94);for(let[x,E,y]of[[4.2,-19.2,.3],[5.2,-19,-.2],[6.2,-19.3,.5]]){r("casa",e.movel,.46,.06,.46,x,.46,E,{ry:y}),r("casa",e.movel,.46,.6,.05,x,.78,E+.2);for(let I of[-1,1])for(let U of[-1,1])r("casa",e.movel,.05,.44,.05,x+I*.18,.22,E+U*.18);Yt(x-.25,x+.25,E-.25,E+.27,!1)}h(15,-6.6,1.35,5.4,.78);let m=(x,E,y)=>{let I=(N,O)=>[x+N*Math.cos(y)+O*Math.sin(y),E-N*Math.sin(y)+O*Math.cos(y)];r("casa",e.movel,.44,.05,.44,x,.46,E,{ry:y});let[U,C]=I(0,.2);r("casa",e.movel,.44,.72,.05,U,.84,C,{ry:y});for(let N of[-1,1])for(let O of[-1,1]){let[X,V]=I(N*.18,O*.18);r("casa",e.movel,.045,.45,.045,X,.22,V)}Yt(x-.22,x+.22,E-.22,E+.22,!1)};for(let x=0;x<6;x++)for(let E of[-1,1]){let y=-4.45-x*.86;x===3&&E>0||m(15+E*(.95+K(.12)),y,E*Math.PI/2+K(-.15,.15)),u(e.loica,.07,.13,.02,15+E*.42,.78,y),K()<.6&&u(e.vidro,.03,.035,.13,15+E*.2,.78,y+.13)}m(15,-9.75,Math.PI),r("casa",e.vermelho,.42,.004,5,15,.783,-6.6);for(let x of[2.5,2.75])s.forma("casa",e.ferro,new ei(x>2.6?.3:.6,.02,8,30).rotateX(1.57),15,x,-6.6);r("casa",e.ferro,.02,1.5,.02,15,3.25,-6.6);for(let x=0;x<8;x++)u(e.cera,.016,.014,.12,15+Math.cos(x*.785)*.6,2.5,-6.6+Math.sin(x*.785)*.6);r("casa",e.movel,.42,1.5,.55,18.74,.75,-4),r("casa",e.movel,.46,.75,.62,18.74,1.86,-4),r("casa",e.vidro,.02,1,.3,18.52,.85,-4),s.forma("casa",e.loica,new yn(.23,.23,.02,32).rotateZ(1.57),18.5,1.88,-4),r("casa",e.preto,.01,.17,.02,18.485,1.95,-4,{rx:.4}),r("casa",e.preto,.01,.12,.025,18.485,1.86,-4.05,{rx:1.2}),Yt(18.45,19,-4.35,-3.65),r("casa",e.pedra,.4,1.35,.3,18.8,.67,-7.2),r("casa",e.pedra,.4,1.35,.3,18.8,.67,-9),r("casa",e.pedra,.5,.25,2.3,18.75,1.45,-8.1),r("casa",e.preto,.1,1.3,1.5,18.94,.65,-8.1),Yt(18.5,19,-9.2,-7,!1),r("casa",e.movel,1.9,.95,.5,12.4,.48,-11.7),Yt(11.45,13.35,-11.95,-11.45,!1);for(let x=0;x<5;x++)u(e.loica,.05,.075,.13,11.8+x*.3,.955,-11.75);for(let x of[12.2,17.8]){r("casa",e.pano,.85,.2,1.8,x,.5,-20.7,{redondo:.07});for(let E of[-19.75,-21.65]){for(let y of[-.45,-.22,0,.22,.45])r("casa",e.ferro,.025,1.05,.025,x+y,.52,E);r("casa",e.ferro,.95,.035,.035,x,1.05,E)}r("casa",e.ferro,.9,.05,1.9,x,.36,-20.7),Yt(x-.5,x+.5,-21.75,-19.65,!1)}r("casa",e.movel,.4,.05,4.2,18.78,1.3,-16),r("casa",e.movel,.4,.05,4.2,18.78,.7,-16),Yt(18.55,19,-18.1,-13.9,!1);for(let x=0;x<11;x++){let E=-14.2-x*.37,y=x%2?1.33:.73,I=K(.2,.3);s.forma("casa",x%3?e.pano:e.vermelho,new Ki(I*.42,I,16),18.76,y+I/2,E);let U=yc({malha:44,boca:x%4?0:.4,buraco:x===6?.6:0});U.deleteAttribute("color"),U.scale(.075,.075,.075),U.rotateZ(K(-.4,.4)),s.forma("casa",e.loica,U,18.74,y+I+.05,E,-Math.PI/2+K(-.2,.2))}r("casa",e.movel,1.1,.7,.6,11.9,.35,-16),r("casa",e.gesso,.95,.8,.45,11.9,1.1,-16);for(let x of[-1,1])r("casa",e.vermelho,.62,.04,.55,11.9+x*.25,1.66,-16,{rz:-x*.62});for(let x=0;x<6;x++)r("casa",e.preto,.14,.18,.02,11.6+x%3*.3,.92+(x/3|0)*.34,-15.77);Yt(11.35,12.45,-16.3,-15.7),h(15.8,-16.6,1,.7,.55);for(let[x,E]of[[15.2,-15.8],[16.5,-15.9]])r("casa",e.movel,.32,.05,.32,x,.32,E),r("casa",e.movel,.28,.3,.28,x,.15,E),Yt(x-.16,x+.16,E-.16,E+.16,!1);for(let[x,E,y]of zf)r("casa",e.movel,y?.1:1.7,2.5,y?1.7:.1,x,1.25,E),r("casa",e.vidro,y?.12:1.7-.2,2.2,y?1.7-.2:.12,x,1.27,E),Yt(x-(y?.08:1.7/2),x+(y?.08:1.7/2),E-(y?1.7/2:.08),E+(y?1.7/2:.08));let g=(x,E,y,I=3)=>{for(let U=0;U<I;U++){let C=(U-(I-1)/2)*.13,N=.16+U%2*.05;u(e.ouro,.03,.02,.1,x+C,E+.02,y),u(e.cera,.018,.016,N,x+C,E+.12,y)}r("casa",e.ouro,I*.13,.025,.08,x,E+.012,y)};g(-2.4,.86,3.25),g(6.35,.8,-6.3);let M=s.fechar(i),w=new mt(new En(5.2,32),e.xadrez),T=w.geometry.attributes.uv;for(let x=0;x<T.count;x++)T.setXY(x,T.getX(x)*2,T.getY(x)*(32/2.6));w.rotation.x=-Math.PI/2,w.position.set(0,0,-16),w.receiveShadow=!0,i.add(w);let L={};for(let x of Is){let E=new Ot,y=x.eixo==="z",I=new mt(new nn(y?1.4:.09,2.4,y?.09:1.4),e.movel);I.castShadow=I.receiveShadow=!0,E.add(I);for(let C of[-.55,.55]){let N=new mt(new nn(y?1.05:.13,.8,y?.13:1.05),e.madeira);N.position.y=C,N.receiveShadow=!0,E.add(N)}let U=new mt(new Gn(.05,14,10).scale(1,1,1),e.ouro);for(let C of[-1,1]){let N=U.clone();N.position.set(y?.55:C*.09,-.1,y?C*.09:.55),E.add(N)}E.position.set(x.x,1.2,x.z),i.add(E),Cf(x),L[x.id]=E}let A={},_=Object.keys(Sc);for(let[x,E]of _.entries()){let y=Sc[E],I=new Ir(+E||0,t==="baixa"?768:1280);I.textura=new Tn(I.canvas),I.textura.colorSpace=Gt,I.textura.anisotropy=8;let U=new mt(new En(3.68,1.84),new Qt({map:I.textura,bumpMap:I.textura,bumpScale:.5,roughness:.27}));U.position.set(y.x,1.24,y.z),U.rotation.y=-y.lado*Math.PI/2,U.receiveShadow=!0,i.add(U),A[E]={painel:I,mesh:U,...y},n((x+1)/_.length),await Sv()}if(t!=="baixa"){e.xadrez.transparent=!0,e.xadrez.opacity=.8;let x=new Ot;x.scale.y=-1,x.add(M.galeria.clone(),...Object.values(A).map(E=>E.mesh.clone())),x.traverse(E=>{E.castShadow=!1}),i.add(x),i.userData.espelho=x}for(let x=0;x<8;x++){let E=-2-4*x,y=We(-2.62,3.7,E);i.add(Mv(y,y.clone().addScaledVector(du,-5.9),.62,.8,"#7f9fee",.15))}return{paineis:A,panoMesh:c,grupos:M,portas:L}};var Lr=class{constructor(e,{tipo:t,painel:n=0,zona:s=null,poses:r,cara:a,veloz:o=1,casa:l,reflete:c}){Object.assign(this,{tipo:t,painel:n,zona:s,cara:a,veloz:o,casa:l,pano:t==="coberto",x:l[0],z:l[1],ativa:!1,mexe:!1,vista:!1,graca:1,desde:0,espera:0,olhada:0,fora:0,susto:0}),this.corpo=new Ot,this.corpo.add(...r),e.add(this.corpo),c&&(this.reflexo=this.corpo.clone(),this.reflexo.traverse(h=>{h.castShadow=!1}),this.reflexo.scale.y=-1,e.add(this.reflexo)),this.vivas=[this.corpo,this.reflexo].filter(Boolean).map(h=>h.children.map(u=>{let d=[];u.traverse(p=>{p.morphTargetInfluences?.length&&d.push(p)});let f=u.getObjectByName("cabeca");return{bocas:d,cab:f,z:f?.rotation.z??0,x:f?.rotation.x??0,extra:u.getObjectByName("extra"),madeixas:u.getObjectByName("madeixas")}})),this.pose(0),this.corpo.visible=!1,this.reflexo&&(this.reflexo.visible=!1)}pose(e){this.atual=e;for(let t of[this.corpo,this.reflexo])t?.children.forEach((n,s)=>{n.visible=s===Math.min(e,t.children.length-1)})}expressao(e,t=0,n=0){this.abre=e;for(let s of this.vivas){let r=s[Math.min(this.atual,s.length-1)];for(let a of r.bocas)a.morphTargetInfluences[0]=e;r.cab&&(r.cab.rotation.z=r.z+t,r.cab.rotation.x=r.x+n,r.madeixas&&(r.madeixas.rotation.z=-r.cab.rotation.z*.92)),r.extra&&this.tipo==="mariana"&&r.extra.scale.set(1+e*.25,1+e*.25,1+e*.8)}}alturaCara(){let e=this.vivas[0][Math.min(this.atual,this.vivas[0].length-1)].cab;return e?(this.corpo.updateMatrixWorld(!0),e.getWorldPosition(new z).y-this.corpo.position.y-.03):this.cara}por(e,t){this.x=e,this.z=t,this.desde=0,this.olhada=0,this.corpo.position.set(e,0,t)}acordar(e=this.casa[0],t=this.casa[1],n=1.5){this.ativa=!0,this.espera=n,this.por(e,t),this.pose(0),this.corpo.visible=!0}adormecer(){this.ativa=!1,this.mexe=!1,this.corpo.visible=!1}olharPara(e,t){this.corpo.rotation.y=Math.atan2(e-this.x,t-this.z)}refletir(e){let t=this.reflexo;t&&(t.visible=e&&this.corpo.visible,t.position.copy(this.corpo.position).setY(-this.corpo.position.y),t.rotation.copy(this.corpo.rotation))}},Vf=(i,e,t)=>{let n=Uf(),s=e.pano.clone();s.vertexColors=!0,s.side=qt;let r={2:new Lr(i,{tipo:"constanca",painel:2,cara:1.62,veloz:.95,casa:[17,-10.6],reflete:t,poses:[Ai(n,"constanca",{maos:[[-.27,.72,.12],[.25,.7,.16]],rosto:{z:.3}}),Ai(n,"constanca",{maos:[[-.3,1,.42],[.24,.75,.2]],rosto:{z:-.5,y:.25},boca:.4,curva:.18}),Ai(n,"constanca",{maos:[[-.2,1.42,.52],[.22,1.36,.55]],rosto:{z:.35,x:-.2},boca:1,curva:.3,dedos:.3})]}),5:new Lr(i,{tipo:"mariana",painel:5,cara:1.62,veloz:.8,casa:[4.4,-25.6],reflete:t,poses:[Ai(n,"mariana",{maos:[[-.25,.66,.1],[.14,1.12,.3]],rosto:{x:.35}}),Ai(n,"mariana",{maos:[[-.42,.95,.3],[.2,1.05,.36]],rosto:{z:.6,x:.1},curva:.3,dedos:.32}),Ai(n,"mariana",{maos:[[-.24,1.4,.5],[.24,1.4,.5]],rosto:{z:-.25,x:-.25},curva:.35,dedos:.34})]}),7:new Lr(i,{tipo:"leonor",painel:7,cara:1.62,veloz:1.2,casa:[0,-28],reflete:t,poses:[Ai(n,"leonor",{maos:[[-.3,.7,.1],[.24,1.2,.28]],rosto:{z:.18},boca:.15}),Ai(n,"leonor",{maos:[[-.34,1.05,.45],[.3,1,.25]],rosto:{z:.75},boca:.6,curva:.25,dedos:.3}),Ai(n,"leonor",{maos:[[-.2,1.42,.55],[.25,1.3,.42]],rosto:{z:-.3,x:-.22},boca:1.25,curva:.3,dedos:.32})]})},a=e.loica.clone();a.vertexColors=!0,a.color.set("#b9ab93");let o=[[{boca:.3,inclina:.25},{boca:.8,inclina:-.3,curva:.35},{alcance:1,boca:1.5,inclina:.2,curva:.4}],[{boca:.6,inclina:-.45,curva:.3},{alcance:.7,boca:1,inclina:.35,curva:.3},{alcance:1.1,boca:1.8,inclina:-.25,curva:.45}]].map(c=>c.map(h=>Ff(s,a,h))),l=[["galeria",.3,-21],["biblioteca",9.6,-5.9],["musica",9.6,-20.4],["musica",4.2,-23.6],["jantar",12,-9.6],["espelhos",14.2,-31],["espelhos",18.2,-26]].map(([c,h,u],d)=>new Lr(i,{tipo:"coberto",zona:c,cara:1.68,veloz:.75,casa:[h,u],reflete:t,poses:o[d%2].map(f=>f.clone())}));return{damas:r,cobertos:l,garras:Of(n)}};var ja=(i,e,t,n,s,r)=>{i.fillStyle=r,i.font=`${s}px Bodoni, serif`;for(let a of n)i.save(),i.translate(e+K(-3,3),t+K(-6,6)),i.rotate(K(-.12,.12)),i.fillText(a,0,0),i.restore(),K()<.35&&i.fillRect(e+s*.2,t,K(1.5,4),K(20,110)),e+=i.measureText(a).width*K(.95,1.08)},Hf=(i,e,t,n,s)=>{i.save(),i.translate(e,t),i.scale(n,n),i.rotate(K(-.4,.4)),i.fillStyle="rgba(52,7,5,.8)",i.beginPath(),i.ellipse(0,0,26,32,0,0,7),i.fill();for(let a=0;a<5;a++){let o=-.75+a*.36,l=a?74-Math.abs(a-2.4)*9:48;i.save(),i.rotate(o),i.beginPath(),i.ellipse(0,-28-l/2,7.5,l/2,0,0,7),i.fill(),i.restore()}let r=i.createLinearGradient(0,0,0,s);r.addColorStop(0,"rgba(52,7,5,.7)"),r.addColorStop(1,"rgba(52,7,5,0)"),i.fillStyle=r;for(let a=-2;a<3;a++)i.fillRect(a*11-4,10,7,s*K(.6,1));i.restore()},bv=[[7.02,1.6,-15.8,Math.PI/2,1.9,1.3,i=>{for(let e=0;e<5;e++)Hf(i,90+e*85,130+K(-40,60),K(.75,1.05),K(120,260))}],[8.98,1.5,-15.6,-Math.PI/2,2,1,i=>ja(i,20,150,"n\xE3o corras",84,"rgba(48,8,6,.85)")],[3.02,1.9,-25.6,Math.PI/2,3,1.5,i=>{ja(i,20,110,"ela canta quando",58,"rgba(20,14,12,.85)"),ja(i,40,210,"apagas a luz",66,"rgba(48,8,6,.85)")}],[17,1.8,-11.98,0,2.6,1.3,i=>{ja(i,20,130,"treze \xE0 mesa",78,"rgba(48,8,6,.85)"),Hf(i,430,170,.7,180)}],[11.02,1.75,-17.9,Math.PI/2,2.4,1.6,i=>{i.strokeStyle="rgba(200,190,170,.75)",i.lineWidth=6;for(let e=0;e<6;e++){let t=50+e*80,n=e===4?210:95;i.beginPath(),i.arc(t,330-n,17,0,7),i.moveTo(t,347-n),i.lineTo(t,300),i.moveTo(t-26,380-n*1),i.lineTo(t+26,370-n),i.moveTo(t,300),i.lineTo(t-16,340),i.moveTo(t,300),i.lineTo(t+16,340),i.stroke(),e===4&&(i.fillStyle="rgba(48,8,6,.9)",i.beginPath(),i.arc(t,330-n,17,0,7),i.fill())}}],[-1.6,1.7,6.98,Math.PI,2.6,1.2,i=>{i.strokeStyle="rgba(20,14,12,.8)",i.lineWidth=4;for(let e=0;e<9;e++)for(let t=0;t<5;t++){let n=40+e%5*92,s=40+(e/5|0)*90;i.beginPath(),t<4?(i.moveTo(n+t*14,s),i.lineTo(n+t*14+K(-4,4),s+60)):(i.moveTo(n-8,s+48),i.lineTo(n+52,s+10)),i.stroke()}}],[18.98,1.6,-27,-Math.PI/2,2.8,1.4,i=>ja(i,20,160,"olha outra vez",78,"rgba(48,8,6,.85)")]],bc=class{constructor(e,{lua:t,ceu:n,som:s,qualidade:r,reduzir:a,vulto:o}){Object.assign(this,{lua:t,ceu:n,som:s,reduzir:a,vulto:o,base:t.intensity,prox:14,fase:-1}),hn(91);for(let[u,d,f,p,v,m,g]of bv){let M=new Tn(Pt(512,Math.round(512*m/v),g));M.colorSpace=Gt;let w=new mt(new En(v,m),new Qt({map:M,transparent:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2}));w.position.set(u,d,f),w.rotation.y=p,w.translateZ(.012),w.receiveShadow=!0,e.add(w)}if(this.u={t:{value:0},vela:{value:new z},luz:{value:0},raio:{value:0}},r!=="baixa"){let u=new Dt({transparent:!0,depthWrite:!1,uniforms:this.u,vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 p;uniform float t,luz,raio;uniform vec3 vela;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=p.xz*.55+vec2(t*.05,t*.035)+p.y*3.;float k=n(q)*.55+n(q*2.3-t*.06)*.3+n(q*5.1)*.15;k=smoothstep(.36,.8,k);float d=distance(p,vela),perto=smoothstep(.5,2.2,distance(p,cameraPosition));vec3 c=vec3(.028,.036,.06)*(1.+raio*3.)+vec3(.5,.22,.07)*luz*exp(-d*.75);gl_FragColor=vec4(c,k*.34*perto);}"});for(let d in un){let f=un[d];if(d!=="atelier")for(let p of[.09,.2,.34]){let v=new mt(new En(f.x1-f.x0,f.z1-f.z0).rotateX(-Math.PI/2),u);v.position.set((f.x0+f.x1)/2,p,(f.z0+f.z1)/2),v.renderOrder=2,e.add(v)}}}let l=r==="baixa"?120:320,c=new Float32Array(l*3);for(let u=0;u<l*3;u++)c[u]=K(6);let h=new kt;h.setAttribute("position",new tn(c,3)),this.uc={...this.u,centro:{value:new z}},this.po=new aa(h,new Dt({transparent:!0,depthWrite:!1,blending:Vn,uniforms:this.uc,vertexShader:"uniform float t;uniform vec3 centro,vela;varying float k;void main(){vec3 q=position+vec3(sin(t*.13+position.y*3.)*.4,-t*.035,cos(t*.11+position.x*3.)*.4);q=mod(q-centro,6.)-3.+centro;float d=distance(q,vela);k=exp(-d*1.1);vec4 v=viewMatrix*vec4(q,1.);gl_PointSize=clamp(9./-v.z,1.,5.);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float k;uniform float luz;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.62,.3)*k*luz*.75*smoothstep(.5,.1,r),1.);}"})),this.po.frustumCulled=!1,e.add(this.po)}relampago(){this.fase=0,this.trovao=.7+Math.random()*1.8}atualizar(e,t,n,s,r,a){this.u.t.value+=e,this.u.vela.value.copy(s),this.u.luz.value=r,this.uc.centro.value.copy(n.position),a&&(this.prox-=e)<=0&&(this.prox=22+Math.random()*34,this.relampago());let o=0;if(this.fase>=0){let c=this.fase+=e;o=this.reduzir?Math.max(0,Math.sin(Math.min(1,c/1.2)*Math.PI))*.4:Math.max(0,1-Math.abs(c-.07)/.12)+Math.max(0,1-Math.max(0,c-.6)/.5)*(c>.55?1:0),this.trovao&&c>this.trovao&&(this.som.trovao(),this.trovao=0),c>3&&(this.fase=-1)}let l=dn(t.x,t.z)==="galeria";this.vulto.visible=l&&t.z>-20&&this.fase>=0&&this.fase<.3&&o>0,this.vulto.position.set(.2,0,Math.max(-30,t.z-12)),this.lua.intensity=this.base*(1+o*4.5),this.u.raio.value=o,this.clarao=o}};var ri={contrato:{titulo:"Contrato de restauro",pos:[-2.05,.875,3.68],texto:["Pal\xE1cio Avelar, 9 de novembro de 1987.","A senhora In\xEAs Valadas fica encarregada de recuperar os doze pain\xE9is da galeria em sete noites. Trabalhar\xE1 sozinha.","Todas as manh\xE3s contar\xE1 as figuras e escrever\xE1 o n\xFAmero no caderno. Se o n\xFAmero n\xE3o for doze, n\xE3o sair\xE1 do atelier at\xE9 anoitecer.","Comece pelo painel 3. Os azulejos ca\xEDdos est\xE3o no ch\xE3o, em frente.","N\xE3o levante os len\xE7\xF3is. N\xE3o s\xE3o m\xF3veis."]},avo:{titulo:"Postal da av\xF3",pos:[3.2,.93,3.3],memoria:!0,texto:["In\xEAs, disseste ao telefone que ias trabalhar para o Norte, para uma casa grande com azulejos.","N\xE3o me disseste o nome da casa. Diz-me o nome da casa."]},razao:{titulo:"Livro de contas da casa, 1761",pos:[5.25,.815,-6.2],texto:["Pago ao mestre Gaspar Teles, pelas senhoras da galeria:","A que traz a gaiola: D. Constan\xE7a.","A que traz a rosa e a que traz o leque: os nomes foram raspados do papel.","\xC0 margem, noutra letra: \xABEnquanto ningu\xE9m as chamar, n\xE3o descansam. Enquanto as olharem, n\xE3o andam.\xBB"]},leilao:{titulo:"Recorte de jornal",pos:[5.6,.505,-7.05],memoria:!0,texto:["\xABRestaurador desaparece no Pal\xE1cio Avelar.\xBB Fevereiro de 1954.","Algu\xE9m sublinhou uma frase: \xABOs pain\xE9is, segundo a fam\xEDlia, foram encontrados em perfeito estado.\xBB"]},criada:{titulo:"Bilhete da criada",pos:[8.72,.515,-12],memoria:!0,texto:["N\xE3o \xE9 preciso correr delas. \xC9 preciso n\xE3o lhes virar as costas.","Se ficar uma no caminho, olha para ela at\xE9 a chama tremer. Quando a luz volta, j\xE1 n\xE3o est\xE1 l\xE1. Est\xE1 noutro s\xEDtio."]},ementa:{titulo:"Ementa da ceia",pos:[15.3,.795,-8.9],texto:["Ceia de 2 de novembro de 1761. Treze lugares.","\xC0s dez para as tr\xEAs, o mestre veio buscar a \xFAltima senhora para posar. Ela n\xE3o acabou o vinho.","O lugar dela fica posto. Ordem da casa."]},relojoeiro:{titulo:"Recado do relojoeiro",pos:[6.75,.935,-24.85],texto:["O rel\xF3gio da sala de jantar n\xE3o est\xE1 avariado. Algu\xE9m o parou de prop\xF3sito.","A caixa s\xF3 abre com os ponteiros na hora em que a \xFAltima senhora se levantou da mesa. L\xE1 dentro est\xE1 a chave do quarto das crian\xE7as.","N\xE3o volto a esta casa. Mande-me o dinheiro pelo correio."]},menina:{titulo:"P\xE1gina de um caderno escolar",pos:[15.65,.565,-16.75],texto:["A senhora da rosa vem \xE0 noite ver se eu durmo. Chama-se Mariana, foi ela que me disse, antes de o mestre lhe acabar a cara.","Agora j\xE1 n\xE3o diz nada. J\xE1 n\xE3o tem com qu\xEA.","A minha caixa de m\xFAsica toca a mesma cantiga que o cravo. Se eu a tocar igual, o cravo abre a gaveta."]},pauta:{titulo:"Verso de uma pauta",pos:[5.2,.505,-19],memoria:!0,texto:["Treze lugares na parede. Doze encomendas.","Perguntei ao mestre para quem era o \xFAltimo. Respondeu que essa pessoa ainda n\xE3o tinha nascido."]},irma:{titulo:"Carta por acabar",pos:[18.4,.01,-31.2],texto:["Minha irm\xE3 Leonor,","Guarda o leque que te dei e abre-o no retrato, para eu saber que \xE9s tu.","O mestre diz que o quadro est\xE1 quase pronto. Diz tamb\xE9m que s\xF3 lhe falta partir um azulejo. N\xE3o percebi porqu\xEA.","N\xE3o v\xE1s sozinha \xE0 \xFAltima prova."]}},bn={3:[{id:"a0",celula:5,giro:1,pos:[-1.95,.02,-5.2]},{id:"a1",celula:10,giro:2,pos:[-1.7,.02,-6.9]},{id:"a2",celula:12,giro:3,pos:[-2.1,.02,-6.2]}],2:[{id:"c0p",celula:1,giro:2,pos:[6,.82,-5.85]},{id:"c1p",celula:6,giro:1,pos:[9.3,.02,-7.7]},{id:"c2p",celula:11,giro:3,pos:[7.3,.565,-15.4]},{id:"c3p",celula:14,giro:1,pos:[14.75,.8,-4.7]}],5:[{id:"m0",celula:5,giro:3,pos:[12.9,.97,-11.65]},{id:"m1",celula:7,giro:1,pos:[9.05,.02,-26.2]},{id:"m2",celula:10,giro:2,pos:[12.2,.62,-20.4]},{id:"m3",celula:13,giro:1,pos:[18.3,.02,-18.7]}],7:[{id:"l0",celula:1,giro:2,pos:[7.45,.94,-24.95]},{id:"l1",celula:6,giro:1,pos:[17.8,.62,-20.4]},{id:"l2",celula:9,giro:3,pos:[13.9,.02,-26.2]},{id:"l3",celula:11,giro:1,pos:[11.6,.02,-31.3]},{id:"l4",celula:14,giro:2,pos:[16.1,.02,-28.8]}]},Tc={c0:[4.95,.81,-5.8],c1:[7.3,.01,-13.6],c2:[4.2,.5,-19.2],c3:[-2.1,.01,-26],c4:[2.1,.01,-18.4],c5:[11.9,.965,-11.6],c6:[15.95,.56,-16.4],c7:[18.4,.01,-23.2],c8:[11.6,.01,-28.4]},Wf=["D. Mariana","D. Violante","D. Leonor","D. Constan\xE7a","D. In\xE1cia"],Xf={2:"D. Constan\xE7a",5:"D. Mariana",7:"D. Leonor"},qf={2:"Quem \xE9 a senhora da gaiola?",5:"Quem \xE9 a senhora da rosa?",7:"Quem \xE9 a senhora do leque?"},Yf={2:"\xABConstan\xE7a.\xBB A porta da gaiola abre-se sozinha. Ela voltou ao painel.",5:"\xABMariana.\xBB As p\xE9talas caem todas de uma vez. Ela voltou ao painel.",7:"\xABLeonor.\xBB O leque fecha-se devagar. Ela voltou ao painel."},fu={h:2,m:50},Ls=["mi","sol","f\xE1","r\xE9","d\xF3"],Zf=["Voltas a contar as figuras antes de descer.","Doze.","Escreves o n\xFAmero no caderno. A p\xE1gina de hoje j\xE1 estava preenchida."];var pu={atelier:"atelier",galeria:"galeria",biblioteca:"biblioteca",corredor:"corredor",musica:"sala de m\xFAsica",jantar:"sala de jantar",quarto:"quarto das crian\xE7as",espelhos:"sala dos espelhos"},Ac={atelier:"no atelier",galeria:"na galeria",biblioteca:"na biblioteca",corredor:"no corredor",musica:"na sala de m\xFAsica",jantar:"na sala de jantar",quarto:"no quarto das crian\xE7as",espelhos:"na sala dos espelhos"},Tv={2:["a senhora da gaiola","razao"],5:["a senhora da rosa","menina"],7:["a senhora do leque","irma"]},Jf=i=>i.length<2?i.join(""):`${i.slice(0,-1).join(", ")} e ${i.at(-1)}`,$f=([i,,e])=>dn(i,e),Ec=(i,e)=>{if(e==="espelhos"&&!i.abertas.some(t=>t.startsWith("espelhos"))){if(i.chaves.includes("prata"))return{dica:"Tens a chave de prata. Abre a sala dos espelhos, pela sala de m\xFAsica ou pelo quarto.",salas:["espelhos"]};let t=Ec(i,"quarto");return t||{dica:"A sala dos espelhos est\xE1 trancada. D\xE1 corda \xE0 caixa de m\xFAsica do quarto das crian\xE7as e toca as mesmas notas no cravo da sala de m\xFAsica.",salas:["quarto","musica"]}}return e==="quarto"&&!i.abertas.includes("quarto")?i.chaves.includes("bronze")?{dica:"Tens a chave de bronze. Abre o quarto das crian\xE7as, ao fundo da sala de jantar.",salas:["quarto"]}:i.docs.includes("ementa")?{dica:"Acerta o rel\xF3gio da sala de jantar pela hora escrita na ementa. Podes rel\xEA-la no caderno, aqui em baixo.",salas:["jantar"]}:{dica:"O quarto das crian\xE7as est\xE1 trancado. A chave est\xE1 dentro do rel\xF3gio da sala de jantar. L\xEA a ementa que est\xE1 na mesa para saberes a hora.",salas:["jantar"]}:null},mu=i=>{let e=["vela","contrato","tres","damas","pano","chave","porta"],t=e.indexOf(i.passo),n=a=>t>e.indexOf(a),s=bn[3].filter(a=>!i.pecas.includes(a.id)).length,r=[{titulo:"Pega na vela",dica:"Est\xE1 em cima da mesa do atelier.",salas:["atelier"],feita:n("vela")},{titulo:"Repara o painel 3",dica:s?`Apanha os ${s} azulejos ca\xEDdos no ch\xE3o da galeria, \xE0 esquerda.`.replace("os 1 azulejos ca\xEDdos","o azulejo ca\xEDdo"):"Tens os azulejos todos. Vai ao painel 3, na parede da esquerda da galeria.",salas:["galeria"],feita:n("tres")}];for(let a of[2,5,7]){let[o,l]=Tv[a],c={titulo:`Devolve ${o} ao painel ${a}`,feita:i.nomes.includes(a)||n("damas")};if(r.push(c),c.feita)continue;let h=bn[a].filter(v=>!i.pecas.includes(v.id)),u=[...new Set(h.map(v=>$f(v.pos)))],d=i.docs.includes(l),f=$f(ri[l].pos),p=u.filter(v=>!Ec(i,v));p.length?Object.assign(c,{dica:`Falta${h.length>1?"m":""} ${h.length} azulejo${h.length>1?"s":""}. Procura ${Jf(p.map(v=>Ac[v]))}.`,salas:p}):u.length?Object.assign(c,Ec(i,u[0])):d?Object.assign(c,{dica:`Vai ao painel ${a}, na galeria. Encaixa os azulejos e escolhe o nome que leste.`,salas:["galeria"]}):Object.assign(c,Ec(i,f)??{dica:`Tens os azulejos todos. Falta o nome dela: est\xE1 num papel ${Ac[f]}.`,salas:[f]})}return r.push({titulo:"V\xEA o que estava debaixo do pano",dica:"Fica ao fundo da galeria, \xE0 esquerda.",salas:["galeria"],feita:n("pano")},{titulo:"Vai buscar a chave das caves",dica:"Est\xE1 em cima da mesa do atelier.",salas:["atelier"],feita:n("chave")},{titulo:"Foge",dica:"Atravessa a galeria at\xE9 \xE0 porta do fundo. Vai olhando para tr\xE1s.",salas:["galeria"],feita:!!i.feito}),r},Kf=(i,e,t,n)=>{let s=i.getContext("2d"),r=20.2,a=l=>34+(l+4.2)*r,o=l=>14+(l+32.4)*r;s.clearRect(0,0,i.width,i.height);for(let l in un){let c=un[l],h=n?.salas?.includes(l);s.fillStyle=h?"rgba(255,190,100,.24)":"rgba(238,241,245,.07)",s.strokeStyle=h?"#ffbe64":"rgba(238,241,245,.6)",s.lineWidth=h?4:2,s.beginPath(),s.rect(a(c.x0),o(c.z0),(c.x1-c.x0)*r,(c.z1-c.z0)*r),s.fill(),s.stroke(),s.fillStyle=h?"#ffd9a0":"#dfe4ec",s.font="19px Newsreader, serif",s.textAlign="center",s.textBaseline="middle";let u=a((c.x0+c.x1)/2),d=o((c.z0+c.z1)/2),f=l==="galeria"||l==="corredor";s.save(),s.translate(u,d),f&&s.rotate(-Math.PI/2);let p=pu[l].split(" das ").length>1?pu[l].split(/ (?=das)/):[pu[l]];p.forEach((v,m)=>s.fillText(v,0,(m-(p.length-1)/2)*23)),s.restore()}for(let l of Rr){let c=Is.find(u=>Math.abs(u.x-(l.x0+l.x1)/2)<.6&&Math.abs(u.z-(l.z0+l.z1)/2)<.6),h=c&&!t.abertas.includes(c.id);s.fillStyle=h?"#c9483a":"#0b0e16",s.fillRect(a(l.x0)-2,o(l.z0)-2,(l.x1-l.x0)*r+4,(l.z1-l.z0)*r+4)}s.save(),s.translate(a(e.x),o(e.z)),s.rotate(-e.yaw),s.fillStyle="#fff",s.strokeStyle="#05070d",s.lineWidth=2,s.beginPath(),s.moveTo(0,-16),s.lineTo(11,11),s.lineTo(0,5),s.lineTo(-11,11),s.closePath(),s.fill(),s.stroke(),s.restore(),i.setAttribute("aria-label",`Planta da casa. Est\xE1s ${Ac[dn(e.x,e.z)]??"numa passagem"}. ${n?.salas?`Tens de ir ${Jf(n.salas.map(l=>Ac[l])).replace(/\bno\b/g,"ao").replace(/\bna\b/g,"\xE0")}.`:""}`)};var gu={d\u00F3:261.6,r\u00E9:293.7,mi:329.6,f\u00E1:349.2,sol:392,l\u00E1:440,si:493.9},yt=(i,e)=>i+Math.random()*(e-i),wc=class{constructor(){this.pronto=!1,this.volume=.8}ligar(){if(this.pronto){this.c.resume();return}let e=this.c=new(window.AudioContext||window.webkitAudioContext);this.geral=e.createGain(),this.geral.gain.value=this.volume;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=8,this.saida=e.createGain(),this.saida.gain.value=.55,this.geral.connect(t).connect(this.saida).connect(e.destination);let n=e.sampleRate*2;this.ruido=e.createBuffer(1,n,e.sampleRate);let s=this.ruido.getChannelData(0);for(let o=0;o<n;o++)s[o]=Math.random()*2-1;let r=e.createBuffer(2,e.sampleRate*4.5,e.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o),c=0;for(let h=0;h<l.length;h++){let u=h/l.length;c+=(Math.random()*2-1-c)*(1-u*.85),l[h]=c*Math.pow(1-u,2.6)}}this.eco=e.createConvolver(),this.eco.buffer=r;let a=e.createGain();a.gain.value=.7,this.eco.connect(a).connect(this.geral),this.ambiente(),this.pronto=!0,this.proximo=e.currentTime+6}definirVolume(e){this.volume=e,this.pronto&&this.geral.gain.setTargetAtTime(e,this.c.currentTime,.05)}pausar(e){this.pronto&&(e?this.c.suspend():this.c.resume())}fonte(e=!1){let t=this.c.createBufferSource();return t.buffer=this.ruido,t.loop=e,t}filtro(e,t,n=1){let s=this.c.createBiquadFilter();return s.type=e,s.frequency.value=t,s.Q.value=n,s}ganho(e=0){let t=this.c.createGain();return t.gain.value=e,t}osc(e,t,n){let s=this.c.createOscillator();return s.type=e,s.frequency.value=t,s.connect(n),s.start(),s}onda(e,t,n){let s=this.ganho(t);this.osc("sine",e,s),s.connect(n)}ambiente(){let e=this.filtro("lowpass",210,3);this.fundo=this.ganho(.04);for(let w of[36.7,37.2,55,58.3,73.4,77.9,110.6])this.osc("sawtooth",w,e);this.onda(.043,95,e.frequency),e.connect(this.fundo).connect(this.geral),this.fundo.connect(this.eco);let t=this.fonte(!0),n=this.filtro("bandpass",340,1.3),s=this.ganho(.07),r=this.filtro("bandpass",640,26),a=this.ganho(.32);this.onda(.07,170,n.frequency),this.onda(.11,130,r.frequency),this.onda(.053,.2,a.gain),t.connect(n).connect(s).connect(this.geral),t.connect(r).connect(a).connect(this.eco),t.start();let o=this.fonte(!0),l=this.filtro("highpass",1400,.4),c=this.filtro("lowpass",5200,.4);this.chuva=this.ganho(.02),o.connect(l).connect(c).connect(this.chuva).connect(this.geral),o.start(0,.7),this.cordas=this.ganho(0);let h=this.filtro("bandpass",1500,.8),u=this.ganho(.6);this.onda(11.3,.4,u.gain);for(let w=0;w<9;w++)this.osc("sawtooth",980*2**(w/24)*(1+Math.random()*.004),h);h.connect(u).connect(this.cordas),this.cordas.connect(this.geral),this.cordas.connect(this.eco),this.folego=this.ganho(0);let d=this.fonte(!0),f=this.filtro("bandpass",900,1.6),p=this.ganho(.5);this.onda(.42,.5,p.gain),this.onda(.42,420,f.frequency),d.connect(f).connect(p).connect(this.folego).connect(this.geral),d.start(),this.pan=this.c.createPanner(),this.pan.panningModel="HRTF",this.pan.refDistance=1.8,this.pan.rolloffFactor=1,this.raspa=this.ganho(0),this.raspa1=this.filtro("bandpass",2300,6);let v=this.fonte(!0),m=this.filtro("bandpass",620,8),g=this.ganho(.6),M=this.ganho(.5);this.osc("square",6.1,M),M.connect(g.gain),v.connect(this.raspa1).connect(g),v.connect(m).connect(g),g.connect(this.raspa).connect(this.pan),this.pan.connect(this.geral),this.pan.connect(this.eco),v.start()}ouvinte(e,t){if(!this.pronto)return;let n=this.c.listener,s=this.c.currentTime;n.positionX?(n.positionX.setTargetAtTime(e.x,s,.02),n.positionY.setTargetAtTime(e.y,s,.02),n.positionZ.setTargetAtTime(e.z,s,.02),n.forwardX.setTargetAtTime(t.x,s,.02),n.forwardY.setTargetAtTime(t.y,s,.02),n.forwardZ.setTargetAtTime(t.z,s,.02)):(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,t.y,t.z,0,1,0))}figura(e,t,n){if(!this.pronto)return;let s=this.c.currentTime;this.pan.positionX.setTargetAtTime(e.x,s,.03),this.pan.positionY.setTargetAtTime(.4,s,.03),this.pan.positionZ.setTargetAtTime(e.z,s,.03),this.raspa1.frequency.setTargetAtTime(n?900:2300,s,.05),this.raspa.gain.setTargetAtTime(t?n?1.3:2.2:0,s,t?.05:.015)}perigo(e,t){if(!this.pronto)return;let n=this.c.currentTime;if(this.fundo.gain.setTargetAtTime(t?.025:.05+e*.07,n,.8),this.cordas.gain.setTargetAtTime(e*e*.085,n,.35),this.folego.gain.setTargetAtTime(Math.max(0,e-.35)*.3,n,.5),t||n<this.proximo)return;this.proximo=n+yt(5,13)*(1-e*.4);let s=["arco","arco","pancada","gemido","vozes","emCima","range","coro","cantiga","unhas","pingos"],r;do r=s[Math.floor(Math.random()*s.length)];while(r===this.anterior);this.anterior=r,this[r]()}desliza({tipo:e="sawtooth",de:t,ate:n,vol:s,dur:r,f:a,q:o=4,lado:l=yt(-.9,.9),treme:c=0,atraso:h=0}){if(!this.pronto)return;let u=this.c,d=u.currentTime+h,f=u.createOscillator(),p=this.filtro("bandpass",a??t*2,o),v=this.ganho(0),m=u.createStereoPanner();if(f.type=e,m.pan.value=l,f.frequency.setValueAtTime(t,d),f.frequency.exponentialRampToValueAtTime(n,d+r),c){let M=u.createOscillator(),w=this.ganho(c);M.frequency.value=yt(4.5,6.5),M.connect(w).connect(f.frequency),M.start(d),M.stop(d+r)}v.gain.setValueAtTime(0,d),v.gain.linearRampToValueAtTime(s,d+r*.45),v.gain.linearRampToValueAtTime(0,d+r),f.connect(p).connect(v).connect(m),m.connect(this.eco);let g=this.ganho(.35);m.connect(g).connect(this.geral),f.start(d),f.stop(d+r+.05)}arco(){let e=yt(420,980),t=yt(-.9,.9);for(let n of[1,1.06,1.414])this.desliza({de:e*n,ate:e*n*yt(.86,1.2),vol:.11,dur:yt(2.6,4.6),f:1900,q:3,lado:t,treme:9})}pancada(){let e=Math.random()<.5?1:3;for(let t=0;t<e;t++)this.nota(48,.55,.7,"sine",t*.62,.004),setTimeout(()=>this.sopro("lowpass",260,2,.6,.22,.9),t*620)}gemido(){let e=yt(190,300);for(let[t,n]of[[700,.24],[1150,.12]])this.desliza({de:e*1.1,ate:e*.68,vol:n,dur:2.8,f:t,q:7,lado:.6,treme:8})}vozes(){let e=Math.random()<.5?-1:1;for(let t=0;t<9;t++)setTimeout(()=>this.sopro("bandpass",yt(1300,4200),5,.5,yt(.08,.26),.25,void 0,e),t*yt(95,150))}emCima(){for(let e=0;e<5;e++)setTimeout(()=>{this.nota(66,.2,.2),this.sopro("lowpass",190,3,.5,.16,.7,void 0,-.8+e*.4)},e*560)}range(){let e=yt(150,260);for(let t=0;t<4;t++)this.desliza({de:e*(1+t*.07),ate:e*(1.35+t*.1),vol:.2,dur:.55,f:1100,q:9,lado:-.5,atraso:t*.4,treme:22})}coro(){for(let e of[1,1.0595,1.189,1.498])for(let t of[620,1040])this.desliza({de:220*e,ate:220*e*.985,vol:.055,dur:6,f:t,q:6,treme:3})}cantiga(){let e=yt(-.8,.8);["mi","sol","f\xE1","r\xE9","d\xF3"].forEach((t,n)=>{let s=gu[t]*1.5*(1-n*.012);for(let[r,a]of[[820,.16],[1500,.08]])this.desliza({tipo:"triangle",de:s*.96,ate:s,vol:a,dur:.95,f:r,q:3,lado:e,treme:5,atraso:n*.8})})}unhas(){let e=Math.random()<.5?-.8:.8;for(let t=0;t<4;t++)this.desliza({de:yt(1700,2300),ate:yt(2600,3300),vol:.09,dur:.6,f:3100,q:12,lado:e,treme:130,atraso:t*.13})}pingos(){for(let e=0;e<5;e++)this.nota(yt(900,1500),.05,.12,"sine",e*yt(.7,1))}trovao(){for(let e=0;e<4;e++)setTimeout(()=>this.sopro("lowpass",yt(90,210),.8,yt(.9,1.6),yt(1.2,2.8),.9,48,yt(-.5,.5)),e*yt(120,420));this.sopro("bandpass",900,.5,.45,.35,.9,200)}em(e,t,n,{f:s,q:r=1.4,vol:a,dur:o,tipo:l="lowpass"}){if(!this.pronto)return;let c=this.c,h=c.currentTime+n,u=this.fonte(),d=this.filtro(l,s,r),f=this.ganho(0),p=c.createPanner();p.panningModel="HRTF",p.refDistance=2.4,p.rolloffFactor=.9,p.positionX.value=e,p.positionY.value=.1,p.positionZ.value=t,f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(a,h+.006),f.gain.exponentialRampToValueAtTime(1e-4,h+o),u.connect(d).connect(f).connect(p),p.connect(this.geral);let v=this.ganho(.55);p.connect(v).connect(this.eco),u.start(h,Math.random()),u.stop(h+o+.05)}passos(e,t,n,s){for(let r=0;r<n;r++){let a=r/Math.max(1,n-1),o=e.x+(t.x-e.x)*a+(r%2?.18:-.18),l=e.z+(t.z-e.z)*a,c=s*(a*.94)+yt(0,.02);this.em(o,l,c,{f:210,q:2.2,vol:2.6,dur:.17}),this.em(o,l,c+.012,{f:1900,q:3,vol:1.5,dur:.05,tipo:"bandpass"}),r%3===1&&this.em(o,l,c+.05,{f:3300,q:7,vol:.8,dur:.1,tipo:"bandpass"})}}bafo(e,t,n=0){this.em(e,t,n,{f:1150,q:1.6,vol:1.7,dur:.75,tipo:"bandpass"}),this.em(e,t,n+.1,{f:480,q:4,vol:1.6,dur:.6,tipo:"bandpass"})}estala(e=1){for(let t=0;t<5;t++){let n=t*yt(.018,.05);this.nota(yt(700,2600),.09*e,.03,"square",n,.001)}this.sopro("bandpass",1500,2,.7*e,.06,.5)}silencio(e){if(!this.pronto)return;let t=this.geral.gain,n=this.c.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(this.volume*.12,n,.03),t.setTargetAtTime(this.volume,n+e,.008)}grito(){if(!this.pronto)return;let e=this.c,t=e.currentTime,n=e.createWaveShaper(),s=new Float32Array(512);for(let a=0;a<512;a++)s[a]=Math.tanh((a/256-1)*5);n.curve=s;let r=this.ganho(0);r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(.75,t+.02),r.gain.setValueAtTime(.75,t+.75),r.gain.exponentialRampToValueAtTime(.001,t+1.55),n.connect(r),r.connect(this.geral),r.connect(this.eco);for(let[a,o]of[[520,.35],[787,.3],[1130,.24],[1490,.2]]){let l=e.createOscillator(),c=this.ganho(o),h=e.createOscillator(),u=this.ganho(a*.13);l.type="sawtooth",l.frequency.setValueAtTime(a*.7,t),l.frequency.exponentialRampToValueAtTime(a*1.75,t+.16),l.frequency.exponentialRampToValueAtTime(a*.8,t+1.5),h.type="square",h.frequency.value=yt(38,71),h.connect(u).connect(l.frequency),l.connect(c).connect(n);for(let d of[l,h])d.start(t),d.stop(t+1.6)}this.sopro("bandpass",2600,.6,1.6,1.3,.8,700),this.nota(33,1,2.2,"sine",0,.004),this.nota(41,.8,1.6,"triangle",0,.004)}arrastada(){for(let e=0;e<3;e++)setTimeout(()=>this.sopro("bandpass",420,1.2,.9,.4,.7,210),e*260);this.nota(39,.7,1.1,"sine",.02)}sopro(e,t,n,s,r,a=.3,o,l=0){if(!this.pronto)return;let c=this.c.currentTime,h=this.fonte(),u=this.filtro(e,t,n),d=this.ganho(0),f=this.c.createStereoPanner();if(f.pan.value=l,o&&u.frequency.exponentialRampToValueAtTime(o,c+r),d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(s,c+Math.min(.012,r/4)),d.gain.exponentialRampToValueAtTime(1e-4,c+r),h.connect(u).connect(d).connect(f),f.connect(this.geral),a){let p=this.ganho(a);f.connect(p).connect(this.eco)}h.start(c,Math.random()),h.stop(c+r+.05)}nota(e,t,n,s="sine",r=0,a=.005){if(!this.pronto)return;let o=this.c.currentTime+r,l=this.c.createOscillator(),c=this.ganho(0);l.type=s,l.frequency.value=e,c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(t,o+a),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.geral),c.connect(this.eco),l.start(o),l.stop(o+n+.05)}passo(e,t){let n=t?.4:.2;this.sopro("lowpass",e?260:560,1.6,n,.15,.5),this.sopro("bandpass",e?800:2300,1.5,n*.25,.05,.4),e&&Math.random()<.09&&this.desliza({de:170,ate:240,vol:.12,dur:.5,f:900,q:9,lado:0,treme:20})}papel(){for(let e=0;e<26;e++)setTimeout(()=>this.sopro("bandpass",yt(1600,7e3),yt(1,5),yt(.08,.36),yt(.012,.06),.35,void 0,yt(-.4,.4)),e<17?yt(0,380):yt(450,720));for(let e of[51.9,55,77.8])this.nota(e,.3,3.6,"triangle",.12,.03);this.nota(415,.05,3,"sine",.2,.4),this.nota(440,.05,3,"sine",.2,.4),setTimeout(()=>this.vozes(),850)}azulejo(e){for(let t of e?[2100,3370,5200]:[1450,2300])this.nota(t,.06,e?.35:.12);this.sopro("highpass",3e3,1,.14,.04),e&&this.nota(61.7,.3,1.6,"triangle",.05,.02)}partir(){for(let e=0;e<16;e++)this.nota(1300+Math.random()*4600,.1,yt(.2,.8),"sine",Math.random()*.55);this.sopro("highpass",1700,1,.8,.4,.9),this.nota(44,.5,1.2)}sino(){for(let e of[0,2.1])[[82,.4,7],[164.6,.22,5],[195,.17,4.5],[246,.12,3],[331,.1,2.2]].forEach(([t,n,s])=>this.nota(t,n,s,"sine",e));this.sopro("lowpass",500,1,.4,.1)}coracao(e){for(let[t,n]of[[0,1],[.19,.7]])this.nota(48,e*n,.2,"sine",t,.015),this.nota(96,e*n*.35,.1,"sine",t,.01)}sussurro(){this.vozes()}avistada(e=1){for(let t of[233,247,349,370,988,1046])this.nota(t,.13*e,2.2,"sawtooth",0,.012);this.nota(41,.7*e,1.8),this.sopro("bandpass",1800,.8,.5*e,.5,.9,300)}apaga(){this.sopro("bandpass",700,.8,.8,.5,.6,160),this.nota(36,.6,1.2,"sine",0,.02)}susto(){for(let e of[196,208,277,294,415,440,622,659,1244,1318])this.nota(e*2,.12,1.9,"sawtooth",0,.006);this.desliza({de:1500,ate:420,vol:.9,dur:1.5,f:1700,q:1,lado:0,treme:90}),this.sopro("bandpass",2500,.5,1.4,1.4,.9,400),this.nota(34,1,2,"sine",0,.005)}lencol(){this.sopro("lowpass",1400,.8,.9,.7,.6,200),this.avistada(.8)}acende(){this.sopro("bandpass",3e3,.8,.25,.35,.1,900)}chave(){[3100,4200,3700].forEach((e,t)=>this.nota(e,.06,.25,"sine",t*.07)),this.nota(58,.35,2,"triangle",.1)}porta(){this.range(),this.sopro("lowpass",220,4,.9,1.8,.8,90),this.nota(52,.4,1.6,"triangle",1.5,.01)}trancada(){this.sopro("lowpass",400,2,.6,.09,.6),setTimeout(()=>this.sopro("lowpass",350,2,.55,.09,.6),130)}tique(){this.sopro("bandpass",2600,6,.6,.03,.5),this.nota(190,.12,.08)}cravo(e,t=.12){let n=gu[e];for(let[s,r]of[[1,1],[2,.6],[3,.4],[1.004,.7]])this.nota(n*s,t*r,1.5,"sawtooth",0,.002);this.sopro("highpass",4e3,1,.1,.02)}caixinha(e,t=.7){e.forEach((n,s)=>{let r=gu[n]*4*(1-s*.006);this.nota(r,.13,2.4,"sine",s*t),this.nota(r*2.76,.035,.8,"sine",s*t),this.nota(r*1.018,.05,2,"sine",s*t+.03)})}};var Yn=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n},xu=(i,e,t)=>{let n=Yn("button",i,e);return n.append(Yn("span","tecla",` (${t})`)),n},Rc=class{constructor(e,t,n){this.raiz=e,this.som=t,this.aoFechar=n,this.aberto=!1,this.espreitar=!1}abrir(e,t,n,{aoColocar:s,aoNome:r}){this.aberto=!0,this.n=e,this.feitas=n,this.giros={},this.sel=null,this.aoColocar=s,this.aoNome=r,this.painel=t;let a=180,o=a/jt.peca,l=Pt(a*4,a*5,m=>{t.grande??=t.inteira(2048),m.drawImage(t.vazio?t.grandeVazia??=t.inteira(2048,!0):t.grande,-jt.x*o,-jt.y*o,2048*o,1024*o)});this.raiz.replaceChildren(),this.raiz.hidden=!1,this.raiz.className="restauro";let c=Yn("div","restauro-caixa");this.grelha=Yn("div","restauro-grelha");let h=bn[e];for(let m=0;m<20;m++){let g=h.find(A=>A.celula===m),M=Yn(g?"button":"div","celula"),w=m%4,T=Math.floor(m/4),L=Pt(a,a,A=>A.drawImage(l,-w*a,-T*a));M.append(L),g&&(M.type="button",M.dataset.celula=m,M.setAttribute("aria-label",`Falha na linha ${T+1}, coluna ${w+1}`),n.includes(g.id)?this.fixar(M,m):(M.classList.add("falha"),M.addEventListener("click",()=>this.colocar(M,m)))),this.grelha.append(M)}this.lado=Yn("div","restauro-lado"),this.titulo=Yn("h2","",`Painel ${e}`),this.nota=Yn("p","restauro-nota","Escolhe uma pe\xE7a, roda-a e p\xF5e-na no s\xEDtio."),this.nota.setAttribute("role","status"),this.tabuleiro=Yn("div","tabuleiro");let u=Yn("div","restauro-acoes"),d=xu("botao","Rodar","R");d.type="button",d.addEventListener("click",()=>this.rodar());let f=xu("botao","Olhar para tr\xE1s","Espa\xE7o");f.type="button";let p=m=>g=>{g.preventDefault(),this.espreitar=m,m&&f.setPointerCapture?.(g.pointerId)};f.addEventListener("pointerdown",p(!0)),f.addEventListener("pointerup",p(!1)),f.addEventListener("pointercancel",p(!1));let v=xu("botao fraco","Afastar-te","Esc");v.type="button",v.addEventListener("click",()=>this.fechar()),u.append(d,f,v),this.acoes=u,this.lado.append(this.titulo,this.nota,this.tabuleiro,u),c.append(this.grelha,this.lado),this.raiz.append(c),this.pecas(),this.verFim(),(this.tabuleiro.querySelector("button")??v).focus()}fixar(e,t){e.replaceChildren(this.painel.peca(t)),e.classList.remove("falha","erro"),e.classList.add("certa")}pecas(){this.tabuleiro.replaceChildren();for(let e of bn[this.n]){if(this.feitas.includes(e.id)||!this.tenho?.includes(e.id))continue;this.giros[e.id]??=e.giro;let t=Yn("button","peca"+(this.sel===e.id?" escolhida":""));t.type="button",t.dataset.id=e.id,t.setAttribute("aria-label",`Pe\xE7a ${bn[this.n].indexOf(e)+1}`),t.setAttribute("aria-pressed",String(this.sel===e.id));let n=this.painel.peca(e.celula);n.style.transform=`rotate(${this.giros[e.id]*90}deg)`,t.append(n),t.addEventListener("click",()=>{this.sel===e.id?this.rodar():(this.sel=e.id,this.som.azulejo(!1),this.pecas(),this.tabuleiro.querySelector(".escolhida")?.focus())}),this.tabuleiro.append(t)}}rodar(){if(!this.sel){this.nota.textContent="Primeiro escolhe uma pe\xE7a.";return}this.giros[this.sel]=this.giros[this.sel]+1;let e=this.tabuleiro.querySelector(`[data-id="${this.sel}"] canvas`);e&&(e.style.transform=`rotate(${this.giros[this.sel]*90}deg)`),this.som.azulejo(!1)}colocar(e,t){let n=bn[this.n].find(r=>r.id===this.sel);if(!n){this.nota.textContent="Primeiro escolhe uma pe\xE7a.";return}if(n.celula!==t||this.giros[n.id]%4){this.som.azulejo(!1),this.nota.textContent=n.celula===t?"\xC9 aqui, mas a pe\xE7a est\xE1 virada.":"Esta pe\xE7a n\xE3o \xE9 daqui.",e.classList.remove("erro"),e.offsetWidth,e.classList.add("erro");return}this.feitas.push(n.id),this.sel=null,this.som.azulejo(!0),this.fixar(e,t),e.replaceWith(Object.assign(e.cloneNode(!1),{disabled:!0})),this.grelha.querySelector(`[data-celula="${t}"]`).append(this.painel.peca(t)),this.nota.textContent="Encaixou.",this.pecas(),this.aoColocar(this.feitas),this.verFim()}verFim(){if(this.feitas.length<bn[this.n].length){this.tabuleiro.children.length||(this.nota.textContent="Ainda faltam pe\xE7as. Procura-as pela casa.");return}this.n!==3&&([...this.grelha.children].forEach((e,t)=>e.replaceChildren(this.painel.peca(t))),this.grelha.classList.add("inteira"),this.titulo.textContent="Diz-lhe o nome",this.nota.textContent=`O retrato est\xE1 inteiro. ${qf[this.n]}`,this.tabuleiro.replaceChildren(...Wf.map(e=>{let t=Yn("button","botao nome",e);return t.type="button",t.addEventListener("click",()=>{this.aoNome(e)||(t.disabled=!0,this.nota.textContent="N\xE3o \xE9 esse o nome. Atr\xE1s de ti, a loi\xE7a estala.")}),t})),this.acoes.firstChild.hidden=!0,this.tabuleiro.querySelector("button").focus())}fechar(){this.aberto&&(this.aberto=!1,this.espreitar=!1,this.raiz.hidden=!0,this.raiz.replaceChildren(),this.aoFechar())}};var hs=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n},cs=(i,e,t)=>{let n=hs("button",`botao ${e}`,i);return n.type="button",n.addEventListener("click",t),n},Ev=["d\xF3","r\xE9","mi","f\xE1","sol","l\xE1","si"],Cc=class{constructor(e,t,n){this.raiz=e,this.som=t,this.aoFechar=n,this.aberto=!1,this.espreitar=!1}montar(e,t,n,s){this.aberto=!0,this.raiz.hidden=!1,this.raiz.className="restauro",this.nota=hs("p","restauro-nota",t),this.nota.setAttribute("role","status");let r=cs("Olhar para tr\xE1s","",()=>{});r.append(hs("span","tecla"," (Espa\xE7o)"));let a=h=>u=>{u.preventDefault(),this.espreitar=h,h&&r.setPointerCapture?.(u.pointerId)};r.addEventListener("pointerdown",a(!0)),r.addEventListener("pointerup",a(!1)),r.addEventListener("pointercancel",a(!1));let o=hs("div","restauro-acoes"),l=hs("div","restauro-lado"),c=hs("div","restauro-caixa");o.append(...s,r,cs("Afastar-te","fraco",()=>this.fechar())),l.append(hs("h2","",e),this.nota,o),c.append(n,l),this.raiz.replaceChildren(c)}relogio(e){let t=11,n=25,s=Pt(520,520,()=>{});s.className="relogio",s.setAttribute("role","img");let r=()=>{let o=s.getContext("2d");o.setTransform(1,0,0,1,260,260),o.clearRect(-260,-260,520,520);let l=o.createRadialGradient(-60,-80,20,0,0,260);l.addColorStop(0,"#e9e2cb"),l.addColorStop(1,"#8d8060"),o.fillStyle="#2a1a0c",o.beginPath(),o.arc(0,0,256,0,7),o.fill(),o.fillStyle=l,o.beginPath(),o.arc(0,0,236,0,7),o.fill(),o.fillStyle=o.strokeStyle="#1b1510",o.font="40px Bodoni, serif",o.textAlign="center",o.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((c,h)=>{let u=h/6*Math.PI;o.save(),o.translate(Math.sin(u)*190,-Math.cos(u)*190),o.rotate(u),o.fillText(c,0,0),o.restore()});for(let c=0;c<60;c++){let h=c/30*Math.PI;o.lineWidth=c%5?1.5:5,o.beginPath(),o.moveTo(Math.sin(h)*218,-Math.cos(h)*218),o.lineTo(Math.sin(h)*230,-Math.cos(h)*230),o.stroke()}for(let[c,h,u]of[[(t%12+n/60)/6*Math.PI,118,13],[n/30*Math.PI,182,8]])o.lineWidth=u,o.lineCap="round",o.beginPath(),o.moveTo(-Math.sin(c)*26,Math.cos(c)*26),o.lineTo(Math.sin(c)*h,-Math.cos(c)*h),o.stroke();o.beginPath(),o.arc(0,0,14,0,7),o.fill(),s.setAttribute("aria-label",`Rel\xF3gio a marcar ${t} horas e ${n} minutos`)},a=(o,l)=>{t=(t+o+11)%12+1,n=(n+l+60)%60,this.som.tique(),this.nota.textContent=`${t} h ${String(n).padStart(2,"0")}`,r()};r(),this.montar("O rel\xF3gio parado","Os ponteiros mexem-se. O p\xEAndulo n\xE3o.",s,[cs("Hora: avan\xE7ar","",()=>a(1,0)),cs("Hora: recuar","",()=>a(-1,0)),cs("Minutos: avan\xE7ar","",()=>a(0,5)),cs("Minutos: recuar","",()=>a(0,-5)),cs("Abrir a caixa","largo",()=>{t===fu.h&&n===fu.m?(this.fechar(),e()):(this.som.trancada(),this.nota.textContent="A caixa n\xE3o abre. N\xE3o \xE9 esta a hora.")})]),this.raiz.querySelector("button").focus()}cravo(e,t){let n=[],s=hs("div","cravo");for(let r of Ev)s.append(cs(r,"tecla-cravo",()=>{if(this.som.cravo(r),n.push(r),Ls[n.length-1]!==r){n=[],this.nota.textContent="N\xE3o \xE9 assim. Algu\xE9m na sala suspirou.",t();return}this.nota.textContent=n.join(", "),n.length===Ls.length&&(s.querySelectorAll("button").forEach(a=>{a.disabled=!0}),setTimeout(()=>{this.aberto&&(this.fechar(),e())},700))}));this.montar("O cravo","Falta-lhe a cantiga. S\xE3o cinco notas.",s,[]),s.querySelector("button").focus()}fechar(){this.aberto&&(this.aberto=!1,this.espreitar=!1,this.raiz.hidden=!0,this.raiz.replaceChildren(),this.aoFechar())}};var Pc=class{constructor(e,t){this.tela=e,this.teclas=new Set,this.dx=this.dy=0,this.manipulo={x:0,y:0},this.correrToque=!1,this.toque=t,this.sens=1,this.ativo=!1,this.aoTecla=()=>{},this.aoPrender=()=>{},addEventListener("keydown",a=>{a.target.closest?.("input,select")||(a.repeat||this.aoTecla(a),this.ativo&&(this.teclas.add(a.code),/^(Arrow|Space)/.test(a.code)&&a.preventDefault()))}),addEventListener("keyup",a=>{this.teclas.delete(a.code),this.aoLargar?.(a)}),addEventListener("blur",()=>{this.teclas.clear(),this.arrasta=null}),document.addEventListener("pointerlockchange",()=>{let a=!this.preso&&this.largado;this.largado=!1,a||this.aoPrender(this.preso)}),addEventListener("mousemove",a=>{this.ativo&&(this.preso||this.arrasta==="rato")&&(this.dx+=a.movementX,this.dy+=a.movementY)}),e.addEventListener("mousedown",()=>{!this.ativo||this.toque||(this.preso?this.aoClique?.():(this.arrasta="rato",this.prender()))}),addEventListener("mouseup",()=>{this.arrasta==="rato"&&(this.arrasta=null)});let n=null,s=0,r=0;e.addEventListener("pointerdown",a=>{a.pointerType==="mouse"||n!==null||(n=a.pointerId,s=a.clientX,r=a.clientY)}),addEventListener("pointermove",a=>{a.pointerId===n&&(this.ativo&&(this.dx+=(a.clientX-s)*2.4,this.dy+=(a.clientY-r)*2.4),s=a.clientX,r=a.clientY)});for(let a of["pointerup","pointercancel"])addEventListener(a,o=>{o.pointerId===n&&(n=null)})}get preso(){return document.pointerLockElement===this.tela}prender(){if(!this.toque)try{this.tela.requestPointerLock()?.catch?.(()=>{})}catch{}}soltar(){this.preso&&(this.largado=!0,document.exitPointerLock())}ligarManipulo(e){let t=e.firstElementChild,n=null,s=r=>{let a=e.getBoundingClientRect(),o=a.width/2,l=(r.clientX-a.left-o)/o,c=(r.clientY-a.top-o)/o,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),this.manipulo={x:l,y:c},t.style.transform=`translate(${l*o*.6}px,${c*o*.6}px)`};e.addEventListener("pointerdown",r=>{n=r.pointerId,e.setPointerCapture(n),s(r)}),e.addEventListener("pointermove",r=>{r.pointerId===n&&s(r)});for(let r of["pointerup","pointercancel"])e.addEventListener(r,a=>{a.pointerId===n&&(n=null,this.manipulo={x:0,y:0},t.style.transform="")})}ler(e){let t=(...l)=>l.some(c=>this.teclas.has(c))?1:0,n=t("KeyD")-t("KeyA")+this.manipulo.x,s=t("KeyS","ArrowDown")-t("KeyW","ArrowUp")+this.manipulo.y,r=Math.hypot(n,s);r>1&&(n/=r,s/=r);let a=.0021*this.sens,o={x:n,z:s,correr:!!t("ShiftLeft","ShiftRight")||this.correrToque,yaw:-this.dx*a+(t("ArrowLeft")-t("ArrowRight"))*1.9*e*this.sens,pitch:-this.dy*a};return this.dx=this.dy=0,o}};var jf="figuras.cap1.v2",_u=[3,2,5,7],Ic=[2,5,7],vu={calmo:{veloz:.85,graca:3,vela:600,regresso:100,apagao:[45,80]},normal:{veloz:1.25,graca:2.1,vela:420,regresso:100,apagao:[28,50]},terror:{veloz:2,graca:1,vela:240,regresso:70,apagao:[14,28],todas:!0}},Av=()=>({passo:"vela",vela:100,pecas:[],feitas:{2:[],3:[],5:[],7:[]},nomes:[],chaves:[],abertas:[],docs:[],cotos:[],mortes:0,tempo:0}),tt=i=>document.querySelector(i);async function cb({novo:i,opcoes:e,progresso:t,aoSair:n}){let s=matchMedia("(prefers-reduced-motion: reduce)").matches,r=matchMedia("(pointer: coarse)").matches,a={...vu[e.dificuldade]??vu.normal},o=Av();if(!i)try{o={...o,...JSON.parse(localStorage.getItem(jf))}}catch{}let l=()=>{try{localStorage.setItem(jf,JSON.stringify(o))}catch{}},c=e.qualidade==="auto"?r?"baixa":"alta":e.qualidade,h=tt("#mundo"),u=new oc({antialias:c==="baixa",powerPreference:"high-performance"}),d=Math.min(devicePixelRatio,c==="alta"?1.5:1);u.shadowMap.enabled=!0,u.shadowMap.type=Ts,u.toneMapping=As,h.replaceChildren(u.domElement);let f=new ia;f.background=new He("#0a1226"),f.fog=new na("#05070e",.03);let p=new on(66,1,.05,80);p.rotation.order="YXZ",f.add(p);let v=new ba("#6d86c4","#1a120c",.24);f.add(v);let m=new Aa("#8fb0ff",4.2);m.position.set(6,0,-16).addScaledVector(du,32),m.target.position.set(6,0,-16),Object.assign(m.shadow.camera,{left:-21,right:21,top:13,bottom:-13,near:1,far:70}),m.castShadow=!0,m.shadow.mapSize.set(c==="baixa"?1024:3072,c==="baixa"?1024:2048),m.shadow.bias=-.0012,m.shadow.normalBias=.03,m.shadow.autoUpdate=!1,f.add(m,m.target);let g=new Fi("#ffa04a",9,9,1.6);g.position.set(-2.4,1.35,3.25);let M=new Fi("#ff9238",2.2,5,1.7);M.position.set(6.35,1.35,-6.3),f.add(g,M);let w=new Fi("#ff8a30",5,8,1.6);w.position.set(15,1.45,-6.6);let T=new Fi("#ff7a3a",4.5,7,1.6);T.position.set(15.8,1.1,-16.5),c!=="baixa"&&f.add(w,T);let L=Lf();t(.1,"A abrir o pal\xE1cio");let{paineis:A,panoMesh:_,portas:x}=await Gf(f,L,c,R=>t(.1+R*.7,"A limpar os azulejos")),E=!1,y=[];if(c!=="baixa")for(let[R,B,ee,D]of Bf){let te=new Za(new En(1.44,2.14),{textureWidth:512,textureHeight:760,color:"#8a9099",clipBias:.003,multisample:0});te.position.set(R+(ee?D*.066:0),1.27,B+(ee?0:D*.066)),te.rotation.y=ee?D*Math.PI/2:D>0?0:Math.PI,te.visible=!1,te.userData.f=We(ee?D:0,0,ee?0:D);let Le=te.onBeforeRender;te.onBeforeRender=(...pe)=>{E||(E=!0,Le.call(te,...pe),E=!1)},f.add(te),y.push(te)}let I=new Ot;I.position.set(.3,-.33,-.6),p.add(I);let U={ouro:new Ma({matcap:new Tn(Pt(128,128,R=>{R.fillStyle="#120a03",R.fillRect(0,0,128,128);let B=R.createRadialGradient(50,26,2,60,46,74);B.addColorStop(0,"#ffe2a0"),B.addColorStop(.18,"#c08a3a"),B.addColorStop(.55,"#4a2d0e"),B.addColorStop(1,"#120a03"),R.fillStyle=B,R.fillRect(0,0,128,128)}))}),cera:new Qn({color:"#ffffff",vertexColors:!0})},C=(R,B,ee)=>{let D=new mt(R,B);return D.position.y=ee,I.add(D),D};C(new _i([[0,0],[.045,0],[.066,.008],[.076,.022],[.072,.023],[.06,.013],[0,.009]].map(R=>new le(...R)),40),U.ouro,0),C(new yn(.022,.026,.05,18),U.ouro,.03);let N=C(new ei(.026,.006,8,20),U.ouro,.015);N.position.x=.095;let O=new yn(.0155,.0165,.15,16,8).translate(0,.075,0);O.setAttribute("color",new ct(Array.from({length:O.attributes.position.count},(R,B)=>{let ee=(O.attributes.position.getY(B)/.15)**2;return[.2+.75*ee,.12+.36*ee,.05+.1*ee]}).flat(),3));let X=C(O,U.cera,.05),V=new Tn(Pt(64,128,R=>{let B=R.createRadialGradient(32,84,0,32,80,44);B.addColorStop(0,"rgba(255,250,225,1)"),B.addColorStop(.35,"rgba(255,190,90,.95)"),B.addColorStop(.7,"rgba(255,110,30,.35)"),B.addColorStop(1,"rgba(255,80,10,0)"),R.fillStyle=B,R.beginPath(),R.moveTo(32,2),R.bezierCurveTo(52,60,58,90,32,124),R.bezierCurveTo(6,90,12,60,32,2),R.fill()}));V.colorSpace=Gt;let J=(R,B=2.4)=>{let ee=new cr(new Ms({map:V,color:new He(B,B,B),blending:Vn,depthWrite:!1,transparent:!0,fog:!1}));return ee.scale.set(R/2,R,1),ee},Z=J(.075,1.8);I.add(Z);let re=[[-2.53,1.17],[-2.4,1.22],[-2.27,1.17]].map(([R,B])=>[R,B,3.25]).concat([[6.22,1.11,-6.3],[6.35,1.16,-6.3],[6.48,1.11,-6.3],[15,.98,-6.45],[15,.94,-6.75],[15.98,.7,-16.45]]).map(R=>{let B=J(.085);return B.position.set(...R),f.add(B),B}),de=new Fi("#ffa04a",0,15,1.55);de.castShadow=!0,de.shadow.mapSize.setScalar(c==="alta"?768:384),de.shadow.bias=-.004,de.shadow.normalBias=.02,de.shadow.camera.near=.12,f.add(de),I.traverse(R=>{R.castShadow=!1});let{damas:Te,cobertos:$e,garras:j}=Vf(f,L,!!f.userData.espelho),ge=[...Object.values(Te),...$e];j.visible=!1,j.scale.setScalar(.55),p.add(j);let Ne=Te[7].corpo.children[1].clone(),qe=new Qn({color:"#010103"});Ne.traverse(R=>{R.isMesh&&(R.material=qe,R.castShadow=!1)}),Ne.visible=!1,f.add(Ne);let Me=new Map,Ye=new Tn(Pt(64,64,R=>{let B=R.createRadialGradient(32,32,0,32,32,32);B.addColorStop(0,"rgba(255,240,205,.9)"),B.addColorStop(.08,"rgba(255,220,160,.4)"),B.addColorStop(.4,"rgba(255,205,130,.1)"),B.addColorStop(1,"rgba(255,200,120,0)"),R.fillStyle=B,R.fillRect(0,0,64,64)})),St=(R,B,ee)=>{let D=new Ot;B.castShadow=!0,B.receiveShadow=!0;let te=new cr(new Ms({map:Ye,blending:Vn,depthWrite:!1,transparent:!0}));te.position.y=.05,D.add(B,te),D.position.set(...ee),D.userData.brilho=te,f.add(D),Me.set(R,D)},Je=new Ot;for(let R of I.children.slice(0,4))Je.add(R.clone());St("vela",Je,[-1.45,.875,3.55]);for(let[R,B]of Object.entries(ri))St(R,new mt(new nn(.2,.006,.28).rotateY(R.length*.7),L.papel),B.pos);for(let[R,B]of Object.entries(Tc))St(R,new mt(new yn(.018,.02,.09,12).rotateZ(1.57).translate(0,.02,0),L.cera),B);for(let R of _u)for(let B of bn[R]){let ee=new Tn(A[R].painel.peca(B.celula,128));ee.colorSpace=Gt;let D=new mt(new nn(.2,.016,.2),[L.barro,L.barro,new Qt({map:ee,roughness:.25}),L.barro,L.barro,L.barro]);D.rotation.y=B.celula,St(B.id,D,B.pos)}St("chaveCaves",(()=>{let R=new Ot,B=new mt(new ei(.03,.007,8,20),L.ouro),ee=new mt(new nn(.1,.012,.012),L.ouro),D=new mt(new nn(.02,.012,.035),L.ouro);return B.rotation.x=1.57,ee.position.x=.08,D.position.set(.12,0,.02),R.add(B,ee,D),R})(),[-2,.885,3.3]),A.tapado.painel.figura={objeto:"pincel",criada:1},A.tapado.painel.vazio=!0,A.tapado.painel.desenhar();let ot=null,oe=null,ye=null;c!=="baixa"&&(ot=new uc(u,new Bt(4,4,{type:Vt,samples:c==="alta"?4:2})),ye=new Er(new le(4,4),.28,.6,.9),oe=new Tr({uniforms:{tDiffuse:{value:null},t:{value:0},medo:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;uniform float t,medo;float H(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=u-.5;float k=.0016+medo*.004;vec3 c=vec3(texture2D(tDiffuse,u+d*k).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-d*k).b);float l=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(l)*vec3(.92,.97,1.1),medo*.45);c*=1.-(.85+medo*.5)*smoothstep(.28,.95,length(d*vec2(1.15,1.)));c+=(H(u*vec2(1613.,911.)+fract(t))-.5)*(.035+medo*.03)*(.4+l);gl_FragColor=vec4(c,1.);}"}),ot.addPass(new dc(f,p)),ot.addPass(ye),ot.addPass(new fc),ot.addPass(oe));let xe=()=>{let R=innerWidth,B=innerHeight;u.setPixelRatio(d),u.setSize(R,B),p.aspect=R/B,p.fov=R<B?78:66,p.updateProjectionMatrix(),ot&&(ot.setPixelRatio(d),ot.setSize(R,B),ye.setSize(R*d/2,B*d/2))};addEventListener("resize",xe),xe();let ne=new wc;ne.volume=e.volume,ne.ligar();let Se=new bc(f,{lua:m,ceu:v,som:ne,qualidade:c,reduzir:s,vulto:Ne}),Ue=new Pc(u.domElement,r);Ue.sens=e.sensibilidade,u.toneMappingExposure=e.brilho*1.15;let H={x:.6,z:5.6,yaw:.35,pitch:-.05,passoD:0,bob:0,giro:0},je=new gc(.34,(R,B)=>B<.05),it=new Rc(tt("#restauro"),ne,()=>Ve()),ft=new Cc(tt("#restauro"),ne,()=>Ve()),G=()=>it.aberto?it:ft.aberto?ft:null,Ut=()=>!!G()?.espreitar,Oe="jogo",xt=null,me=0,vt=0,Ze=0,Ge=0,P=0,S=!0,W=0,ce=30,ae=0,ve=null,Ce=null,ie=6,se=0,be=0,_e=(R,B=4.5)=>{tt("#legenda").textContent=R,tt("#legenda").classList.add("ver"),me=Ge+B},F=(R,B=2.5)=>{e.legendas&&Ge>me-.2&&_e(`[${R}]`,B)},Q=()=>o.passo!=="vela"&&o.vela>0,ue=()=>{let R=mu(o).find(B=>!B.feita);tt("#objetivo").textContent=R?.titulo??"",tt("#pecas").textContent=R?.dica??"",tt("#vela").hidden=o.passo==="vela"},fe=R=>{o.passo=R,ue(),tt("#objetivo").classList.remove("novo"),tt("#objetivo").offsetWidth,tt("#objetivo").classList.add("novo"),l(),Ee(6)},Ee=R=>{for(let B of ge)B.ativa&&(B.espera=Math.max(B.espera,R));ce=Math.max(ce,R+6)},Ae=R=>{for(let B of["documento","pausa","morte","fim"])tt(`#${B}`).hidden=B!==R;tt("#hud").classList.toggle("longe",!!R)};function Ve(){Oe="jogo",Ue.ativo=!0,Ae(null),Ue.prender(),ne.pausar(!1)}let he=R=>{Oe=R,Ue.ativo=!1,Ue.teclas.clear(),Ue.soltar()},rt=()=>{Oe==="jogo"&&(he("pausa"),tt("#legenda").classList.remove("ver"),me=0,Pe(),Ae("pausa"),ne.pausar(!0),l(),tt("#continuar-jogo").focus())},ke=R=>{let B=ri[R];he("documento"),ne.papel(),tt("#documento h2").textContent=B.titulo,tt("#documento-texto").replaceChildren(...B.texto.map(ee=>Object.assign(document.createElement("p"),{textContent:ee}))),Ae("documento"),tt("#fechar-documento").focus()},Pe=()=>{let R=mu(o),B=R.findIndex(te=>!te.feita);tt("#missoes").replaceChildren(...R.map((te,Le)=>{let pe=document.createElement("li");return pe.className=te.feita?"feita":Le===B?"agora":"",pe.append(Object.assign(document.createElement("strong"),{textContent:te.titulo})),te.feita?pe.append(Object.assign(document.createElement("span"),{className:"so-leitor",textContent:" (feita)"})):Le===B&&pe.append(Object.assign(document.createElement("p"),{textContent:te.dica})),pe})),Kf(tt("#planta"),H,o,R[B]),tt("#caderno").replaceChildren(...o.docs.map(te=>{let Le=document.createElement("li"),pe=document.createElement("button");return pe.type="button",pe.textContent=ri[te].titulo,pe.addEventListener("click",()=>{ne.pausar(!1),ke(te)}),Le.append(pe),Le}));let D=Object.entries(ri).filter(([,te])=>te.memoria);tt("#memorias").textContent=`Mem\xF3rias encontradas: ${D.filter(([te])=>o.docs.includes(te)).length} de ${D.length}.${o.chaves.length?` Chaves no bolso: ${o.chaves.join(" e ")}.`:""}`},st=()=>["chave","porta"].includes(o.passo),Rt=(R=!1)=>{for(let B of Ic){let ee=Te[B];o.passo==="damas"&&!o.nomes.includes(B)&&(a.todas?B!==7||o.nomes.length>0||o.abertas.includes("quarto"):B===Ic.find(te=>!o.nomes.includes(te)))?(!ee.ativa||R)&&ee.acordar(...ee.casa,4):ee.adormecer()}$e.forEach((B,ee)=>{if(o.passo==="vela"){B.adormecer();return}B.zona=st()?"galeria":B.zonaInicial??=B.zona,B.veloz=st()?.95:.75,(!B.ativa||R)&&(st()?B.acordar(ee%2?1.5:-1.4,-4.5-ee*3.4,1):B.acordar(...B.casa,.5),B.olharPara(H.x,H.z))})},pn=(R,B)=>{let ee=x[R],D=Is.find(te=>te.id===R);Pf(D),D.eixo==="z"?(ee.position.set(D.x-.68,1.2,D.z-.75),ee.rotation.y=Math.PI/2):(ee.position.set(D.x+.8,1.2,D.z-.68),ee.rotation.y=Math.PI/2),B&&(je.refazer(),m.shadow.needsUpdate=!0)},Rn=()=>{for(let[B,ee]of Me)ee.visible=B==="vela"?o.passo==="vela":B==="chaveCaves"?o.passo==="chave":ri[B]?!0:Tc[B]?!o.cotos.includes(B):!o.pecas.includes(B);for(let B of _u){let ee=A[B].painel,D=o.feitas[B];ee.buracos=new Set(bn[B].filter(te=>!D.includes(te.id)).map(te=>te.celula)),ee.vazio=B!==3&&o.passo==="damas"&&!o.nomes.includes(B),ee.desenhar()}let R=["pano","chave","porta"].includes(o.passo);_.position.y=R?.12:1.25,_.scale.y=R?.1:1,_.position.x=R?-2.45:-2.58,m.shadow.needsUpdate=!0},Dr=()=>{fe("damas"),it.fechar(),ne.sino(),F("um rel\xF3gio bate as duas"),Rn(),Rt(),setTimeout(()=>{S&&(ne.partir(),_e("Alguma coisa se partiu. H\xE1 tr\xEAs lugares vazios na parede. Carrega em Tab para veres as miss\xF5es com calma.",8))},3e3)},Lc=R=>B=>{o.feitas[R]=B,l(),Rn(),R===3&&B.length===3&&setTimeout(Dr,900)},Vi=(R,B,ee)=>{je.apontar(H.x,H.z);let D=je.sitio(B,ee,(te,Le)=>!Pr(H.x,H.z,te,Le)&&(!R.zona||dn(te,Le)===R.zona)&&!ge.some(pe=>pe!==R&&pe.ativa&&Math.hypot(pe.x-te,pe.z-Le)<.9));if(D){let te={x:R.x,z:R.z};R.por(...D),R.espera=Math.max(R.espera,4),ne.passos(te,{x:R.x,z:R.z},7,1.3),R.olharPara(H.x,H.z),R.graca=a.graca}return!!D},Qa=R=>B=>B!==Xf[R]?(o.vela=Math.max(6,o.vela-20),ne.partir(),Te[R].ativa&&Vi(Te[R],10,20),Ee(3),!1):(o.nomes.push(R),it.fechar(),ne.caixinha([...Ls,"mi"],.42),_e(Yf[R],7),o.nomes.length===3?(fe("pano"),setTimeout(()=>{S&&(ne.lencol(),_e("Ao fundo da galeria, o pano caiu da parede.",6))},7200)):(l(),ue()),Rn(),Rt(),!0),sn=null,us=new Ir(0,1024);us.figura={objeto:"pincel",criada:1};let Ds=null,ai=(R,B)=>{sn.feito.has(R)||(sn.feito.add(R),B())},en=1,Hi=1.17,oi=2,Fn=2.75,eo=R=>{let B=ve,ee=P+=R,D=sn,te=(Wi,fs)=>{let zn=as((ee-Wi)/(fs-Wi),0,1);return zn*zn*(3-2*zn)},Le=te(oi,Fn-.1),pe=s?0:ee>Hi&&ee<oi?1-(ee-Hi)*.55:0,Ke=D.yaw+D.giro*te(0,.3);ee>.42&&ai("t1",()=>ne.estala(1)),ee>.66&&ai("t2",()=>ne.estala(1.2)),ee>.84&&ai("t3",()=>ne.estala(1.4)),ee>en&&ai("grito",()=>{B.pose(2),ne.grito(),ne.susto(),j.visible=!0}),ee>oi&&ai("queda",()=>ne.arrastada());let Tt=(ee>.42)*.3+(ee>.66)*.3+(ee>.84)*.35;B.expressao(ee<en?te(.3,.95)*.6:.94+Math.sin(ee*29)*.08*pe,ee<en?Tt:Math.sin(ee*41)*.22*pe,ee<en?0:-.1);let mn=B.painel===5?.62:.54,li=as((ee-en)/(Hi-en),0,1),On=ee<Hi?D.D0+(mn-D.D0)*li*li:mn+Math.sin(ee*33)*.018*pe+Le*.75;p.position.set(D.x-Math.sin(D.alvoYaw)*Le*.35,1.6-Le*1.33,D.z-Math.cos(D.alvoYaw)*Le*.35),p.rotation.set(D.pitch*(1-te(0,.3))+Le*.72+Math.sin(ee*61)*.018*pe,Ke+Math.sin(ee*53)*.02*pe,(s?.15:1.1)*Le+Math.sin(ee*47)*.045*pe);let ci=B.alturaCara(),gn=ee<en?Math.min(0,1.56-ci):(B.pano?1.6:1.635)-ci;B.corpo.position.set(D.x-Math.sin(D.alvoYaw)*On,gn*(1-Le)+Le*Math.min(0,gn),D.z-Math.cos(D.alvoYaw)*On),B.corpo.rotation.y=D.alvoYaw;let ds=te(en,Hi+.06),Or=te(oi,oi+.35);j.children.forEach(Wi=>{let fs=Wi.userData.q;Wi.position.set(fs*((1-ds+Or)*.42-.03),-(1-ds+Or)*.28+Math.sin(ee*37+fs)*.006*pe,(1-ds)*.16),Wi.rotation.z=fs*(1-ds)*-.5}),Or>=1&&(j.visible=!1),p.fov=(innerWidth<innerHeight?78:66)+(s?0:17*ds*(1-Le)),p.updateProjectionMatrix(),p.updateMatrixWorld(),p.getWorldDirection(k),de.position.copy(p.position).addScaledVector(k,ee<en?.16:.05),de.position.y-=ee<en?.32:.2*(1-Le),de.intensity=ee<.28?.2:ee<en?3.4:(B.pano?1.1:.7)+Le*.9,vt=ee>en?.8:.3,I.visible=ee<.3,Z.visible&&ee>.3&&(Z.visible=!1);let hi=1-.9*Math.max(0,1-Math.abs(ee-.24)/.1)-.85*(s?0:Math.max(0,1-Math.abs(ee-1.62)/.09));if(u.toneMappingExposure=e.brilho*1.15*Math.max(.02,hi)*(1-te(oi+.35,Fn)),ee>Fn){ai("parede",()=>{Ds??=us.inteira(1024),Ae("morte"),tt("#morte").classList.remove("escrito");let zr=tt("#azulejada").getContext("2d");zr.fillStyle="#05070d",zr.fillRect(0,0,1024,512),D.ordem=Array.from({length:98},(Uc,no)=>no).sort(()=>Math.random()-.5),D.postos=0});let Wi=Math.min(98,Math.floor((ee-Fn)/1.5*98)),fs=tt("#azulejada").getContext("2d"),zn=1024/14;for(;D.postos<Wi;){let zr=D.ordem[D.postos++],Uc=zr%14,no=zr/14|0;fs.drawImage(Ds,Uc*zn,no*zn,zn,zn,Uc*zn,no*zn,zn,zn),D.postos%5===0&&ne.azulejo(!1)}ee>Fn+1.7&&ai("texto",()=>{tt("#morte").classList.add("escrito"),ne.sino(),tt("#outra-vez").focus()})}},Nr=()=>{Oe!=="morte"||!sn||sn.feito.has("texto")||(o.mortes>1&&P>.2||P>oi)&&(P=Math.max(P,Fn+1.6))},Ur=R=>{he("morte"),ve=R,P=1e-4,W=0,tt("#hud").classList.add("longe"),me=0,o.mortes++,o.vela=Math.max(o.vela,a.regresso);let B=G();B&&(B.aberto=!1,B.espreitar=!1,tt("#restauro").hidden=!0),l();for(let te of ge)te!==R&&(te.corpo.visible=!1);Se.vulto.visible=!1,tt("#legenda").classList.remove("ver");let ee=Math.atan2(-(R.x-H.x),-(R.z-H.z)),D=1.75;for(;D>.85&&!Cr(H.x-Math.sin(ee)*D,H.z-Math.cos(ee)*D,.2);)D-=.1;sn={yaw:p.rotation.y,giro:ru(ee-p.rotation.y),pitch:p.rotation.x,D0:D,alvoYaw:ee,x:p.position.x,z:p.position.z,feito:new Set},R.pose(1),ne.silencio(1.02),ne.estala(1)},Dc=R=>{o.vela=Math.max(0,o.vela-25),ne.lencol(),vt=1,W=.5,_e("O len\xE7ol fecha-se \xE0 tua volta e cai vazio. Levou-te um quarto da vela.",5),Vi(R,9,60)||(R.por(...R.casa),R.espera=12),R.graca=a.graca,l()},to=()=>{Object.assign(H,{x:.6,z:4.6,yaw:0,pitch:0,giro:0}),P=0,ve=null,sn=null,j.visible=!1,xe(),Rt(!0),Ee(8),ce=a.apagao[1],Ve(),_e("Acordas no atelier. Aqui elas n\xE3o entram. Carrega em Tab para veres as miss\xF5es.",6)},Nc=()=>{he("fim"),ne.porta(),o.feito=!0,o.passo="porta",l(),Ae("fim");let R=Math.max(1,Math.round(o.tempo/60));tt("#fim-texto").replaceChildren(...Zf.map((ee,D)=>{let te=Object.assign(document.createElement("p"),{textContent:ee});return te.style.animationDelay=`${.6+D*1.7}s`,te}));let B=Object.entries(ri).filter(([,ee])=>ee.memoria);tt("#fim-resumo").textContent=`Demoraste ${R} min. Mem\xF3rias: ${B.filter(([ee])=>o.docs.includes(ee)).length} de ${B.length}.`,tt("#fim-sair").focus()},Fr=()=>{let R=[],B=(D,te,Le,pe,Ke=1.9)=>R.push({id:D,p:te,texto:Le,acao:pe,raio:Ke});if(o.passo==="vela")return B("vela",Me.get("vela").position,"Pegar na vela",()=>{ne.acende(),fe("contrato"),Rn(),Rt(),_e("Primeira noite. Sozinha, como diz o contrato.")}),R;for(let D in ri)B(D,Me.get(D).position,`Ler: ${ri[D].titulo.toLowerCase()}`,()=>{o.docs.includes(D)||o.docs.push(D),D==="contrato"&&o.passo==="contrato"&&fe("tres"),l(),ke(D)});for(let D in Tc)o.cotos.includes(D)||B(D,Me.get(D).position,"Apanhar um coto de vela",()=>{o.cotos.push(D),o.vela=Math.min(100,o.vela+35),ne.acende(),Rn(),l(),_e("A chama fica mais alta.",2.5)});o.vela<96&&B("castical",We(-2.4,1.05,3.25),"Trocar a vela",()=>{o.vela=100,ne.acende(),l(),_e("Vela nova.",2)},2.1);for(let D of _u)for(let te of bn[D])o.pecas.includes(te.id)||B(te.id,Me.get(te.id).position,"Apanhar o azulejo",()=>{o.pecas.push(te.id),ne.azulejo(!0),Rn(),D===3&&o.passo==="contrato"?fe("tres"):(ue(),l());let Le=bn[D].filter(pe=>!o.pecas.includes(pe.id)).length;_e(Le?`Um bocado do painel ${D}. Faltam ${Le}.`:`J\xE1 tens todos os do painel ${D}.`,4)});for(let D=1;D<=12;D++){let te=A[D],Le=We(te.x,1.35,te.z),pe=Ic.includes(D);if(D===3?["contrato","tres"].includes(o.passo):pe&&o.passo==="damas"&&!o.nomes.includes(D)){let Tt=bn[D].some(mn=>o.pecas.includes(mn.id));B(`p${D}`,Le,Tt?`Reparar o painel ${D}`:`Ver o painel ${D}`,()=>{if(!Tt){_e("Faltam azulejos. Est\xE3o espalhados pela casa.",3);return}b(D)},2.2)}else B(`p${D}`,Le,`Ver o painel ${D}`,()=>_e(lu[D].texto,5.5),2.2)}for(let D of Is)if(!o.abertas.includes(D.id)){let te=D.eixo==="z",Le=We(te?D.x:D.x+Math.sign(H.x-D.x)*.3,1.25,te?D.z+Math.sign(H.z-D.z)*.3:D.z),pe=o.chaves.includes(D.chave);B(D.id,Le,pe?`Abrir com a chave de ${D.chave}`:"Abrir a porta",()=>{if(!pe){ne.trancada(),_e(D.chave==="bronze"?"Trancada. H\xE1 um desenho de crian\xE7a colado na madeira.":"Trancada. A fechadura \xE9 de prata.",4);return}o.abertas.push(D.id),pn(D.id,!0),ne.porta(),l(),Rt(),_e(D.id==="quarto"?"Cheira a p\xF3 e a rosas. Atr\xE1s de ti, na galeria, abriu-se um leque.":"Uma sala de espelhos. N\xE3o te v\xEAs em nenhum deles.",6)},1.7)}o.chaves.includes("bronze")||B("relogio",We(18.45,1.6,-4),"Mexer no rel\xF3gio",()=>{he("restauro"),tt("#hud").classList.add("longe"),me=0,ft.relogio(()=>{o.chaves.push("bronze"),l(),ne.sino(),ne.chave(),_e("A caixa abre-se. L\xE1 dentro h\xE1 uma chave de bronze.",5)})},2),B("caixinha",We(15.8,.7,-16.95),"Dar corda \xE0 caixa de m\xFAsica",()=>{ne.caixinha(Ls),_e(`A caixa toca devagar: ${Ls.join(", ")}.`,7)},1.8),o.chaves.includes("prata")||B("cravo",We(7.1,.95,-24.55),"Tocar o cravo",()=>{he("restauro"),tt("#hud").classList.add("longe"),me=0,ft.cravo(()=>{o.chaves.push("prata"),l(),ne.chave(),_e("Abre-se uma gaveta por baixo das teclas. Tem uma chave de prata.",5)},()=>{let D=$e.find(te=>te.zona==="musica"&&!te.vista);D&&ne.bafo(D.x,D.z),ne.vozes()})},2.1),o.passo==="chave"&&B("chaveCaves",Me.get("chaveCaves").position,"Pegar na chave",()=>{ne.chave(),fe("porta"),Rn(),_e("A porta fica ao fundo da galeria. Eles est\xE3o todos l\xE1.",6)},2);let ee=A.tapado;return B("tapado",We(ee.x,1.35,ee.z),["pano","chave","porta"].includes(o.passo)?"Ver o \xFAltimo painel":"Ver o pano",()=>{o.passo==="pano"?(fe("chave"),Rn(),W=.9,ne.apaga(),Rt(!0),$e.forEach(D=>{Math.hypot(D.x-H.x,D.z-H.z)<4&&D.por(D.x,-14)}),_e("O espa\xE7o vazio tem a tua altura. Algu\xE9m riscou por baixo: \xABa chave est\xE1 onde dormes\xBB.",8)):_e(st()?"O espa\xE7o vazio tem a tua altura.":"Est\xE1 pregado com for\xE7a. O contrato n\xE3o fala deste painel.",5)},2.3),B("porta",We(0,1.25,-31.9),o.passo==="porta"?"Descer \xE0s caves":"Abrir a porta",()=>{o.passo==="porta"?Nc():(ne.trancada(),_e("Trancada. \xC9 a porta das caves.",3))},2),B("rua",We(0,1.25,6.95),"Sair",()=>{ne.trancada(),_e("Fecharam-na por fora.",3)},1.9),R},b=R=>{let B=A[R];he("restauro"),me=0,H.x=B.x-B.lado*1.15,H.z=B.z,H.yaw=-B.lado*Math.PI/2,H.pitch=-.08,H.giro=0,tt("#hud").classList.add("longe"),it.tenho=o.pecas,it.abrir(R,B.painel,[...o.feitas[R]],{aoColocar:Lc(R),aoNome:Qa(R)})},k=We(0,0,0),$=We(0,0,0),q=We(0,0,0),Y=R=>{if(W>0)return!1;let B=Math.hypot(R.x-H.x,R.z-H.z),ee=dn(R.x,R.z),D=Q()?ee==="galeria"?40:14:ee==="galeria"?6:2.2;if(B>(R.tipo==="mariana"?Math.min(D,6.5):D))return!1;let te=-(R.z-H.z)/(B||1),Le=(R.x-H.x)/(B||1),pe=!1;for(let Ke of[-.45,0,.45])for(let Tt of[.1,.9,1.8])q.set(R.x+te*Ke,Tt,R.z+Le*Ke).project(p),q.z<1&&Math.abs(q.x)<1.03&&Math.abs(q.y)<1.03&&(pe=!0);return pe&&[-.35,0,.35].some(Ke=>Pr(H.x,H.z,R.x+te*Ke,R.z+Le*Ke))},we=(R,B,ee)=>{if(R.mexe=!1,!R.ativa)return;if(R.susto-=B,R.espera>0){R.espera-=B;return}let D=Math.hypot(R.x-H.x,R.z-H.z),te=!R.pano||st(),Le=H.z>.1;if(Y(R)){!R.vista&&R.desde>.5&&(D<4&&R.susto<=0&&(ne.avistada(R.pano?.6:1),R.susto=12,vt=Math.max(vt,.9)),R.desde=0),R.vista=!0,R.graca=Math.min(a.graca,R.graca+B*.8),D<5&&(R.olhada+=B,R.olhada>5&&!W&&(R.olhada=0,W=1.3,ne.apaga(),!Vi(R,11,26)&&!Vi(R,9,60)&&(ne.passos({x:R.x,z:R.z},{x:R.casa[0],z:R.casa[1]},7,1.3),R.por(...R.casa),R.espera=8)));return}if(R.vista=!1,R.pano&&dn(H.x,H.z)!==R.zona){if(R.fora+=B,R.fora>5){R.fora=0,R.olharPara(H.x,H.z),R.pose(Math.random()<.5?0:1);let pe=un[R.zona];if(Math.hypot((pe.x0+pe.x1)/2-H.x,(pe.z0+pe.z1)/2-H.z)>7){let Ke=pe.x0+1+Math.random()*(pe.x1-pe.x0-2),Tt=pe.z0+1+Math.random()*(pe.z1-pe.z0-2);je.livreAqui(Ke,Tt)&&!Pr(H.x,H.z,Ke,Tt)&&(R.por(Ke,Tt),R.olharPara(H.x,H.z))}}return}if(R.fora=0,!Le&&D<1.15&&Pr(H.x,H.z,R.x,R.z)){if(!R.aviso){let pe=ru(Math.atan2(-(R.x-H.x),-(R.z-H.z))-H.yaw);ne.bafo(R.x,R.z),_e(Math.abs(pe)>2.2?"Est\xE1 mesmo atr\xE1s de ti. Vira-te!":pe>0?"Est\xE1 \xE0 tua esquerda. Olha!":"Est\xE1 \xE0 tua direita. Olha!",1.8),R.aviso=!0,R.pose(2)}if(R.graca-=B,vt=1,R.graca<=0){if(te){Ur(R);return}Dc(R)}}else{R.aviso=!1;let pe=je.seguinte(R.x,R.z);if(pe&&je.distancia(R.x,R.z)>.3){let Ke=D<1.6&&!Le,Tt=Ke?H.x:pe[0],mn=Ke?H.z:pe[1],li=Math.hypot(Tt-R.x,mn-R.z)||1,On=Math.min(li,a.veloz*R.veloz*ee*(Q()?1:1.35)*B),ci=R.x+(Tt-R.x)/li*On,gn=R.z+(mn-R.z)/li*On,ds=ge.some(hi=>hi!==R&&hi.ativa&&Math.hypot(hi.x-ci,hi.z-gn)<.75&&Math.hypot(hi.x-ci,hi.z-gn)<Math.hypot(hi.x-R.x,hi.z-R.z)),Or=R.pano&&dn(ci,gn)!==R.zona;!ds&&!Or&&(R.x=ci,R.z=gn,R.mexe=!0,R.desde+=On,R.desde>.5&&R.pose(D<3.4?2:D<9?1:Math.floor(R.x*3+R.z*2)&1))}}R.corpo.position.set(R.x,0,R.z),R.olharPara(H.x,H.z)},ze=R=>{(ae-=R)<=0&&(ae=.3,H.z>.1?je.apontar(0,-13):je.apontar(H.x,H.z)),se-=R;for(let D of ge)if(D.ativa){let te=Math.hypot(D.x-H.x,D.z-H.z),Le=as(D.olhada/5,0,1),pe=D.vista&&!W?.08+Le*.85:te<4?.75:.05;D.boca=Ar(D.boca??0,pe,3,R);let Ke=!s&&Le>.75?Math.sin(Ge*43)*.03:0;D.expressao(D.boca,(D.painel===5?-1:1)*Le*Le*.7+Ke,-Le*.12),Le>.25&&D.vista&&se<=0&&(se=1.25-Le*.8,ne.estala(.35+Le*.6))}let B=null,ee=1e9;for(let D of Ic)if(Te[D].ativa){let te=je.distancia(Te[D].x,Te[D].z);te<ee&&(ee=te,B=Te[D])}for(let D of ge)if(we(D,R,D.pano||D===B?1:.55),Oe==="morte")return;if(W>0&&(W-=R,W<=0&&(W=0,ge.find(te=>Y(te)&&Math.hypot(te.x-H.x,te.z-H.z)<6)&&(ne.avistada(.8),vt=1))),!Q()&&o.passo!=="vela"&&H.z<0&&(ie-=R)<=0){ie=3.5+Math.random()*4;let D=Math.random()*6.28,te=D+1+Math.random();ne.passos({x:H.x+Math.cos(D)*5,z:H.z+Math.sin(D)*5},{x:H.x+Math.cos(te)*2.2,z:H.z+Math.sin(te)*2.2},6,1.6),F("passos \xE0 tua volta",1.6)}if(Oe==="jogo"&&Q()&&(ce-=R)<=0){let D=ge.filter(te=>te.ativa&&te.vista&&Math.hypot(te.x-H.x,te.z-H.z)>3.6&&Math.hypot(te.x-H.x,te.z-H.z)<12)[0];if(!D)ce=1;else{ce=a.apagao[0]+Math.random()*(a.apagao[1]-a.apagao[0]),W=1.7,ne.apaga();let te={x:D.x,z:D.z};je.apontar(H.x,H.z);for(let Le=0;Le<30&&Math.hypot(D.x-H.x,D.z-H.z)>2.7;Le++){let pe=je.seguinte(D.x,D.z);if(!pe||D.pano&&dn(...pe)!==D.zona||Le>14)break;[D.x,D.z]=pe}D.corpo.position.set(D.x,0,D.z),D.olharPara(H.x,H.z),D.pose(2),D.espera=1.9,ne.passos(te,{x:D.x,z:D.z},9,1.35),ne.bafo(D.x,D.z,1.42),F("passos a correr no escuro",1.6)}}},Re=R=>{let B=Ue.ler(R);H.yaw+=B.yaw,H.pitch=as(H.pitch+B.pitch,-1.35,1.35);let ee=(B.correr?3.3:1.95)*R,D=Math.sin(H.yaw),te=Math.cos(H.yaw),Le=(B.x*te+B.z*D)*ee,pe=(B.z*te-B.x*D)*ee,Ke=(On,ci)=>ge.some(gn=>gn.ativa&&Math.hypot(On-gn.x,ci-gn.z)<.5&&Math.hypot(On-gn.x,ci-gn.z)<Math.hypot(H.x-gn.x,H.z-gn.z)),Tt=H.x,mn=H.z;Cr(H.x+Le,H.z,.27)&&!Ke(H.x+Le,H.z)&&(H.x+=Le),Cr(H.x,H.z+pe,.27)&&!Ke(H.x,H.z+pe)&&(H.z+=pe);let li=Math.hypot(H.x-Tt,H.z-mn);if(H.passoD+=li,H.bob+=li*4.6,H.passoD>(B.correr?1.05:.74)){H.passoD=0;let On=dn(H.x,H.z);ne.passo(On!=="galeria"&&On!=="corredor",B.correr)}H.corre=B.correr&&li>.001},Ie=()=>{let R=s?0:1;p.position.set(H.x,1.6+Math.sin(H.bob)*.022*R,H.z),p.rotation.set(H.pitch*(1-H.giro),H.yaw+H.giro*Math.PI*.94,Math.cos(H.bob/2)*.004*R),p.updateMatrixWorld()},Xe=R=>{let B=Q()&&!W,ee=s?1:.9+.07*Math.sin(Ge*9.1)+.05*Math.sin(Ge*23.7)+(vt>.5?.12*Math.sin(Ge*31)*vt:0),D=o.vela<18?.45+o.vela/18*.55:1;I.visible=o.passo!=="vela",de.intensity=Ar(de.intensity,B?9.4*ee*D:0,W?40:9,R),$.set(.2,-.02,-.38).applyMatrix4(p.matrixWorld),de.position.copy($),X.scale.y=.25+o.vela/100*.75,Z.position.y=.05+.15*X.scale.y+.03,Z.visible=B,Z.scale.set(.034*(.95+ee*.1),.075*ee*D,1),I.position.y=-.33+Math.sin(H.bob)*(s?0:.006),re.forEach((te,Le)=>{te.scale.y=.085*(.93+.08*Math.sin(Ge*8+Le*2))}),g.intensity=9*(.95+.05*Math.sin(Ge*7)),tt("#vela-nivel").style.transform=`scaleY(${o.vela/100})`,tt("#vela").classList.toggle("fraca",o.vela<18),u.toneMappingExposure=e.brilho*1.15*(W?.025:1),Se.atualizar(R,H,p,de.position,de.intensity/9,Oe==="jogo"&&H.z<0&&!W),ne.chuva&&(ne.chuva.gain.value=dn(H.x,H.z)==="galeria"?.05:.018),v.intensity=Ar(v.intensity,B||o.passo==="vela"?.36:.5,2,R)},et=()=>{if(xt=null,Oe!=="jogo"){tt("#acao").hidden=!0;return}p.getWorldDirection(k);let R=.84;for(let B of Fr()){$.copy(B.p).sub(p.position);let ee=$.length();if(Math.hypot($.x,$.z)>B.raio)continue;let D=$.dot(k)/ee;D>R&&Pr(H.x,H.z,B.p.x-Math.sign($.x)*.05,B.p.z-Math.sign($.z)*.05)&&(R=D,xt=B)}tt("#clica").hidden=r||Ue.preso,tt("#acao").hidden=!xt,xt&&(tt("#acao-texto").textContent=xt.texto);for(let[,B]of Me){let ee=B.userData.brilho,D=Math.hypot(B.position.x-H.x,B.position.z-H.z);ee.scale.setScalar(.13+.03*Math.sin(Ge*3+B.position.x)),ee.material.opacity=as(1.1-D/7,0,.5)}},lt=()=>{Oe==="jogo"&&xt&&xt.acao()},Be=R=>{if(Ge+=R,Ge>me&&tt("#legenda").classList.remove("ver"),Oe==="jogo"||Oe==="restauro"){if(o.tempo+=R,Oe==="jogo"&&Re(R),H.giro=Ar(H.giro,Oe==="restauro"&&Ut()?1:0,13,R),tt("#restauro").classList.toggle("espreita",Ut()||H.giro>.3),Ie(),o.passo!=="vela"&&o.vela>0&&H.z<.3){let Ke=o.vela;o.vela=Math.max(0,o.vela-R/a.vela*100*(H.corre?1.7:1)),Ke>=18&&o.vela<18&&_e("A vela est\xE1 quase no fim. H\xE1 mais no atelier.",4),o.vela||(ne.apaga(),_e("A vela apagou-se. No escuro n\xE3o as v\xEAs, e elas sabem.",5))}if(ze(R),Oe==="morte")return;et();let ee=null,D=99,te=null,Le=16;for(let Ke of ge)if(Ke.ativa){let Tt=Math.hypot(Ke.x-H.x,Ke.z-H.z),mn=Ke.pano&&!st()?Tt*1.5:Tt;mn<D&&(!Ke.pano||Ke.zona===dn(H.x,H.z))&&(D=mn,ee=Ke),Ke.mexe&&Tt<Le&&(Le=Tt,te=Ke)}H.z>.1&&(D=99),te&&Le<7&&F(te.pano?"um pano a arrastar no ch\xE3o":Le<3.5?"loi\xE7a a raspar, muito perto":"loi\xE7a a raspar no ch\xE3o",1.2);let pe=as(1-(D-1)/8,0,1);vt=Ar(vt,pe*.75,1.6,R),Ze-=R,pe>.25&&Ze<=0&&(ne.coracao(.3+pe*.5),Ze=1.15-pe*.6),p.getWorldDirection(k),ne.ouvinte(p.position,k),ne.figura(te??{x:H.x,z:H.z},!!te,te?.pano),ne.perigo(pe,H.z>.1),tt("#restauro").style.setProperty("--sombra",as(1-(D-.8)/4.5,0,1).toFixed(2))}else Oe==="morte"&&P&&eo(R);Oe!=="morte"&&Xe(R);let B=dn(H.x,H.z)==="espelhos";if(B||y[0]?.userData.ligado){let ee=y.map(D=>[D,Math.hypot(D.position.x-H.x,D.position.z-H.z),(H.x-D.position.x)*D.userData.f.x+(H.z-D.position.z)*D.userData.f.z]).filter(([,D,te])=>D<7&&te>0).sort((D,te)=>D[1]-te[1]).slice(0,4).map(([D])=>D);for(let D of y)D.visible=B&&ee.includes(D);y[0].userData.ligado=B}for(let ee of ge)ee.refletir(dn(ee.x,ee.z)==="galeria"&&Oe!=="morte")},ht=0,It=0,Et=0,bt=()=>{ot?(oe.uniforms.t.value=s?0:Ge,oe.uniforms.medo.value=vt,ot.render()):u.render(f,p)},Ht=R=>{if(!S)return;let B=Math.min(.05,(R-ht)/1e3||.016);if(ht=R,Oe==="pausa"||Oe==="documento"){requestAnimationFrame(Ht);return}Wt?.parado||Be(B),bt(),Et+=B,++It===90&&(Et/90>1/42&&d>.6&&(d*=.85,xe()),It=Et=0),requestAnimationFrame(Ht)};Ue.aoClique=lt,u.domElement.addEventListener("pointerdown",Nr),addEventListener("keydown",R=>{["Enter","Space","KeyE","Escape"].includes(R.code)&&Oe==="morte"&&!sn?.feito.has("texto")&&(R.preventDefault(),Nr())}),Ue.aoPrender=R=>{!R&&Oe==="jogo"&&!r&&rt()},Ue.aoTecla=R=>{Oe==="jogo"?R.code==="KeyE"||R.code==="Enter"?(R.preventDefault(),lt()):(R.code==="KeyP"||R.code==="Tab"||R.code==="Escape"&&!Ue.preso)&&(R.preventDefault(),rt()):Oe==="restauro"?R.code==="KeyR"&&it.aberto?it.rodar():R.code==="Space"?(R.preventDefault(),G()&&(G().espreitar=!0)):R.code==="Escape"&&G()?.fechar():Oe==="documento"&&(R.code==="Escape"||R.code==="KeyE")?(R.preventDefault(),Ve()):Oe==="pausa"&&(R.code==="Escape"||R.code==="KeyP")&&Ve()},Ue.aoLargar=R=>{R.code==="Space"&&(Oe==="restauro"&&R.preventDefault(),it.espreitar=ft.espreitar=!1)};let Fe=new AbortController,Ct=(R,B,ee)=>tt(R).addEventListener(B,ee,{signal:Fe.signal}),_t=()=>{l(),S=!1,Fe.abort(),Ue.soltar(),ne.pausar(!0),n()};Ct("#fechar-documento","click",Ve),Ct("#continuar-jogo","click",Ve),Ct("#sair-jogo","click",_t),Ct("#outra-vez","click",to),Ct("#morte-sair","click",_t),Ct("#fim-sair","click",_t),Ct("#botao-agir","click",lt),Ct("#botao-pausa","click",rt),Ct("#acao","click",lt),Ct("#botao-correr","click",()=>{Ue.correrToque=!Ue.correrToque,tt("#botao-correr").setAttribute("aria-pressed",Ue.correrToque)}),Ue.ligarManipulo(tt("#manipulo")),tt("#toque").hidden=!r,document.addEventListener("visibilitychange",()=>{document.hidden&&rt()},{signal:Fe.signal});let wi=R=>{Object.assign(e,R),ne.definirVolume(e.volume),Ue.sens=e.sensibilidade,u.toneMappingExposure=e.brilho*1.15,Object.assign(a,vu[e.dificuldade])},Wt=new URLSearchParams(location.search).has("teste")?{parado:!1,avancar:Be,desenhar:bt,S:o,J:H,damas:Te,cobertos:$e,todos:ge,ctl:Ue,restauro:it,enigma:ft,soltar:Rt,renovar:Rn,abrirPorta:pn,apanhar:Ur,chamar:Vi,encenar:eo,ambiente:Se,garras:j,som:ne,get morto(){return P},set apagao(R){W=R},get apagao(){return W},set proxApagao(R){ce=R},agir:lt,renascer:to,alvos:Fr,get fase(){return Oe},get alvo(){return xt?.id},veFigura:Y,r:u,cam:p,voltar:Ve,camara:Ie,rotas:je,livre:Cr}:null;Wt&&(window.__figuras=Wt),t(.86,"A acender as velas"),Rn(),ue(),Ie();for(let R of o.abertas)pn(R);je.refazer();for(let R of ge)R.corpo.visible=!0,R.por(...R.casa);j.visible=Ne.visible=!0,Ds=us.inteira(1024),await u.compileAsync(f,p),bt();for(let R of ge)R.adormecer();return j.visible=Ne.visible=!1,Rt(!0),ce=a.apagao[0],Ae(null),Ue.ativo=!0,tt("#hud").hidden=!1,t(1,""),Ue.prender(),_e(o.passo==="vela"?"Pal\xE1cio Avelar, novembro de 1987. Falta pouco para a meia-noite.":"A vela ficou acesa.",6),requestAnimationFrame(Ht),{aplicar:wi}}export{cb as iniciar};
