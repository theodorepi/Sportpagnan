var ao="187";var Pu=0,Vl=1,Lu=2;var ts=1,Iu=2,zs=3,Oi=0,Mn=1,ni=2,ns=0,Bs=1,Wl=2,ql=3,Xl=4,Du=5;var is=100,Nu=101,Uu=102,Fu=103,zu=104,Bu=200,Ou=201,ku=202,Hu=203,jl=204,Yl=205,Gu=206,Vu=207,Wu=208,qu=209,Xu=210,ju=211,Yu=212,Zu=213,Ju=214,Ta=0,Ea=1,wa=2,Ts=3,Aa=4,Ra=5,Ca=6,Pa=7,Zl=0,Ku=1,$u=2,ii=0,Jl=1,Kl=2,$l=3,Ql=4,ec=5,tc=6,Nr=7,Ll="attached",Qu="detached",nc=300,ss=301,Os=302,oo=303,lo=304,Es=1e3,Jn=1001,La=1002,tn=1003,eh=1004;var Ur=1005;var _n=1006,co=1007;var yi=1008;var wn=1009,ic=1010,sc=1011,ks=1012,uo=1013,Xn=1014,Bn=1015,jn=1016,ho=1017,fo=1018,rs=1020,rc=35902,ac=35899,oc=1021,lc=1022,On=1023,mi=1026,bi=1027,cc=1028,po=1029,ki=1030,mo=1031;var go=1033,Fr=33776,zr=33777,Br=33778,Or=33779,xo=35840,_o=35841,vo=35842,yo=35843,bo=36196,Mo=37492,So=37496,To=37488,Eo=37489,kr=37490,wo=37491,Ao=37808,Ro=37809,Co=37810,Po=37811,Lo=37812,Io=37813,Do=37814,No=37815,Uo=37816,Fo=37817,zo=37818,Bo=37819,Oo=37820,ko=37821,Ho=36492,Go=36494,Vo=36495,Wo=36283,qo=36284,Hr=36285,Xo=36286;var nr=2300,Ia=2301,Ma=2302,Il=2303,Dl=2400,Nl=2401,Ul=2402;var th=3200;var jo=0,nh=1,Mi="",gn="srgb",ir="srgb-linear",sr="linear",Rt="srgb";var Sa=7680;var ih=519,sh=512,rh=513,ah=514,uc=515,oh=516,lh=517,hc=518,dc=519,ch=35044;var fc="300 es",Fn=2e3,ws=2001;function ld(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uh(){let i=rr("canvas");return i.style.display="block",i}var Jc={},As=null;function pc(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function hh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=hh(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=hh(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ji(...i){let e=i.join(" ");e in Jc||(Jc[e]=!0,nt(...i))}function dh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fh={[Ta]:Ta,[wa]:Ca,[Aa]:Aa,[Ts]:Ra,[Ea]:Ea,[Ca]:wa,[Pa]:Pa,[Ra]:Ts},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sl=Math.PI/180,Da=180/Math.PI;function as(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function ud(i,e){return(i%e+e)%e}function rl(i,e,t){return(1-t)*i+t*e}function ph(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,e){if(e.constructor===Float32Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dd(i,e){if(e.constructor===Float32Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bc=class bc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bc.prototype.isVector2=!0;var Te=bc,zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],S=r[a+3];if(m!==S||l!==f||c!==u||h!==g){let p=l*f+c*u+h*g+m*S;p<0&&(f=-f,u=-u,g=-g,S=-S,p=-p);let _=1-o;if(p<.9995){let T=Math.acos(p),M=Math.sin(T);_=Math.sin(_*T)/M,o=Math.sin(o*T)/M,l=l*_+f*o,c=c*_+u*o,h=h*_+g*o,m=m*_+S*o}else{l=l*_+f*o,c=c*_+u*o,h=h*_+g*o,m=m*_+S*o;let T=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=T,c*=T,h*=T,m*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*m+l*u-c*f,e[t+1]=l*g+h*f+c*m-o*u,e[t+2]=c*g+h*u+o*f-l*m,e[t+3]=h*g-o*m-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*m+c*u*g,this._y=c*u*m-f*h*g,this._z=c*h*g+f*u*m,this._w=c*h*m-f*u*g;break;case"YXZ":this._x=f*h*m+c*u*g,this._y=c*u*m-f*h*g,this._z=c*h*g-f*u*m,this._w=c*h*m+f*u*g;break;case"ZXY":this._x=f*h*m-c*u*g,this._y=c*u*m+f*h*g,this._z=c*h*g+f*u*m,this._w=c*h*m-f*u*g;break;case"ZYX":this._x=f*h*m-c*u*g,this._y=c*u*m+f*h*g,this._z=c*h*g-f*u*m,this._w=c*h*m+f*u*g;break;case"YZX":this._x=f*h*m+c*u*g,this._y=c*u*m+f*h*g,this._z=c*h*g-f*u*m,this._w=c*h*m-f*u*g;break;case"XZY":this._x=f*h*m-c*u*g,this._y=c*u*m-f*h*g,this._z=c*h*g+f*u*m,this._w=c*h*m+f*u*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],f=n+o+m;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>m){let u=2*Math.sqrt(1+n-o-m);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>m){let u=2*Math.sqrt(1+o-n-m);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+m-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mc=class Mc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mc.prototype.isVector3=!0;var X=Mc,al=new X,Kc=new zn,Sc=class Sc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],f=n[2],u=n[5],g=n[8],S=s[0],p=s[3],_=s[6],T=s[1],M=s[4],y=s[7],b=s[2],x=s[5],d=s[8];return r[0]=a*S+o*T+l*b,r[3]=a*p+o*M+l*x,r[6]=a*_+o*y+l*d,r[1]=c*S+h*T+m*b,r[4]=c*p+h*M+m*x,r[7]=c*_+h*y+m*d,r[2]=f*S+u*T+g*b,r[5]=f*p+u*M+g*x,r[8]=f*_+u*y+g*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=t*m+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=m*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=f*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=u*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(e,t)),this}rotate(e){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sc.prototype.isMatrix3=!0;var ut=Sc,ol=new ut,$c=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:e,whitePoint:n,transfer:sr,toXYZ:$c,fromXYZ:Qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:$c,fromXYZ:Qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var Tt=fd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=rr("canvas")),us.width=e.width,us.height=e.height;let s=us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pd=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var md=0,cl=new X,vn=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=_n,a=yi,o=On,l=wn,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=as(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=nc;vn.DEFAULT_ANISOTROPY=1;var Tc=class Tc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],m=l[8],f=l[1],u=l[5],g=l[9],S=l[2],p=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(m-S)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+S)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(u+1)/2,b=(_+1)/2,x=(h+f)/4,d=(m+S)/4,v=(g+p)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=x/n,r=d/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=x/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=d/r,s=v/r),this.set(n,s,r,t),this}let T=Math.sqrt((p-g)*(p-g)+(m-S)*(m-S)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(m-S)/T,this.z=(f-h)/T,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tc.prototype.isVector4=!0;var Pt=Tc,Ua=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ro=class ro{constructor(e,t,n,s,r,a,o,l,c,h,m,f,u,g,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,m,f,u,g,S,p)}set(e,t,n,s,r,a,o,l,c,h,m,f,u,g,S,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=m,_[14]=f,_[3]=u,_[7]=g,_[11]=S,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*m,g=o*h,S=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=u+g*c,t[5]=f-S*c,t[9]=-o*l,t[2]=S-f*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*m,g=c*h,S=c*m;t[0]=f+S*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=S+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*m,g=c*h,S=c*m;t[0]=f-S*o,t[4]=-a*m,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=S-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*m,g=o*h,S=o*m;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+S,t[1]=l*m,t[5]=S*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=S-f*m,t[8]=g*m+u,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*m+g,t[10]=f-S*m}else if(e.order==="XZY"){let f=a*l,u=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=f*m+S,t[5]=a*h,t[9]=u*m-g,t[2]=g*m-u,t[6]=o*h,t[10]=S*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,xd)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ai.crossVectors(n,Cn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ai.crossVectors(n,Cn)),Ai.normalize(),Qr.crossVectors(Cn,Ai),s[0]=Ai.x,s[4]=Qr.x,s[8]=Cn.x,s[1]=Ai.y,s[5]=Qr.y,s[9]=Cn.y,s[2]=Ai.z,s[6]=Qr.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],f=n[9],u=n[13],g=n[2],S=n[6],p=n[10],_=n[14],T=n[3],M=n[7],y=n[11],b=n[15],x=s[0],d=s[4],v=s[8],w=s[12],E=s[1],A=s[5],R=s[9],L=s[13],C=s[2],F=s[6],U=s[10],N=s[14],O=s[3],B=s[7],G=s[11],q=s[15];return r[0]=a*x+o*E+l*C+c*O,r[4]=a*d+o*A+l*F+c*B,r[8]=a*v+o*R+l*U+c*G,r[12]=a*w+o*L+l*N+c*q,r[1]=h*x+m*E+f*C+u*O,r[5]=h*d+m*A+f*F+u*B,r[9]=h*v+m*R+f*U+u*G,r[13]=h*w+m*L+f*N+u*q,r[2]=g*x+S*E+p*C+_*O,r[6]=g*d+S*A+p*F+_*B,r[10]=g*v+S*R+p*U+_*G,r[14]=g*w+S*L+p*N+_*q,r[3]=T*x+M*E+y*C+b*O,r[7]=T*d+M*A+y*F+b*B,r[11]=T*v+M*R+y*U+b*G,r[15]=T*w+M*L+y*N+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],f=e[10],u=e[14],g=e[3],S=e[7],p=e[11],_=e[15],T=l*u-c*f,M=o*u-c*m,y=o*f-l*m,b=a*u-c*h,x=a*f-l*h,d=a*m-o*h;return t*(S*T-p*M+_*y)-n*(g*T-p*b+_*x)+s*(g*M-S*b+_*d)-r*(g*y-S*x+p*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],f=e[10],u=e[11],g=e[12],S=e[13],p=e[14],_=e[15],T=t*o-n*a,M=t*l-s*a,y=t*c-r*a,b=n*l-s*o,x=n*c-r*o,d=s*c-r*l,v=h*S-m*g,w=h*p-f*g,E=h*_-u*g,A=m*p-f*S,R=m*_-u*S,L=f*_-u*p,C=T*L-M*R+y*A+b*E-x*w+d*v;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(o*L-l*R+c*A)*F,e[1]=(s*R-n*L-r*A)*F,e[2]=(S*d-p*x+_*b)*F,e[3]=(f*x-m*d-u*b)*F,e[4]=(l*E-a*L-c*w)*F,e[5]=(t*L-s*E+r*w)*F,e[6]=(p*y-g*d-_*M)*F,e[7]=(h*d-f*y+u*M)*F,e[8]=(a*R-o*E+c*v)*F,e[9]=(n*E-t*R-r*v)*F,e[10]=(g*x-S*y+_*T)*F,e[11]=(m*y-h*x-u*T)*F,e[12]=(o*w-a*A-l*v)*F,e[13]=(t*A-n*w+s*v)*F,e[14]=(S*M-g*b-p*T)*F,e[15]=(h*b-m*M+f*T)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,f=r*c,u=r*h,g=r*m,S=a*h,p=a*m,_=o*m,T=l*c,M=l*h,y=l*m,b=n.x,x=n.y,d=n.z;return s[0]=(1-(S+_))*b,s[1]=(u+y)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(u-y)*x,s[5]=(1-(f+_))*x,s[6]=(p+T)*x,s[7]=0,s[8]=(g+M)*d,s[9]=(p-T)*d,s[10]=(1-(f+S))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,m=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=m,Gn.elements[9]*=m,Gn.elements[10]*=m,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ws)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(t-e),m=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===Fn)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===ws)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ro.prototype.isMatrix4=!0;var ct=ro,hs=new X,Gn=new ct,gd=new X(0,0,0),xd=new X(1,1,1),Ai=new X,Qr=new X,Cn=new X,eu=new ct,tu=new zn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tu.setFromEuler(this),this.setFromQuaternion(tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_d=0,nu=new X,ds=new zn,ci=new ct,ea=new X,Ys=new X,vd=new X,yd=new zn,iu=new X(1,0,0),su=new X(0,1,0),ru=new X(0,0,1),au={type:"added"},bd={type:"removed"},fs={type:"childadded",child:null},ul={type:"childremoved",child:null},rn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new yn,n=new zn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ut}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(iu,e)}rotateY(e){return this.rotateOnAxis(su,e)}rotateZ(e){return this.rotateOnAxis(ru,e)}translateOnAxis(e,t){return nu.copy(e).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(iu,e)}translateY(e){return this.translateOnAxis(su,e)}translateZ(e){return this.translateOnAxis(ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ys,ea,this.up):ci.lookAt(ea,Ys,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ci),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),fs.child=e,this.dispatchEvent(fs),fs.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bd),ul.child=e,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new X(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ge=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Md={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),_=this._getHandJoint(c,S);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=h.position.distanceTo(m.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},ta={h:0,s:0,l:0};function hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=ud(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hl(a,r,e+1/3),this.g=hl(a,r,e),this.b=hl(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=mh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Tt.workingToColorSpace(un.copy(this),e),Math.round(vt(un.r*255,0,255))*65536+Math.round(vt(un.g*255,0,255))*256+Math.round(vt(un.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=gn){Tt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(ta);let n=rl(Ri.h,ta.h,t),s=rl(Ri.s,ta.s,t),r=rl(Ri.l,ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new at;at.NAMES=mh;var Ps=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new X,ui=new X,dl=new X,hi=new X,ps=new X,ms=new X,ou=new X,fl=new X,pl=new X,ml=new X,gl=new Pt,xl=new Pt,_l=new Pt,Ii=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),ui.subVectors(n,t),dl.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(ui),l=Vn.dot(dl),c=ui.dot(ui),h=ui.dot(dl),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),_l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),ui.subVectors(e,t),Vn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Vn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),fl.subVectors(e,n);let l=ps.dot(fl),c=ms.dot(fl);if(l<=0&&c<=0)return t.copy(n);pl.subVectors(e,s);let h=ps.dot(pl),m=ms.dot(pl);if(h>=0&&m<=h)return t.copy(s);let f=l*m-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ps,a);ml.subVectors(e,r);let u=ps.dot(ml),g=ms.dot(ml);if(g>=0&&u<=g)return t.copy(r);let S=u*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ms,o);let p=h*g-u*m;if(p<=0&&m-h>=0&&u-g>=0)return ou.subVectors(r,s),o=(m-h)/(m-h+(u-g)),t.copy(s).addScaledVector(ou,o);let _=1/(p+S+f);return a=S*_,o=f*_,t.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),ia.subVectors(this.max,Zs),gs.subVectors(e.a,Zs),xs.subVectors(e.b,Zs),_s.subVectors(e.c,Zs),Ci.subVectors(xs,gs),Pi.subVectors(_s,xs),qi.subVectors(gs,_s);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-qi.z,qi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,qi.z,0,-qi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-qi.y,qi.x,0];return!vl(t,gs,xs,_s,ia)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,gs,xs,_s,ia))?!1:(sa.crossVectors(Ci,Pi),t=[sa.x,sa.y,sa.z],vl(t,gs,xs,_s,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new X,new X,new X,new X,new X,new X,new X,new X],Wn=new X,na=new gi,gs=new X,xs=new X,_s=new X,Ci=new X,Pi=new X,qi=new X,Zs=new X,ia=new X,sa=new X,Xi=new X;function vl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xt=new X,ra=new Te,Sd=0,Ft=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.array)}};var Ki=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Td=new gi,Js=new X,yl=new X,Di=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(yl)),this.expandByPoint(Js.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ed=0,Un=new ct,bl=new rn,vs=new X,Pn=new gi,Ks=new gi,en=new X,nn=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ld(e)?lr:Ki)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Pn.min,Ks.min),Pn.expandByPoint(en),en.addVectors(Pn.max,Ks.max),Pn.expandByPoint(en)):(Pn.expandByPoint(Ks.min),Pn.expandByPoint(Ks.max))}Pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),en.add(vs)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new X,l[w]=new X;let h=new X,m=new X,f=new X,u=new Te,g=new Te,S=new Te,p=new X,_=new X;function T(w,E,A){c[w]=c[E]=c[A]=1,h.fromBufferAttribute(n,w),m.fromBufferAttribute(n,E),f.fromBufferAttribute(n,A),u.fromBufferAttribute(r,w),g.fromBufferAttribute(r,E),S.fromBufferAttribute(r,A),m.sub(h),f.sub(h),g.sub(u),S.sub(u);let R=1/(g.x*S.y-S.x*g.y);isFinite(R)&&(p.copy(m).multiplyScalar(S.y).addScaledVector(f,-g.y).multiplyScalar(R),_.copy(f).multiplyScalar(g.x).addScaledVector(m,-S.x).multiplyScalar(R),o[w].add(p),o[E].add(p),o[A].add(p),l[w].add(_),l[E].add(_),l[A].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let w=0,E=M.length;w<E;++w){let A=M[w],R=A.start,L=A.count;for(let C=R,F=R+L;C<F;C+=3)T(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new X,b=new X,x=new X,d=new X;function v(w){x.fromBufferAttribute(s,w),d.copy(x);let E=o[w];y.copy(E),y.sub(x.multiplyScalar(x.dot(E))).normalize(),b.crossVectors(d,E);let R=b.dot(l[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,R)}for(let w=0,E=n.count;w<E;++w)c[w]&&v(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,m=new X;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),S=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,m=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*h;for(let _=0;_<h;_++)f[g++]=c[u++]}return new Ft(f,h,m)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,f=c.length;m<f;m++){let u=c[m];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let f=0,u=m.length;f<u;f++)h.push(m[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ml=new X,wd=new X,Ad=new ut,qn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ml.subVectors(n,t).cross(wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ad.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rd=0,xi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Bs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Yl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new X,Sl=new X,aa=new X,oa=new X,cr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(Sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),l=-oa.dot(aa),c=oa.lengthSq(),h=Math.abs(1-a*a),m,f,u,g;if(h>0)if(m=a*l-o,f=a*o-l,g=r*h,m>=0)if(f>=-g)if(f<=g){let S=1/h;m*=S,f*=S,u=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;else f<=-g?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c):f<=g?(m=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Sl).addScaledVector(aa,f),u}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,l=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,l=(e.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-a.x,f=e.y-a.y,u=e.z-a.z,g=t.x-a.x,S=t.y-a.y,p=t.z-a.z,_=n.x-a.x,T=n.y-a.y,M=n.z-a.z,y=Math.abs(l),b=Math.abs(c),x=Math.abs(h),d,v,w,E,A,R,L,C,F,U,N,O;if(y>=b&&y>=x?(w=l,R=m,F=g,O=_,l>=0?(d=c,v=h,E=f,A=u,L=S,C=p,U=T,N=M):(d=h,v=c,E=u,A=f,L=p,C=S,U=M,N=T)):b>=x?(w=c,R=f,F=S,O=T,c>=0?(d=h,v=l,E=u,A=m,L=p,C=g,U=M,N=_):(d=l,v=h,E=m,A=u,L=g,C=p,U=_,N=M)):(w=h,R=u,F=p,O=M,h>=0?(d=l,v=c,E=m,A=f,L=g,C=S,U=_,N=T):(d=c,v=l,E=f,A=m,L=S,C=g,U=T,N=_)),w===0)return null;let B=d/w,G=v/w,q=1/w,ue=E-B*R,me=A-G*R,j=L-B*F,ee=C-G*F,pe=U-B*O,se=N-G*O,Q=pe*ee-se*j,he=ue*se-me*pe,be=j*me-ee*ue;if(s){if(Q<0||he<0||be<0)return null}else if((Q<0||he<0||be<0)&&(Q>0||he>0||be>0))return null;let ce=Q+he+be;if(ce===0)return null;let Le=q*(Q*R+he*F+be*O);return(ce>0?Le<0:Le>0)?null:this.at(Le/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$i=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lu=new ct,ji=new cr,la=new Di,cu=new X,ca=new X,ua=new X,ha=new X,Tl=new X,da=new X,uu=new X,fa=new X,bn=class extends rn{constructor(e=new nn,t=new $i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],m=r[l];h!==0&&(Tl.fromBufferAttribute(m,e),a?da.addScaledVector(Tl,h):da.addScaledVector(Tl.sub(t),h))}t.add(da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(la.containsPoint(ji.origin)===!1&&(ji.intersectSphere(la,cu)===null||ji.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(lu.copy(r).invert(),ji.copy(e.ray).applyMatrix4(lu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=f.length;g<S;g++){let p=f[g],_=a[p.materialIndex],T=Math.max(p.start,u.start),M=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=T,b=M;y<b;y+=3){let x=o.getX(y),d=o.getX(y+1),v=o.getX(y+2);s=pa(this,_,e,n,c,h,m,x,d,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let p=g,_=S;p<_;p+=3){let T=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=pa(this,a,e,n,c,h,m,T,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=f.length;g<S;g++){let p=f[g],_=a[p.materialIndex],T=Math.max(p.start,u.start),M=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=T,b=M;y<b;y+=3){let x=y,d=y+1,v=y+2;s=pa(this,_,e,n,c,h,m,x,d,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let p=g,_=S;p<_;p+=3){let T=p,M=p+1,y=p+2;s=pa(this,a,e,n,c,h,m,T,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Cd(i,e,t,n,s,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:i}}function pa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ca),i.getVertexPosition(l,ua),i.getVertexPosition(c,ha);let h=Cd(i,e,t,n,ca,ua,ha,uu);if(h){let m=new X;Ii.getBarycoord(uu,ca,ua,ha,m),s&&(h.uv=Ii.getInterpolatedAttribute(s,o,l,c,m,new Te)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,o,l,c,m,new Te)),a&&(h.normal=Ii.getInterpolatedAttribute(a,o,l,c,m,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};Ii.getNormal(ca,ua,ha,f.normal),h.face=f,h.barycoord=m}return h}var $s=new Pt,hu=new Pt,du=new Pt,Pd=new Pt,fu=new ct,ma=new X,El=new Di,pu=new ct,wl=new cr,Qi=class extends bn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ll,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ma),this.boundingBox.expandByPoint(ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ma),this.boundingSphere.expandByPoint(ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(s),e.ray.intersectsSphere(El)!==!1&&(pu.copy(s).invert(),wl.copy(e.ray).applyMatrix4(pu),!(this.boundingBox!==null&&wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qu?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;hu.fromBufferAttribute(s.attributes.skinIndex,e),du.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($s.copy(t),t.set(0,0,0,0)):($s.set(t.x,t.y,t.z,1),t.set(0,0,0)),$s.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=du.getComponent(r);if(a!==0){let o=hu.getComponent(r);fu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Pd.copy($s).applyMatrix4(fu),a)}}return t.isVector4&&(t.w=$s.w),t.applyMatrix4(this.bindMatrixInverse)}},Ls=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ur=class extends vn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=tn,h=tn,m,f){super(null,a,o,l,c,h,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mu=new ct,Ld=new ct,hr=class i{constructor(e=[],t=[]){this.uuid=as(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ld;mu.multiplyMatrices(o,t[r]),mu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ur(t,e,e,On,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(nt("Skeleton: No bone found with UUID:",r),a=new Ls),this.bones.push(a),this.boneInverses.push(new ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}};var Yi=new Di,Id=new Te(.5,.5),ga=new X,Ni=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],f=r[6],u=r[7],g=r[8],S=r[9],p=r[10],_=r[11],T=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,u-h,_-g,b-T).normalize(),s[1].setComponents(c+a,u+h,_+g,b+T).normalize(),s[2].setComponents(c+o,u+m,_+S,b+M).normalize(),s[3].setComponents(c-o,u-m,_-S,b-M).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,u-f,_-p,b-y).normalize();else if(s[4].setComponents(c-l,u-f,_-p,b-y).normalize(),t===Fn)s[5].setComponents(c+l,u+f,_+p,b+y).normalize();else if(t===ws)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=Id.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new ct,za=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var dr=class extends vn{constructor(e=[],t=ss,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fr=class extends vn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends vn{constructor(e,t,n=Xn,s,r,a,o=tn,l=tn,c,h=mi,m=1){if(h!==mi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pr=class extends _i{constructor(e,t=Xn,n=ss,s,r,a=tn,o=tn,l,c=mi){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$e=class i extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(m,2));function g(S,p,_,T,M,y,b,x,d,v,w){let E=y/d,A=b/v,R=y/2,L=b/2,C=x/2,F=d+1,U=v+1,N=0,O=0,B=new X;for(let G=0;G<U;G++){let q=G*A-L;for(let ue=0;ue<F;ue++){let me=ue*E-R;B[S]=me*T,B[p]=q*M,B[_]=C,c.push(B.x,B.y,B.z),B[S]=0,B[p]=0,B[_]=x>0?1:-1,h.push(B.x,B.y,B.z),m.push(ue/d),m.push(1-G/v),N+=1}}for(let G=0;G<v;G++)for(let q=0;q<d;q++){let ue=f+q+F*G,me=f+q+F*(G+1),j=f+(q+1)+F*(G+1),ee=f+(q+1)+F*G;l.push(ue,me,ee),l.push(me,j,ee),O+=6}o.addGroup(u,O,w),u+=O,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gr=class i extends nn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new X,h=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){let u=n+m/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vi=class i extends nn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],f=[],u=[],g=0,S=[],p=n/2,_=0;T(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(u,2));function T(){let y=new X,b=new X,x=0,d=(t-e)/n;for(let v=0;v<=r;v++){let w=[],E=v/r,A=E*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,C=L*l+o,F=Math.sin(C),U=Math.cos(C);b.x=A*F,b.y=-E*n+p,b.z=A*U,m.push(b.x,b.y,b.z),y.set(F,d,U).normalize(),f.push(y.x,y.y,y.z),u.push(L,1-E),w.push(g++)}S.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){let E=S[w][v],A=S[w+1][v],R=S[w+1][v+1],L=S[w][v+1];(e>0||w!==0)&&(h.push(E,A,L),x+=3),(t>0||w!==r-1)&&(h.push(A,R,L),x+=3)}c.addGroup(_,x,0),_+=x}function M(y){let b=g,x=new Te,d=new X,v=0,w=y===!0?e:t,E=y===!0?1:-1;for(let R=1;R<=s;R++)m.push(0,p*E,0),f.push(0,E,0),u.push(.5,.5),g++;let A=g;for(let R=0;R<=s;R++){let C=R/s*l+o,F=Math.cos(C),U=Math.sin(C);d.x=w*U,d.y=p*E,d.z=w*F,m.push(d.x,d.y,d.z),f.push(0,E,0),x.x=F*.5+.5,x.y=U*.5*E+.5,u.push(x.x,x.y),g++}for(let R=0;R<s;R++){let L=b+R,C=A+R;y===!0?h.push(C,C+1,L):h.push(C+1,C,L),v+=3}c.addGroup(_,v,y===!0?1:2),_+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new ct;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(vt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(vt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*m+this.aX,c=f*m+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ba=class extends Is{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,m){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+m)+(l-o)/m;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xu=new X,_u=new X,Al=new gc,Rl=new gc,Cl=new gc,Oa=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_u.subVectors(s[0],s[1]).add(s[0]),c=_u);let m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),u),S=Math.pow(m.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);S<1e-4&&(S=1),g<1e-4&&(g=S),p<1e-4&&(p=S),Al.initNonuniformCatmullRom(c.x,m.x,f.x,h.x,g,S,p),Rl.initNonuniformCatmullRom(c.y,m.y,f.y,h.y,g,S,p),Cl.initNonuniformCatmullRom(c.z,m.z,f.z,h.z,g,S,p)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,m.x,f.x,h.x,this.tension),Rl.initCatmullRom(c.y,m.y,f.y,h.y,this.tension),Cl.initCatmullRom(c.z,m.z,f.z,h.z,this.tension));return n.set(Al.calc(l),Rl.calc(l),Cl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Dd(i,e){let t=1-i;return t*t*e}function Nd(i,e){return 2*(1-i)*i*e}function Ud(i,e){return i*i*e}function er(i,e,t,n){return Dd(i,e)+Nd(i,t)+Ud(i,n)}function Fd(i,e){let t=1-i;return t*t*t*e}function zd(i,e){let t=1-i;return 3*t*t*i*e}function Bd(i,e){return 3*(1-i)*i*i*e}function Od(i,e){return i*i*i*e}function tr(i,e,t,n,s){return Fd(i,e)+zd(i,t)+Bd(i,n)+Od(i,s)}var xr=class extends In{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,s.x,r.x,a.x,o.x),tr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends In{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(e,s.x,r.x,a.x,o.x),tr(e,s.y,r.y,a.y,o.y),tr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_r=class extends In{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends In{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends In{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(er(e,s.x,r.x,a.x),er(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends In{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(er(e,s.x,r.x,a.x),er(e,s.y,r.y,a.y),er(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(vu(o,l.x,c.x,h.x,m.x),vu(o,l.y,c.y,h.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:Oa,CubicBezierCurve:xr,CubicBezierCurve3:ka,EllipseCurve:Is,LineCurve:_r,LineCurve3:Ha,QuadraticBezierCurve:vr,QuadraticBezierCurve3:Ga,SplineCurve:yr}),Va=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},br=class extends Va{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _r(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vr(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xr(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Is(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ds=class extends br{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new br().fromJSON(s))}return this}};function kd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=qd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,m=l;for(let f=t;f<s;f+=t){let u=i[f],g=i[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>m&&(m=g)}c=Math.max(h-o,m-l),c=c!==0?32767/c:0}return Mr(r,a,t,o,l,c,0),a}function gh(i,e,t,n,s){let r;if(s===nf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=yu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=yu(a/n|0,i[a],i[a+1],r);return r&&Ns(r,r.next)&&(Tr(r),r=r.next),r}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ns(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Mr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Jd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gd(i,n,s,r):Hd(i)){e.push(l.i,i.i,c.i),Tr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Vd(es(i),e),Mr(i,e,t,n,s,r,2)):a===2&&Wd(i,e,t,n,s,r):Mr(es(i),e,t,n,s,r,1);break}}}function Hd(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),m=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=m&&g.y<=u&&Qs(s,o,r,l,a,c,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,m=r.y,f=a.y,u=Math.min(o,l,c),g=Math.min(h,m,f),S=Math.max(o,l,c),p=Math.max(h,m,f),_=zl(u,g,e,t,n),T=zl(S,p,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=_&&y&&y.z<=T;){if(M.x>=u&&M.x<=S&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Qs(o,h,l,m,c,f,M.x,M.y)&&Ht(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=S&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Qs(o,h,l,m,c,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=_;){if(M.x>=u&&M.x<=S&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Qs(o,h,l,m,c,f,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=T;){if(y.x>=u&&y.x<=S&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Qs(o,h,l,m,c,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ns(n,s)&&_h(n,t,t.next,s)&&Sr(n,s)&&Sr(s,n)&&(e.push(n.i,t.i,s.i),Tr(t),Tr(t.next),t=i=s),t=t.next}while(t!==i);return es(t)}function Wd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qd(a,o)){let l=vh(a,o);a=es(a,a.next),l=es(l,l.next),Mr(a,e,t,n,s,r,0),Mr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=gh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($d(c))}s.sort(Xd);for(let r=0;r<s.length;r++)t=jd(s[r],t);return t}function Xd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function jd(i,e){let t=Yd(i,e);if(!t)return e;let n=vh(t,i);return es(n,n.next),es(t,t.next)}function Yd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ns(i,t))return t;do{if(Ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let m=Math.abs(s-t.y)/(n-t.x);Sr(t,i)&&(m<h||m===h&&(t.x>a.x||t.x===a.x&&Zd(a,t)))&&(a=t,h=m)}t=t.next}while(t!==o);return a}function Zd(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function Jd(i,e,t,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kd(s)}function Kd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function zl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $d(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Qs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&xh(i,e,t,n,s,r,a,o)}function Qd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ef(i,e)&&(Sr(i,e)&&Sr(e,i)&&tf(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||Ns(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ns(i,e){return i.x===e.x&&i.y===e.y}function _h(i,e,t,n){let s=_a(Ht(i,e,t)),r=_a(Ht(i,e,n)),a=_a(Ht(t,n,i)),o=_a(Ht(t,n,e));return!!(s!==r&&a!==o||s===0&&xa(i,t,e)||r===0&&xa(i,n,e)||a===0&&xa(t,i,n)||o===0&&xa(t,e,n))}function xa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function ef(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_h(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Sr(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function tf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vh(i,e){let t=Bl(i.i,i.x,i.y),n=Bl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yu(i,e,t,n){let s=Bl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ol=class{static triangulate(e,t,n=2){return kd(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bu(e),Mu(n,e);let a=e.length;t.forEach(bu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Mu(n,t[l]);let o=Ol.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Er=class i extends nn{constructor(e=new Ds([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:sf,M,y=!1,b,x,d,v;if(_){M=_.getSpacedPoints(h),y=!0,f=!1;let K=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(h,K),x=new X,d=new X,v=new X}f||(p=0,u=0,g=0,S=0);let w=o.extractPoints(c),E=w.shape,A=w.holes;if(!Zi.isClockWise(E)){E=E.reverse();for(let K=0,fe=A.length;K<fe;K++){let ge=A[K];Zi.isClockWise(ge)&&(A[K]=ge.reverse())}}function L(K){let ge=10000000000000001e-36,_e=K[0];for(let ve=1;ve<=K.length;ve++){let Ze=ve%K.length,Fe=K[Ze],st=Fe.x-_e.x,ht=Fe.y-_e.y,bt=st*st+ht*ht,W=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(_e.x),Math.abs(_e.y)),Bt=ge*W*W;if(bt<=Bt){K.splice(Ze,1),ve--;continue}_e=Fe}}L(E),A.forEach(L);let C=A.length,F=E;for(let K=0;K<C;K++){let fe=A[K];E=E.concat(fe)}function U(K,fe,ge){return fe||rt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(fe,ge)}let N=E.length;function O(K,fe,ge){let _e,ve,Ze,Fe=K.x-fe.x,st=K.y-fe.y,ht=ge.x-K.x,bt=ge.y-K.y,W=Fe*Fe+st*st,Bt=Fe*bt-st*ht;if(Math.abs(Bt)>Number.EPSILON){let pt=Math.sqrt(W),Lt=Math.sqrt(ht*ht+bt*bt),Ie=fe.x-st/pt,Vt=fe.y+Fe/pt,tt=ge.x-bt/Lt,ot=ge.y+ht/Lt,z=((tt-Ie)*bt-(ot-Vt)*ht)/(Fe*bt-st*ht);_e=Ie+Fe*z-K.x,ve=Vt+st*z-K.y;let P=_e*_e+ve*ve;if(P<=2)return new Te(_e,ve);Ze=Math.sqrt(P/2)}else{let pt=!1;Fe>Number.EPSILON?ht>Number.EPSILON&&(pt=!0):Fe<-Number.EPSILON?ht<-Number.EPSILON&&(pt=!0):Math.sign(st)===Math.sign(bt)&&(pt=!0),pt?(_e=-st,ve=Fe,Ze=Math.sqrt(W)):(_e=Fe,ve=st,Ze=Math.sqrt(W/2))}return new Te(_e/Ze,ve/Ze)}let B=[];for(let K=0,fe=F.length,ge=fe-1,_e=K+1;K<fe;K++,ge++,_e++)ge===fe&&(ge=0),_e===fe&&(_e=0),B[K]=O(F[K],F[ge],F[_e]);let G=[],q,ue=B.concat();for(let K=0,fe=C;K<fe;K++){let ge=A[K];q=[];for(let _e=0,ve=ge.length,Ze=ve-1,Fe=_e+1;_e<ve;_e++,Ze++,Fe++)Ze===ve&&(Ze=0),Fe===ve&&(Fe=0),q[_e]=O(ge[_e],ge[Ze],ge[Fe]);G.push(q),ue=ue.concat(q)}let me;if(p===0)me=Zi.triangulateShape(F,A);else{let K=[],fe=[];for(let ge=0;ge<p;ge++){let _e=ge/p,ve=u*Math.cos(_e*Math.PI/2),Ze=g*Math.sin(_e*Math.PI/2)+S;for(let Fe=0,st=F.length;Fe<st;Fe++){let ht=U(F[Fe],B[Fe],Ze);he(ht.x,ht.y,-ve),_e===0&&K.push(ht)}for(let Fe=0,st=C;Fe<st;Fe++){let ht=A[Fe];q=G[Fe];let bt=[];for(let W=0,Bt=ht.length;W<Bt;W++){let pt=U(ht[W],q[W],Ze);he(pt.x,pt.y,-ve),_e===0&&bt.push(pt)}_e===0&&fe.push(bt)}}me=Zi.triangulateShape(K,fe)}let j=me.length,ee=g+S;for(let K=0;K<N;K++){let fe=f?U(E[K],ue[K],ee):E[K];y?(d.copy(b.normals[0]).multiplyScalar(fe.x),x.copy(b.binormals[0]).multiplyScalar(fe.y),v.copy(M[0]).add(d).add(x),he(v.x,v.y,v.z)):he(fe.x,fe.y,0)}for(let K=1;K<=h;K++)for(let fe=0;fe<N;fe++){let ge=f?U(E[fe],ue[fe],ee):E[fe];y?(d.copy(b.normals[K]).multiplyScalar(ge.x),x.copy(b.binormals[K]).multiplyScalar(ge.y),v.copy(M[K]).add(d).add(x),he(v.x,v.y,v.z)):he(ge.x,ge.y,m/h*K)}for(let K=p-1;K>=0;K--){let fe=K/p,ge=u*Math.cos(fe*Math.PI/2),_e=g*Math.sin(fe*Math.PI/2)+S;for(let ve=0,Ze=F.length;ve<Ze;ve++){let Fe=U(F[ve],B[ve],_e);he(Fe.x,Fe.y,m+ge)}for(let ve=0,Ze=A.length;ve<Ze;ve++){let Fe=A[ve];q=G[ve];for(let st=0,ht=Fe.length;st<ht;st++){let bt=U(Fe[st],q[st],_e);y?he(bt.x,bt.y+M[h-1].y,M[h-1].x+ge):he(bt.x,bt.y,m+ge)}}}pe(),se();function pe(){let K=s.length/3;if(f){let fe=0,ge=N*fe;for(let _e=0;_e<j;_e++){let ve=me[_e];be(ve[2]+ge,ve[1]+ge,ve[0]+ge)}fe=h+p*2,ge=N*fe;for(let _e=0;_e<j;_e++){let ve=me[_e];be(ve[0]+ge,ve[1]+ge,ve[2]+ge)}}else{for(let fe=0;fe<j;fe++){let ge=me[fe];be(ge[2],ge[1],ge[0])}for(let fe=0;fe<j;fe++){let ge=me[fe];be(ge[0]+N*h,ge[1]+N*h,ge[2]+N*h)}}n.addGroup(K,s.length/3-K,0)}function se(){let K=s.length/3,fe=0;Q(F,fe),fe+=F.length;for(let ge=0,_e=A.length;ge<_e;ge++){let ve=A[ge];Q(ve,fe),fe+=ve.length}n.addGroup(K,s.length/3-K,1)}function Q(K,fe){let ge=K.length;for(;--ge>=0;){let _e=ge,ve=ge-1;ve<0&&(ve=K.length-1);for(let Ze=0,Fe=h+p*2;Ze<Fe;Ze++){let st=N*Ze,ht=N*(Ze+1),bt=fe+_e+st,W=fe+ve+st,Bt=fe+ve+ht,pt=fe+_e+ht;ce(bt,W,Bt,pt)}}}function he(K,fe,ge){l.push(K),l.push(fe),l.push(ge)}function be(K,fe,ge){Le(K),Le(fe),Le(ge);let _e=s.length/3,ve=T.generateTopUV(n,s,_e-3,_e-2,_e-1);Ae(ve[0]),Ae(ve[1]),Ae(ve[2])}function ce(K,fe,ge,_e){Le(K),Le(fe),Le(_e),Le(fe),Le(ge),Le(_e);let ve=s.length/3,Ze=T.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);Ae(Ze[0]),Ae(Ze[1]),Ae(Ze[3]),Ae(Ze[1]),Ae(Ze[2]),Ae(Ze[3])}function Le(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ae(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,e.options)}},sf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,a),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],m=e[n*3+2],f=e[s*3],u=e[s*3+1],g=e[s*3+2],S=e[r*3],p=e[r*3+1],_=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-m),new Te(f,1-g),new Te(S,1-_)]:[new Te(o,1-l),new Te(h,1-m),new Te(u,1-g),new Te(p,1-_)]}};function rf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wr=class i extends nn{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=vt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,m=new X,f=new Te,u=new X,g=new X,S=new X,p=0,_=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:p=e[T+1].x-e[T].x,_=e[T+1].y-e[T].y,u.x=_*1,u.y=-p,u.z=_*0,S.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:p=e[T+1].x-e[T].x,_=e[T+1].y-e[T].y,u.x=_*1,u.y=-p,u.z=_*0,g.copy(u),u.x+=S.x,u.y+=S.y,u.z+=S.z,u.normalize(),l.push(u.x,u.y,u.z),S.copy(g)}for(let T=0;T<=t;T++){let M=n+T*h*s,y=Math.sin(M),b=Math.cos(M);for(let x=0;x<=e.length-1;x++){m.x=e[x].x*y,m.y=e[x].y,m.z=e[x].x*b,a.push(m.x,m.y,m.z),f.x=T/t,f.y=x/(e.length-1),o.push(f.x,f.y);let d=l[3*x+0]*y,v=l[3*x+1],w=l[3*x+0]*b;c.push(d,v,w)}}for(let T=0;T<t;T++)for(let M=0;M<e.length-1;M++){let y=M+T*e.length,b=y,x=y+e.length,d=y+e.length+1,v=y+1;r.push(b,x,v),r.push(d,v,x)}this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("uv",new wt(o,2)),this.setAttribute("normal",new wt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var $n=class i extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=e/o,f=t/l,u=[],g=[],S=[],p=[];for(let _=0;_<h;_++){let T=_*f-a;for(let M=0;M<c;M++){let y=M*m-r;g.push(y,-T,0),S.push(0,0,1),p.push(M/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let T=0;T<o;T++){let M=T+c*_,y=T+c*(_+1),b=T+1+c*(_+1),x=T+1+c*_;u.push(M,y,x),u.push(y,b,x)}this.setIndex(u),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(S,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qn=class i extends nn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new X,f=new X,u=[],g=[],S=[],p=[];for(let _=0;_<=n;_++){let T=[],M=_/n,y=a+M*o,b=e*Math.cos(y),x=Math.sqrt(e*e-b*b),d=0;_===0&&a===0?d=.5/t:_===n&&l===Math.PI&&(d=-.5/t);for(let v=0;v<=t;v++){let w=v/t,E=s+w*r;m.x=-x*Math.cos(E),m.y=b,m.z=x*Math.sin(E),g.push(m.x,m.y,m.z),f.copy(m).normalize(),S.push(f.x,f.y,f.z),p.push(w+d,1-M),T.push(c++)}h.push(T)}for(let _=0;_<n;_++)for(let T=0;T<t;T++){let M=h[_][T+1],y=h[_][T],b=h[_+1][T],x=h[_+1][T+1];(_!==0||a>0)&&u.push(M,y,x),(_!==n-1||l<Math.PI)&&u.push(y,b,x)}this.setIndex(u),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(S,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ei=class i extends nn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],f=new X,u=new X,g=new X;for(let S=0;S<=n;S++){let p=a+S/n*o;for(let _=0;_<=s;_++){let T=_/s*r;u.x=(e+t*Math.cos(p))*Math.cos(T),u.y=(e+t*Math.cos(p))*Math.sin(T),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),f.x=e*Math.cos(T),f.y=e*Math.sin(T),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),m.push(_/s),m.push(S/n)}}for(let S=1;S<=n;S++)for(let p=1;p<=s;p++){let _=(s+1)*S+p-1,T=(s+1)*(S-1)+p-1,M=(s+1)*(S-1)+p,y=(s+1)*S+p;l.push(_,T,y),l.push(T,M,y)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ar=class extends xi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new at(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Su(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Su(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function Su(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function af(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var yh={clone:os,merge:hn},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wa=class extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ui=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Rr=class extends Ui{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qa=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,o=2*t-n;break;case Ul:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nl:a=e,l=2*n-t;break;case Ul:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),S=g*g,p=S*g,_=-f*p+2*f*S-f*g,T=(1+f)*p+(-1.5-2*f)*S+(-.5+f)*g+1,M=(-1-u)*p+(1.5+u)*S+.5*g,y=u*p-u*S;for(let b=0;b!==o;++b)r[b]=_*a[h+b]+T*a[c+b]+M*a[l+b]+y*a[m+b];return r}},Ya=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),m=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*h;return r}},Za=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let g=(n-t)/(s-t),S=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*g;return r}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let S=a[c+g],p=a[l+g],_=u*f+g*2,T=m[_],M=m[_+1],y=e*f+g*2,b=h[y],x=h[y+1],d=uf(n,t,T,b,s);r[g]=bh(d,S,M,x,p)}return r}};function bh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function cf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function uf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),va(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case Il:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;va(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;va(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,f=m-n,u=m+n;for(let g=0;g!==n;++g){let S=t[m+g];if(S!==t[f+g]||S!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[m+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Eu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ia;var zi=class extends Dn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=nr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="color";var $a=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="number";var Qa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cr=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=nr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="vector";var to=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,f=c.length;m<f;m+=2){let u=c[m],g=c[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mh=new to,no=class{constructor(e){this.manager=e!==void 0?e:Mh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Lr=class extends Pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pl=new ct,wu=new X,Au=new X,io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(wu),Au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ya=new X,ba=new zn,Zn=new X,Ir=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,ba,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,ba,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ya,ba,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,ba,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new X,Ru=new Te,Cu=new Te,xn=class extends Ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Cu),t.subVectors(Cu,Ru)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Dr=class extends Ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kl=class extends io{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bs=-90,Ms=1,Fs=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(bs,Ms,e,t);s.layers=this.layers,this.add(s);let r=new xn(bs,Ms,e,t);r.layers=this.layers,this.add(r);let a=new xn(bs,Ms,e,t);a.layers=this.layers,this.add(a);let o=new xn(bs,Ms,e,t);o.layers=this.layers,this.add(o);let l=new xn(bs,Ms,e,t);l.layers=this.layers,this.add(l);let c=new xn(bs,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},so=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _c="\\[\\]\\.:\\/",hf=new RegExp("["+_c+"]","g"),vc="[^"+_c+"]",df="[^"+_c.replace("\\.","")+"]",ff=/((?:WC+[\/:])*)/.source.replace("WC",vc),pf=/(WCOD+)?/.source.replace("WCOD",df),mf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),xf=new RegExp("^"+ff+pf+mf+gf+"$"),_f=["material","materials","bones","map"],Hl=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hf,"")}static parseTrackName(e){let t=xf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Hl;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hg=new Float32Array(1);var Ec=class Ec{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ec.prototype.isMatrix2=!0;var Gl=Ec;function yc(i,e,t,n){let s=vf(n);switch(t){case oc:return i*e;case cc:return i*e/s.components*s.byteLength;case po:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case mo:return i*e*2/s.components*s.byteLength;case lc:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case go:return i*e*4/s.components*s.byteLength;case Fr:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:case yo:return Math.max(i,16)*Math.max(e,8)/4;case xo:case vo:return Math.max(i,8)*Math.max(e,8)/2;case bo:case Mo:case To:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case kr:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ho:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hr:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vf(i){switch(i){case wn:case ic:return{byteLength:1,components:1};case ks:case sc:case jn:return{byteLength:2,components:1};case ho:case fo:return{byteLength:2,components:4};case Xn:case uo:case Bn:return{byteLength:4,components:1};case rc:case ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ao}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ao);function Wh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,m=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<m.length;u++){let g=m[f],S=m[u];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++f,m[f]=S)}m.length=f+1;for(let u=0,g=m.length;u<g;u++){let S=m[u];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,If=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Uf=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,dp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,_p=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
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
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,k0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,V0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,j0=`#define TOON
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
}`,Y0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,K0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:bf,alphahash_pars_fragment:Mf,alphamap_fragment:Sf,alphamap_pars_fragment:Tf,alphatest_fragment:Ef,alphatest_pars_fragment:wf,aomap_fragment:Af,aomap_pars_fragment:Rf,batching_pars_vertex:Cf,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:If,bsdfs:Df,iridescence_fragment:Nf,bumpmap_pars_fragment:Uf,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:Of,color_fragment:kf,color_pars_fragment:Hf,color_pars_vertex:Gf,color_vertex:Vf,common:Wf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Xf,displacementmap_vertex:jf,emissivemap_fragment:Yf,emissivemap_pars_fragment:Zf,colorspace_fragment:Jf,colorspace_pars_fragment:Kf,envmap_fragment:$f,envmap_common_pars_fragment:Qf,envmap_pars_fragment:ep,envmap_pars_vertex:tp,envmap_physical_pars_fragment:dp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:up,lights_pars_begin:hp,lights_toon_fragment:fp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:xp,lights_physical_pars_fragment:_p,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:bp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:wp,map_fragment:Ap,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Dp,morphcolor_vertex:Np,morphnormal_vertex:Up,morphtarget_pars_vertex:Fp,morphtarget_vertex:zp,normal_fragment_begin:Bp,normal_fragment_maps:Op,normal_pars_fragment:kp,normal_pars_vertex:Hp,normal_vertex:Gp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:jp,opaque_fragment:Yp,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:Kp,dithering_fragment:$p,dithering_pars_fragment:Qp,roughnessmap_fragment:e0,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:u0,specularmap_pars_fragment:h0,tonemapping_fragment:d0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:_0,worldpos_vertex:v0,background_vert:y0,background_frag:b0,backgroundCube_vert:M0,backgroundCube_frag:S0,cube_vert:T0,cube_frag:E0,depth_vert:w0,depth_frag:A0,distance_vert:R0,distance_frag:C0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:I0,linedashed_frag:D0,meshbasic_vert:N0,meshbasic_frag:U0,meshlambert_vert:F0,meshlambert_frag:z0,meshmatcap_vert:B0,meshmatcap_frag:O0,meshnormal_vert:k0,meshnormal_frag:H0,meshphong_vert:G0,meshphong_frag:V0,meshphysical_vert:W0,meshphysical_frag:q0,meshtoon_vert:X0,meshtoon_frag:j0,points_vert:Y0,points_frag:Z0,shadow_vert:J0,shadow_frag:K0,sprite_vert:$0,sprite_frag:Q0},Be={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ri={basic:{uniforms:hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:hn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:hn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new at(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:hn([Be.points,Be.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:hn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:hn([Be.common,Be.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:hn([Be.sprite,Be.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:hn([Be.common,Be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:hn([Be.lights,Be.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};ri.physical={uniforms:hn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Yo={r:0,b:0,g:0},em=new ct,qh=new ut;qh.set(-1,0,0,0,1,0,0,0,1);function tm(i,e,t,n,s,r){let a=new at(0),o=s===!0?0:1,l,c,h=null,m=0,f=null;function u(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let y=T.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(T){let M=!1,y=u(T);y===null?p(a,o):y&&y.isColor&&(p(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,M){let y=u(M);y&&y.isCubeTexture?(c===void 0&&(c=new bn(new $e(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:os(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,x,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qh),c.material.toneMapped=Tt.getTransfer(y.colorSpace)!==Rt,(h!==y||m!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,m=y.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new bn(new $n(2,2),new ti({name:"BackgroundMaterial",uniforms:os(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(y.colorSpace)!==Rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||m!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,m=y.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,M){T.getRGB(Yo,xc(i)),t.buffers.color.setClear(Yo.r,Yo.g,Yo.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,p(a,o)},render:g,addToRenderList:S,dispose:_}}function nm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(A,R,L,C,F){let U=!1,N=m(A,C,L,R);r!==N&&(r=N,c(r.object)),U=u(A,C,L,F),U&&g(A,C,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(A,R,L,C),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function m(A,R,L,C){let F=C.wireframe===!0,U=n[R.id];U===void 0&&(U={},n[R.id]=U);let N=A.isInstancedMesh===!0?A.id:0,O=U[N];O===void 0&&(O={},U[N]=O);let B=O[L.id];B===void 0&&(B={},O[L.id]=B);let G=B[F];return G===void 0&&(G=f(l()),B[F]=G),G}function f(A){let R=[],L=[],C=[];for(let F=0;F<t;F++)R[F]=0,L[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:C,object:A,attributes:{},index:null}}function u(A,R,L,C){let F=r.attributes,U=R.attributes,N=0,O=L.getAttributes();for(let B in O)if(O[B].location>=0){let q=F[B],ue=U[B];if(ue===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),q===void 0||q.attribute!==ue||ue&&q.data!==ue.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function g(A,R,L,C){let F={},U=R.attributes,N=0,O=L.getAttributes();for(let B in O)if(O[B].location>=0){let q=U[B];q===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let ue={};ue.attribute=q,q&&q.data&&(ue.data=q.data),F[B]=ue,N++}r.attributes=F,r.attributesNum=N,r.index=C}function S(){let A=r.newAttributes;for(let R=0,L=A.length;R<L;R++)A[R]=0}function p(A){_(A,0)}function _(A,R){let L=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;L[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),F[A]!==R&&(i.vertexAttribDivisor(A,R),F[A]=R)}function T(){let A=r.newAttributes,R=r.enabledAttributes;for(let L=0,C=R.length;L<C;L++)R[L]!==A[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function M(A,R,L,C,F,U,N){N===!0?i.vertexAttribIPointer(A,R,L,F,U):i.vertexAttribPointer(A,R,L,C,F,U)}function y(A,R,L,C){S();let F=C.attributes,U=L.getAttributes(),N=R.defaultAttributeValues;for(let O in U){let B=U[O];if(B.location>=0){let G=F[O];if(G===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),G!==void 0){let q=G.normalized,ue=G.itemSize,me=e.get(G);if(me===void 0)continue;let j=me.buffer,ee=me.type,pe=me.bytesPerElement,se=ee===i.INT||ee===i.UNSIGNED_INT||G.gpuType===uo;if(G.isInterleavedBufferAttribute){let Q=G.data,he=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,be=G.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let ce=0;ce<B.locationSize;ce++)_(B.location+ce,Q.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ce=0;ce<B.locationSize;ce++)p(B.location+ce);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ce=0;ce<B.locationSize;ce++)M(B.location+ce,ue/B.locationSize,ee,q,he*pe,(be+ue/B.locationSize*ce)*pe,se)}else{if(G.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)_(B.location+Q,G.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Q=0;Q<B.locationSize;Q++)p(B.location+Q);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Q=0;Q<B.locationSize;Q++)M(B.location+Q,ue/B.locationSize,ee,q,ue*pe,ue/B.locationSize*Q*pe,se)}}else if(N!==void 0){let q=N[O];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(B.location,q);break;case 3:i.vertexAttrib3fv(B.location,q);break;case 4:i.vertexAttrib4fv(B.location,q);break;default:i.vertexAttrib1fv(B.location,q)}}}}T()}function b(){w();for(let A in n){let R=n[A];for(let L in R){let C=R[L];for(let F in C){let U=C[F];for(let N in U)h(U[N].object),delete U[N];delete C[F]}}delete n[A]}}function x(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let L in R){let C=R[L];for(let F in C){let U=C[F];for(let N in U)h(U[N].object),delete U[N];delete C[F]}}delete n[A.id]}function d(A){for(let R in n){let L=n[R];for(let C in L){let F=L[C];if(F[A.id]===void 0)continue;let U=F[A.id];for(let N in U)h(U[N].object),delete U[N];delete F[A.id]}}}function v(A){for(let R in n){let L=n[R],C=A.isInstancedMesh===!0?A.id:0,F=L[C];if(F!==void 0){for(let U in F){let N=F[U];for(let O in N)h(N[O].object),delete N[O];delete F[U]}delete L[C],Object.keys(L).length===0&&delete n[R]}}}function w(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:x,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:p,disableUnusedAttributes:T}}function im(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==On&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let v=d===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==wn&&d!==Bn&&!v&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:x}}function rm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new qn,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let u=m.length!==0||f||n!==0||s;return s=f,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=h(m,f,0)},this.setState=function(m,f,u){let g=m.clippingPlanes,S=m.clipIntersection,p=m.clipShadows,_=i.get(m);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let T=r?0:n,M=T*4,y=_.clippingState||null;l.value=y,y=h(g,f,M,u);for(let b=0;b!==M;++b)y[b]=t[b];_.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,f,u,g){let S=m!==null?m.length:0,p=null;if(S!==0){if(p=l.value,g!==!0||p===null){let _=u+S*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<_)&&(p=new Float32Array(_));for(let M=0,y=u;M!==S;++M,y+=4)a.copy(m[M]).applyMatrix4(T,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Wr=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new dr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ns});r.uniforms.tEquirect.value=t;let a=new bn(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=_n),new Fs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Sh=256,am=3,om=20,Xh=256,jh=16,lm=3,cm=new X,um=new at,Gs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new bn(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=cm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(um));let p=new Fs(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sh,ph(e))}_fromTexture(e,t){e.mapping===ss||e.mapping===Os?this._setSize(e.image.length===0?Sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Th(e,!1,!1),n=Math.log2(e)-am;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ss||e.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hm(),this._integrationMaterial=dm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-lm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Th(i,e,t){return new Wr(i,{minFilter:yi,generateMipmaps:e,type:jn,colorSpace:ir,depthBuffer:t})}function qr(i,e,t){return new ti({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Mn,blending:ns,depthTest:!1,depthWrite:!1})}function hm(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xh}u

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
	`)}function dm(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jh}},`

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
	`)}function fm(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${om}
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
	`)}function Eh(){return qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wh(){return qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===oo||u===lo)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let S=new Wr(g.height);return S.fromEquirectangularTexture(i,f),e.set(f,S),f.addEventListener("dispose",c),o(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===oo||u===lo,S=u===ss||u===Os;if(g||S){let p=t.get(f),_=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Gs(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let T=f.image;return g&&T&&T.height>0||S&&T&&l(T)?(n===null&&(n=new Gs(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,u){return u===oo?f.mapping=ss:u===lo&&(f.mapping=Os),f}function l(f){let u=0,g=6;for(let S=0;S<g;S++)f[S]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function mm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ji("WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let p in S)e.update(S[p],i.ARRAY_BUFFER)}function m(g){let S=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let T=S!==null?S.array.length:p.array.length/3-1,M=p.count>=65535?lr:Ki,y=new M(Math.ceil(T/3)*6,1),b=y.array;if(S!==null){let d=S.array;_=S.version;for(let v=0,w=0;v<T;v+=3){let E=d[v+0],A=d[v+1],R=d[v+2];b[w++]=E,b[w++]=A,b[w++]=A,b[w++]=R,b[w++]=R,b[w++]=E}}else{_=p.version;for(let d=0,v=0;d<T;d+=3){let w=d+0,E=d+1,A=d+2;b[v++]=w,b[v++]=E,b[v++]=E,b[v++]=A,b[v++]=A,b[v++]=w}}y.version=_;let x=r.get(g);x&&e.remove(x),r.set(g,y)}function f(g){let S=r.get(g);if(S){let p=g.index;p!==null&&S.version<p.version&&m(g)}else m(g);return r.get(g)}function u(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function xm(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),t.update(f,n,1)}function c(m,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,m*a,u),t.update(f,n,u))}function h(m,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let S=0;for(let p=0;p<u;p++)S+=f[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _m(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vm(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==m){let w=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),S===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let x=new Float32Array(y*b*4*m),d=new ar(x,y,b,m);d.type=Bn,d.needsUpdate=!0;let v=M*4;for(let E=0;E<m;E++){let A=p[E],R=_[E],L=T[E],C=y*b*4*E;for(let F=0;F<A.count;F++){let U=F*v;u===!0&&(s.fromBufferAttribute(A,F),x[C+U+0]=s.x,x[C+U+1]=s.y,x[C+U+2]=s.z,x[C+U+3]=0),g===!0&&(s.fromBufferAttribute(R,F),x[C+U+4]=s.x,x[C+U+5]=s.y,x[C+U+6]=s.z,x[C+U+7]=0),S===!0&&(s.fromBufferAttribute(L,F),x[C+U+8]=s.x,x[C+U+9]=s.y,x[C+U+10]=s.z,x[C+U+11]=L.itemSize===4?s.w:1)}}f={count:m,texture:d,size:new Te(y,b)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ym(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,f=e.get(c,m);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var bm={[Jl]:"LINEAR_TONE_MAPPING",[Kl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[Nr]:"NEUTRAL_TONE_MAPPING",[ec]:"CUSTOM_TONE_MAPPING"};function Mm(i,e,t,n,s,r){let a=new Ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let m=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bn(h,m),u=new Dr(-1,1,1,-1,0,1),g=null,S=null,p=!1,_,T=null,M=[],y=!1;this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let d=0;d<M.length;d++){let v=M[d];v.setSize&&v.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,d=a.height;M.length>0&&o===null&&(o=new Ln(x,d,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(x,d,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&M.some(w=>w.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new _i(x,d),r===!0&&(c.format=bi,c.type=rs)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let w=0;w<M.length;w++){let E=M[w];E.setSize&&E.setSize(x,d),v&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===ii&&M.length===0)return!1;if(T=x,x!==null){let d=x.width,v=x.height;(a.width!==d||a.height!==v)&&this.setSize(d,v)}return y===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=ii,!0},this.hasRenderPass=function(){return y},this.end=function(b,x){b.toneMapping=_,p=!0;let d=a,v=o;for(let w=0;w<M.length;w++){let E=M[w];E.enabled!==!1&&(E.render(b,v,d,x),E.needsSwap!==!1&&(d=v,v=v===o?l:o))}if(g!==b.outputColorSpace||S!==b.toneMapping){g=b.outputColorSpace,S=b.toneMapping,m.defines={},Tt.getTransfer(g)===Rt&&(m.defines.SRGB_TRANSFER="");let w=bm[S];w&&(m.defines[w]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=d.texture,b.setRenderTarget(T),b.render(f,u),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var Yh=new vn,Zh=new _i(1,1),Jh=new pr(1),Kh=new ar,$h=new Fa,Qh=new dr,Ah=[],Rh=[],Ch=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ko(i,e){let t=Rh[e];t===void 0&&(t=new Int32Array(e),Rh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Jt(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),Jt(t,n)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Jt(t,n)}}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function $o(i){return i.version===0&&(i.compareFunction=dc,i.needsUpdate=!0),i}function Bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$o(Zh):r=Yh,t.setTexture2D(e||r,s)}function Om(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$h,s)}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$o(Jh):r=Qh,t.setTextureCube(e||r,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kh,s)}function Gm(i){switch(i){case 5126:return Sm;case 35664:return Tm;case 35665:return Em;case 35666:return wm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Pm;case 35667:case 35671:return Lm;case 35668:case 35672:return Im;case 35669:case 35673:return Dm;case 5125:return Nm;case 36294:return Um;case 36295:return Fm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Hm}}function Vm(i,e){i.uniform1fv(this.addr,e)}function Wm(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function Xm(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function jm(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ym(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zm(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jm(i,e){i.uniform1iv(this.addr,e)}function Km(i,e){i.uniform2iv(this.addr,e)}function $m(i,e){i.uniform3iv(this.addr,e)}function Qm(i,e){i.uniform4iv(this.addr,e)}function e1(i,e){i.uniform1uiv(this.addr,e)}function t1(i,e){i.uniform2uiv(this.addr,e)}function n1(i,e){i.uniform3uiv(this.addr,e)}function i1(i,e){i.uniform4uiv(this.addr,e)}function s1(i,e,t){let n=this.cache,s=e.length,r=Ko(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$o(Zh):a=Yh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function r1(i,e,t){let n=this.cache,s=e.length,r=Ko(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$h,r[a])}function a1(i,e,t){let n=this.cache,s=e.length,r=Ko(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$o(Jh):a=Qh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function o1(i,e,t){let n=this.cache,s=e.length,r=Ko(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kh,r[a])}function l1(i){switch(i){case 5126:return Vm;case 35664:return Wm;case 35665:return qm;case 35666:return Xm;case 35674:return jm;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return $m;case 35669:case 35673:return Qm;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}var Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gm(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l1(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Ih(i,e){i.seq.push(e),i.map[e.id]=e}function c1(i,e,t){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),a=wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ih(t,c===void 0?new Rc(o,i,e):new Cc(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Pc(o),Ih(t,m)),t=m}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);c1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Dh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var u1=37297,h1=0;function d1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nh=new ut;function f1(i){Tt._getMatrix(Nh,Tt.workingColorSpace,i);let e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case sr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+d1(i.getShaderSource(e),o)}else return r}function p1(i,e){let t=f1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m1={[Jl]:"Linear",[Kl]:"Reinhard",[$l]:"Cineon",[Ql]:"ACESFilmic",[tc]:"AgX",[Nr]:"Neutral",[ec]:"Custom"};function g1(i,e){let t=m1[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zo=new X;function x1(){Tt.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function v1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Vr(i){return i!==""}function Fh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(b1,M1)}function M1(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lc(t)}var S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(S1,T1)}function T1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var E1={[ts]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function w1(i){return E1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A1={[Os]:"ENVMAP_MODE_REFRACTION"};function R1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C1={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function P1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C1[i.combine]||"ENVMAP_BLENDING_NONE"}function L1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=w1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=R1(t),m=P1(t),f=_1(t),u=v1(r),g=s.createProgram(),S,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Vr).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(S=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?_t.tonemapping_pars_fragment:"",t.toneMapping!==ii?g1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,p1("linearToOutputTexel",t.outputColorSpace),x1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),a=Lc(a),a=Fh(a,t),a=zh(a,t),o=Lc(o),o=Fh(o,t),o=zh(o,t),a=Bh(a),o=Bh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=_+S+a,M=_+p+o,y=Dh(s,s.VERTEX_SHADER,T),b=Dh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function x(E){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(b)||"",C=A.trim(),F=R.trim(),U=L.trim(),N=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,b);else{let B=Uh(s,y,"vertex"),G=Uh(s,b,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+B+`
`+G)}else C!==""?nt("WebGLProgram: Program Info Log:",C):(F===""||U==="")&&(O=!1);O&&(E.diagnostics={runnable:N,programLog:C,vertexShader:{log:F,prefix:S},fragmentShader:{log:U,prefix:p}})}s.deleteShader(y),s.deleteShader(b),d=new Hs(s,g),v=y1(s,g)}let d;this.getUniforms=function(){return d===void 0&&x(this),d};let v;this.getAttributes=function(){return v===void 0&&x(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,u1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var I1=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=I1++,this.code=e,this.usedTimes=0}};function D1(i){return i===ki||i===kr||i===Hr}function N1(i,e,t,n,s,r){let a=new or,o=new Ic,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(d){return l.add(d),d===0?"uv":`uv${d}`}function g(d,v,w,E,A,R){let L=E.fog,C=A.geometry,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,U=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,N=e.get(d.envMap||F,U),O=f[d.type],B=n.precision;d.precision!==null&&(B=n.getMaxPrecision(d.precision),B!==d.precision&&nt("WebGLProgram.getParameters:",d.precision,"not supported, using",B,"instead."));let G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,q=G!==void 0?G.length:0,ue=0;C.morphAttributes.position!==void 0&&(ue=1),C.morphAttributes.normal!==void 0&&(ue=2),C.morphAttributes.color!==void 0&&(ue=3);let me,j,ee,pe;if(O){let ze=ri[O];me=ze.vertexShader,j=ze.fragmentShader}else{me=d.vertexShader,j=d.fragmentShader;let ze=o.getVertexShaderStage(d),Ct=o.getFragmentShaderStage(d);o.update(d,ze,Ct),ee=ze.id,pe=Ct.id}let se=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),he=A.isInstancedMesh===!0,be=A.isBatchedMesh===!0,ce=!!d.map,Le=!!d.matcap,Ae=!!N,K=Ae&&N.isPMREMTexture===!0,fe=!!d.aoMap,ge=!!d.lightMap,_e=!!d.bumpMap&&d.wireframe===!1,ve=!!d.normalMap,Ze=!!d.displacementMap,Fe=!!d.emissiveMap,st=!!d.metalnessMap,ht=!!d.roughnessMap,bt=d.anisotropy>0,W=d.clearcoat>0,Bt=d.diffuseRoughness>0,pt=d.dispersion>0,Lt=d.retroreflectivity>0,Ie=d.iridescence>0,Vt=d.sheen>0,tt=d.transmission>0,ot=bt&&!!d.anisotropyMap,z=W&&!!d.clearcoatMap,P=W&&!!d.clearcoatNormalMap,Z=W&&!!d.clearcoatRoughnessMap,xe=Bt&&!!d.diffuseRoughnessMap,de=Ie&&!!d.iridescenceMap,Ee=Ie&&!!d.iridescenceThicknessMap,De=Vt&&!!d.sheenColorMap,re=Vt&&!!d.sheenRoughnessMap,ae=!!d.specularMap,Re=!!d.specularColorMap,H=!!d.specularIntensityMap,oe=tt&&!!d.transmissionMap,ne=tt&&!!d.thicknessMap,Ce=!!d.gradientMap,Me=!!d.alphaMap,we=d.alphaTest>0,Je=!!d.alphaHash,xt=!!d.extensions,ye=ii;d.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Qe=K?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,mt={shaderID:O,shaderType:d.type,shaderName:d.name,vertexShader:me,fragmentShader:j,defines:d.defines,customVertexShaderID:ee,customFragmentShaderID:pe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:B,batching:be,batchingColor:be&&A._colorsTexture!==null,instancing:he,instancingColor:he&&A.instanceColor!==null,instancingMorph:he&&A.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ce,matcap:Le,envMap:Ae,envMapMode:Ae&&N.mapping,envMapPMREM:K,envMapMaxLod:K?Qe.length-1:null,envMapSize:K?Qe[0].width:null,aoMap:fe,lightMap:ge,bumpMap:_e,normalMap:ve,displacementMap:Ze,emissiveMap:Fe,normalMapObjectSpace:ve&&d.normalMapType===nh,normalMapTangentSpace:ve&&d.normalMapType===jo,packedNormalMap:ve&&d.normalMapType===jo&&D1(d.normalMap.format),metalnessMap:st,roughnessMap:ht,anisotropy:bt,anisotropyMap:ot,clearcoat:W,clearcoatMap:z,clearcoatNormalMap:P,clearcoatRoughnessMap:Z,diffuseRoughness:Bt,diffuseRoughnessMap:xe,dispersion:pt,retroreflection:Lt,iridescence:Ie,iridescenceMap:de,iridescenceThicknessMap:Ee,sheen:Vt,sheenColorMap:De,sheenRoughnessMap:re,specularMap:ae,specularColorMap:Re,specularIntensityMap:H,transmission:tt,transmissionMap:oe,thicknessMap:ne,gradientMap:Ce,opaque:d.transparent===!1&&d.blending===Bs&&d.alphaToCoverage===!1,alphaMap:Me,alphaTest:we,alphaHash:Je,combine:d.combine,mapUv:ce&&u(d.map.channel),aoMapUv:fe&&u(d.aoMap.channel),lightMapUv:ge&&u(d.lightMap.channel),bumpMapUv:_e&&u(d.bumpMap.channel),normalMapUv:ve&&u(d.normalMap.channel),displacementMapUv:Ze&&u(d.displacementMap.channel),emissiveMapUv:Fe&&u(d.emissiveMap.channel),metalnessMapUv:st&&u(d.metalnessMap.channel),roughnessMapUv:ht&&u(d.roughnessMap.channel),anisotropyMapUv:ot&&u(d.anisotropyMap.channel),clearcoatMapUv:z&&u(d.clearcoatMap.channel),clearcoatNormalMapUv:P&&u(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&u(d.diffuseRoughnessMap.channel),iridescenceMapUv:de&&u(d.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&u(d.iridescenceThicknessMap.channel),sheenColorMapUv:De&&u(d.sheenColorMap.channel),sheenRoughnessMapUv:re&&u(d.sheenRoughnessMap.channel),specularMapUv:ae&&u(d.specularMap.channel),specularColorMapUv:Re&&u(d.specularColorMap.channel),specularIntensityMapUv:H&&u(d.specularIntensityMap.channel),transmissionMapUv:oe&&u(d.transmissionMap.channel),thicknessMapUv:ne&&u(d.thicknessMap.channel),alphaMapUv:Me&&u(d.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ve||bt),vertexNormals:!!C.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(ce||Me),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||C.attributes.normal===void 0&&ve===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Q,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ue,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:R.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:ce&&d.map.isVideoTexture===!0&&Tt.getTransfer(d.map.colorSpace)===Rt,decodeVideoTextureEmissive:Fe&&d.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(d.emissiveMap.colorSpace)===Rt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ni,flipSided:d.side===Mn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:xt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&d.extensions.multiDraw===!0||be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function S(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let w in d.defines)v.push(w),v.push(d.defines[w]);return d.isRawShaderMaterial===!1&&(p(v,d),_(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()}function p(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbes),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function _(d,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function T(d){let v=f[d.type],w;if(v){let E=ri[v];w=yh.clone(E.uniforms)}else w=d.uniforms;return w}function M(d,v){let w=h.get(v);return w!==void 0?++w.usedTimes:(w=new L1(i,v,d,s),c.push(w),h.set(v,w)),w}function y(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function b(d){o.remove(d)}function x(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:T,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:x}}function U1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,S,p,_){let T=i[e];return T===void 0?(T={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:p,group:_},i[e]=T):(T.id=f.id,T.object=f,T.geometry=u,T.material=g,T.materialVariant=a(f),T.groupOrder=S,T.renderOrder=f.renderOrder,T.z=p,T.group=_),e++,T}function l(f,u,g,S,p,_,T){T.reversedDepth===!0&&(p=-p);let M=o(f,u,g,S,p,_);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(f,u,g,S,p,_){let T=o(f,u,g,S,p,_);g.transmission>0?n.unshift(T):g.transparent===!0?s.unshift(T):t.unshift(T)}function h(f,u){t.length>1&&t.sort(f||F1),n.length>1&&n.sort(u||kh),s.length>1&&s.sort(u||kh)}function m(){for(let f=e,u=i.length;f<u;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function z1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Hh,i.set(n,[a])):s>=r.length?(a=new Hh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new at};break;case"SpotLight":t={position:new X,direction:new X,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function O1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k1=0;function H1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G1(i){let e=new B1,t=O1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new ct,a=new ct;function o(c){let h=0,m=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,g=0,S=0,p=0,_=0,T=0,M=0,y=0,b=0,x=0,d=0,v=0,w=0,E=0;c.sort(H1);for(let R=0,L=c.length;R<L;R++){let C=c[R],F=C.color,U=C.intensity,N=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ki?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*U,m+=F.g*U,f+=F.b*U;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],U);E++}else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,q=t.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=O;let ue=G.getViewportCount();for(let me=0;me<ue;me++)n.sunShadowMatrix[S+me]=G.getMatrix(me),n.sunShadowCascade[S+me]=G._cascadeData[me];S+=ue,g++}n.sun[u]=B,u++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,q=t.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=B,p++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(F).multiplyScalar(U),B.distance=N,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[T]=B;let G=C.shadow;if(C.map&&(n.spotLightMap[v]=C.map,v++,G.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[T]=G.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[T]=q,n.spotShadowMap[T]=O,d++}T++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(F).multiplyScalar(U),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=B,M++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let G=C.shadow,q=t.get(C);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[_]=q,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=C.shadow.matrix,x++}n.point[_]=B,_++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(U),B.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[y]=B,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=f;let A=n.hash;(A.sunLength!==u||A.directionalLength!==p||A.pointLength!==_||A.spotLength!==T||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==g||A.numDirectionalShadows!==b||A.numPointShadows!==x||A.numSpotShadows!==d||A.numSpotMaps!==v||A.numLightProbes!==E)&&(n.sun.length=u,n.directional.length=p,n.spot.length=T,n.rectArea.length=M,n.point.length=_,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,A.sunLength=u,A.directionalLength=p,A.pointLength=_,A.spotLength=T,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=g,A.numDirectionalShadows=b,A.numPointShadows=x,A.numSpotShadows=d,A.numSpotMaps=v,A.numLightProbes=E,n.version=k1++)}function l(c,h){let m=0,f=0,u=0,g=0,S=0,p=0,_=h.matrixWorldInverse;for(let T=0,M=c.length;T<M;T++){let y=c[T];if(y.isSunLight){let b=n.sun[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),m++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),f++}else if(y.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),g++}else if(y.isRectAreaLight){let b=n.rectArea[S];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),a.identity(),r.copy(y.matrixWorld),r.premultiply(_),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),S++}else if(y.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),u++}else if(y.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:n}}function Gh(i){let e=new G1(i),t=[],n=[],s=[];function r(m){h.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function V1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gh(i),e.set(s,[o])):r>=a.length?(o=new Gh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,X1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],j1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Vh=new ct,Gr=new X,Ac=new X;function Y1(i,e,t){let n=new Ni,s=new Te,r=new Te,a=new Pt,o=new qa,l=new Xa,c={},h=t.maxTextureSize,m={[Oi]:Mn,[Mn]:Oi,[ni]:ni},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:W1,fragmentShader:q1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new bn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let _=this.type;this.render=function(x,d,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;this.type===Iu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let w=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ns),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=_!==this.type;L&&d.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=x.length;C<F;C++){let U=x[C],N=U.shadow;if(N===void 0){nt("WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===zs){if(U.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ln(s.x,s.y,{format:ki,type:jn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),N.map.texture.name=U.name+".shadowMap",N.map.depthTexture=new _i(s.x,s.y,Bn),N.map.depthTexture.name=U.name+".shadowMapDepth",N.map.depthTexture.format=mi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=tn,N.map.depthTexture.magFilter=tn}else U.isPointLight?(N.map=new Wr(s.x),N.map.depthTexture=new pr(s.x,Xn)):(N.map=new Ln(s.x,s.y),N.map.depthTexture=new _i(s.x,s.y,Xn)),N.map.depthTexture.name=U.name+".shadowMap",N.map.depthTexture.format=mi,this.type===ts?(N.map.depthTexture.compareFunction=B?hc:uc,N.map.depthTexture.minFilter=_n,N.map.depthTexture.magFilter=_n):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=tn,N.map.depthTexture.magFilter=tn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let G=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();U.isPointLight!==!0&&N.updateMatrices(U,v);let q=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:v.layers;for(let ue=0;ue<G;ue++){let me=N.getCamera(ue);if(U.isPointLight){let j=N.camera,ee=N.matrix,pe=U.distance||j.far;pe!==j.far&&(j.far=pe,j.updateProjectionMatrix()),Gr.setFromMatrixPosition(U.matrixWorld),j.position.copy(Gr),Ac.copy(j.position),Ac.add(X1[ue]),j.up.copy(j1[ue]),j.lookAt(Ac),j.updateMatrixWorld(),ee.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Vh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Vh,j.coordinateSystem,j.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(N.map),i.clear());let j=N.getViewport(ue);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(a)}n=N.getFrustum(ue),y(d,v,me,U,q,this.type)}N.isPointLightShadow!==!0&&this.type===zs&&T(N,v),N.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(w,E,A)};function T(x,d){let v=e.update(S);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,u.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),x.mapPass===null?x.mapPass=new Ln(s.x,s.y,{format:ki,type:jn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),f.uniforms.shadow_pass.value=x.map.depthTexture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(d,null,v,f,S,null),u.uniforms.shadow_pass.value=x.mapPass.texture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(d,null,v,u,S,null)}function M(x,d,v,w){let E=null,A=v.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(A!==void 0)E=A;else if(E=v.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let R=E.uuid,L=d.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let F=C[L];F===void 0&&(F=E.clone(),C[L]=F,d.addEventListener("dispose",b)),E=F}if(E.visible=d.visible,E.wireframe=d.wireframe,w===zs?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:m[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=v}return E}function y(x,d,v,w,E,A){if(x.visible===!1)return;if(x.layers.test(E)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&A===zs)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,x.matrixWorld);let C=e.update(x),F=x.material;if(Array.isArray(F)){let U=C.groups;for(let N=0,O=U.length;N<O;N++){let B=U[N],G=F[B.materialIndex];if(G&&G.visible){let q=M(x,G,w,A);x.onBeforeShadow(i,x,d,v,C,q,B),i.renderBufferDirect(v,null,C,q,x,B),x.onAfterShadow(i,x,d,v,C,q,B)}}}else if(F.visible){let U=M(x,F,w,A);x.onBeforeShadow(i,x,d,v,C,U,null),i.renderBufferDirect(v,null,C,U,x,null),x.onAfterShadow(i,x,d,v,C,U,null)}}let L=x.children;for(let C=0,F=L.length;C<F;C++)y(L[C],d,v,w,E,A)}function b(x){x.target.removeEventListener("dispose",b);for(let v in c){let w=c[v],E=x.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function Z1(i,e){function t(){let H=!1,oe=new Pt,ne=null,Ce=new Pt(0,0,0,0);return{setMask:function(Me){ne!==Me&&!H&&(i.colorMask(Me,Me,Me,Me),ne=Me)},setLocked:function(Me){H=Me},setClear:function(Me,we,Je,xt,ye){ye===!0&&(Me*=xt,we*=xt,Je*=xt),oe.set(Me,we,Je,xt),Ce.equals(oe)===!1&&(i.clearColor(Me,we,Je,xt),Ce.copy(oe))},reset:function(){H=!1,ne=null,Ce.set(-1,0,0,0)}}}function n(){let H=!1,oe=!1,ne=null,Ce=null,Me=null;return{setReversed:function(we){if(oe!==we){let Je=e.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),oe=we;let xt=Me;Me=null,this.setClear(xt)}},getReversed:function(){return oe},setTest:function(we){we?Q(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(we){ne!==we&&!H&&(i.depthMask(we),ne=we)},setFunc:function(we){if(oe&&(we=fh[we]),Ce!==we){switch(we){case Ta:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=we}},setLocked:function(we){H=we},setClear:function(we){Me!==we&&(Me=we,oe&&(we=1-we),i.clearDepth(we))},reset:function(){H=!1,ne=null,Ce=null,Me=null,oe=!1}}}function s(){let H=!1,oe=null,ne=null,Ce=null,Me=null,we=null,Je=null,xt=null,ye=null;return{setTest:function(Qe){H||(Qe?Q(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Qe){oe!==Qe&&!H&&(i.stencilMask(Qe),oe=Qe)},setFunc:function(Qe,mt,ze){(ne!==Qe||Ce!==mt||Me!==ze)&&(i.stencilFunc(Qe,mt,ze),ne=Qe,Ce=mt,Me=ze)},setOp:function(Qe,mt,ze){(we!==Qe||Je!==mt||xt!==ze)&&(i.stencilOp(Qe,mt,ze),we=Qe,Je=mt,xt=ze)},setLocked:function(Qe){H=Qe},setClear:function(Qe){ye!==Qe&&(i.clearStencil(Qe),ye=Qe)},reset:function(){H=!1,oe=null,ne=null,Ce=null,Me=null,we=null,Je=null,xt=null,ye=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},m={},f={},u=new WeakMap,g=[],S=null,p=!1,_=null,T=null,M=null,y=null,b=null,x=null,d=null,v=new at(0,0,0),w=0,E=!1,A=null,R=null,L=null,C=null,F=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=O>=2);let G=null,q={},ue=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),j=new Pt().fromArray(ue),ee=new Pt().fromArray(me);function pe(H,oe,ne,Ce){let Me=new Uint8Array(4),we=i.createTexture();i.bindTexture(H,we),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ne;Je++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(oe+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return we}let se={};se[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Ts),_e(!1),ve(Vl),Q(i.CULL_FACE),fe(ns);function Q(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function he(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function be(H,oe){return f[H]!==oe?(i.bindFramebuffer(H,oe),f[H]=oe,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=oe),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function ce(H,oe){let ne=g,Ce=!1;if(H){ne=u.get(oe),ne===void 0&&(ne=[],u.set(oe,ne));let Me=H.textures;if(ne.length!==Me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Je=Me.length;we<Je;we++)ne[we]=i.COLOR_ATTACHMENT0+we;ne.length=Me.length,Ce=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ne)}function Le(H){return S!==H?(i.useProgram(H),S=H,!0):!1}let Ae={[is]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};Ae[Fu]=i.MIN,Ae[zu]=i.MAX;let K={[Bu]:i.ZERO,[Ou]:i.ONE,[ku]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Yl]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Vu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[Yu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(H,oe,ne,Ce,Me,we,Je,xt,ye,Qe){if(H===ns){p===!0&&(he(i.BLEND),p=!1);return}if(p===!1&&(Q(i.BLEND),p=!0),H!==Du){if(H!==_||Qe!==E){if((T!==is||b!==is)&&(i.blendEquation(i.FUNC_ADD),T=is,b=is),Qe)switch(H){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",H);break}else switch(H){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ql:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",H);break}M=null,y=null,x=null,d=null,v.set(0,0,0),w=0,_=H,E=Qe}return}Me=Me||oe,we=we||ne,Je=Je||Ce,(oe!==T||Me!==b)&&(i.blendEquationSeparate(Ae[oe],Ae[Me]),T=oe,b=Me),(ne!==M||Ce!==y||we!==x||Je!==d)&&(i.blendFuncSeparate(K[ne],K[Ce],K[we],K[Je]),M=ne,y=Ce,x=we,d=Je),(xt.equals(v)===!1||ye!==w)&&(i.blendColor(xt.r,xt.g,xt.b,ye),v.copy(xt),w=ye),_=H,E=!1}function ge(H,oe){H.side===ni?he(i.CULL_FACE):Q(i.CULL_FACE);let ne=H.side===Mn;oe&&(ne=!ne),_e(ne),H.blending===Bs&&H.transparent===!1?fe(ns):fe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ce=H.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(H){A!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),A=H)}function ve(H){H!==Pu?(Q(i.CULL_FACE),H!==R&&(H===Vl?i.cullFace(i.BACK):H===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),R=H}function Ze(H){H!==L&&(N&&i.lineWidth(H),L=H)}function Fe(H,oe,ne){H?(Q(i.POLYGON_OFFSET_FILL),(C!==oe||F!==ne)&&(C=oe,F=ne,a.getReversed()&&(oe=-oe,ne=-ne),i.polygonOffset(oe,ne))):he(i.POLYGON_OFFSET_FILL)}function st(H){H?Q(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function ht(H){H===void 0&&(H=i.TEXTURE0+U-1),G!==H&&(i.activeTexture(H),G=H)}function bt(H,oe,ne){ne===void 0&&(G===null?ne=i.TEXTURE0+U-1:ne=G);let Ce=q[ne];Ce===void 0&&(Ce={type:void 0,texture:void 0},q[ne]=Ce),(Ce.type!==H||Ce.texture!==oe)&&(G!==ne&&(i.activeTexture(ne),G=ne),i.bindTexture(H,oe||se[H]),Ce.type=H,Ce.texture=oe)}function W(){let H=q[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Bt(){try{i.compressedTexImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function ot(){try{i.texStorage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function z(){try{i.texStorage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function P(){try{i.texImage2D(...arguments)}catch(H){rt("WebGLState:",H)}}function Z(){try{i.texImage3D(...arguments)}catch(H){rt("WebGLState:",H)}}function xe(H){return m[H]!==void 0?m[H]:i.getParameter(H)}function de(H,oe){m[H]!==oe&&(i.pixelStorei(H,oe),m[H]=oe)}function Ee(H){j.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),j.copy(H))}function De(H){ee.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ee.copy(H))}function re(H,oe){let ne=c.get(oe);ne===void 0&&(ne=new WeakMap,c.set(oe,ne));let Ce=ne.get(H);Ce===void 0&&(Ce=i.getUniformBlockIndex(oe,H.name),i.uniformBlockBinding(oe,Ce,Ce),ne.set(H,Ce))}function ae(H,oe,ne){let Me=c.get(oe).get(H);l[Me]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,ne),l[Me]=ne)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},G=null,q={},f={},l={},u=new WeakMap,g=[],S=null,p=!1,_=null,T=null,M=null,y=null,b=null,x=null,d=null,v=new at(0,0,0),w=0,E=!1,A=null,R=null,L=null,C=null,F=null,j.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:he,bindFramebuffer:be,drawBuffers:ce,useProgram:Le,setBlending:fe,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:Ze,setPolygonOffset:Fe,setScissorTest:st,activeTexture:ht,bindTexture:bt,unbindTexture:W,compressedTexImage2D:Bt,compressedTexImage3D:pt,texImage2D:P,texImage3D:Z,pixelStorei:de,getParameter:xe,updateUBOMapping:re,uniformBlockBinding:ae,texStorage2D:ot,texStorage3D:z,texSubImage2D:Lt,texSubImage3D:Ie,compressedTexSubImage2D:Vt,compressedTexSubImage3D:tt,scissor:Ee,viewport:De,reset:Re}}function J1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,m=new Set,f,u=new WeakMap,g=new Set,S=new FinalizationRegistry(z=>g.delete(z)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(z,P){return p?new OffscreenCanvas(z,P):rr("canvas")}function T(z,P,Z){let xe=1,de=ot(z);if((de.width>Z||de.height>Z)&&(xe=Z/Math.max(de.width,de.height)),xe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Ee=Math.floor(xe*de.width),De=Math.floor(xe*de.height);f===void 0&&(f=_(Ee,De));let re=P?_(Ee,De):f;return re.width=Ee,re.height=De,re.getContext("2d").drawImage(z,0,0,Ee,De),nt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ee+"x"+De+")."),re}else return"data"in z&&nt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),z;return z}function M(z){return z.generateMipmaps}function y(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(z,P,Z,xe,de,Ee=!1){if(z!==null){if(i[z]!==void 0)return i[z];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let De;xe&&(De=e.get("EXT_texture_norm16"),De||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=P;if(P===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8),Z===i.UNSIGNED_SHORT&&De&&(re=De.R16_EXT),Z===i.SHORT&&De&&(re=De.R16_SNORM_EXT)),P===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),P===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8),Z===i.UNSIGNED_SHORT&&De&&(re=De.RG16_EXT),Z===i.SHORT&&De&&(re=De.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),P===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),P===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),P===i.RGB&&(Z===i.UNSIGNED_SHORT&&De&&(re=De.RGB16_EXT),Z===i.SHORT&&De&&(re=De.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),P===i.RGBA){let ae=Ee?sr:Tt.getTransfer(de);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=ae===Rt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&De&&(re=De.RGBA16_EXT),Z===i.SHORT&&De&&(re=De.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function d(z,P){let Z;return z?P===null||P===Xn||P===rs?Z=i.DEPTH24_STENCIL8:P===Bn?Z=i.DEPTH32F_STENCIL8:P===ks&&(Z=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Xn||P===rs?Z=i.DEPTH_COMPONENT24:P===Bn?Z=i.DEPTH_COMPONENT32F:P===ks&&(Z=i.DEPTH_COMPONENT16),Z}function v(z,P){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==tn&&z.minFilter!==_n?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function w(z){let P=new WeakRef(z);n.get(z).__ref=P,g.add(P),S.register(z,P,P)}function E(z){let P=n.get(z).__ref;P!==void 0&&(g.delete(P),S.unregister(P))}function A(z){L(z.target)}function R(z){C(z.target)}function L(z){z.removeEventListener("dispose",A),E(z),U(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&m.delete(z)}function C(z){z.removeEventListener("dispose",R),E(z),O(z)}function F(){for(let z of g){let P=z.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):L(P))}g.clear(),m.clear()}function U(z){let P=n.get(z);if(P.__webglInit===void 0)return;let Z=z.source,xe=u.get(Z);if(xe){let de=xe[P.__cacheKey];de.usedTimes--,de.usedTimes===0&&N(z),Object.keys(xe).length===0&&u.delete(Z)}n.remove(z)}function N(z){let P=n.get(z);i.deleteTexture(P.__webglTexture);let Z=z.source,xe=u.get(Z);delete xe[P.__cacheKey],a.memory.textures--}function O(z){let P=n.get(z);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Z=z.depthTexture;if(Z&&Z.renderTarget===z&&L(Z),z.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(P.__webglFramebuffer[de]))for(let Ee=0;Ee<P.__webglFramebuffer[de].length;Ee++)i.deleteFramebuffer(P.__webglFramebuffer[de][Ee]);else i.deleteFramebuffer(P.__webglFramebuffer[de]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[de])}else{if(Array.isArray(P.__webglFramebuffer))for(let de=0;de<P.__webglFramebuffer.length;de++)i.deleteFramebuffer(P.__webglFramebuffer[de]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let de=0;de<P.__webglColorRenderbuffer.length;de++)P.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[de]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let xe=z.textures;for(let de=0,Ee=xe.length;de<Ee;de++){let De=n.get(xe[de]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(xe[de])}n.remove(z)}let B=0;function G(){B=0}function q(){return B}function ue(z){B=z}function me(){let z=B;return z>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,z}function j(z){let P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.mipmapsAutoUpdate),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function ee(z,P){let Z=n.get(z);if(z.isVideoTexture&&Vt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Z.__version!==z.version){let xe=z.image;if(xe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Z,z,P);return}}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+P)}function pe(z,P){let Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){ge(Z,z,P);return}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+P)}function se(z,P){let Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){ge(Z,z,P);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+P)}function Q(z,P){let Z=n.get(z);if(z.version>0&&Z.__version!==z.version){_e(Z,z,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+P)}let he={[Es]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},be={[tn]:i.NEAREST,[eh]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ce={[sh]:i.NEVER,[dc]:i.ALWAYS,[rh]:i.LESS,[uc]:i.LEQUAL,[ah]:i.EQUAL,[hc]:i.GEQUAL,[oh]:i.GREATER,[lh]:i.NOTEQUAL};function Le(z,P){if(P.type===Bn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===_n||P.magFilter===co||P.magFilter===Ur||P.magFilter===yi||P.minFilter===_n||P.minFilter===co||P.minFilter===Ur||P.minFilter===yi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,he[P.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,he[P.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,he[P.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,be[P.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,be[P.minFilter]),P.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,ce[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===tn||P.minFilter!==Ur&&P.minFilter!==yi||P.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Ae(z,P){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",A),w(P));let xe=P.source,de=u.get(xe);de===void 0&&(de={},u.set(xe,de));let Ee=j(P);if(Ee!==z.__cacheKey){de[Ee]===void 0&&(de[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),de[Ee].usedTimes++;let De=de[z.__cacheKey];De!==void 0&&(de[z.__cacheKey].usedTimes--,De.usedTimes===0&&N(P)),z.__cacheKey=Ee,z.__webglTexture=de[Ee].texture}return Z}function K(z,P,Z){return Math.floor(Math.floor(z/Z)/P)}function fe(z,P,Z,xe){let Ee=z.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Z,xe,P.data);else{Ee.sort((H,oe)=>H.start-oe.start);let De=0;for(let H=1;H<Ee.length;H++){let oe=Ee[De],ne=Ee[H],Ce=oe.start+oe.count,Me=K(ne.start,P.width,4),we=K(oe.start,P.width,4);ne.start<=Ce+1&&Me===we&&K(ne.start+ne.count-1,P.width,4)===Me?oe.count=Math.max(oe.count,ne.start+ne.count-oe.start):(++De,Ee[De]=ne)}Ee.length=De+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let H=0,oe=Ee.length;H<oe;H++){let ne=Ee[H],Ce=Math.floor(ne.start/4),Me=Math.ceil(ne.count/4),we=Ce%P.width,Je=Math.floor(Ce/P.width),xt=Me,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(i.TEXTURE_2D,0,we,Je,xt,ye,Z,xe,P.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function ge(z,P,Z){let xe=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(xe=i.TEXTURE_3D);let de=Ae(z,P),Ee=P.source;t.bindTexture(xe,z.__webglTexture,i.TEXTURE0+Z);let De=n.get(Ee);if(Ee.version!==De.__version||de===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let ye=Tt.getPrimaries(Tt.workingColorSpace),Qe=P.colorSpace===Mi?null:Tt.getPrimaries(P.colorSpace),mt=P.colorSpace===Mi||ye===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let ae=T(P.image,!1,s.maxTextureSize);ae=tt(P,ae);let Re=r.convert(P.format,P.colorSpace),H=r.convert(P.type),oe=x(P.internalFormat,Re,H,P.normalized,P.colorSpace,P.isVideoTexture);Le(xe,P);let ne,Ce=P.mipmaps,Me=P.isVideoTexture!==!0,we=De.__version===void 0||de===!0,Je=Ee.dataReady,xt=v(P,ae);if(P.isDepthTexture)oe=d(P.format===bi,P.type),we&&(Me?t.texStorage2D(i.TEXTURE_2D,1,oe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,Re,H,null));else if(P.isDataTexture)if(Ce.length>0){Me&&we&&t.texStorage2D(i.TEXTURE_2D,xt,oe,Ce[0].width,Ce[0].height);for(let ye=0,Qe=Ce.length;ye<Qe;ye++)ne=Ce[ye],Me?Je&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ne.width,ne.height,Re,H,ne.data):t.texImage2D(i.TEXTURE_2D,ye,oe,ne.width,ne.height,0,Re,H,ne.data);P.generateMipmaps=!1}else Me?(we&&t.texStorage2D(i.TEXTURE_2D,xt,oe,ae.width,ae.height),Je&&fe(P,ae,Re,H)):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,Re,H,ae.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Me&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,oe,Ce[0].width,Ce[0].height,ae.depth);for(let ye=0,Qe=Ce.length;ye<Qe;ye++)if(ne=Ce[ye],P.format!==On)if(Re!==null)if(Me){if(Je)if(P.layerUpdates.size>0){let mt=yc(ne.width,ne.height,P.format,P.type);for(let ze of P.layerUpdates){let Ct=ne.data.subarray(ze*mt/ne.data.BYTES_PER_ELEMENT,(ze+1)*mt/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,ze,ne.width,ne.height,1,Re,Ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ne.width,ne.height,ae.depth,Re,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,oe,ne.width,ne.height,ae.depth,0,ne.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ne.width,ne.height,ae.depth,Re,H,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,oe,ne.width,ne.height,ae.depth,0,Re,H,ne.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Me&&we&&t.texStorage2D(i.TEXTURE_2D,xt,oe,Ce[0].width,Ce[0].height);for(let ye=0,Qe=Ce.length;ye<Qe;ye++)ne=Ce[ye],P.format!==On?Re!==null?Me?Je&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,ne.width,ne.height,Re,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,oe,ne.width,ne.height,0,ne.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Je&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ne.width,ne.height,Re,H,ne.data):t.texImage2D(i.TEXTURE_2D,ye,oe,ne.width,ne.height,0,Re,H,ne.data)}else if(P.isDataArrayTexture)if(Me){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,oe,ae.width,ae.height,ae.depth),Je)if(P.layerUpdates.size>0){let ye=yc(ae.width,ae.height,P.format,P.type);for(let Qe of P.layerUpdates){let mt=ae.data.subarray(Qe*ye/ae.data.BYTES_PER_ELEMENT,(Qe+1)*ye/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,ae.width,ae.height,1,Re,H,mt)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Re,H,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ae.width,ae.height,ae.depth,0,Re,H,ae.data);else if(P.isData3DTexture)Me?(we&&t.texStorage3D(i.TEXTURE_3D,xt,oe,ae.width,ae.height,ae.depth),Je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Re,H,ae.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ae.width,ae.height,ae.depth,0,Re,H,ae.data);else if(P.isFramebufferTexture){if(we)if(Me)t.texStorage2D(i.TEXTURE_2D,xt,oe,ae.width,ae.height);else{let ye=ae.width,Qe=ae.height;for(let mt=0;mt<xt;mt++)t.texImage2D(i.TEXTURE_2D,mt,oe,ye,Qe,0,Re,H,null),ye>>=1,Qe>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),ae.parentNode!==ye){ye.appendChild(ae),m.add(P),ye.onpaint=Qe=>{let mt=Qe.changedElements;for(let ze of m)mt.includes(ze.image)&&(ze.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let mt=i.RGBA,ze=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,mt,ze,Ct,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Me&&we){let ye=ot(Ce[0]);t.texStorage2D(i.TEXTURE_2D,xt,oe,ye.width,ye.height)}for(let ye=0,Qe=Ce.length;ye<Qe;ye++)ne=Ce[ye],Me?Je&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Re,H,ne):t.texImage2D(i.TEXTURE_2D,ye,oe,Re,H,ne);P.generateMipmaps=!1}else if(Me){if(we){let ye=ot(ae);t.texStorage2D(i.TEXTURE_2D,xt,oe,ye.width,ye.height)}Je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,H,ae)}else t.texImage2D(i.TEXTURE_2D,0,oe,Re,H,ae);M(P)&&P.mipmapsAutoUpdate===!0&&y(xe),De.__version=Ee.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function _e(z,P,Z){if(P.image.length!==6)return;let xe=Ae(z,P),de=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+Z);let Ee=n.get(de);if(de.version!==Ee.__version||xe===!0){t.activeTexture(i.TEXTURE0+Z);let De=Tt.getPrimaries(Tt.workingColorSpace),re=P.colorSpace===Mi?null:Tt.getPrimaries(P.colorSpace),ae=P.colorSpace===Mi||De===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Re=P.isCompressedTexture||P.image[0].isCompressedTexture,H=P.image[0]&&P.image[0].isDataTexture,oe=[];for(let ze=0;ze<6;ze++)!Re&&!H?oe[ze]=T(P.image[ze],!0,s.maxCubemapSize):oe[ze]=H?P.image[ze].image:P.image[ze],oe[ze]=tt(P,oe[ze]);let ne=oe[0],Ce=r.convert(P.format,P.colorSpace),Me=r.convert(P.type),we=x(P.internalFormat,Ce,Me,P.normalized,P.colorSpace),Je=P.isVideoTexture!==!0,xt=Ee.__version===void 0||xe===!0,ye=de.dataReady,Qe=v(P,ne);Le(i.TEXTURE_CUBE_MAP,P);let mt;if(P.isDepthTexture){if(we=d(P.format===bi,P.type),xt)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,ne.width,ne.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,we,ne.width,ne.height,0,Ce,Me,null)}else if(Re){Je&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,we,ne.width,ne.height);for(let ze=0;ze<6;ze++){mt=oe[ze].mipmaps;for(let Ct=0;Ct<mt.length;Ct++){let $t=mt[Ct];P.format!==On?Ce!==null?Je?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ct,0,0,$t.width,$t.height,Ce,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ct,we,$t.width,$t.height,0,$t.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ct,0,0,$t.width,$t.height,Ce,Me,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ct,we,$t.width,$t.height,0,Ce,Me,$t.data)}}}else{if(mt=P.mipmaps,Je&&xt){mt.length>0&&Qe++;let ze=ot(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,we,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(H){Je?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,oe[ze].width,oe[ze].height,Ce,Me,oe[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,we,oe[ze].width,oe[ze].height,0,Ce,Me,oe[ze].data);for(let Ct=0;Ct<mt.length;Ct++){let Ei=mt[Ct].image[ze].image;Je?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ct+1,0,0,Ei.width,Ei.height,Ce,Me,Ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ct+1,we,Ei.width,Ei.height,0,Ce,Me,Ei.data)}}else{Je?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ce,Me,oe[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,we,Ce,Me,oe[ze]);for(let Ct=0;Ct<mt.length;Ct++){let $t=mt[Ct];Je?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ct+1,0,0,Ce,Me,$t.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Ct+1,we,Ce,Me,$t.image[ze])}}}M(P)&&P.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ee.__version=de.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function ve(z,P,Z,xe,de,Ee){let De=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),ae=x(Z.internalFormat,De,re,Z.normalized,Z.colorSpace),Re=n.get(P),H=n.get(Z);if(H.__renderTarget=P,!Re.__hasExternalTextures){let oe=Math.max(1,P.width>>Ee),ne=Math.max(1,P.height>>Ee);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Ee,ae,oe,ne,P.depth,0,De,re,null):t.texImage2D(de,Ee,ae,oe,ne,0,De,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Ie(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,de,H.__webglTexture,0,Lt(P)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,de,H.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(z,P,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,z),P.depthBuffer){let xe=P.depthTexture,de=xe&&xe.isDepthTexture?xe.type:null,Ee=d(P.stencilBuffer,de),De=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(P),Ee,P.width,P.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(P),Ee,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,z)}else{let xe=P.textures;for(let de=0;de<xe.length;de++){let Ee=xe[de],De=r.convert(Ee.format,Ee.colorSpace),re=r.convert(Ee.type),ae=x(Ee.internalFormat,De,re,Ee.normalized,Ee.colorSpace);Ie(P)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(P),ae,P.width,P.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(P),ae,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ae,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(z,P,Z){let xe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(P.depthTexture);de.__renderTarget=P;let Ee=xe?P.depthTexture.image[0]:P.depthTexture.image;(!de.__webglTexture||Ee.width!==P.width||Ee.height!==P.height)&&(Ee.width=P.width,Ee.height=P.height,P.depthTexture.needsUpdate=!0),xe?Q(P.depthTexture,0):ee(P.depthTexture,0);let De=de.__webglTexture,re=Lt(P),ae=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Re=P.depthTexture.format===bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===mi)Ie(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ae,De,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ae,De,0);else if(P.depthTexture.format===bi)Ie(P)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ae,De,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ae,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(z){let P=n.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){let xe=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),xe){let de=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,xe.removeEventListener("dispose",de)};xe.addEventListener("dispose",de),P.__depthDisposeCallback=de}P.__boundDepthTexture=xe}if(z.depthTexture&&!P.__autoAllocateDepthBuffer)if(Z)for(let xe=0;xe<6;xe++)Fe(P.__webglFramebuffer[xe],z,xe);else z.texture.mipmaps.length>0?Fe(P.__webglFramebuffer[0],z,0):Fe(P.__webglFramebuffer,z,0);else if(Z){P.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[xe]),P.__webglDepthbuffer[xe]===void 0)P.__webglDepthbuffer[xe]=i.createRenderbuffer(),Ze(P.__webglDepthbuffer[xe],z,!1);else{let de=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=P.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Ee)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Ze(P.__webglDepthbuffer,z,!1);else{let de=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(z,P,Z){let xe=n.get(z);P!==void 0&&ve(xe.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&st(z)}function bt(z){let P=z.texture,Z=n.get(z),xe=n.get(P);z.addEventListener("dispose",R),w(z);let de=z.textures,Ee=z.isWebGLCubeRenderTarget===!0,De=de.length>1;if(De||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=P.version,a.memory.textures++),Ee){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(P.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let ae=0;ae<P.mipmaps.length;ae++)Z.__webglFramebuffer[re][ae]=i.createFramebuffer()}else Z.__webglFramebuffer[re]=i.createFramebuffer()}else{if(P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<P.mipmaps.length;re++)Z.__webglFramebuffer[re]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(De)for(let re=0,ae=de.length;re<ae;re++){let Re=n.get(de[re]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&Ie(z)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<de.length;re++){let ae=de[re];Z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);let Re=r.convert(ae.format,ae.colorSpace),H=r.convert(ae.type),oe=x(ae.internalFormat,Re,H,ae.normalized,ae.colorSpace,z.isXRRenderTarget===!0),ne=Lt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,oe,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(Z.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Le(i.TEXTURE_CUBE_MAP,P);for(let re=0;re<6;re++)if(P.mipmaps.length>0)for(let ae=0;ae<P.mipmaps.length;ae++)ve(Z.__webglFramebuffer[re][ae],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else ve(Z.__webglFramebuffer[re],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);M(P)?y(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(De){for(let re=0,ae=de.length;re<ae;re++){let Re=de[re],H=n.get(Re),oe=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(oe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,H.__webglTexture),Le(oe,Re),ve(Z.__webglFramebuffer,z,Re,i.COLOR_ATTACHMENT0+re,oe,0),M(Re)&&y(oe)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(re=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,xe.__webglTexture),Le(re,P),P.mipmaps.length>0)for(let ae=0;ae<P.mipmaps.length;ae++)ve(Z.__webglFramebuffer[ae],z,P,i.COLOR_ATTACHMENT0,re,ae);else ve(Z.__webglFramebuffer,z,P,i.COLOR_ATTACHMENT0,re,0);M(P)?y(re):P.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&st(z)}function W(z){let P=z.textures;for(let Z=0,xe=P.length;Z<xe;Z++){let de=P[Z];if(M(de)&&de.mipmapsAutoUpdate===!0){let Ee=b(z),De=n.get(de).__webglTexture;t.bindTexture(Ee,De),y(Ee),t.unbindTexture()}}}let Bt=[];function pt(z){if(z.samples>0){if(Ie(z)===!1){let P=z.textures,Z=z.width,xe=z.height,de=i.COLOR_BUFFER_BIT,Ee=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(z),re=P.length>1;if(re)for(let Re=0;Re<P.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<P.length;Re++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let H=n.get(P[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,Z,xe,0,0,Z,xe,de,i.NEAREST),l===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+Re),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Bt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Re=0;Re<P.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);let H=n.get(P[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let P=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Lt(z){return Math.min(s.maxSamples,z.samples)}function Ie(z){let P=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Vt(z){let P=a.render.frame;h.get(z)!==P&&(h.set(z,P),z.update())}function tt(z,P){let Z=z.colorSpace,xe=z.format,de=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==ir&&Z!==Mi&&(Tt.getTransfer(Z)===Rt?(xe!==On||de!==wn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Z)),P}function ot(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=G,this.getTextureUnits=q,this.setTextureUnits=ue,this.setTexture2D=ee,this.setTexture2DArray=pe,this.setTexture3D=se,this.setTextureCube=Q,this.rebindTextures=ht,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ie,this.dispose=F}function K1(i,e){function t(n,s=Mi){let r,a=Tt.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===oc)return i.ALPHA;if(n===lc)return i.RGB;if(n===On)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===bi)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===po)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Fr||n===zr||n===Br||n===Or)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===_o||n===vo||n===yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Mo||n===So||n===To||n===Eo||n===kr||n===wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===Mo)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Fo||n===zo||n===Bo||n===Oo||n===ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Go||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===qo||n===Hr||n===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ti({vertexShader:$1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bn(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,f=null,u=null,g=null,S=typeof XRWebGLBinding<"u",p=new Nc,_={},T=t.getContextAttributes(),M=null,y=null,b=[],x=[],d=new Te,v=null,w=null,E=new xn;E.viewport=new Pt;let A=new xn;A.viewport=new Pt;let R=[E,A],L=new so,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ee=b[j];return ee===void 0&&(ee=new Cs,b[j]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(j){let ee=b[j];return ee===void 0&&(ee=new Cs,b[j]=ee),ee.getGripSpace()},this.getHand=function(j){let ee=b[j];return ee===void 0&&(ee=new Cs,b[j]=ee),ee.getHandSpace()};function U(j){let ee=x.indexOf(j.inputSource);if(ee===-1)return;let pe=b[ee];pe!==void 0&&(pe.update(j.inputSource,j.frame,c||a),pe.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let j=0;j<b.length;j++){let ee=x[j];ee!==null&&(x[j]=null,b[j].disconnect(ee))}C=null,F=null,p.reset();for(let j in _)delete _[j];if(e.setRenderTarget(M),u=null,f=null,m=null,s=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(d.width,d.height,!1),w!==null){let j=w.camera;j.fov=w.fov,j.zoom=w.zoom,j.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),T.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(d),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,se=null,Q=null;T.depth&&(Q=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=T.stencil?bi:mi,se=T.stencil?rs:Xn);let he={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(he),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ln(f.textureWidth,f.textureHeight,{format:On,type:wn,depthTexture:new _i(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Ln(u.framebufferWidth,u.framebufferHeight,{format:On,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(j){for(let ee=0;ee<j.removed.length;ee++){let pe=j.removed[ee],se=x.indexOf(pe);se>=0&&(x[se]=null,b[se].disconnect(pe))}for(let ee=0;ee<j.added.length;ee++){let pe=j.added[ee],se=x.indexOf(pe);if(se===-1){for(let he=0;he<b.length;he++)if(he>=x.length){x.push(pe),se=he;break}else if(x[he]===null){x[he]=pe,se=he;break}if(se===-1)break}let Q=b[se];Q&&Q.connect(pe)}}function B(j,ee){ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ee=j.near,pe=j.far;p.texture!==null&&(p.depthNear>0&&(ee=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),L.near=A.near=E.near=ee,L.far=A.far=E.far=pe,(C!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,F=L.far),L.layers.mask=j.layers.mask|6,E.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let se=j.parent,Q=L.cameras;B(L,se);for(let he=0;he<Q.length;he++)B(Q[he],se);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&j.isPerspectiveCamera&&(w={camera:j,fov:j.fov,zoom:j.zoom}),G(j,L,se)};function G(j,ee,pe){pe===null?j.matrix.copy(ee.matrixWorld):(j.matrix.copy(pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Da*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(j){return _[j]};let q=null;function ue(j,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let pe=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let se=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,se=!0);for(let ce=0;ce<pe.length;ce++){let Le=pe[ce],Ae=null;if(u!==null)Ae=u.getViewport(Le);else{let fe=m.getViewSubImage(f,Le);Ae=fe.viewport,ce===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let K=R[ce];K===void 0&&(K=new xn,K.layers.enable(ce),K.viewport=new Pt,R[ce]=K),K.matrix.fromArray(Le.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Le.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),ce===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),se===!0&&L.cameras.push(K)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let ce=m.getDepthInformation(pe[0]);ce&&ce.isValid&&ce.texture&&p.init(ce,s.renderState)}if(Q&&Q.includes("camera-access")&&S){e.state.unbindTexture(),m=n.getBinding();for(let ce=0;ce<pe.length;ce++){let Le=pe[ce].camera;if(Le){let Ae=_[Le];Ae||(Ae=new mr,_[Le]=Ae);let K=m.getCameraImage(Le);Ae.sourceTexture=K}}}}for(let pe=0;pe<b.length;pe++){let se=x[pe],Q=b[pe];se!==null&&Q!==void 0&&Q.update(se,ee,c||a)}q&&q(j,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let me=new Wh;me.setAnimationLoop(ue),this.setAnimationLoop=function(j){q=j},this.dispose=function(){}}},eg=new ct,ed=new ut;ed.set(-1,0,0,0,1,0,0,0,1);function tg(i,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,xc(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,T,M,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),m(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),f(p,_),_.isMeshPhysicalMaterial&&u(p,_,y)):_.isMeshMatcapMaterial?(r(p,_),g(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),S(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,T,M):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Mn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Mn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let T=e.get(_),M=T.envMap,y=T.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ed),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,T,M){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*T,p.scale.value=M*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function m(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function f(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function u(p,_,T){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Mn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,_){_.matcap&&(p.matcap.value=_.matcap)}function S(p,_){let T=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ng(i,e,t,n){let s={},r={};function a(T,M){let y=M.program;n.uniformBlockBinding(T,y,s[T.id])}function o(T,M){let y=s[T.id];y===void 0&&(g(T),y=l(T),s[T.id]=y,T.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(T,b);let x=e.render.frame;r[T.id]!==x&&(c(T),r[T.id]=x)}function l(T){let M=i.createBuffer(),y=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(T){let M=s[T.id],y=T.uniforms,b=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,d=y.length;x<d;x++){let v=y[x];if(Array.isArray(v))for(let w=0,E=v.length;w<E;w++)h(v[w],x,w,b);else h(v,x,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,M,y,b){if(f(T,M,y,b)===!0){let x=T.__offset,d=T.value;if(Array.isArray(d)){let v=0;for(let w=0;w<d.length;w++){let E=d[w],A=S(E,!0);m(E,T.__data,v),v+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,T.__data)}}function m(T,M,y){typeof T=="number"||typeof T=="boolean"?M[y]=T:T.isMatrix3?(M[y]=T.elements[0],M[y+1]=T.elements[1],M[y+2]=T.elements[2],M[y+3]=0,M[y+4]=T.elements[3],M[y+5]=T.elements[4],M[y+6]=T.elements[5],M[y+7]=0,M[y+8]=T.elements[6],M[y+9]=T.elements[7],M[y+10]=T.elements[8],M[y+11]=0):ArrayBuffer.isView(T)?M.set(T.subarray(0,M.length-y),y):T.toArray(M,y)}function f(T,M,y,b){let x=T.value,d=M+"_"+y;if(Array.isArray(x)){b[d]===void 0&&(b[d]=[]);let v=b[d],w=!1;for(let E=0;E<x.length;E++)u(x[E],v,E)===!0&&(w=!0);return w}return u(x,b,d)}function u(T,M,y){if(M[y]===void 0)return typeof T=="number"||typeof T=="boolean"?M[y]=T:ArrayBuffer.isView(T)?M[y]=T.slice():M[y]=T.clone(),!0;{let b=M[y];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return M[y]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(b.equals(T)===!1)return b.copy(T),!0}}return!1}function g(T){let M=T.uniforms,y=0,b=16;for(let d=0,v=M.length;d<v;d++){let w=Array.isArray(M[d])?M[d]:[M[d]];for(let E=0,A=w.length;E<A;E++){let R=w[E],L=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(M[d])||Array.isArray(R.value),F=y;for(let N=0,O=L.length;N<O;N++){let B=L[N],G=S(B,C),q=y%b,ue=q%G.boundary,me=q+ue;y+=ue,me!==0&&b-me<G.storage&&(y+=b-me),N===0&&(F=y),y+=G.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((y-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let x=y%b;return x>0&&(y+=b-x),T.__size=y,T.__cache={},this}function S(T,M){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=16,y.storage=48):T.isMatrix4?(y.boundary=16,y.storage=64):T.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(y.boundary=16,y.storage=T.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",T),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(T){let M=T.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function _(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:_}}var ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function sg(){return si===null&&(si=new ur(ig,16,16,ki,jn),si.name="DFG_LUT",si.minFilter=_n,si.magFilter=_n,si.wrapS=Jn,si.wrapT=Jn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var Jo=class{constructor(e={}){let{canvas:t=uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=u,p=new Set([go,mo,po]),_=new Set([wn,Xn,ks,rs,ho,fo]),T=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,d=[],v=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,R=null,L=null,C=null,F=null;this._outputColorSpace=gn;let U=0,N=0,O=null,B=-1,G=null,q=new Pt,ue=new Pt,me=null,j=new at(0),ee=0,pe=t.width,se=t.height,Q=1,he=null,be=null,ce=new Pt(0,0,pe,se),Le=new Pt(0,0,pe,se),Ae=!1,K=new Ni,fe=new za,ge=!1,_e=!1,ve=new ct,Ze=new X,Fe=new Pt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function bt(){return O===null?Q:1}let W=n;function Bt(D,V){return t.getContext(D,V)}let pt,Lt,Ie,Vt,tt,ot,z,P,Z,xe,de,Ee,De,re,ae,Re,H,oe,ne,Ce,Me,we,Je;try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ao}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),W===null){let V="webgl2";if(W=Bt(V,D),W===null)throw Bt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(D){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),rt("WebGLRenderer: "+D.message),D}function xt(){pt=new mm(W),pt.init(),Me=new K1(W,pt),Lt=new sm(W,pt,e,Me),Ie=new Z1(W,pt),Lt.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),L=W.createFramebuffer(),C=W.createFramebuffer(),F=W.createFramebuffer(),Vt=new _m(W),tt=new U1,ot=new J1(W,pt,Ie,tt,Lt,Me,Vt),z=new pm(E),P=new yf(W),we=new nm(W,P),Z=new gm(W,P,Vt,we),xe=new ym(W,Z,P,we,Vt),oe=new vm(W,Lt,ot),ae=new rm(tt),de=new N1(E,z,pt,Lt,we,ae),Ee=new tg(E,tt),De=new z1,re=new V1(pt),H=new tm(E,z,Ie,xe,g,l),Re=new Y1(E,xe,Lt),Je=new ng(W,Vt,Lt,Ie),ne=new im(W,pt,Vt),Ce=new xm(W,pt,Vt),Vt.programs=de.programs,E.capabilities=Lt,E.extensions=pt,E.properties=tt,E.renderLists=De,E.shadowMap=Re,E.state=Ie,E.info=Vt}S!==wn&&(w=new Mm(S,t.width,t.height,o,s,r));let ye=new Uc(E,W);this.xr=ye,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let D=pt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=pt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(D){D!==void 0&&(Q=D,this.setSize(pe,se,!1))},this.getSize=function(D){return D.set(pe,se)},this.setSize=function(D,V,$=!0){if(ye.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=D,se=V,t.width=Math.floor(D*Q),t.height=Math.floor(V*Q),$===!0&&(t.style.width=D+"px",t.style.height=V+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,D,V)},this.getDrawingBufferSize=function(D){return D.set(pe*Q,se*Q).floor()},this.setDrawingBufferSize=function(D,V,$){pe=D,se=V,Q=$,t.width=Math.floor(D*$),t.height=Math.floor(V*$),this.setViewport(0,0,D,V)},this.setEffects=function(D){if(S===wn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let V=0;V<D.length;V++)if(D[V].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(q)},this.getViewport=function(D){return D.copy(ce)},this.setViewport=function(D,V,$,Y){D.isVector4?ce.set(D.x,D.y,D.z,D.w):ce.set(D,V,$,Y),Ie.viewport(q.copy(ce).multiplyScalar(bt()).round())},this.getScissor=function(D){return D.copy(Le)},this.setScissor=function(D,V,$,Y){D.isVector4?Le.set(D.x,D.y,D.z,D.w):Le.set(D,V,$,Y),Ie.scissor(ue.copy(Le).multiplyScalar(bt()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(D){Ie.setScissorTest(Ae=D)},this.setOpaqueSort=function(D){he=D},this.setTransparentSort=function(D){be=D},this.getClearColor=function(D){return D.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(D=!0,V=!0,$=!0){let Y=0;if(D){let J=!1;if(O!==null){let Ne=O.texture.format;J=p.has(Ne)}if(J){let Ne=O.texture.type,Ve=_.has(Ne),Pe=H.getClearColor(),Oe=H.getClearAlpha(),Ye=Pe.r,dt=Pe.g,Mt=Pe.b;Ve?(T[0]=Ye,T[1]=dt,T[2]=Mt,T[3]=Oe,W.clearBufferuiv(W.COLOR,0,T)):(M[0]=Ye,M[1]=dt,M[2]=Mt,M[3]=Oe,W.clearBufferiv(W.COLOR,0,M))}else Y|=W.COLOR_BUFFER_BIT}V&&(Y|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&W.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),R=D},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),H.dispose(),De.dispose(),re.dispose(),ot.dispose(),tt.dispose(),z.dispose(),xe.dispose(),Z.dispose(),we.dispose(),Je.dispose(),de.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",kc),ye.removeEventListener("sessionend",Hc),Gi.stop()};function Qe(D){D.preventDefault(),pc("WebGLRenderer: Context Lost."),A=!0}function mt(){pc("WebGLRenderer: Context Restored."),A=!1;let D=Vt.autoReset,V=Re.enabled,$=Re.autoUpdate,Y=Re.needsUpdate,J=Re.type;xt(),Vt.autoReset=D,Re.enabled=V,Re.autoUpdate=$,Re.needsUpdate=Y,Re.type=J}function ze(D){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ct(D){let V=D.target;V.removeEventListener("dispose",Ct),$t(V)}function $t(D){Ei(D),tt.remove(D)}function Ei(D){let V=tt.get(D).programs;V!==void 0&&(V.forEach(function($){de.releaseProgram($)}),D.isShaderMaterial&&de.releaseShaderCache(D))}this.renderBufferDirect=function(D,V,$,Y,J,Ne){V===null&&(V=st);let Ve=J.isMesh&&J.matrixWorld.determinantAffine()<0,Pe=rd(D,V,$,Y,J);Ie.setMaterial(Y,Ve);let Oe=$.index,Ye=1;if(Y.wireframe===!0){if(Oe=Z.getWireframeAttribute($),Oe===void 0)return;Ye=2}let dt=$.drawRange,Mt=$.attributes.position,We=dt.start*Ye,St=(dt.start+dt.count)*Ye;Ne!==null&&(We=Math.max(We,Ne.start*Ye),St=Math.min(St,(Ne.start+Ne.count)*Ye)),Oe!==null?(We=Math.max(We,0),St=Math.min(St,Oe.count)):Mt!=null&&(We=Math.max(We,0),St=Math.min(St,Mt.count));let qt=St-We;if(qt<0||qt===1/0)return;we.setup(J,Y,Pe,$,Oe);let Nt,It=ne;if(Oe!==null&&(Nt=P.get(Oe),It=Ce,It.setIndex(Nt)),J.isMesh)Y.wireframe===!0?(Ie.setLineWidth(Y.wireframeLinewidth*bt()),It.setMode(W.LINES)):It.setMode(W.TRIANGLES);else if(J.isLine){let on=Y.linewidth;on===void 0&&(on=1),Ie.setLineWidth(on*bt()),J.isLineSegments?It.setMode(W.LINES):J.isLineLoop?It.setMode(W.LINE_LOOP):It.setMode(W.LINE_STRIP)}else J.isPoints?It.setMode(W.POINTS):J.isSprite&&It.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))It.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let on=J._multiDrawStarts,qe=J._multiDrawCounts,mn=J._multiDrawCount,At=Oe?P.get(Oe).bytesPerElement:1,Vi=tt.get(Y).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)Vi.setValue(W,"_gl_DrawID",ln),It.render(on[ln]/At,qe[ln])}else if(J.isInstancedMesh)It.renderInstances(We,qt,J.count);else if($.isInstancedBufferGeometry){let on=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,qe=Math.min($.instanceCount,on);It.renderInstances(We,qt,qe)}else It.render(We,qt)};function Oc(D,V,$,Y){R!==null&&D.isNodeMaterial&&R.setObject(Y,D),ge===!0&&ae.setState(D,$,!1),D.transparent===!0&&D.side===ni&&D.forceSinglePass===!1?(D.side=Mn,D.needsUpdate=!0,js(D,V,Y),D.side=Oi,D.needsUpdate=!0,js(D,V,Y),D.side=ni):js(D,V,Y)}this.compile=function(D,V,$=null){$===null&&($=D),R!==null&&R.renderStart(D,V,$),x=re.get($),x.init(V),v.push(x),$.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),D!==$&&D.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights(),R!==null&&R.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,ge=ae.init(this.clippingPlanes,_e),ge===!0&&ae.setGlobalState(this.clippingPlanes,V),R!==null&&Re.render(x.state.shadowsArray,$,V);let Y=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ne=J.material;if(Ne)if(Array.isArray(Ne))for(let Ve=0;Ve<Ne.length;Ve++){let Pe=Ne[Ve];Oc(Pe,$,V,J),Y.add(Pe)}else Oc(Ne,$,V,J),Y.add(Ne)}),x=v.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(D,V,$=null){let Y=this.compile(D,V,$);return new Promise(J=>{function Ne(){if(Y.forEach(function(Ve){let Oe=tt.get(Ve).currentProgram;(Oe===void 0||Oe.isReady())&&Y.delete(Ve)}),Y.size===0){J(D);return}setTimeout(Ne,10)}pt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let nl=null;function id(D){nl&&nl(D)}function kc(){Gi.stop()}function Hc(){Gi.start()}let Gi=new Wh;Gi.setAnimationLoop(id),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(D){nl=D,ye.setAnimationLoop(D),D===null?Gi.stop():Gi.start()},ye.addEventListener("sessionstart",kc),ye.addEventListener("sessionend",Hc),this.render=function(D,V){if(V!==void 0&&V.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(D,V);let $=ye.enabled===!0&&ye.isPresenting===!0,Y=w!==null&&(O===null||$)&&w.begin(E,O);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(V),V=ye.getCamera()),D.isScene===!0&&D.onBeforeRender(E,D,V,O),x=re.get(D,v.length),x.init(V),x.state.textureUnits=ot.getTextureUnits(),v.push(x),ve.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?fe.setFromArrayCamera(V):K.setFromProjectionMatrix(ve,Fn,V.reversedDepth),_e=this.localClippingEnabled,ge=ae.init(this.clippingPlanes,_e),b=De.get(D,d.length),b.init(),d.push(b),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Ve=E.xr.getDepthSensingMesh();Ve!==null&&il(Ve,V,-1/0,E.sortObjects)}il(D,V,0,E.sortObjects),b.finish(),R!==null&&R.updateLights(x.state.lightsArray),E.sortObjects===!0&&b.sort(he,be),ht=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ht&&H.addToRenderList(b,D),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ae.beginShadows();let J=x.state.shadowsArray;if(Re.render(J,D,V),ge===!0&&ae.endShadows(),(Y&&w.hasRenderPass())===!1){let Ve=b.opaque,Pe=b.transmissive;if(x.setupLights(),V.isArrayCamera){let Oe=V.cameras;if(Pe.length>0)for(let Ye=0,dt=Oe.length;Ye<dt;Ye++){let Mt=Oe[Ye];Vc(Ve,Pe,D,Mt)}ht&&H.render(D);for(let Ye=0,dt=Oe.length;Ye<dt;Ye++){let Mt=Oe[Ye];Gc(b,D,Mt,Mt.viewport)}}else Pe.length>0&&Vc(Ve,Pe,D,V),ht&&H.render(D),Gc(b,D,V)}O!==null&&N===0&&(ot.updateMultisampleRenderTarget(O),ot.updateRenderTargetMipmap(O)),Y&&w.end(E),D.isScene===!0&&D.onAfterRender(E,D,V),we.resetDefaultState(),B=-1,G=null,v.pop(),v.length>0?(x=v[v.length-1],ot.setTextureUnits(x.state.textureUnits),ge===!0&&ae.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,d.pop(),d.length>0?b=d[d.length-1]:b=null,R!==null&&R.renderEnd()};function il(D,V,$,Y){if(D.visible===!1)return;if(D.layers.test(V.layers)){if(D.isGroup)$=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(V);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){let Ve=V.isArrayCamera?fe:K;if(!D.frustumCulled||D.intersectsFrustum(Ve)){Y&&Fe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ve);let Pe=xe.update(D),Oe=D.material;Oe.visible&&b.push(D,Pe,Oe,$,Fe.z,null,V)}}else if(D.isMesh||D.isLine||D.isPoints){let Ve=V.isArrayCamera?fe:K;if(!D.frustumCulled||D.intersectsFrustum(Ve)){let Pe=xe.update(D),Oe=D.material;if(Y&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Fe.copy(D.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Fe.copy(Pe.boundingSphere.center)),Fe.applyMatrix4(D.matrixWorld).applyMatrix4(ve)),Array.isArray(Oe)){let Ye=Pe.groups;for(let dt=0,Mt=Ye.length;dt<Mt;dt++){let We=Ye[dt],St=Oe[We.materialIndex];St&&St.visible&&b.push(D,Pe,St,$,Fe.z,We,V)}}else Oe.visible&&b.push(D,Pe,Oe,$,Fe.z,null,V)}}}let Ne=D.children;for(let Ve=0,Pe=Ne.length;Ve<Pe;Ve++)il(Ne[Ve],V,$,Y)}function Gc(D,V,$,Y){let{opaque:J,transmissive:Ne,transparent:Ve}=D;x.setupLightsView($),ge===!0&&ae.setGlobalState(E.clippingPlanes,$),Y&&Ie.viewport(q.copy(Y)),J.length>0&&Kr(J,V,$),Ne.length>0&&Kr(Ne,V,$),Ve.length>0&&Kr(Ve,V,$),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Vc(D,V,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[Y.id]===void 0){let We=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[Y.id]=new Ln(1,1,{generateMipmaps:!0,type:We?jn:wn,minFilter:yi,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Ne=x.state.transmissionRenderTarget[Y.id],Ve=Y.viewport||q;Ne.setSize(Ve.z*E.transmissionResolutionScale,Ve.w*E.transmissionResolutionScale);let Pe=E.getRenderTarget(),Oe=E.getActiveCubeFace(),Ye=E.getActiveMipmapLevel();E.setRenderTarget(Ne),E.getClearColor(j),ee=E.getClearAlpha(),ee<1&&E.setClearColor(16777215,.5),E.clear(),ht&&H.render($);let dt=E.toneMapping;E.toneMapping=ii;let Mt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),x.setupLightsView(Y),ge===!0&&ae.setGlobalState(E.clippingPlanes,Y),Kr(D,$,Y),ot.updateMultisampleRenderTarget(Ne),ot.updateRenderTargetMipmap(Ne),pt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let St=0,qt=V.length;St<qt;St++){let Nt=V[St],{object:It,geometry:on,material:qe,group:mn}=Nt;if(qe.side===ni&&It.layers.test(Y.layers)){let At=qe.side;qe.side=Mn,qe.needsUpdate=!0,Wc(It,$,Y,on,qe,mn),qe.side=At,qe.needsUpdate=!0,We=!0}}We===!0&&(ot.updateMultisampleRenderTarget(Ne),ot.updateRenderTargetMipmap(Ne))}E.setRenderTarget(Pe,Oe,Ye),E.setClearColor(j,ee),Mt!==void 0&&(Y.viewport=Mt),E.toneMapping=dt}function Kr(D,V,$){let Y=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Ne=D.length;J<Ne;J++){let Ve=D[J],{object:Pe,geometry:Oe,group:Ye}=Ve,dt=Ve.material;dt.allowOverride===!0&&Y!==null&&(dt=Y),Pe.layers.test($.layers)&&Wc(Pe,V,$,Oe,dt,Ye)}}function Wc(D,V,$,Y,J,Ne){R!==null&&J.isNodeMaterial&&R.setObject(D,J),D.onBeforeRender(E,V,$,Y,J,Ne),D.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(E,V,$,Y,D,Ne),J.transparent===!0&&J.side===ni&&J.forceSinglePass===!1?(J.side=Mn,J.needsUpdate=!0,E.renderBufferDirect($,V,Y,J,D,Ne),J.side=Oi,J.needsUpdate=!0,E.renderBufferDirect($,V,Y,J,D,Ne),J.side=ni):E.renderBufferDirect($,V,Y,J,D,Ne),D.onAfterRender(E,V,$,Y,J,Ne)}function qc(D){let V=0;for(let $ of D)$.texture!==null&&V++;return V}function js(D,V,$){V.isScene!==!0&&(V=st);let Y=tt.get(D),J=x.state.lights,Ne=x.state.shadowsArray,Ve=J.state.version,Pe=de.getParameters(D,J.state,Ne,V,$,x.state.lightProbeGridArray),Oe=de.getProgramCacheKey(Pe),Ye=Y.programs;Y.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let dt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Y.envMap=z.get(D.envMap||Y.environment,dt),Y.envMapRotation=Y.environment!==null&&D.envMap===null?V.environmentRotation:D.envMapRotation,Ye===void 0&&(D.addEventListener("dispose",Ct),Ye=new Map,Y.programs=Ye,Y.programVariants=new Map);let Mt=Ye.get(Oe);if(Mt!==void 0){if(Y.currentProgram===Mt&&Y.lightsStateVersion===Ve)return jc(D,Pe),Mt}else Pe.uniforms=de.getUniforms(D),R!==null&&D.isNodeMaterial&&R.build(D,$,Pe),D.onBeforeCompile(Pe,E),Mt=de.acquireProgram(Pe,Oe),Ye.set(Oe,Mt),Y.uniforms=Pe.uniforms;let We=Y.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(We.clippingPlanes=ae.uniform),jc(D,Pe),Y.needsLights=od(D),Y.lightsStateVersion=Ve,Y.needsLights&&(We.ambientLightColor.value=J.state.ambient,We.lightProbe.value=J.state.probe,We.sunLights.value=J.state.sun,We.sunLightShadows.value=J.state.sunShadow,We.directionalLights.value=J.state.directional,We.directionalLightShadows.value=J.state.directionalShadow,We.spotLights.value=J.state.spot,We.spotLightShadows.value=J.state.spotShadow,We.rectAreaLights.value=J.state.rectArea,We.ltc_1.value=J.state.rectAreaLTC1,We.ltc_2.value=J.state.rectAreaLTC2,We.pointLights.value=J.state.point,We.pointLightShadows.value=J.state.pointShadow,We.hemisphereLights.value=J.state.hemi,We.sunShadowMatrix.value=J.state.sunShadowMatrix,We.sunShadowCascade.value=J.state.sunShadowCascade,We.directionalShadowMatrix.value=J.state.directionalShadowMatrix,We.spotLightMatrix.value=J.state.spotLightMatrix,We.spotLightMap.value=J.state.spotLightMap,We.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=qc(x.state.lightProbeGridArray),Y.currentProgram=Mt,Y.uniformsList=null,Mt}function sd(D,V,$,Y,J){let Ne=tt.get(D),Ve=Ne.currentProgram.id+","+Y+","+J,Pe=Ne.programVariants.get(Ve);return Pe===void 0?(Pe=js(D,V,$),Ne.programVariants.set(Ve,Pe)):(Ne.currentProgram=Pe,Ne.uniformsList=null,Ne.outputColorSpace=Y,Ne.toneMapping=J),Pe}function Xc(D){if(D.uniformsList===null){let V=D.currentProgram.getUniforms();D.uniformsList=Hs.seqWithValue(V.seq,D.uniforms)}return D.uniformsList}function jc(D,V){let $=tt.get(D);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function rd(D,V,$,Y,J){V.isScene!==!0&&(V=st),ot.resetTextureUnits();let Ne=V.fog,Ve=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Pe=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Tt.workingColorSpace,Oe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ye=z.get(Y.envMap||Ve,Oe),dt=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Mt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),We=!!$.morphAttributes.position,St=!!$.morphAttributes.normal,qt=!!$.morphAttributes.color,Nt=ii;Y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Nt=E.toneMapping);let It=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,on=It!==void 0?It.length:0,qe=tt.get(Y),mn=x.state.lights;if(ge===!0&&(_e===!0||D!==G)){let kt=D===G&&Y.id===B;ae.setState(Y,D,kt)}let At=!1,Vi=!1;Y.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==mn.state.version||J.isBatchedMesh&&qe.batching===!1||!J.isBatchedMesh&&qe.batching===!0||J.isBatchedMesh&&qe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&qe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&qe.instancing===!1||!J.isInstancedMesh&&qe.instancing===!0||J.isSkinnedMesh&&qe.skinning===!1||!J.isSkinnedMesh&&qe.skinning===!0||J.isInstancedMesh&&qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qe.instancingMorph===!1&&J.morphTexture!==null||qe.envMap!==Ye||Y.fog===!0&&qe.fog!==Ne||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ae.numPlanes||qe.numIntersection!==ae.numIntersection)||qe.vertexAlphas!==dt||qe.vertexTangents!==Mt||qe.morphTargets!==We||qe.morphNormals!==St||qe.morphColors!==qt||qe.morphTargetsCount!==on||qe.numLightProbeGrids!==qc(x.state.lightProbeGridArray)?At=!0:(qe.outputColorSpace!==Pe||qe.toneMapping!==Nt)&&(Vi=!0):(At=!0,qe.__version=Y.version);let ln=qe.currentProgram;(At===!0||Vi===!0)&&(ln=Vi===!0?sd(Y,V,J,Pe,Nt):js(Y,V,J),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,ln,qe));let $r=!1,wi=!1,Wi=!1,Et=ln.getUniforms(),sn=qe.uniforms;if(Ie.useProgram(ln.program)&&($r=!0,wi=!0,Wi=!0),Y.id!==B&&(B=Y.id,wi=!0),$r||G!==D){Ie.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Et.setValue(W,"projectionMatrix",D.projectionMatrix),Et.setValue(W,"viewMatrix",D.matrixWorldInverse);let Qt=Et.map.cameraPosition;Qt!==void 0&&Qt.setValue(W,Ze.setFromMatrixPosition(D.matrixWorld)),Lt.logarithmicDepthBuffer&&Et.setValue(W,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Et.setValue(W,"isOrthographic",D.isOrthographicCamera===!0),G!==D&&(G=D,wi=!0,Wi=!0)}if(qe.needsLights&&(mn.state.sunShadowMap.length>0&&Et.setValue(W,"sunShadowMap",mn.state.sunShadowMap,ot),mn.state.directionalShadowMap.length>0&&Et.setValue(W,"directionalShadowMap",mn.state.directionalShadowMap,ot),mn.state.spotShadowMap.length>0&&Et.setValue(W,"spotShadowMap",mn.state.spotShadowMap,ot),mn.state.pointShadowMap.length>0&&Et.setValue(W,"pointShadowMap",mn.state.pointShadowMap,ot)),J.isSkinnedMesh){Et.setOptional(W,J,"bindMatrix"),Et.setOptional(W,J,"bindMatrixInverse");let kt=J.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Et.setValue(W,"boneTexture",kt.boneTexture,ot))}J.isBatchedMesh&&(Et.setOptional(W,J,"batchingTexture"),Et.setValue(W,"batchingTexture",J._matricesTexture,ot),Et.setOptional(W,J,"batchingIdTexture"),Et.setValue(W,"batchingIdTexture",J._indirectTexture,ot),Et.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&Et.setValue(W,"batchingColorTexture",J._colorsTexture,ot));let Hn=$.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&oe.update(J,$,ln),(wi||qe.receiveShadow!==J.receiveShadow)&&(qe.receiveShadow=J.receiveShadow,Et.setValue(W,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(sn.envMapIntensity.value=V.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=sg()),wi){if(Et.setValue(W,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&ad(sn,Wi),Ne&&Y.fog===!0&&Ee.refreshFogUniforms(sn,Ne),Ee.refreshMaterialUniforms(sn,Y,Q,se,x.state.transmissionRenderTarget[D.id]),qe.needsLights&&qe.numLightProbeGrids>0){let kt=y,Qt=0;for(let li of x.state.lightProbeGridArray)li.texture!==null&&(kt.textures[Qt]=li.texture,kt.min[Qt]=li.boundingBox.min,kt.max[Qt]=li.boundingBox.max,kt.resolution[Qt]=li.resolution,Qt++);for(let li in kt)kt[li].length=Qt;sn.probesSH.value=kt.textures,sn.probesMin.value=kt.min,sn.probesMax.value=kt.max,sn.probesResolution.value=kt.resolution}Hs.upload(W,Xc(qe),sn,ot)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Hs.upload(W,Xc(qe),sn,ot),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Et.setValue(W,"center",J.center),Et.setValue(W,"modelViewMatrix",J.modelViewMatrix),Et.setValue(W,"normalMatrix",J.normalMatrix),Et.setValue(W,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let kt=Y.uniformsGroups;for(let Qt=0,li=kt.length;Qt<li;Qt++){let Zc=kt[Qt];Je.update(Zc,ln),Je.bind(Zc,ln)}}return ln}function ad(D,V){D.ambientLightColor.needsUpdate=V,D.lightProbe.needsUpdate=V,D.sunLights.needsUpdate=V,D.sunLightShadows.needsUpdate=V,D.directionalLights.needsUpdate=V,D.directionalLightShadows.needsUpdate=V,D.pointLights.needsUpdate=V,D.pointLightShadows.needsUpdate=V,D.spotLights.needsUpdate=V,D.spotLightShadows.needsUpdate=V,D.rectAreaLights.needsUpdate=V,D.hemisphereLights.needsUpdate=V}function od(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(D,V,$){let Y=tt.get(D);Y.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),tt.get(D.texture).__webglTexture=V,tt.get(D.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,V){let $=tt.get(D);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(D,V=0,$=0){O=D,U=V,N=$;let Y=null,J=!1,Ne=!1;if(D){let Pe=tt.get(D);if(Pe.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(W.FRAMEBUFFER,Pe.__webglFramebuffer),q.copy(D.viewport),ue.copy(D.scissor),me=D.scissorTest,Ie.viewport(q),Ie.scissor(ue),Ie.setScissorTest(me),B=-1;return}else if(Pe.__webglFramebuffer===void 0)ot.setupRenderTarget(D);else if(Pe.__hasExternalTextures)ot.rebindTextures(D,tt.get(D.texture).__webglTexture,tt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let dt=D.depthTexture;if(Pe.__boundDepthTexture!==dt){if(dt!==null&&tt.has(dt)&&(D.width!==dt.image.width||D.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(D)}}let Oe=D.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ne=!0);let Ye=tt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?Y=Ye[V][$]:Y=Ye[V],J=!0):D.samples>0&&ot.useMultisampledRTT(D)===!1?Y=tt.get(D).__webglMultisampledFramebuffer:Array.isArray(Ye)?Y=Ye[$]:Y=Ye,q.copy(D.viewport),ue.copy(D.scissor),me=D.scissorTest}else q.copy(ce).multiplyScalar(Q).floor(),ue.copy(Le).multiplyScalar(Q).floor(),me=Ae;if($!==0&&(Y=L),Ie.bindFramebuffer(W.FRAMEBUFFER,Y)&&Ie.drawBuffers(D,Y),Ie.viewport(q),Ie.scissor(ue),Ie.setScissorTest(me),J){let Pe=tt.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,$)}else if(Ne){let Pe=V;for(let Oe=0;Oe<D.textures.length;Oe++){let Ye=tt.get(D.textures[Oe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Oe,Ye.__webglTexture,$,Pe)}}else if(D!==null&&$!==0){let Pe=tt.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Pe.__webglTexture,$)}B=-1};function Yc(D){let V=tt.get(D);return(V.__readFormat!==D.format||V.__readType!==D.type)&&(V.__readFormat=D.format,V.__readType=D.type,V.__formatReadable=Lt.textureFormatReadable(D.format),V.__typeReadable=Lt.textureTypeReadable(D.type)),V}this.readRenderTargetPixels=function(D,V,$,Y,J,Ne,Ve,Pe=0){if(!(D&&D.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=tt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(Oe=Oe[Ve],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Ie.bindFramebuffer(W.FRAMEBUFFER,Oe);try{let Ye=D.textures[Pe],dt=Ye.format,Mt=Ye.type;D.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pe);let We=Yc(Ye);if(We.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=D.width-Y&&$>=0&&$<=D.height-J&&W.readPixels(V,$,Y,J,Me.convert(dt),Me.convert(Mt),Ne)}finally{let Ye=O!==null?tt.get(O).__webglFramebuffer:null;Ie.bindFramebuffer(W.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(D,V,$,Y,J,Ne,Ve,Pe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=tt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(Oe=Oe[Ve],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(V>=0&&V<=D.width-Y&&$>=0&&$<=D.height-J){Ie.bindFramebuffer(W.FRAMEBUFFER,Oe);let Ye=D.textures[Pe],dt=Ye.format,Mt=Ye.type;D.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pe);let We=Yc(Ye);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,St),W.bufferData(W.PIXEL_PACK_BUFFER,Ne.byteLength,W.STREAM_READ),W.readPixels(V,$,Y,J,Me.convert(dt),Me.convert(Mt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let qt=O!==null?tt.get(O).__webglFramebuffer:null;Ie.bindFramebuffer(W.FRAMEBUFFER,qt);let Nt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await dh(W,Nt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,St),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ne),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(St),W.deleteSync(Nt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,V=null,$=0){let Y=Math.pow(2,-$),J=Math.floor(D.image.width*Y),Ne=Math.floor(D.image.height*Y),Ve=V!==null?V.x:0,Pe=V!==null?V.y:0;ot.setTexture2D(D,0),W.copyTexSubImage2D(W.TEXTURE_2D,$,0,0,Ve,Pe,J,Ne),Ie.unbindTexture()},this.copyTextureToTexture=function(D,V,$=null,Y=null,J=0,Ne=0){let Ve,Pe,Oe,Ye,dt,Mt,We,St,qt,Nt=D.isCompressedTexture?D.mipmaps[Ne]:D.image;if($!==null)Ve=$.max.x-$.min.x,Pe=$.max.y-$.min.y,Oe=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,dt=$.min.y,Mt=$.isBox3?$.min.z:0;else{let Et=Math.pow(2,-J);Ve=Math.floor(Nt.width*Et),Pe=Math.floor(Nt.height*Et),D.isDataArrayTexture?Oe=Nt.depth:D.isData3DTexture?Oe=Math.floor(Nt.depth*Et):Oe=1,Ye=0,dt=0,Mt=0}Y!==null?(We=Y.x,St=Y.y,qt=Y.z):(We=0,St=0,qt=0);let It=Me.convert(V.format),on=Me.convert(V.type),qe;V.isData3DTexture?(ot.setTexture3D(V,0),qe=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ot.setTexture2DArray(V,0),qe=W.TEXTURE_2D_ARRAY):(ot.setTexture2D(V,0),qe=W.TEXTURE_2D),Ie.activeTexture(W.TEXTURE0),Ie.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),Ie.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ie.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);let mn=Ie.getParameter(W.UNPACK_ROW_LENGTH),At=Ie.getParameter(W.UNPACK_IMAGE_HEIGHT),Vi=Ie.getParameter(W.UNPACK_SKIP_PIXELS),ln=Ie.getParameter(W.UNPACK_SKIP_ROWS),$r=Ie.getParameter(W.UNPACK_SKIP_IMAGES);Ie.pixelStorei(W.UNPACK_ROW_LENGTH,Nt.width),Ie.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Nt.height),Ie.pixelStorei(W.UNPACK_SKIP_PIXELS,Ye),Ie.pixelStorei(W.UNPACK_SKIP_ROWS,dt),Ie.pixelStorei(W.UNPACK_SKIP_IMAGES,Mt);let wi=D.isDataArrayTexture||D.isData3DTexture,Wi=V.isDataArrayTexture||V.isData3DTexture;if(D.isDepthTexture){let Et=tt.get(D),sn=tt.get(V),Hn=tt.get(Et.__renderTarget),kt=tt.get(sn.__renderTarget);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,Hn.__webglFramebuffer),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Qt=0;Qt<Oe;Qt++)wi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,tt.get(D).__webglTexture,J,Mt+Qt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,tt.get(V).__webglTexture,Ne,qt+Qt)),W.blitFramebuffer(Ye,dt,Ye+Ve,dt+Pe,We,St,We+Ve,St+Pe,W.DEPTH_BUFFER_BIT,W.NEAREST);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||tt.has(D)){let Et=tt.get(D),sn=tt.get(V);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,C),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let Hn=0;Hn<Oe;Hn++)wi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Et.__webglTexture,J,Mt+Hn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,J),Wi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,sn.__webglTexture,Ne,qt+Hn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,sn.__webglTexture,Ne),J!==0?W.blitFramebuffer(Ye,dt,Ye+Ve,dt+Pe,We,St,We+Ve,St+Pe,W.COLOR_BUFFER_BIT,W.NEAREST):Wi?W.copyTexSubImage3D(qe,Ne,We,St,qt+Hn,Ye,dt,Ve,Pe):W.copyTexSubImage2D(qe,Ne,We,St,Ye,dt,Ve,Pe);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Wi?D.isDataTexture||D.isData3DTexture?W.texSubImage3D(qe,Ne,We,St,qt,Ve,Pe,Oe,It,on,Nt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(qe,Ne,We,St,qt,Ve,Pe,Oe,It,Nt.data):W.texSubImage3D(qe,Ne,We,St,qt,Ve,Pe,Oe,It,on,Nt):D.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ne,We,St,Ve,Pe,It,on,Nt.data):D.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ne,We,St,Nt.width,Nt.height,It,Nt.data):W.texSubImage2D(W.TEXTURE_2D,Ne,We,St,Ve,Pe,It,on,Nt);Ie.pixelStorei(W.UNPACK_ROW_LENGTH,mn),Ie.pixelStorei(W.UNPACK_IMAGE_HEIGHT,At),Ie.pixelStorei(W.UNPACK_SKIP_PIXELS,Vi),Ie.pixelStorei(W.UNPACK_SKIP_ROWS,ln),Ie.pixelStorei(W.UNPACK_SKIP_IMAGES,$r),Ne===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(qe),Ie.unbindTexture()},this.initRenderTarget=function(D){tt.get(D).__webglFramebuffer===void 0&&ot.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ot.setTextureCube(D,0):D.isData3DTexture?ot.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ot.setTexture2DArray(D,0):ot.setTexture2D(D,0),Ie.unbindTexture()},this.resetState=function(){U=0,N=0,O=null,Ie.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var k=(i=0,e=0,t=0)=>new X(i,e,t),an=()=>new zn,Ke=Math.PI/180,Ot=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ue=(i,e,t)=>{let n=Ot((t-i)/(e-i));return n*n*(3-2*n)},Hi=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},Wt=(i,e,t)=>an().setFromEuler(new yn(i*Ke,e*Ke,t*Ke,"YXZ")),dn=(i,e)=>{let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=n.clone().cross(t);return an().setFromRotationMatrix(new ct().makeBasis(t,s,n))},ai=(i,e)=>i.clone().multiply(e.clone().invert()),Yn=window.CORPS,Nn=Yn.os,An=Yn.n,el=Hi(Yn.tri,Uint16Array),Fc=["quadriceps","ischios","fessiers","mollets","abdos","obliques","lombaires","dorsaux","trap\xE8zes","pectoraux","\xE9paules","triceps","biceps","avant-bras","fl\xE9chisseurs","adducteurs"],bv={adducteurs:"Adducteurs",quadriceps:"Quadriceps",ischios:"Ischio-jambiers",fessiers:"Fessiers",mollets:"Mollets",abdos:"Abdominaux",obliques:"Obliques",lombaires:"Bas du dos",dorsaux:"Grands dorsaux",trap\u00E8zes:"Trap\xE8zes",pectoraux:"Pectoraux",\u00E9paules:"\xC9paules",triceps:"Triceps",biceps:"Biceps","avant-bras":"Avant-bras",fl\u00E9chisseurs:"Fl\xE9chisseurs de hanche"};function ag(i,e,t,n,s,r){let a=U=>k(...n[U]),o=Fc.map(()=>new Float32Array(An)),l=U=>Fc.indexOf(U),c=k(),h=k(),m=k(),f=k(),u=a("upperleg01.L"),g=a("lowerleg01.L"),S=a("foot.L"),p=a("upperarm01.L"),_=a("lowerarm01.L"),T=a("wrist.L"),M=a("spine01"),y=a("spine02"),b=a("spine04"),x=a("spine05"),d=a("neck01"),v=(U,N)=>{f.copy(N).sub(U);let O=f.length();f.divideScalar(O);let B=m.copy(c).sub(U).dot(f)/O;m.addScaledVector(f,-B*O);let G=m.length();return m.divideScalar(G||1),[B,G]},w=_.clone().sub(p).normalize(),E=T.clone().sub(_).normalize(),A=w.clone().cross(E).normalize(),R=A.clone().cross(w).normalize().multiplyScalar(-1),L=(U,N,O,B)=>Ue(N-B,N+B,U)*(1-Ue(O-B,O+B,U));for(let U=0;U<An;U++){c.set(Math.abs(i[3*U]),i[3*U+1],i[3*U+2]),h.set(i[3*U]<0?-e[3*U]:e[3*U],e[3*U+1],e[3*U+2]);let N=(O,B)=>{o[l(O)][U]=Math.max(o[l(O)][U],B)};if(r[U]>.4){let[O,B]=v(u,g),G=m.z,q=m.x;N("quadriceps",L(O,.1+.12*Ue(.2,-.7,q),.93-.05*Math.abs(q),.04)*Ue(-.12,.18,G+.28*q)),N("adducteurs",L(O,.06,.68,.06)*Ue(.25,.7,-q)),N("ischios",L(O,.2,.95,.04)*Ue(-.1,.2,-G-.1-.12*Math.abs(q))),[O,B]=v(g,S),N("mollets",L(O,.05,.56-.1*Math.abs(m.x),.05)*Ue(-.05,.25,-m.z))}if(s[U]<.5){let O=c.y,B=c.x,G=c.z,q=Ue(.05,.3,-h.z),ue=Ue(.05,.35,h.z);{let he=(B-.085)/.105,be=(O-(u.y+.005))/.115;N("fessiers",Ue(1.12,.82,Math.hypot(he,be))*Ue(-.02,.25,-h.z+.35*Math.max(0,h.x))*(G<u.z?1:0)*Ue(.007,.02,B));let ce=g.y-u.y;N("fl\xE9chisseurs",ue*L(O,u.y-.1,u.y+.09,.02)*L(B,.045,.15,.02))}let me=y.y+.03;N("abdos",ue*L(O,u.y+.03,me+.04,.02)*Ue(.085,.07,B)),N("obliques",L(O,u.y+.08,me+.03,.03)*Ue(.082,.1,B)*Ue(-.55,-.3,h.z)),N("lombaires",q*L(O,u.y+.1,y.y+.05,.03)*Ue(.062,.048,B));let j=Ot((O-b.y)/(M.y+.02-b.y)),ee=.03+.17*j;N("dorsaux",L(O,b.y-.02,M.y+0,.03)*Ue(.03,.045,B-.02*j)*Ue(ee+.035,ee+.01,B)*Ue(-.25,.05,-h.z+.25*h.x));let pe=Ot((O-y.y-.05)/(p.y-y.y-.05)),se=.012+.14*pe*pe;N("trap\xE8zes",Ue(-.1,.15,-h.z+.55*h.y)*(O<p.y+.01?Ue(y.y,y.y+.05,O)*Ue(se+.02,se,B):Ue(d.y+.05,d.y+.02,O)*Ue(p.x+0,p.x-.03,B))*(G<M.z+.05?1:0));let Q=M.y+.035;N("pectoraux",Ue(-.1,.25,h.z)*Ue(1.08,.86,Math.hypot((B-.095)/.1,(O-Q)/(.088-.02*Ue(.05,.17,B))))*(G>M.z+.03?1:0)*Ue(.004,.014,B))}if(s[U]>.03||c.x>p.x-.05){let[O,B]=v(p,_),G=m.dot(R);if(B<.13&&c.y>M.y-.3){let q=h.x*.7+h.y*.6;N("\xE9paules",L(O,-.32,.46-.12*Math.abs(G),.05)*Ue(0,.3,q)*Ue(p.x-.045,p.x-.02,c.x)*(c.y>p.y-.05?1:Ue(.45,.8,s[U]))),s[U]>.35&&(N("triceps",L(O,.3,.93,.05)*Ue(0,.3,G)),N("biceps",L(O,.34,.9,.05)*Ue(.1,.4,-G)))}s[U]>.6&&([O,B]=v(_,T),N("avant-bras",L(O,.04,.7,.06)*(B<.09?1:0)))}}let C=new Float32Array(An),F=new Float32Array(An);for(let U of o)for(let N=0;N<10;N++){C.fill(0),F.fill(0);for(let O=0;O<el.length;O+=3)for(let B=0;B<3;B++){let G=el[O+B],q=el[O+(B+1)%3];C[G]+=U[q],F[G]++,C[q]+=U[G],F[q]++}for(let O=0;O<An;O++)U[O]=.35*U[O]+.65*C[O]/(F[O]||1)}return o}function og(i){let e=[],t=[],n=[],s=[],r=[],l=[],c=(m,f,u)=>{let g=0;for(;g<m.length-2&&u>m[g+1];)g++;let S=Ue(m[g],m[g+1],u);return f[g]+(f[g+1]-f[g])*S};for(let m of"LR"){let f=i["foot."+m],u=i["toe1-1."+m],g=m==="L"?1:-1,S=(u.z-f.z)/.155,p=f.z-.075*S,_=.292*S,T=f.x*.55+u.x*.45+.012*g,M=e.length/3,y=Nn.indexOf("foot."+m),b=Nn.indexOf("toe1-1."+m);for(let x=0;x<=44;x++){let d=x/44,v=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(2*d-1),3.2))),w=c([0,.25,.5,.72,1],[.033,.034,.037,.047,.036],d)*S*Math.max(v,.02),E=c([0,.05,.16,.3,.5,.75,1],[.092,.104,.106,.108,.082,.056,.043],d)*S*Math.max(.06,d<.5?Math.pow(v,.18):Math.pow(v,.55)),A=c([0,.4,.75,1],[0,.002,.004,-.01],d)*g,R=.012*Ue(.78,1,d)*S;for(let L=0;L<36;L++){let C=L/36*2*Math.PI,F=Math.cos(C),U=Math.sin(C),N=U>0?2.1:5,O=Math.sign(F)*Math.pow(Math.abs(F),2/N)*w*(U>0?1-.12*U:1.05),B=.026*S,G=U>0?B+Math.pow(U,2/2.1)*(E-B):B-Math.pow(-U,2/5)*(B-.001);e.push(T+A+O,Math.max(.001,G)+R*1,p+d*_),l.push(G<B*1.02?1:0),t.push(1,1,1);let q=Ue(-.03,.03,p+d*_-u.z);n.push(y,b,0,0),s.push(1-q,q,0,0)}}for(let x=0;x<44;x++)for(let d=0;d<36;d++){let v=M+x*36+d,w=M+x*36+(d+1)%36;r.push(v,w,v+36,w,w+36,v+36)}}let h=new nn;return h.setAttribute("position",new wt(e,3)),h.setAttribute("color",new wt(t,3)),h.setAttribute("skinIndex",new Ki(n,4)),h.setAttribute("skinWeight",new wt(s,4)),h.setIndex(r),h.computeVertexNormals(),h.userData.part=l,h}var td={carnet:{nom:"Carnet",fond:["#1d1f29","#1d1f29","#1d1f29"],texte:"#eeeef2",legende:"#14151ccc",peau:"#f1f1f4",haut:"#585c76",tissu:"#454960",shoe:"#ffffff",semelle:"#a2a4b2",cheveu:"#4a4d63",chaud:"#6f82ff",tiede:"#a3aeee",objet:"#5a5e72",filet:"#a2a4b2",objet2:"#8b8ea0",metal:"#a2a4b2",sol:"#000000",ombre:.42,env:.8},clair:{nom:"Clair",fond:["#ffffff","#eef0f3","#dadde4"],texte:"#15181f",legende:"#ffffffd9",peau:"#e2c4ae",haut:"#fcfcfc",tissu:"#cfd5e0",shoe:"#fdfdfd",semelle:"#8e97a8",cheveu:"#453f42",chaud:"#ff5b35",objet:"#59616f",filet:"#59616f",objet2:"#d5d9e0",metal:"#b9bec8",sol:"#5b6478",ombre:.3,env:1},bleu:{nom:"Bleu",fond:["#5f86f7","#3a62e6","#2446c0"],texte:"#ffffff",legende:"#0f2478cc",peau:"#eccfbd",haut:"#ffffff",tissu:"#b9c7f3",shoe:"#ffffff",semelle:"#c3cffa",cheveu:"#1c2c74",chaud:"#ffc400",objet:"#16266b",filet:"#dbe4ff",objet2:"#dbe4ff",metal:"#c6d1f5",sol:"#0b1f73",ombre:.34,env:.95},nuit:{nom:"Nuit",fond:["#3a3f4b","#22252d","#14161b"],texte:"#f5f5f7",legende:"#0b0c10b8",peau:"#d9b8a2",haut:"#e9eaed",tissu:"#7c8494",shoe:"#f1f2f4",semelle:"#8b92a0",cheveu:"#191b21",chaud:"#ffcf26",objet:"#6b7384",filet:"#c4c9d4",objet2:"#aab0bd",metal:"#a9afbb",sol:"#000000",ombre:.55,env:.72}},jt=td.clair,Xs=class{constructor(e){let t=Yn[e];this.h={};for(let u of Nn)this.h[u]=k(...t.h[u]);this.tail=t.t;let n=Hi(t.p,Int16Array),s=new Float32Array(An*3);for(let u=0;u<s.length;u++)s[u]=n[u]/1e4;let r=new nn;r.setAttribute("position",new Ft(s,3)),r.setIndex(new Ft(el,1)),r.computeVertexNormals();let a=Hi(Yn.si,Uint8Array),o=Hi(Yn.sw,Uint8Array);r.setAttribute("skinIndex",new Ft(a,4)),r.setAttribute("skinWeight",new Ft(o,4,!0)),r.setAttribute("zone",new Ft(Hi(t.z,Uint8Array),4,!0)),r.setAttribute("cou",new Ft(Hi(t.c,Uint8Array),1,!0));let l=new Float32Array(An),c=new Float32Array(An);for(let u=0;u<An;u++)for(let g=0;g<4;g++){let S=Nn[a[4*u+g]],p=o[4*u+g]/255;/arm|wrist|finger/.test(S)&&(l[u]+=p),/leg|foot|toe/.test(S)&&(c[u]+=p)}this.champs=ag(s,r.attributes.normal.array,t,t.h,l,c),this.heat=new Ft(new Float32Array(An*2),2),r.setAttribute("heat",this.heat),this.u={};for(let u of["peau","haut","tissu","cheveu","chaud","tiede"])this.u[u]={value:new at(jt[u]||"#fff")};let h=new Rr({roughness:.78,sheen:.25,sheenRoughness:.7,sheenColor:new at("#ffffff")});h.onBeforeCompile=u=>{Object.assign(u.uniforms,this.u),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 zone;attribute vec2 heat;varying vec4 vZ;varying vec2 vH;attribute float cou;varying float vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vZ=zone;vH=heat;vC=cou;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vZ;varying vec2 vH;varying float vC;uniform vec3 peau,haut,tissu,cheveu,chaud,tiede;float bord(float x){float w=max(fwidth(x),.003);return smoothstep(.5-w,.5+w,x);}`).replace("#include <color_fragment>",`if(vZ.z>.93)discard;
        float bas=bord(vZ.x),hau=bord(vZ.y),che=bord(vZ.w),cr=clamp((vC-.5)*2.,-1.,1.);
        vec3 c=mix(mix(peau,tissu,bas),haut,hau);
        // muscles : d\xE9grad\xE9 doux, plus l\xE9ger pour ceux qui aident
        float h1=smoothstep(.10,.85,vH.x)*(1.-che),h2=smoothstep(.12,.9,vH.y)*(1.-che);c=mix(c,tiede,h2*.72);c=mix(c,chaud,h1*.95);
        c*=mix(vec3(1.),vec3(.74,.70,.72),clamp(cr*1.5,0.,1.)*(1.-.75*max(bas,hau)));
        // ourlets
        float o1=smoothstep(.5,.515,vZ.x)*(1.-smoothstep(.56,.575,vZ.x))*(1.-hau),o2=smoothstep(.5,.515,vZ.y)*(1.-smoothstep(.56,.575,vZ.y));c*=1.-.13*max(o1,o2);
        diffuseColor.rgb=mix(c,cheveu,che);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.5);totalEmissiveRadiance+=vec3(1.)*fr*.10;`)},this.bones=Nn.map(()=>{let u=new Ls;return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u});let m=Nn.map(u=>new ct().makeTranslation(-this.h[u].x,-this.h[u].y,-this.h[u].z));this.mesh=new Qi(r,h),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.bind(new hr(this.bones,m),new ct);let f=this.shoes=new Qi(og(this.h),new Ui({vertexColors:!0,roughness:.6,envMapIntensity:.6}));f.frustumCulled=!1,f.castShadow=f.receiveShadow=!0,f.bind(this.mesh.skeleton,new ct),this.mesh.add(f);{let[u,g]=t.tn,S=Hi(t.tp,Int16Array),p=u*g,_=new Float32Array((p+2)*3),T=new Uint8Array((p+2)*4),M=Hi(t.tc,Uint8Array),y=[];for(let v=0;v<p*3;v++)_[v]=S[v]/1e4;for(let v=0;v<p;v++)T[4*v+3]=M[v];for(let[v,w]of[[p,0],[p+1,g-1]]){for(let E=0;E<u;E++)for(let A=0;A<3;A++)_[3*v+A]+=_[3*(w*u+E)+A]/u;T[4*v+3]=w?0:255}for(let v=0;v<u;v++){let w=(v+1)%u;y.push(p,v,w,p+1,(g-1)*u+w,(g-1)*u+v);for(let E=0;E<g-1;E++){let A=E*u+v,R=E*u+w;y.push(A,A+u,R,R,A+u,R+u)}}let b=new nn;b.setAttribute("position",new Ft(_,3)),b.setAttribute("zone",new Ft(T,4,!0)),b.setIndex(y),b.computeVertexNormals();let x=[b];if(e==="f"){let v=new Qn(.041,28,20);v.scale(1,.94,.9),v.translate(0,1.628,this.h.head.z-.108);let w=v.attributes.position.count,E=new Uint8Array(w*4);for(let A=0;A<w;A++)E[4*A+3]=255;v.setAttribute("zone",new Ft(E,4,!0)),x.push(v)}let d=Nn.indexOf("head");for(let v of x){let w=v.attributes.position.count,E=new Uint16Array(w*4),A=new Float32Array(w*4);for(let L=0;L<w;L++)E[4*L]=d,A[4*L]=1;v.setAttribute("skinIndex",new Ft(E,4)),v.setAttribute("skinWeight",new Ft(A,4)),v.setAttribute("heat",new Ft(new Float32Array(w*2),2)),v.setAttribute("cou",new Ft(new Float32Array(w).fill(.5),1));let R=new Qi(v,h);R.frustumCulled=!1,R.castShadow=R.receiveShadow=!0,R.bind(this.mesh.skeleton,new ct),this.mesh.add(R)}}this.couleurs(),this.repos()}couleurs(){for(let s in this.u)jt[s]?this.u[s].value.set(jt[s]):this.u[s].value.set(jt.chaud).lerp(new at("#fff"),.25);let e=this.shoes.geometry.attributes.color,t=this.shoes.geometry.userData.part,n=["shoe","semelle"].map(s=>new at(jt[s]));for(let s=0;s<t.length;s++){let r=n[t[s]];e.setXYZ(s,r.r,r.g,r.b)}e.needsUpdate=!0}muscles(e,t){let n=this.heat.array;n.fill(0);let s=(r,a)=>r.forEach(o=>{let l=this.champs[Fc.indexOf(o)];for(let c=0;c<An;c++)n[2*c+a]=Math.max(n[2*c+a],l[c])});s(e,0),s(t,1),this.heat.needsUpdate=!0}repos(){let e=this.h,t=this.r={};for(let n of"LR"){let s=f=>e[f+"."+n],r=t[n]={};r.ua=s("lowerarm01").clone().sub(s("upperarm01")),r.fa=s("wrist").clone().sub(s("lowerarm01")),r.n=r.ua.clone().cross(r.fa).normalize(),r.qu=dn(r.ua,r.n),r.qf=dn(r.fa,r.n);let a=s("finger2-1"),o=s("finger5-1"),l=s("finger3-1"),c=s("wrist");r.a=a.clone().sub(o).normalize(),r.fd=l.clone().sub(c).normalize();let h=r.fd.clone().cross(r.a).normalize();s("finger1-3").clone().sub(l).dot(h)<0&&h.negate(),r.pn=h,r.ax=r.a.clone().addScaledVector(r.fd,-r.a.dot(r.fd)).normalize(),r.qh=dn(r.fd,r.a),r.grip=l.clone().add(o).multiplyScalar(.5).lerp(c,.12).sub(c).addScaledVector(h,.03),r.palm=l.clone().add(o).multiplyScalar(.5).lerp(c,.35).sub(c).addScaledVector(h,.022),r.sg=n==="L"?1:-1,r.th=s("lowerleg01").clone().sub(s("upperleg01")),r.sh=s("foot").clone().sub(s("lowerleg01"));let m=k(0,0,1);r.kn=m.clone().cross(r.th).normalize(),r.qt=dn(r.th,r.kn),r.qs=dn(r.sh,r.kn),r.ball=k(s("toe1-1").x*.55+s("foot").x*.45,0,s("toe1-1").z-.005).sub(s("foot"))}t.hip=e["upperleg01.L"].clone().add(e["upperleg01.R"]).multiplyScalar(.5),t.root=e.root.clone().sub(t.hip)}sommets(){let e=this.mesh.geometry.attributes,t=this.mesh.skeleton,n=t.bones.map((c,h)=>c.matrixWorld.clone().multiply(t.boneInverses[h])),s=new Float32Array(An*3),r=k(),a=k(),o=[],l=[];for(let c=0;c<An;c++){a.set(0,0,0);let h=0,m=0;for(let f=0;f<4;f++){let u=e.skinWeight.array[4*c+f]/255;if(!u)continue;let g=e.skinIndex.array[4*c+f];a.addScaledVector(r.fromArray(e.position.array,3*c).applyMatrix4(n[g]),u),/arm|wrist|finger/.test(Nn[g])&&(h+=u),/foot|toe/.test(Nn[g])&&(m+=u)}a.toArray(s,3*c),o[c]=h>.3,l[c]=m>.2}return{n:An,p:s,bras:o,pied:l}}put(e,t,n){let s=Nn.indexOf(e);this.bones[s].matrixWorld.compose(n,t,lg),this.q[e]=t,this.p[e]=n}child(e,t,n){let s=this.h[e].clone().sub(this.h[t]).applyQuaternion(this.q[t]).add(this.p[t]);return this.put(e,n||this.q[t],s),s}pose(e){this.q={},this.p={};let t=this.h,n={},s=Wt(e.pr[0],e.pr[1],e.pr[2]),r=k(...e.p),a=this.r.root.clone().applyQuaternion(s).add(r);this.put("root",s,a);let o="root",l=s,c=["spine05","spine04","spine03","spine02","spine01"],h=[.16,.2,.22,.22,.2];c.forEach((u,g)=>{l=l.clone().multiply(Wt(e.sp[0]*h[g],e.sp[1]*h[g],e.sp[2]*h[g])),this.child(u,o,l),o=u});let m=l;this.chest=m;let f=m.clone().multiply(Wt(e.hd[0],e.hd[1],e.hd[2]));this.child("neck01","spine01",m.clone().slerp(f,.5)),this.child("head","neck01",f);for(let u of"LR")this.leg(u,e["f"+u],e["k"+u],s,n),this.arm(u,e["h"+u],e["e"+u],e["t"+u],e["w"+u],e["c"+u],e["g"+u],m,n);return n}leg(e,t,n,s,r){let a=this.r[e],o=this.h,l=A=>A+"."+e,c=Wt(0,t[4],0),h=Wt(t[3],t[4],t[5]),m=k(t[0],t[1],t[2]),f=a.ball.clone(),u=m.clone().sub(f.applyQuaternion(h)),g=this.child(l("upperleg01"),"root"),S=a.th.length(),p=a.sh.length(),_=u.clone().sub(g),T=_.length(),M=(S+p)*.9985;T>M&&(r["pied"+e]=+(T-M).toFixed(3),_.multiplyScalar(M/T),u=g.clone().add(_),T=M),_.normalize();let y=Ot((S*S+T*T-p*p)/(2*S*T),-1,1),b=k(...n);b.addScaledVector(_,-b.dot(_)).normalize();let x=g.clone().addScaledVector(_,S*y).addScaledVector(b,S*Math.sqrt(1-y*y)),d=b.clone().cross(_).normalize();this["genou"+e]=180-Math.acos(Ot(x.clone().sub(g).normalize().dot(u.clone().sub(x).normalize()),-1,1))/Ke;let v=ai(dn(x.clone().sub(g),d),a.qt),w=ai(dn(u.clone().sub(x),d),a.qs);this.put(l("upperleg01"),v,g),this.child(l("upperleg02"),l("upperleg01")),this.put(l("lowerleg01"),w,x),this.child(l("lowerleg02"),l("lowerleg01")),this.put(l("foot"),h,u);let E=(1-Ue(0,.07,t[1]))*Math.max(0,t[3]);this.child(l("toe1-1"),l("foot"),h.clone().multiply(Wt(-Math.min(E,62),0,0)))}arm(e,t,n,s,r,a,o,l,c){let h=this.r[e],m=this.h,f=me=>me+"."+e,u=h.sg,g=l.clone().invert(),S=m[f("upperarm01")].clone().sub(m.spine01).applyQuaternion(l).add(this.p.spine01),p=k(...t),_=p.clone().sub(S),T=Ot(_.length()/(h.ua.length()+h.fa.length()));_.normalize().applyQuaternion(g);let M=Ue(-.2,1,_.y)*30*T+o[0],y=Ot(_.z,-.6,1)*16*T+o[1],b=l.clone().multiply(an().setFromAxisAngle(k(0,0,1),u*M*.62*Ke)).multiply(an().setFromAxisAngle(k(0,1,0),-u*y*.8*Ke)),x=l.clone().multiply(an().setFromAxisAngle(k(0,0,1),u*M*Ke)).multiply(an().setFromAxisAngle(k(0,1,0),-u*y*Ke));this.child(f("clavicle"),"spine01",b),this.child(f("shoulder01"),f("clavicle"),x);let d=this.child(f("upperarm01"),f("shoulder01"),x),v=h.ua.length(),w=h.fa.length(),E=k(...n),A=k(...s).normalize(),R=null,L=p.clone(),C,F,U;for(let me=0;me<9;me++){let j=L.clone().sub(d),ee=j.length(),pe=(v+w)*.998,se=L;ee>pe&&(me==8&&ee-pe>.004&&(c["main"+e]=+(ee-pe).toFixed(3)),j.multiplyScalar(pe/ee),se=d.clone().add(j),ee=pe),ee=Math.max(ee,.09),j.normalize();let Q=Ot((v*v+ee*ee-w*w)/(2*v*ee),-1,1),he=E.clone().addScaledVector(j,-E.dot(j)).normalize();U=d.clone().addScaledVector(j,v*Q).addScaledVector(he,v*Math.sqrt(1-Q*Q));let be=he.clone().cross(j).normalize();this["coude"+e]=180-Math.acos(Ot(U.clone().sub(d).normalize().dot(se.clone().sub(U).normalize()),-1,1))/Ke,F=ai(dn(U.clone().sub(d),be),h.qu),C=ai(dn(se.clone().sub(U),be),h.qf);let ce=se.clone().sub(U).normalize();ce.addScaledVector(A,-ce.dot(A)).normalize();let Le=dn(ce,A),Ae=h.pn.clone().applyQuaternion(ai(Le,h.qh)),K=ce.clone().cross(Ae).normalize();if(r[1]>0){let fe=k(r[2],r[3],r[4]).normalize();ce=ce.lerp(fe,Ot(r[1])).normalize()}else ce.applyAxisAngle(K,r[0]*Ke);R=ai(dn(ce,A),h.qh);{let fe=p.clone().sub(h.grip.clone().lerp(h.palm,Ot(r[1])).applyQuaternion(R));L=me?L.clone().lerp(fe,.7):fe}this.wc=se}let N=an().setFromUnitVectors(h.ua.clone().normalize().applyQuaternion(x),U.clone().sub(d).normalize()).multiply(x);this.put(f("upperarm01"),N.clone().slerp(F,.5),d);let O=m[f("upperarm02")].clone().sub(m[f("upperarm01")]).applyQuaternion(F).add(d);this.put(f("upperarm02"),F,O),this.put(f("lowerarm01"),C,U);let B=h.fa.clone().normalize().applyQuaternion(C),G=h.fa.clone().normalize().applyQuaternion(R),q=an().setFromUnitVectors(G,B).multiply(R);this.child(f("lowerarm02"),f("lowerarm01"),C.clone().slerp(q,.55)),this.put(f("wrist"),R,this.wc),this["main"+e]=h.grip.clone().applyQuaternion(R).add(this.wc),this["qm"+e]=R;let ue=h.fd.clone().cross(h.pn).normalize();for(let me=2;me<=5;me++){let j=f("wrist"),ee=R;[72,88,50].forEach((pe,se)=>{ee=ee.clone().multiply(an().setFromAxisAngle(ue,(pe*a+4)*Ke));let Q=f(`finger${me}-${se+1}`);this.child(Q,j,ee),j=Q})}{let me=f("wrist"),j=R,ee=h.fd.clone().multiplyScalar(-1).addScaledVector(h.a,-.25).normalize(),pe=Math.sign(ee.clone().cross(h.a).dot(h.pn))||1;[[34],[34],[46]].forEach(([se],Q)=>{j=j.clone().multiply(an().setFromAxisAngle(ee,pe*se*a*Ke));let he=f(`finger1-${Q+1}`);this.child(he,me,j),me=he})}}},lg=k(1,1,1),Ws={p:3,pr:3,sp:3,hd:3,fL:6,fR:6,kL:3,kR:3,hL:3,hR:3,eL:3,eR:3,tL:3,tR:3,wL:5,wR:5,cL:1,cR:1,gL:2,gR:2,B:6},Qo={p:[0,.98,0],pr:[0,0,0],sp:[0,0,0],hd:[0,0,0],fL:[.12,0,.1,0,8,0],fR:[-.12,0,.1,0,-8,0],kL:[.1,0,1],kR:[-.1,0,1],hL:[.3,.8,.05],hR:[-.3,.8,.05],eL:[.3,0,-1],eR:[-.3,0,-1],tL:[0,0,1],tR:[0,0,1],wL:[0,0,0,0,1],wR:[0,0,0,0,1],cL:[.25],cR:[.25],gL:[0,0],gR:[0,0],B:[0,0,0,0,0,0]},qs={f:i=>[-i[0],i[1],i[2],i[3],-i[4],-i[5]],k:i=>[-i[0],i[1],i[2]],w:i=>[i[0],i[1],-i[2],i[3],i[4]],c:i=>i,g:i=>i};qs.h=qs.e=qs.t=qs.k;function Bc(i,e){let t={...Qo},n=i.map(([l,c])=>{t={...t};for(let h in c)if(Ws[h])for(t[h]=[].concat(c[h]);t[h].length<Ws[h];)t[h].push(Qo[h][t[h].length]??0);else{let m=[].concat(c[h]);for(;m.length<Ws[h+"L"];)m.push(Qo[h+"L"][m.length]??0);let f=qs[h](m);for(let[u,g]of[["L",m],["R",f]])for(t[h+u]=[...g];t[h+u].length<Ws[h+u];)t[h+u].push(Qo[h+u][t[h+u].length]??0)}return{t:l,o:t}}),s=n.length,r=n.map(l=>l.t),a=r[s-1],o={};for(let l in Ws)o[l]=n.map((c,h)=>c.o[l].map((m,f)=>{let u=y=>e?y<0?[n[s-1+y].o[l][f],r[s-1+y]-a]:y>=s?[n[y-s+1].o[l][f],r[y-s+1]+a]:[n[y].o[l][f],r[y]]:y<0||y>=s?null:[n[y].o[l][f],r[y]],g=u(h-1),S=u(h+1);if(!g||!S)return 0;let p=r[h]-g[1],_=S[1]-r[h],T=(m-g[0])/p,M=(S[0]-m)/_;return T*M<=0?0:3*(p+_)/((2*_+p)/T+(_+2*p)/M)}));return{D:a,K:n,at(l){l=e?(l%a+a)%a:Ot(l,0,a);let c=0;for(;c<s-2&&l>=r[c+1];)c++;let h=r[c+1]-r[c],m=(l-r[c])/h,f=m*m,u=f*m,g={};for(let S in Ws)g[S]=n[c].o[S].map((p,_)=>(2*u-3*f+1)*p+(u-2*f+m)*h*o[S][c][_]+(3*f-2*u)*n[c+1].o[S][_]+(u-f)*h*o[S][c+1][_]);return g}}}var Ti=(i,e=.5,t=0)=>new Ui({color:i,roughness:e,metalness:t,envMapIntensity:.7}),ke=(i,e,t=0,n=0,s=0)=>{let r=new bn(i,e);return r.position.set(t,n,s),r.castShadow=r.receiveShadow=!0,r},et=(i,e,t,n="x",s=40)=>{let r=ke(new vi(i,i,e,s),t);return n==="x"&&(r.rotation.z=Math.PI/2),n==="z"&&(r.rotation.x=Math.PI/2),r},oi=(i,e,t=56)=>ke(new wr(i.map(n=>new Te(n[0],n[1])),t),e),lt=Ti("#fff",.38,.55),Se=Ti("#fff",.72),je=Ti("#fff",.6),Sn=Ti("#fff",.7),Si=Ti("#fff",.6),Mv=Ti("#fff",.6),cg=()=>{lt.color.set(jt.metal),Se.color.set(jt.objet),je.color.set(jt.metal),Sn.color.set(jt.objet2),Si.color.set(jt.chaud),nd.color.set(jt.objet2),Gt.color.set(jt.objet)},nd=Ti("#fff",.95),Gt=Ti("#fff",.85),zc,He=(i,e,t=12)=>{let n=ke(new vi(i,i,1,t),e);return n.relie=(s,r)=>{let a=r.clone().sub(s),o=a.length();return n.position.copy(s).addScaledVector(a,.5),n.scale.set(1,o,1),n.quaternion.setFromUnitVectors(k(0,1,0),a.divideScalar(o||1)),n},n},Yt=(i,e,t,n,s=.025)=>{let r=new Ds,a=i/2-s,o=t/2-s,l=Math.min(s,e*.35);r.absarc(a,o,s-l*0,0,Math.PI/2),r.absarc(-a,o,s,Math.PI/2,Math.PI),r.absarc(-a,-o,s,Math.PI,1.5*Math.PI),r.absarc(a,-o,s,1.5*Math.PI,2*Math.PI);let c=new Er(r,{depth:Math.max(.001,e-2*l),bevelThickness:l,bevelSize:l*.8,bevelOffset:-l*.8,bevelSegments:4,curveSegments:8});return c.translate(0,0,-(e-2*l)/2),c.rotateX(-Math.PI/2),ke(c,n)},Dt=(i,e,t,n,s=je,r=.05)=>ke(new $e(r,t-e,r),s,i,(e+t)/2,n),Rn=i=>{let e=new Ge;return e.add(i),e},Xe={halteres(){let i=new Ge,e=[];for(let t of"LR"){let n=new Ge;n.add(et(.014,.16,lt));for(let s of[-1,1]){let r=oi([[0,-.04],[.052,-.04],[.062,-.03],[.062,.03],[.052,.04],[0,.04]],Se,40);r.rotation.z=Math.PI/2,r.position.x=s*.108,n.add(r)}i.add(n),e.push([t,n])}return i.userData.maj=t=>{for(let[n,s]of e)s.position.copy(t["main"+n]),s.quaternion.setFromUnitVectors(k(1,0,0),t.r[n].ax.clone().applyQuaternion(t["qm"+n]))},i},banc(i){let e=new Ge,t=i.y,n=i.w||.28,s=i.l,r=i.z||0,a=Yt(n,.07,s,Gt);if(a.position.set(0,t-.035,r),e.add(a),i.dos){let o=Yt(n,.07,i.dos,Gt),l=i.inc*Ke,c=i.dz??r-s/2;o.rotation.x=l,o.position.set(0,t-.035+Math.sin(l)*i.dos/2+(i.dy||0),c-Math.cos(l)*i.dos/2),e.add(o);let h=He(.02,je);h.relie(k(0,t-.05+Math.sin(l)*i.dos*.6,c-Math.cos(l)*i.dos*.6-.04),k(0,.05,c-Math.cos(l)*i.dos*.6-.02)),e.add(h)}for(let o of i.pieds||[r-s/2+.12,r+s/2-.12])e.add(i.trans?ke(new $e(n*.8,.035,.05),je,0,.018,o):ke(new $e(Math.max(n,.4),.035,.05),je,0,.018,o),Dt(0,.03,t-.07,o));return e},poulie(i){let e=new Ge,t=k(...i.de),n=i.col,s=i.haut||Math.max(2.25,t.y+.1),r=Se.clone();r.transparent=!0,e.userData.mat=r,e.add(Dt(0,0,s,n,r,.08),ke(new $e(.6,.03,.4),Se,0,.015,n));let a=He(.022,r);a.relie(k(0,t.y+.03,n),k(0,t.y+.03,t.z)),e.add(a);let o=et(.045,.025,je);o.position.copy(t).add(k(0,0,0)),e.add(o);let l=He(.004,Se,8);e.add(l);let c=null,h=[];i.prise==="barre"?c=Rn(et(.014,1.15,lt)):i.prise==="courte"&&(c=Rn(et(.014,.5,lt))),c&&e.add(c);for(let f=0;f<2;f++){let u=He(i.prise==="corde"?.011:.007,i.prise==="corde"?Sn:lt);c||(e.add(u),h.push(u))}let m=[];if(i.prise==="v")for(let f=0;f<2;f++){let u=Rn(et(.014,.13,lt));e.add(u),m.push(u)}return e.userData.maj=f=>{let u=f.mainL,g=f.mainR,S=u.clone().add(g).multiplyScalar(.5);if(c)c.position.copy(S),c.quaternion.setFromUnitVectors(k(1,0,0),u.clone().sub(g).normalize()),l.relie(t,S);else{let p=t.clone().sub(S).normalize(),_=S.clone().addScaledVector(p,i.prise==="corde"?Math.sqrt(Math.max(.01,.13-u.distanceTo(g)**2/4)):.13);l.relie(t,_),h[0].relie(u.clone().addScaledVector(p,0),_),h[1].relie(g,_),m.forEach((T,M)=>{let y="LR"[M];T.position.copy(f["main"+y]),T.quaternion.setFromUnitVectors(k(1,0,0),f.r[y].ax.clone().applyQuaternion(f["qm"+y]))})}},e},levier(i){let e=new Ge,t=et(.045,.42,Gt),n=[He(.016,je),He(.016,je)],s=[et(.04,.03,Se),et(.04,.03,Se)];return e.add(t,...n,...s),e.userData.maj=r=>{let a=f=>r.p[f+".L"].clone().add(r.p[f+".R"]).multiplyScalar(.5),o=a("lowerleg01"),l=a("foot"),c=l.clone().sub(o).normalize(),h=k(0,-c.z,c.y).multiplyScalar(-i.sens),m=o.clone().lerp(l,.86).addScaledVector(h,i.e||.095);t.position.copy(m),[1,-1].forEach((f,u)=>{let g=k(f*.235,0,0);s[u].position.copy(o).add(g),n[u].relie(o.clone().add(g),m.clone().add(g))})},e},presse(i){let e=new Ge,t=i.inc*Ke,n=k(0,Math.sin(t),Math.cos(t)),s=new Ge;s.add(Yt(.62,.04,.52,Se));for(let r of[-1,1]){let a=oi([[.03,-.03],[.19,-.03],[.2,-.02],[.2,.02],[.19,.03],[.03,.03]],Se);a.rotation.z=Math.PI/2,a.position.set(r*.42,.12,0),s.add(a);let o=et(.02,.2,lt);o.position.set(r*.38,.12,0),s.add(o)}s.quaternion.setFromUnitVectors(k(0,1,0),n),e.add(s);for(let r of[-1,1]){let a=He(.022,je);a.relie(k(r*.36,i.r0[0],i.r0[1]),k(r*.36,i.r0[0],i.r0[1]).addScaledVector(n,.95)),e.add(a);let o=k(r*.36,i.r0[0],i.r0[1]).addScaledVector(n,.93);e.add(Dt(r*.36,0,o.y,o.z),Dt(r*.36,0,i.r0[0]+.02,i.r0[1]),ke(new $e(.05,.03,o.z-i.r0[1]+.1),je,r*.36,.015,(o.z+i.r0[1])/2));let l=He(.018,Se);l.relie(k(r*.3,0,0),k(r*.36,-.1,0)),s.add(l)}return e.userData.maj=r=>{let a=r.p["toe1-1.L"].clone().add(r.p["toe1-1.R"]).multiplyScalar(.5).add(r.p["foot.L"].clone().add(r.p["foot.R"]).multiplyScalar(.5)).multiplyScalar(.5);a.x=0;let o=a.clone().sub(r.p["foot.L"]).dot(n);s.position.copy(a).addScaledVector(n,.075)},e},plaque(i){let e=new Ge,t=Yt(i.w||.5,.03,.34,Se,.02);return t.position.set(0,i.y,i.z),t.rotation.x=i.inc*Ke,e.add(t,Dt(0,0,i.y,i.z+.04,je)),e},marche(i){let e=Yt(i.w||.6,i.y,i.l,Se,.02);return e.position.set(0,i.y/2,i.z),e},epaulieres(i){let e=new Ge,t=[],n=Se.clone();n.transparent=!0,e.userData.mat=n,e.add(Dt(0,0,1.95,i.z,n,.08),ke(new $e(.6,.03,.4),Se,0,.015,i.z));let s=He(.02,je);e.add(s);for(let r of[1,-1]){let a=Yt(.11,.07,.26,Gt),o=He(.018,je);e.add(a,o),t.push([r,a,o])}return e.userData.maj=r=>{let a=(r.p["upperarm01.L"].y+r.p["upperarm01.R"].y)/2+.115,o=r.p["upperarm01.L"].z;for(let[l,c,h]of t)c.position.set(l*.165,a,o+.01),h.relie(k(l*.165,a+.02,o+.1),k(l*.165,a+.02,i.z-.1));s.relie(k(-.18,a+.02,i.z-.1),k(.18,a+.02,i.z-.1))},e},cale(i){let e=new Ge,t=et(.05,.46,Gt),n=He(.018,je);e.add(t,n);let s=null;return e.userData.maj=r=>{(!s||!i.fixe)&&(s=r.p["lowerleg01.L"].clone().lerp(r.p["upperleg01.L"],i.t??.2).setX(0).add(k(0,i.e??.125,0))),t.position.copy(s),n.relie(k(0,s.y,s.z),k(0,i.b?.[0]??.1,i.b?.[1]??s.z+.25))},e},poignees(i){let e=new Ge;for(let t of[-1,1]){let n=et(.014,.13,lt,"z");n.position.set(t*i.x,i.y,i.z),e.add(n,He(.012,je).relie(k(t*i.x,i.y,i.z+(i.d||.06)),k(t*(i.bx??i.x*.6),i.by??i.y-.08,i.z+(i.d||.06))))}return e},paralleles(i){let e=new Ge;for(let t of[-1,1]){let n=et(.018,.95,lt,"z");n.position.set(t*i.x,i.y,.05),e.add(n);for(let s of[-.36,.46])e.add(Dt(t*i.x,0,i.y,s,Se,.05));e.add(ke(new $e(.07,.03,1.05),Se,t*i.x,.015,.05))}return e},barre(i={}){let e=new Ge,t=i.r||.225;if(i.mousse){let n=et(.045,.4,Gt);e.add(n)}e.add(et(.014,1.32,lt));for(let n of[-1,1]){let s=et(.025,.4,lt);s.position.x=n*.86,e.add(s);let r=et(.036,.03,lt);r.position.x=n*.665,e.add(r);let a=Se.clone(),o=Sn.clone();a.transparent=o.transparent=!0,e.userData["m"+n]=[a,o];for(let[l,c,h,m]of[[.715,t,.062,a],[.775,t,.05,a]]){let f=oi([[.025,-h/2],[.08,-h/2],[.085,-h/2+.012],[c-.035,-h/2+.012],[c-.03,-h/2],[c-.006,-h/2],[c,-h/2+.008],[c,h/2-.008],[c-.006,h/2],[c-.03,h/2],[c-.035,h/2-.012],[.085,h/2-.012],[.08,h/2],[.025,h/2]],m);if(f.rotation.z=Math.PI/2,f.position.x=n*l,e.add(f),l>.75)for(let[u,g]of[[t*.667,.012],[t*.467,.004]]){let S=ke(new ei(u,g/2,8,72),o,n*(l+h/2-.013),0,0);S.rotation.y=Math.PI/2,S.castShadow=!1,e.add(S)}}}return e},fixe(){let i=new Ge,e=et(.015,2.3,lt);e.position.y=2.42,i.add(e);for(let t of[-1,1]){let n=ke(new $e(.06,2.5,.06),Se,t*1.15,1.25,0);i.add(n,ke(new $e(.08,.03,.7),Se,t*1.15,.015,0))}return i},ballon(){let e=new Qn(.105,48,32),t=Ti("#f4f6fc",.55);t.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=normalize(position);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <color_fragment>",`vec3 a=abs(vO);float u;float k;if(a.x>a.y&&a.x>a.z){u=vO.y/a.x;k=0.;}else if(a.y>a.z){u=vO.z/a.y;k=1.;}else{u=vO.x/a.z;k=2.;}
      float e=max(a.x,max(a.y,a.z));float s2=a.x+a.y+a.z-e-min(a.x,min(a.y,a.z));float seam=min(abs(abs(u)-.34),abs(e-s2)*1.2);
      vec3 c1=vec3(.96,.96,.95),c2=vec3(.80,.82,.86);diffuseColor.rgb=abs(u)<.34?c2:c1;diffuseColor.rgb*=.62+.38*smoothstep(.0,.03,seam);`)};let n=new Ge;return n.add(ke(e,t)),n},medball(){let i=new Ge,e=ke(new Qn(.165,48,32),Se);i.add(e);for(let t of[0,Math.PI/2]){let n=ke(new ei(.1655,.003,8,64),Sn);n.rotation.y=t,i.add(n)}return i},filet(){let i=new Ge,e=1.43,t=2.43,n=5,s=0,r=document.createElement("canvas");r.width=r.height=64;let a=r.getContext("2d");a.strokeStyle="#ffffff",a.lineWidth=7,a.strokeRect(0,0,64,64);let o=new fr(r);o.wrapS=o.wrapT=Es,o.repeat.set(n/.1,(t-e)/.1),o.anisotropy=8;let l=ke(new $n(n,t-e),zc=new Ui({color:jt.filet,map:o,transparent:!0,side:2,alphaTest:.05,roughness:.9}),0,(e+t)/2,s);return l.castShadow=!1,i.add(l,ke(new $e(n,.07,.012),Sn,0,t,s),ke(new $e(n,.05,.01),Sn,0,e,s)),i},tapis(i){return ke(new $e(i.w,.012,i.l),nd,i.x||0,.006,i.z||0)},coussin(i){let e=new Ge;return e.add(ke(new $e(.62,.05,.34),Gt,0,.025,i.z)),e},rouleaux(i){let e=new Ge,t=et(.05,.62,Gt);t.position.set(0,i.y,i.z),e.add(t);for(let n of[-1,1])e.add(ke(new $e(.03,i.y,.05),je,n*.33,i.y/2,i.z),ke(new $e(.05,.03,1),je,n*.33,.015,i.z+.38));return e},cible(i){let e=i.y,t=new Ge;t.add(ke(new $e(.09,e+.35,.09),Se,0,(e+.35)/2,i.z+.09));let n=et(.2,.02,Sn,"z");n.position.set(0,e,i.z+.02);let s=et(.11,.024,Si,"z");return s.position.set(0,e,i.z+.02),t.add(n,s),t},sac(i){let e=new Ge,t=oi([[0,-.6],[.13,-.6],[.165,-.57],[.17,-.5],[.17,.5],[.165,.57],[.13,.6],[0,.6]],Se);e.add(t);for(let s of[-.3,.3]){let r=ke(new ei(.17,.007,8,48),Sn,0,s,0);r.rotation.x=Math.PI/2,e.add(r)}for(let s=0;s<4;s++){let r=s*Math.PI/2+.4,a=k(Math.cos(r)*.13,.6,Math.sin(r)*.13),o=k(0,1,0),l=et(.005,a.distanceTo(o),lt,"y",8);l.position.copy(a).add(o).multiplyScalar(.5),l.quaternion.setFromUnitVectors(k(0,1,0),o.clone().sub(a).normalize()),e.add(l)}let n=et(.012,1.2,lt,"y",12);return n.position.y=1.6,e.add(n),e.position.set(...i.p),e},piste(){let i=new Ge;for(let e=-6;e<=7;e++)for(let t of[-1,1]){let n=ke(new $n(.05,.8),new $i({color:jt.filet,transparent:!0,opacity:.75*Math.max(0,1-Math.abs(e)/5)}),t*.5,.003,e*1.6);n.rotation.x=-Math.PI/2,n.castShadow=n.receiveShadow=!1,i.add(n)}return i}};function Sv(i){let e=new Jo({canvas:i,antialias:!0,alpha:!0});e.outputColorSpace=gn,e.toneMapping=Nr,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=ts;let t=new Ps,n=new xn(28,1,.1,60);{let f=new Ps;f.background=new at("#b9bcc4");let u=(S,p,_,T,M,y)=>{let b=new bn(new $n(p,_),new $i({color:new at(1,1,1).multiplyScalar(S),side:2}));b.position.set(T,M,y),b.lookAt(0,1,0),f.add(b)};u(4.2,9,9,0,8,1),u(2.2,6,7,8,3,3),u(1.6,6,7,-8,3,0),u(.35,24,24,0,-5,0);let g=new Gs(e);t.environment=g.fromScene(f,.08).texture}let s=new Us("#fff",1.75);s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.radius=9,s.shadow.bias=-5e-4,s.shadow.normalBias=.06;let r=s.shadow.camera;r.left=r.bottom=-2.6,r.right=r.top=2.6,r.near=.5,r.far=14;let a=new Us("#fff",.7);t.add(s,s.target,a,a.target,new Lr("#fff","#c9c6c2",.35));let o=new bn(new gr(9,64),new Ar({color:"#000",opacity:.3}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,t.add(o);let l={},c={R:e,S:t,cam:n,key:s,sol:o,ex:null},h=f=>(l[f]||(l[f]=new Xs(f),t.add(l[f].mesh)),l[f]);c.ambiance=f=>{jt=td[f],cg();for(let u in l)l[u].couleurs();if(zc&&zc.color.set(jt.filet),o.material.opacity=jt.ombre,o.material.color.set(jt.sol),t.environmentIntensity=.62*jt.env,s.intensity=1.75*jt.env,c.ex){let u=c.ex;c.charge(u)}},c.charge=f=>{c.g&&(t.remove(c.g),c.g.traverse(g=>g.geometry?.dispose()));for(let g in l)l[g].mesh.visible=!1;c.ex=f;let u=c.pr=h(f.sexe);u.mesh.visible=!0,u.muscles(f.fort,f.aide),u.couleurs(),f.pi??(f.pi=Bc(f.k,f.boucle)),c.g=new Ge,c.o={};for(let[g,S]of Object.entries(f.objets||{})){let p=Xe[g](S===1?{}:S);p&&(c.o[g]=p,c.g.add(p))}t.add(c.g)},c.ambiance("clair");let m=k();return c.image=(f,u,g,S=1)=>{let p=c.ex,_=p.pi.at(f),T=c.pr;p.pre&&p.pre(_,f);let M=T.pose(_);if(c.err=M,c.o.barre){let R=T.mainL,L=T.mainR;c.o.barre.position.copy(R).add(L).multiplyScalar(.5);let C=R.clone().sub(L).normalize();c.o.barre.quaternion.setFromUnitVectors(k(1,0,0),C)}for(let R of["ballon","medball"])c.o[R]&&(c.o[R].position.set(_.B[0],_.B[1],_.B[2]),c.o[R].rotation.set(_.B[3],0,0));for(let R in c.o)c.o[R].userData.maj?.(T,_,((u??p.cam.az)%360+540)%360-180);c.o.sac&&(c.o.sac.rotation.x=_.B[0]*Ke),c.o.piste&&(c.o.piste.position.z=-(f*(p.vit||0)%1.6));let y=p.cam,b=y.suit?_.p.map((R,L)=>(R-y.suit[L])*(y.fs?.[L]??1)):[0,0,0];m.set(y.c[0]+b[0],y.c[1]+b[1],y.c[2]+b[2]);let x=(u??y.az)*Ke,d=(g??y.el)*Ke,v=n.aspect,w=Math.tan(n.fov*Ke/2),E=Math.max(y.h/2/w,y.l/2/(w*v))*S;n.position.set(m.x+Math.sin(x)*Math.cos(d)*E,Math.max(.12,m.y+Math.sin(d)*E),m.z+Math.cos(x)*Math.cos(d)*E),n.lookAt(m),s.position.set(m.x+Math.sin(x+.6)*2.9,6.2,m.z+Math.cos(x+.6)*2.9),s.target.position.set(m.x,.8,m.z),a.position.set(m.x-Math.sin(x+.5)*4,3.4,m.z-Math.cos(x+.5)*4),a.target.position.copy(m),a.target.updateMatrixWorld();let A=(x/Ke%360+540)%360-180;if(c.o.barre)for(let R of[1,-1]){let L=1-.84*(1-Ue(16,38,Math.abs(A-90*R)));for(let C of c.o.barre.userData["m"+R])C.opacity=L,C.depthWrite=L>.99}for(let R of["poulie","epaulieres"])if(c.o[R]){let L=c.o[R].userData.mat,C=.12+.88*Ue(12,34,Math.abs(A));L.opacity=C,L.depthWrite=C>.99}for(let R of["sac","cible"])c.o[R]&&(c.o[R].visible=Math.abs(A)>(R==="sac"?34:14));return e.render(t,n),_},c.taille=(f,u,g=1,S=0)=>{e.setPixelRatio(g),e.setSize(f,u,!1),n.aspect=f/u,S?n.setViewOffset(f,u,0,S,f,u):n.clearViewOffset(),n.updateProjectionMatrix()},c}var Kt={m:{L1:.448,L2:.466,by:-.0868,bz:.146,to:.464,hx:.109},f:{L1:.397,L2:.44,by:-.0818,bz:.127,to:.449,hx:.093}},ie=i=>Math.sin(i*Ke),te=i=>Math.cos(i*Ke),ft=(i,e,t)=>[i[0]+t[0],i[1]+t[1]*te(e)-t[2]*ie(e),i[2]+t[1]*ie(e)+t[2]*te(e)],yt=(i,e,t,n,s,r=0,a=0)=>{let o=n-s,l=-o+r,c=e[1]-i.L1*te(n)-i.L2*te(o),h=e[2]+i.L1*ie(n)+i.L2*ie(o);return[t,c+i.by*te(l)-i.bz*ie(l),h+i.by*ie(l)+i.bz*te(l),l,a,0]};var En=[];{let i=[.14,0,.145,0,12,0],e=[.25,0,1],t=.34,n=[-1,0,0];En.push({id:"epaule-debout",debut:2.35,nom:"\xC9paul\xE9 debout",famille:"Muscu",sexe:"m",objets:{barre:1},lent:.4,fort:["quadriceps","fessiers","trap\xE8zes"],aide:["ischios","lombaires","mollets","\xE9paules","avant-bras"],cam:{c:[0,.92,0],h:2.15,l:2.1,az:47,el:9},cle:"La barre reste pr\xE8s du corps. Les bras ne tirent qu\u2019apr\xE8s l\u2019extension compl\xE8te des jambes.",etapes:[[0,"D\xE9part","Dos plat, \xE9paules au-dessus de la barre, bras tendus.",0],[1,"Premier tirage","Pousse le sol. Le buste garde la m\xEAme inclinaison.",1.15],[1.5,"Extension","Chevilles, genoux et hanches s\u2019ouvrent d\u2019un coup, bras encore tendus.",1.62],[2,"R\xE9ception","Coudes hauts devant, barre pos\xE9e sur les \xE9paules.",2.35],[2.9,"Redressement","Remonte debout en gardant les coudes hauts.",3.4]],k:[[0,{p:[0,.625,-.225],pr:[53],hd:[-30],f:i,k:e,h:[t,.225,.135],t:n,e:[1,0,-.4],c:1}],[.5,{}],[1.15,{p:[0,.895,-.195],pr:[47],hd:[-26],h:[t,.53,.14]}],[1.42,{p:[0,.89,-.05],pr:[17],hd:[-8],h:[t,.7,.185]}],[1.62,{p:[0,1.06,.01],pr:[-5],hd:[-2],f:[.14,0,.145,30,12,0],e:[.3,-.1,-.05],h:[t,.935,.18],g:[8,0]}],[1.78,{p:[0,1.02,0],pr:[-2],f:[.15,0,.145,20,14,0],h:[t,1.17,.195],e:[.25,-.08,.02],g:[14,2],w:[0,0,0,-.9,.4]}],[1.86,{p:[0,.965,-.02],pr:[2],f:[.16,0,.145,10,15,0],h:[t,1.285,.21],e:[.27,0,-.03],w:[0,1,0,-.5,.85],g:[10,4]}],[1.92,{p:[0,.915,-.045],pr:[5],f:[.168,0,.145,3,16,0],h:[t,1.33,.21],e:[.23,-.12,-.07],w:[0,1,0,.1,1],g:[6,6],c:.9}],[1.98,{p:[0,.87,-.065],pr:[8],f:[.17,0,.145,0,16,0],h:[t,1.345,.175],e:[.17,-.22,-.02],w:[0,1,0,.7,.7],g:[5,8],c:.8}],[2.04,{p:[0,.835,-.082],pr:[10],h:[t,1.335,.135],e:[.14,-.19,.13],w:[0,1,0,.9,.3],g:[6,11],c:.7}],[2.11,{p:[0,.8,-.1],pr:[11],h:[t+.005,1.305,.105],e:[.06,-.08,.25],w:[0,1,0,.9,-.05],g:[7,13],c:.62}],[2.18,{p:[0,.782,-.11],pr:[12],hd:[-6],h:[t+.01,1.28,.1],e:[.03,-.03,.27],w:[0,1,0,.9,-.1],g:[8,14],c:.6}],[2.35,{p:[0,.775,-.115],pr:[13],h:[t+.01,1.27,.095]}],[2.6,{}],[3.3,{p:[0,.998,0],pr:[2],hd:[0],h:[t+.01,1.5,.108]}],[4,{}],[4.17,{h:[t+.005,1.515,.108],e:[.06,-.08,.25],w:[0,1,0,.9,-.05],g:[7,13],c:.62}],[4.31,{h:[t,1.51,.13],e:[.14,-.19,.13],w:[0,1,0,.9,.3],g:[5,9],c:.7}],[4.44,{h:[t,1.475,.185],e:[.17,-.22,-.02],w:[0,1,0,.7,.7],g:[4,6],c:.8}],[4.57,{p:[0,.99,-.005],pr:[3],h:[t,1.38,.235],e:[.23,-.12,-.07],w:[0,1,0,.1,1],g:[3,3],c:.9}],[4.7,{p:[0,.98,-.01],pr:[4],h:[t,1.27,.235],e:[.27,0,-.03],w:[0,1,0,-.5,.85],g:[2,1],c:1}],[4.86,{p:[0,.965,-.025],pr:[7],h:[t,1.08,.205],e:[.25,-.08,.02],w:[0,0,0,-.9,.4],g:[0,0]}],[5.2,{p:[0,.945,-.07],pr:[17],h:[t,.75,.18],e:[.3,-.1,-.05],w:[0]}],[5.8,{p:[0,.895,-.195],pr:[47],hd:[-26],h:[t,.53,.125]}],[6.6,{p:[0,.625,-.225],pr:[53],hd:[-30],f:i,h:[t,.225,.135]}],[7,{}]]})}{let i=[.2,0,.147,0,20,0],e=[.42,0,1],t=(r,a)=>ft(r,a,[.37,.49,-.085]),n=[0,.908,.003],s=[0,.375,-.185];En.push({id:"back-squat",debut:2,nom:"Squat barre",famille:"Muscu",sexe:"f",objets:{barre:1},lent:.5,fort:["quadriceps","fessiers"],aide:["ischios","lombaires","abdos"],cam:{c:[0,.86,0],h:2.05,l:2.1,az:52,el:9},cle:"Le milieu du pied porte la charge. Les genoux suivent la direction des orteils.",etapes:[[0,"D\xE9part","Barre sur le haut du dos, abdos serr\xE9s.",0],[.7,"Descente","Hanches et genoux plient ensemble, talons au sol.",1.35],[2,"Bas","Le pli de hanche passe sous le haut du genou.",2.1],[2.5,"Remont\xE9e","Pousse le sol, le buste monte avec les hanches.",3]],k:[[0,{p:n,pr:[4],f:i,k:e,h:t(n,4),t:[-1,0,0],e:[.35,-1,-.45],c:1,w:[-25],hd:[-2]}],[.5,{}],[2,{p:s,pr:[37],h:t(s,37),e:[.35,-1,-.1],hd:[-26]}],[2.35,{}],[3.7,{p:n,pr:[4],h:t(n,4),e:[.35,-1,-.45],hd:[-2]}],[4.2,{}]]})}{let i=Kt.m,e=.27,t=[e,2.42,0],n=[-1,0,0],s=(r,a,o,l,c)=>({p:r,pr:[a],f:yt(i,r,.1,o,l,42),k:[.05,0,1],h:t,t:n,c:1,...c});En.push({id:"muscle-up-barre",debut:2.17,nom:"Muscle-up \xE0 la barre",famille:"Calisth\xE9nie",sexe:"m",objets:{fixe:1},lent:.5,fort:["dorsaux","pectoraux","triceps"],aide:["biceps","avant-bras","abdos","\xE9paules"],cam:{c:[0,1.42,-.05],h:2.75,l:2,az:56,el:2,suit:[0,1.245,0],fs:[0,.62,0]},cle:"Tire la barre vers le bas des c\xF4tes, puis bascule vite les \xE9paules par-dessus.",etapes:[[0,"Suspension","Bras tendus, corps gain\xE9.",0],[.75,"\xC9lan","Petit balancier : corps creus\xE9, puis jambes devant.",1],[1.45,"Tirage haut","Tire fort, buste l\xE9g\xE8rement en arri\xE8re.",1.7],[2.05,"Bascule","\xC9paules au-dessus de la barre, coudes derri\xE8re.",2.17],[2.5,"Pouss\xE9e","Tends les bras jusqu\u2019au soutien.",3.2]],k:[[0,s([0,1.245,-.005],0,3,2,{e:[1,-.3,.5]})],[.35,s([0,1.245,-.005],0,3,2,{})],[.85,s([0,1.255,.1],10,-16,14,{sp:[-14]})],[1.3,s([0,1.3,-.03],-20,24,4,{sp:[10],hd:[8]})],[1.65,s([0,1.66,-.13],-24,30,6,{sp:[8],e:[.8,-1,.1]})],[1.95,s([0,2,-.3],-4,24,14,{sp:[6],hd:[6],e:[.55,-.6,-.8]})],[2.17,s([0,2.19,-.39],32,10,18,{sp:[14],hd:[0],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]})],[2.45,s([0,2.28,-.35],30,2,10,{sp:[10],e:[.25,.3,-1],w:[0,1,0,-.35,1]})],[3.15,s([0,2.55,-.17],12,2,3,{sp:[2],hd:[-6],e:[.5,.1,-1]})],[3.9,s([0,2.55,-.17],12,2,3,{})],[4.5,s([0,2.28,-.35],30,2,10,{sp:[10],e:[.25,.3,-1]})],[4.8,s([0,2.17,-.33],30,10,18,{sp:[14],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]})],[5.1,s([0,1.95,-.3],-4,20,12,{sp:[6],e:[.55,-.6,-.8],w:[0,0,0,0,1]})],[5.5,s([0,1.62,-.13],-14,16,6,{e:[.8,-1,.1]})],[6.2,s([0,1.245,-.005],0,3,2,{sp:[0],hd:[0],e:[1,-.3,.5]})],[6.6,s([0,1.245,-.005],0,3,2,{})]]})}{let i=Kt.m,e=(o,l,c,h,m)=>yt(i,o,o[0]+.13,l,c,h,m),t=(o,l,c,h,m)=>yt(i,o,o[0]-.13,l,c,h,m),n=[0,1.49,-.86],s=[0,1.585,-.72],r=[0,1.45,-.6],a=[0,1.32,-.96];En.push({id:"attaque",fondu:1,debut:1.5,nom:"Attaque avec \xE9lan",famille:"Volley",sexe:"m",objets:{filet:1,ballon:1},lent:.3,fort:["quadriceps","fessiers","mollets","\xE9paules"],aide:["pectoraux","dorsaux","abdos","obliques","triceps"],cam:{c:[0,1.55,-1],h:3.5,l:2.8,az:118,el:5,suit:[0,1,-1],fs:[0,.12,.62]},cle:"Les deux derniers appuis sont rapides. Frappe bras tendu, devant l\u2019\xE9paule.",etapes:[[0,"\xC9lan","D\xE9part calme, puis acc\xE9l\xE8re. Ici, un droitier.",.42],[.72,"Appel","Grand pas droit, puis le gauche se pose devant. Bras loin derri\xE8re.",.96],[1.2,"Impulsion","Les deux bras montent avec les jambes.",1.31],[1.42,"Arm\xE9","Coude droit haut et recul\xE9, main gauche vers le ballon.",1.5],[1.6,"Frappe","Le buste tourne, le bras se tend, main ouverte.",1.65],[1.9,"R\xE9ception","Deux pieds, genoux souples.",2.2]],k:[[0,{p:[0,.955,-3.05],pr:[10,-4],hd:[-6],fL:[.13,0,-3.15,8,0,0],fR:[-.12,0,-2.9,0,-6,0],k:[.1,0,1],hL:[.3,.95,-2.85],hR:[-.3,.95,-2.85],e:[.4,-.2,-1],t:[-.3,.4,.6],c:.3,B:[2.6,1.9,-.3]}],[.22,{p:[0,.925,-2.8],fL:[.12,.1,-2.6,-8,0,0],fR:[-.12,0,-2.9,18,-6,0],hL:[.3,.95,-2.7],hR:[-.3,1.05,-2.45]}],[.42,{p:[0,.9,-2.42],pr:[14,-6],fL:[.12,0,-2.2,0,-2,0],fR:[-.12,.02,-2.85,48,-8,0],hL:[.3,.95,-2.4],hR:[-.32,1,-2.3],B:[2.1,2.75,-.32]}],[.62,{p:[0,.88,-1.96],pr:[10,-14],fL:[.12,0,-2.2,34,-4,0],fR:[-.15,.13,-1.5,-12,-20,0],hL:[.36,.95,-2.24],hR:[-.36,.95,-2.3],e:[.3,.1,-1]}],[.8,{p:[0,.8,-1.6],pr:[13,-24],fL:[.14,.12,-1.65,40,-20,0],fR:[-.17,0,-1.22,-16,-38,0],hL:[.38,1.06,-1.98],hR:[-.42,1.02,-2],B:[1.45,3.45,-.36]}],[.96,{p:[0,.69,-1.3],pr:[31,-34],hd:[-26],fL:[.17,0,-.92,0,-42,0],fR:[-.17,0,-1.2,0,-40,0],k:[.2,0,1],kL:[-.1,0,1],kR:[-.7,0,1],t:[-1,.1,.3],hL:[.3,.95,-1.62],hR:[-.52,.92,-1.6]}],[1.08,{p:[0,.69,-1.17],pr:[28,-34],hL:[.3,.62,-1.18],hR:[-.42,.58,-1.2],B:[.95,3.62,-.38]}],[1.2,{p:[0,.89,-1.09],pr:[14,-34],hL:[.24,1.32,-.62],hR:[-.44,1.28,-.72],e:[.4,-.9,-.2]}],[1.31,{p:[0,1.09,-1.02],pr:[2,-32],hd:[-22],fL:[.15,0,-.94,54,-40,0],fR:[-.16,0,-1.16,56,-36,0],hL:[.2,2.02,-.62],hR:[-.36,1.98,-.7],e:[.6,-.6,.1]}],[1.4,{p:a,pr:[-3,-34],sp:[-8,-12],hd:[-14,24],fL:e(a,-8,34,40,-30),fR:t(a,-16,46,40,-30),k:[0,0,1],hL:[.16,2.28,-.55],hR:[-.46,2.02,-.98],eR:[-.7,.3,-.6],tR:[1,.2,0]}],[1.5,{p:n,pr:[-7,-36],sp:[-15,-24],hd:[-12,46],fL:e(n,-14,62,40,-30),fR:t(n,-20,74,40,-30),hL:[.08,2.44,-.42],hR:[-.34,2.06,-1.12],eR:[-1,.55,-.75],tR:[1,.2,0],cR:.15,tL:[-.7,.2,0],B:[-.1,3.12,-.4]}],[1.585,{p:[0,1.565,-.78],pr:[-1,-14],sp:[-6,-4],hd:[-12,14],fL:e([0,1.565,-.78],2,44,40,-14),fR:t([0,1.565,-.78],-4,54,40,-14),hL:[.2,2,-.42],hR:[-.26,2.42,-.86],eR:[-.7,.3,.9],eL:[.6,-.6,-.3]}],[1.65,{p:s,pr:[5,8],sp:[8,14,8],hd:[-16,-10],fL:e(s,16,24,40),fR:t(s,8,28,40),hL:[.17,1.72,-.44],hR:[-.17,2.69,-.47],eR:[-.7,.1,.6],tR:[1,.25,0],wR:[8],B:[-.165,2.75,-.335]}],[1.67,{B:[-.17,2.745,-.25]}],[1.78,{p:r,pr:[12,16],sp:[14,14],hd:[-14,-10],fL:e(r,20,20,38),fR:t(r,12,20,38),hL:[.2,1.45,-.4],hR:[.06,2.1,-.12],eR:[-.9,.25,.1],tR:[.35,1,-.1],B:[-.35,2.45,1.5]}],[1.94,{p:[0,1.09,-.5],pr:[10,6],sp:[8,4],hd:[-10],fL:[.16,0,-.3,50,4,0],fR:[-.16,0,-.38,48,-8,0],hL:[.34,1.25,-.25],hR:[-.02,1.35,-.2],eR:[-.9,.15,-.05],tR:[.3,.8,.6],B:[-.7,1.5,4.2]}],[2.2,{p:[0,.74,-.56],pr:[27,0],sp:[4,0],hd:[-22],fL:[.17,0,-.3,0,8,0],fR:[-.17,0,-.38,0,-12,0],kL:[.25,0,1],kR:[-.25,0,1],hL:[.36,.9,-.12],hR:[-.34,.88,-.15],B:[-1,.8,6]}],[2.8,{p:[0,.96,-.46],pr:[6],sp:[0,0],hd:[-6],hL:[.26,1.3,-.1],hR:[-.26,1.3,-.12],e:[.6,-.6,-.4]}],[3.3,{}]]})}{let i=Kt.f,e=.62,t=.64/(.25*e),n=(l,c)=>{c=(c%1+1)%1;let h=l.length,m=C=>{let F=(C%h+h)%h;return[l[F][0]+Math.floor(C/h),l[F][1]]},f=h-1;for(let C=0;C<h;C++)c>=l[C][0]&&(f=C);c<l[0][0]&&(f=-1);let[u,g]=m(f),[S,p]=m(f+1),[_,T]=m(f-1),[M,y]=m(f+2),b=S-u,x=(p-g)/b,d=(g-T)/(u-_),v=(y-p)/(M-S),w=d*x<=0?0:2*d*x/(d+x),E=v*x<=0?0:2*v*x/(v+x),A=(c-u)/b,R=A*A,L=R*A;return(2*L-3*R+1)*g+(L-2*R+A)*b*w+(3*R-2*L)*p+(L-R)*b*E},s=[[0,26],[.12,18],[.25,-20],[.36,-13],[.48,16],[.62,52],[.75,71],[.86,58],[.95,36]],r=[[0,20],[.12,36],[.25,15],[.36,76],[.48,120],[.62,112],[.75,90],[.86,48],[.95,22]],a=[[0,8],[.25,28],[.36,26],[.48,4],[.62,-4],[.75,-6],[.95,2]],o=(l,c,h)=>{h=(h%1+1)%1;let m=yt(i,l,c,n(s,h),n(r,h),n(a,h));if(h<=.25){let p=.35-.64*h/.25,_=h<.02?h/.02:1;return[c,0,p,5+55*Math.pow(h/.25,2.2),0,0]}let f=Ue(.25,.36,h),u=Ue(.93,1,h),g=[c,.012+(h-.25)*.9,-.29-(h-.25)*2.2,60,0,0],S=[c,(1-h)*.5,.35+(1-h)*.25,5-(1-h)*40,0,0];return m.map((p,_)=>(g[_]*(1-f)+p*f)*(1-u)+S[_]*u)};En.push({id:"foulee",debut:.19,nom:"Foul\xE9e rapide",famille:"Course",sexe:"f",objets:{piste:1},boucle:1,vit:t,lent:.22,fort:["ischios","fessiers","mollets"],aide:["quadriceps","fl\xE9chisseurs","abdos"],cam:{c:[0,.88,0],h:2.05,l:1.7,az:74,el:6},cle:"Le pied se pose presque sous le corps. Le genou monte, le talon revient sous la fesse.",etapes:[[0,"Pose","Pied gauche sous le corps, sur l\u2019avant du pied."],[.12*e,"Appui","Bassin haut, le genou droit rattrape le gauche."],[.25*e,"Pouss\xE9e","Hanche ouverte, genou droit haut."],[.36*e,"Suspension","Les jambes se croisent en l\u2019air, buste stable."]],k:[[0,{p:[0,.885,0],pr:[7],hd:[-6],c:.45}],[e,{}]],pre(l,c){let h=c/e,m=Math.sin(2*Math.PI*(h+.02)),f=.897+.017*Math.cos(4*Math.PI*(h-.37));l.p=[0,f,0];let u=-Math.cos(2*Math.PI*(h-0)-1.2),g=Math.sin(2*Math.PI*(h-.56));l.pr=[8,-9*g,3*Math.cos(2*Math.PI*(h-.12))*-1],l.sp=[2,17*g,0],l.hd=[-7,-8*g,0],l.fL=o(l.p,.075,h),l.fR=o(l.p,-.075,h+.5),l.kL=[.02,0,1],l.kR=[-.02,0,1];for(let[S,p,_]of[["L",1,-g],["R",-1,g]]){let T=-16+46*_,M=90-10*_,y=T+M,b=ft(l.p,8,[p*.165,.449,0]),x=b[2]-p*.165*ie(8*g)*1;l["h"+S]=[p*(.215-.075*Ue(0,1,_)),b[1]-.255*te(T)-.29*te(y),x+.255*ie(T)+.29*ie(y)],l["e"+S]=[p*.35,-.3,-1],l["t"+S]=[-p*.25,.8,0+.4*-1],l["t"+S]=[-p*.2,te(y-90)*1,-ie(y-90)]}}})}{let i=[.19,0,.147,0,18,0],e=[.36,0,1],t=[-.1,.75,-.65],n=(s,r)=>({h:[.155,s-.02,r-.02],B:[0,s,r,0,0,0]});En.push({id:"wallball",debut:1.55,nom:"Wall ball",famille:"Hyrox",sexe:"f",objets:{medball:1,cible:{z:.78,y:2.7}},lent:.5,fort:["quadriceps","fessiers","\xE9paules"],aide:["triceps","abdos","mollets","ischios"],cam:{c:[0,1.45,.2],h:3.15,l:2.1,az:112,el:4},cle:"Les jambes lancent le ballon. Les bras ne font que finir le geste.",etapes:[[0,"D\xE9part","Ballon contre le haut de la poitrine, coudes dessous.",0],[.4,"Descente","Hanches sous les genoux, buste haut.",.6],[1.05,"Lancer","Pousse fort dans les jambes, puis tends les bras.",1.5],[1.7,"R\xE9ception","Bras hauts, amortis le ballon et redescends avec lui.",2.35]],k:[[0,{p:[0,.907,.003],pr:[2],hd:[-12],f:i,k:e,...n(1.25,.27),e:[.45,-1,-.1],t,c:.18}],[.15,{}],[.9,{p:[0,.375,-.17],pr:[27],hd:[-34],...n(.86,.27)}],[1,{p:[0,.378,-.17]}],[1.32,{p:[0,.84,-.02],pr:[5],hd:[-30],...n(1.36,.27)}],[1.45,{p:[0,.935,.03],pr:[0],hd:[-34],f:[.19,0,.147,24,18,0],h:[.145,1.62,.27],B:[0,1.67,.28]}],[1.55,{p:[0,.945,.035],h:[.13,1.89,.28],B:[0,2.02,.32]}],[1.63,{h:[.13,1.965,.26],B:[0,2.26,.37]}],[1.75,{p:[0,.93,.02],f:[.19,0,.147,10,18,0],B:[0,2.53,.48]}],[1.92,{p:[0,.905,0],f:i,h:[.14,1.85,.27],B:[0,2.7,.593]}],[2.05,{B:[0,2.61,.52]}],[2.2,{B:[0,2.31,.42]}],[2.33,{p:[0,.907,.003],h:[.15,1.84,.3],B:[0,1.9,.335]}],[2.6,{hd:[-20],...n(1.42,.29)}],[2.85,{pr:[2],hd:[-12],...n(1.25,.27)}]]})}{let i=[.1,1.5,.49],e=[-.1,1.455,.29],t={p:[0,.895,.07],pr:[7,-36],sp:[7,-6],hd:[-2,38],fL:[.13,0,.42,0,-22,0],fR:[-.17,0,-.26,24,-52,0],kL:[-.15,0,1],kR:[-.7,0,1],hL:i,hR:e,eL:[.35,-1,.05],eR:[-.45,-1,-.1],tL:[-.55,.35,-.8],tR:[.35,.35,-.8],cL:1,cR:1};En.push({id:"direct",debut:.85,nom:"Direct du bras arri\xE8re",famille:"Boxe",sexe:"m",objets:{sac:{p:[0,1.22,1.372]}},lent:.35,fort:["fessiers","obliques","\xE9paules"],aide:["mollets","quadriceps","pectoraux","triceps","dorsaux"],cam:{c:[0,.98,.45],h:2.15,l:2.3,az:-62,el:8},cle:"Le coup part du pied arri\xE8re : pied, hanche, \xE9paule, puis poing.",etapes:[[0,"Garde","Menton rentr\xE9, coudes pr\xE8s du corps. Ici, un droitier.",0],[.6,"Pivot","Le talon arri\xE8re tourne et la hanche part la premi\xE8re.",.7],[.8,"Impact","\xC9paule contre le menton, poing align\xE9 avec l\u2019avant-bras.",.86],[1,"Retour","La main revient par le m\xEAme chemin.",1.1]],k:[[0,t],[.3,{p:[0,.88,.06]}],[.55,{p:[0,.89,.06],pr:[7,-38]}],[.7,{p:[0,.88,.13],pr:[8,-8],sp:[7,-10],hd:[-2,16],fR:[-.17,0,-.25,38,-22,0],kR:[-.35,0,1],hR:[-.1,1.45,.42],hL:[.11,1.5,.47]}],[.83,{p:[0,.875,.19],pr:[9,24],sp:[7,22,0],hd:[-2,-42],fR:[-.17,0,-.24,48,2,0],kR:[-.1,0,1],hR:[-.01,1.44,1.12],eR:[-.75,-.7,0],tR:[1,.1,0],hL:[.17,1.42,.47],eL:[.4,-1,0],gR:[4,12]}],[.9,{hR:[-.01,1.44,1.13],B:[2]}],[1.02,{p:[0,.88,.15],pr:[8,2],sp:[7,4],hd:[-2,-4],fR:[-.17,0,-.25,36,-24,0],kR:[-.4,0,1],hR:[-.07,1.45,.62],tR:[.8,.3,-.5],eR:[-.6,-.9,0],B:[-7]}],[1.3,{...t,B:[-3,0,0,0,0,0]}],[1.6,{B:[2.5]}],[1.9,{p:[0,.88,.06],B:[-1]}],[2.3,{...t,B:[0]}]]})}{let n={p:[0,.4,.02],pr:[72,0,0],sp:[-4,0,0],hd:[-28,0,0],fL:[.23,0,.53,0,4,0],fR:[-.1,0,-.775,60,0,0],kL:[.12,.35,1],kR:[0,-1,.35],hR:[-.17,.028,.47],hL:[.05,.028,.47],e:[.6,0,-1],t:[-1,0,.1],w:[0,1,0,0,1],c:.02};En.push({id:"world-s-greatest-stretch",debut:3.8,nom:"World\u2019s greatest stretch",famille:"Mobilit\xE9",sexe:"f",objets:{tapis:{w:.85,l:2.05,z:-.08}},lent:.5,fort:["fl\xE9chisseurs","fessiers"],aide:["ischios","obliques"],titreM:"Zones \xE9tir\xE9es",cam:{c:[0,.5,-.08],h:1.35,l:1.95,az:52,el:13},cle:"La rotation vient du haut du dos. Le bassin reste bas et la jambe arri\xE8re tendue.",etapes:[[0,"Fente basse","Mains au sol, \xE0 l\u2019int\xE9rieur du pied avant.",0],[1,"Coude au sol","Le coude gauche descend vers la cheville.",1.9],[2.5,"Ouverture","Le bras s\u2019ouvre, le regard suit la main.",3],[3.7,"Bras au ciel","\xC9paules align\xE9es \xE0 la verticale, respire.",3.9]],k:[[0,n],[.6,{}],[1.8,{p:[0,.375,.02],pr:[80],sp:[8,-10,0],hd:[-14,0],hL:[.05,.045,.62],eL:[.55,-.75,-.8],tL:[-1,.1,.1],eR:[-1,.25,-.7]}],[2.4,{}],[3,{p:[0,.395,.02],pr:[74],sp:[-2,22,0],hd:[-10,24],hL:[.4,.52,.62],eL:[.3,-.6,-1],tL:[-.3,1,-.2],wL:[0,0,0,0,1],cL:.08,eR:[-.6,0,-1]}],[3.8,{p:[0,.4,.02],pr:[72,0,4],sp:[-8,68,0],hd:[-4,50],hL:[.23,1.3,.36],eL:[.2,-.2,-1],tL:[0,-.1,-1]}],[4.8,{}],[5.4,{p:[0,.395,.02],pr:[74],sp:[-2,22,0],hd:[-10,24],hL:[.4,.52,.62],eL:[.3,-.6,-1],tL:[-.3,1,-.2]}],[6.2,n],[6.6,{}]]})}{let i=s=>[0,.105+.448*te(s),.448*ie(s)],e=(s,r={})=>({p:i(s),pr:[s],...r}),t=(s,r)=>ft(i(s),s,r),n=s=>({h:t(s,[.17,.36,.27])});En.push({id:"nordic-curl",debut:2.8,nom:"Nordic curl",famille:"Pr\xE9vention",sexe:"m",objets:{coussin:{z:0},rouleaux:{y:.262,z:-.425}},lent:.5,fort:["ischios"],aide:["mollets","fessiers","abdos","lombaires"],cam:{c:[0,.62,.32],h:1.65,l:2,az:68,el:9},cle:"Genoux, hanches et \xE9paules restent align\xE9s. Freine le plus longtemps possible.",etapes:[[0,"D\xE9part","\xC0 genoux, chevilles bloqu\xE9es, hanches ouvertes.",0],[.6,"Descente frein\xE9e","Le corps penche d\u2019un seul bloc, trois secondes ou plus.",2.6],[3.5,"Amorti","Les mains se posent quand les ischios l\xE2chent.",3.8],[4.4,"Retour","Pousse le sol, puis remonte.",5]],k:[[0,e(0,{f:[.11,0,-.508,75,0,0],k:[0,-.4,1],...n(0),e:[.6,-.8,-.2],t:[-.6,.7,0],c:.1,hd:[0]})],[.5,{}],[1.2,e(12,n(12))],[2,e(28,n(28))],[2.8,e(44,n(44))],[3.4,e(57,{h:t(57,[.2,.42,.34]),t:[-1,.2,0],hd:[-6]})],[3.65,e(66,{h:[.24,.03,.98],e:[.8,.3,-1],t:[-1,0,0],w:[0,1,0,0,1],c:.02})],[3.95,e(77,{h:[.24,.03,.98],hd:[-12]})],[4.2,e(77.5)],[4.6,e(62,{h:[.24,.03,.98]})],[4.85,e(50,{h:t(50,[.2,.42,.4]),e:[.7,-.6,-.4],t:[-.8,.4,0],w:[0,0,0,0,1],c:.1,hd:[0]})],[5.5,e(22,n(22))],[6.1,e(0,n(0))],[6.6,{}]]})}var kn=(i,e=[.5,1.4,.4,1.1])=>{let t=typeof i=="function"?Array.from({length:9},(l,c)=>{let h=c/8;return[h,i(h*h*(3-2*h))]}):i,[n,s,r,a]=e,o=[[0,t[0][1]]];for(let[l,c]of t)o.push([n+l*s,c]);for(let[l,c]of[...t].reverse())o.push([n+s+r+(1-l)*a,c]);return o.push([n+s+r+a+.35,t[0][1]]),o},ug=([i,e,t,n],s)=>[[0,...s[0],0],[i,...s[1],i+e*.5],[i+e-.06,...s[2],i+e+t*.5],[i+e+t,...s[3],i+e+t+n*.5]],Xr={m:[.207,.464,.025],f:[.161,.449,.006]},Zr={m:[.271,.375,.636],f:[.255,.31,.56]},gt=(i,e,t)=>ft(e,t,Xr[i]),jr=(i,e,t=1)=>i.map((n,s)=>n+e[s]*t),ls=i=>{let e=Math.hypot(...i);return i.map(t=>t/e)},Tn=(i,e=.12,t=.1,n=8)=>({f:[e,0,t,0,n,0],k:[.2,0,1]}),Jr=(i,e,t,n,s,r=0)=>[e,t+i.by*te(s)-i.bz*ie(s),n+i.by*ie(s)+i.bz*te(s),s,r,0],cs=(i,e,t,n)=>[e-(i.by*te(n)-i.bz*ie(n)),t-(i.by*ie(n)+i.bz*te(n))],zt=Kt.m,fn=Kt.f,it=[-1,0,0],I=(i,e,t)=>i+(e-i)*t,pn=(i,e,t)=>i.map((n,s)=>I(n,e[s],t)),le=(i,e)=>{let t=e.T||[.5,1.4,.4,1.1];En.push({id:i,lent:1,nom:i,famille:"",cle:"",k:e.k||kn(e.ch,t),etapes:ug(t,e.n),debut:t[0]+t[1]+t[2]/2,...e})},tl=(i,e,t,{dr:n,ho:s,haut:r,ecart:a=0,t:o})=>{let[l,c]=Zr[i],h=ls(s),m=Math.sqrt(l*l-n*n),f=[e[0]+h[0]*m,e[1]-n,e[2]+h[1]*m],u=[f[0]-.01,f[1]+c,f[2]],g=[e[0]+a,e[1]+r,e[2]],S=Math.sin(t*Math.PI)*.03,p=pn(g,u,t);return p[0]+=S,{h:p,e:[h[0],-.7,h[1]],t:o||[-h[0],0,-h[1]],w:[-14],c:1}};{let i=[0,.535,0],e=gt("m",i,-90),t=.4,n={p:i,pr:[-90],hd:[4],f:[.27,0,.52,0,14,0],k:[.3,1,.3],t:it,w:[-16],c:1};le("developpe-couche-barre",{sexe:"m",objets:{barre:1,banc:{y:.43,l:1.2,z:-.42}},fort:["pectoraux"],aide:["triceps","\xE9paules"],cam:{c:[0,.62,-.1],h:1.45,l:1.9,az:58,el:16},T:[.6,1.5,.3,1.1],n:[["D\xE9part","Omoplates serr\xE9es, pieds au sol, bras tendus au-dessus des \xE9paules."],["Descente","Descends en contr\xF4lant, coudes \xE0 mi-chemin entre le buste et les \xE9paules."],["Bas","La barre touche le bas des pectoraux."],["Pouss\xE9e","Pousse vers le haut et l\xE9g\xE8rement vers les \xE9paules."]],ch:s=>({...n,h:[t,I(e[1]+.657,.535+.182,s),I(e[2]+.01,-.325,Math.pow(s,.85))],e:[1,-.8,.45]})})}{let i=[0,.53,0],e=gt("f",i,-90);le("developpe-couche-halteres",{sexe:"f",objets:{halteres:1,banc:{y:.43,l:1.15,z:-.4}},fort:["pectoraux"],aide:["triceps","\xE9paules"],cam:{c:[0,.6,-.1],h:1.4,l:1.7,az:58,el:16},T:[.6,1.5,.3,1.1],n:[["D\xE9part","Halt\xE8res au-dessus des \xE9paules, bras tendus."],["Descente","Coudes \xE0 45\xB0 du buste, avant-bras verticaux."],["Bas","Descends jusqu\u2019\xE0 l\u2019\xE9tirement des pectoraux."],["Pouss\xE9e","Pousse en rapprochant les halt\xE8res sans les cogner."]],ch:t=>({p:i,pr:[-90],hd:[4],f:[.24,0,.47,0,14,0],k:[.3,1,.3],...tl("f",e,t,{dr:.07,ho:[.8,.6],haut:.598,ecart:.02})})})}{let i=[0,.545,0],e=gt("m",i,-60);le("developpe-incline-halteres",{sexe:"m",objets:{halteres:1,banc:{y:.44,l:.36,z:.06,inc:30,dos:.82,dz:-.04,dy:0,pieds:[.1]}},fort:["pectoraux","\xE9paules"],aide:["triceps"],cam:{c:[0,.75,-.05],h:1.65,l:1.75,az:60,el:12},T:[.6,1.5,.3,1.1],n:[["D\xE9part","Banc \xE0 30\xB0, halt\xE8res au-dessus des \xE9paules."],["Descente","Avant-bras verticaux, coudes vers le bas et l\u2019ext\xE9rieur."],["Bas","Halt\xE8res \xE0 hauteur du haut des pectoraux."],["Pouss\xE9e","Pousse en rapprochant l\xE9g\xE8rement les halt\xE8res."]],ch:t=>({p:i,pr:[-60],hd:[10],f:[.27,0,.52,0,14,0],k:[.3,1,.3],...tl("m",e,t,{dr:.09,ho:[.8,.6],haut:.7,ecart:0})})})}{let i=[0,.53,0],e=gt("f",i,-90);le("ecarte-couche-halteres",{sexe:"f",objets:{halteres:1,banc:{y:.43,l:1.15,z:-.4}},fort:["pectoraux"],aide:["\xE9paules"],cam:{c:[0,.6,-.1],h:1.35,l:1.75,az:38,el:18},T:[.6,1.7,.3,1.3],n:[["D\xE9part","Bras au-dessus des pectoraux, coudes \xE0 peine fl\xE9chis."],["Ouverture","Ouvre en arc de cercle, sans plier davantage les coudes."],["\xC9tirement","Arr\xEAte quand les bras arrivent \xE0 hauteur du buste."],["Fermeture","Referme en arc, comme pour enlacer un arbre."]],ch:t=>{let n=I(4,82,t);return{p:i,pr:[-90],hd:[4],f:[.24,0,.47,0,14,0],k:[.3,1,.3],h:[e[0]+.525*ie(n)-.02,e[1]+.525*te(n),e[2]+.03],e:[te(n),-ie(n)-.3,.25],t:[0,0,-1],w:[-6],c:1}}})}{let i=[0,.988,0],e=.29;le("developpe-militaire-barre",{sexe:"m",objets:{barre:1},fort:["\xE9paules"],aide:["triceps","trap\xE8zes","abdos"],cam:{c:[0,1.12,0],h:2.4,l:1.95,az:52,el:6},T:[.6,1.1,.5,1.3],debut:.1,n:[["D\xE9part","Barre en haut des pectoraux, fessiers et abdos serr\xE9s."],["Pouss\xE9e","La barre monte tout droit, recule un peu la t\xEAte pour la laisser passer."],["Haut","Bras tendus, t\xEAte sous la barre."],["Descente","Ram\xE8ne la barre en haut des pectoraux."]],k:kn([[0,{p:i,pr:[-3],...Tn("m",.15),h:[e,1.46,.165],e:[.55,-1,.45],t:it,w:[-16],c:1,hd:[-6]}],[.35,{h:[e,1.66,.185],e:[.8,-1,.3],hd:[-12],p:[0,.988,.01],pr:[-5]}],[.62,{h:[e,1.86,.11],e:[1,-.6,.3],hd:[-4]}],[1,{h:[e,2.105,.02],pr:[1],p:i,e:[1,-.2,.2],hd:[4],g:[10,0]}]].map(([t,n],s,r)=>[t,Object.assign({},...r.slice(0,s+1).map(a=>a[1]),{g:n.g||[0,0]})]),[.6,1.1,.5,1.3])})}{let i=[0,.555,0],e=gt("f",i,-10);le("developpe-epaules-halteres",{sexe:"f",objets:{halteres:1,banc:{y:.45,l:.36,z:.05,inc:80,dos:.62,dz:-.1,dy:.06,pieds:[.08]}},fort:["\xE9paules"],aide:["triceps","trap\xE8zes"],cam:{c:[0,.88,.05],h:1.85,l:1.5,az:36,el:7},T:[.6,1.1,.4,1.3],debut:.1,n:[["D\xE9part","Avant-bras verticaux, halt\xE8res \xE0 hauteur des oreilles."],["Pouss\xE9e","Pousse vers le haut sans cambrer."],["Haut","Bras tendus au-dessus des \xE9paules."],["Descente","Redescends lentement jusqu\u2019au d\xE9part."]],ch:t=>({p:i,pr:[-10],hd:[8],f:[.2,0,.5,0,12,0],k:[.3,1,.4],...tl("f",e,1-t,{dr:.05,ho:[.9,.42],haut:.6,ecart:.03})})})}{let i=[0,.903,0],e=gt("f",i,4);le("elevations-laterales-halteres",{sexe:"f",objets:{halteres:1},fort:["\xE9paules"],aide:["trap\xE8zes"],cam:{c:[0,.86,0],h:1.9,l:1.75,az:26,el:6},T:[.5,1.1,.35,1.5],n:[["D\xE9part","Bras le long du corps, coudes \xE0 peine fl\xE9chis."],["Mont\xE9e","Monte les coudes sur les c\xF4t\xE9s, sans \xE9lan."],["Haut","Arr\xEAte \xE0 hauteur d\u2019\xE9paules."],["Descente","Freine la descente."]],ch:t=>{let n=I(9,86,t),s=.53;return{p:i,pr:[4],hd:[-3],...Tn("f",.13),h:[e[0]+.01+s*ie(n),e[1]-s*te(n),e[2]+.03+.11*ie(n)],e:[-.1*te(n),.25*ie(n),-1],t:[0,-.12*ie(n),1],w:[0],c:1,g:[-8*t,0]}}})}{let i=(t,n,s,r)=>a=>{let o=I(9,138,a),l=gt(t,n,0),[c,h]=Zr[t],m=[l[0]+.035,l[1]-c+.004,l[2]-.005+.05*a],f=[.17*(1-Ue(0,.45,a)),-te(o),ie(o)],u=r*Ue(.05,.5,a),g=[0,ie(o),te(o)];return{p:n,pr:[0],hd:[-2],...Tn(t,.12),h:jr(m,f,h-.012),e:[.12,-.6,-1],t:[ie(u),g[1]*te(u),g[2]*te(u)],w:[0],c:1}},e=(t,n)=>[["D\xE9part",t],["Mont\xE9e","Coudes fixes le long du corps."],["Haut",n],["Descente","Redescends lentement, bras presque tendus."]];le("curl-halteres",{sexe:"m",objets:{halteres:1},fort:["biceps"],aide:["avant-bras"],cam:{c:[0,.95,.05],h:2.05,l:1.4,az:48,el:6},T:[.5,1.1,.35,1.5],n:e("Bras tendus, paumes vers les cuisses.","Paumes vers les \xE9paules, sans avancer les coudes."),ch:i("m",[0,.99,0],0,90)}),le("curl-marteau",{sexe:"f",objets:{halteres:1},fort:["biceps","avant-bras"],aide:[],cam:{c:[0,.87,.05],h:1.9,l:1.35,az:48,el:6},T:[.5,1.1,.35,1.5],n:e("Bras tendus, paumes face \xE0 face.","Pouces vers les \xE9paules, les paumes restent face \xE0 face."),ch:i("f",[0,.903,0],0,0)})}{let i=[0,.985,-.02],e=8,t=gt("m",i,e),[n,s]=Zr.m,r=[t[0]+.015,t[1]-n+.006,t[2]+.03];le("extension-triceps-a-la-poulie",{sexe:"m",objets:{poulie:{de:[0,2.12,.42],col:.72,prise:"courte"}},fort:["triceps"],aide:["avant-bras"],cam:{c:[0,1.1,.2],h:2.45,l:1.6,az:66,el:6},T:[.5,1,.4,1.4],n:[["D\xE9part","Coudes coll\xE9s au corps, avant-bras un peu au-dessus de l\u2019horizontale."],["Pouss\xE9e","Seuls les avant-bras bougent."],["Bas","Tends compl\xE8tement les bras."],["Retour","Laisse remonter sans d\xE9coller les coudes."]],ch:a=>{let o=I(112,9,a),l=[I(.17,.17,a),r[1]-s*te(o)*.985,r[2]+s*ie(o)*.985];return{p:i,pr:[e],hd:[-4],...Tn("m",.12),h:l,e:[.35,-.7,-1],t:it,w:[I(0,-8,a)],c:1}}})}{let i=[0,.53,0],e=gt("f",i,-90),[t,n]=Zr.f;le("barre-au-front",{sexe:"f",objets:{barre:{r:.13},banc:{y:.43,l:1.15,z:-.4}},fort:["triceps"],aide:["avant-bras"],cam:{c:[0,.62,-.2],h:1.35,l:1.85,az:62,el:14},T:[.6,1.5,.3,1.1],n:[["D\xE9part","Bras tendus, l\xE9g\xE8rement inclin\xE9s vers l\u2019arri\xE8re."],["Descente","Plie les coudes, le haut des bras ne bouge pas."],["Bas","La barre descend derri\xE8re le front."],["Extension","Tends les bras sans \xE9carter les coudes."]],ch:s=>{let r=I(18,26,s),a=[e[0],e[1]+t*te(r),e[2]-t*ie(r)],o=I(24,112,s);return{p:i,pr:[-90],hd:[4],f:[.24,0,.47,0,14,0],k:[.3,1,.3],h:[.17,a[1]+n*.98*te(o),a[2]-n*.98*ie(o)],e:[.12,.8,.75],t:it,w:[-6],c:1,g:[6,0]}}})}{let i=[0,.885,-.2],e=52,t=gt("m",i,e),n=.33,s=ft(i,e,[n,.15,.2]);le("rowing-barre",{sexe:"m",objets:{barre:1},fort:["dorsaux","trap\xE8zes"],aide:["biceps","lombaires","\xE9paules"],cam:{c:[0,.75,.05],h:1.75,l:2,az:48,el:9},T:[.5,1,.35,1.4],n:[["D\xE9part","Buste pench\xE9, dos plat, bras tendus sous les \xE9paules."],["Tirage","Tire les coudes vers l\u2019arri\xE8re, le buste reste fixe."],["Haut","La barre arrive au nombril, omoplates serr\xE9es."],["Descente","Contr\xF4le le retour jusqu\u2019aux bras tendus."]],ch:r=>({p:i,pr:[e],hd:[-28],...Tn("m",.15,.1,10),h:pn([n,t[1]-.605,t[2]-.02],s,r),e:[.45,.55,-1],t:it,w:[0],c:1,g:[0,I(4,-10,r)]})})}{let e={f:[.15,0,.12,0,10,0],k:[.25,0,1],t:it,w:[0],c:1,e:[1,0,-.4]};le("souleve-de-terre",{sexe:"m",objets:{barre:1},fort:["fessiers","ischios","lombaires"],aide:["quadriceps","trap\xE8zes","dorsaux","avant-bras"],cam:{c:[0,.85,0],h:2,l:2.05,az:48,el:9},T:[.6,1.5,.5,1.5],debut:.1,n:[["D\xE9part","Barre contre les tibias, dos plat, bras tendus."],["Mont\xE9e","Pousse le sol, la barre reste contre les jambes."],["Haut","Debout, hanches et genoux tendus, sans te pencher en arri\xE8re."],["Descente","Recule les hanches, puis plie les genoux une fois la barre pass\xE9e."]],ch:[[0,{...e,p:[0,.62,-.25],pr:[55],hd:[-30],h:[.33,.225,.125]}],[.45,{...e,p:[0,.87,-.21],pr:[48],hd:[-24],h:[.33,.52,.14]}],[.72,{...e,p:[0,.945,-.12],pr:[27],hd:[-12],h:[.33,.7,.155]}],[1,{...e,p:[0,.988,-.005],pr:[0],hd:[0],h:[.33,.835,.168]}]]})}{let e={f:[.12,0,.1,0,8,0],k:[.15,0,1],t:it,w:[0],c:1,e:[1,0,-.4]};le("souleve-de-terre-roumain",{sexe:"f",objets:{barre:1},fort:["ischios","fessiers"],aide:["lombaires","avant-bras"],cam:{c:[0,.78,0],h:1.85,l:2,az:48,el:8},T:[.5,1.6,.35,1.2],n:[["D\xE9part","Debout, barre contre les cuisses, genoux d\xE9verrouill\xE9s."],["Descente","Recule les hanches, dos plat, barre pr\xE8s des jambes."],["Bas","Arr\xEAte quand les ischios sont bien \xE9tir\xE9s."],["Remont\xE9e","Pousse les hanches vers l\u2019avant."]],ch:[[0,{...e,p:[0,.9,0],pr:[2],hd:[0],h:[.29,.8,.14]}],[.5,{...e,p:[0,.878,-.13],pr:[36],hd:[-14],h:[.29,.665,.13]}],[1,{...e,p:[0,.835,-.225],pr:[69],hd:[-26],h:[.29,.437,.135]}]]})}le("hip-thrust-barre",{sexe:"f",objets:{barre:{mousse:1},banc:{y:.4,w:1.05,l:.32,z:-.13,trans:1}},fort:["fessiers"],aide:["ischios","quadriceps"],cam:{c:[0,.42,.3],h:1.25,l:1.95,az:46,el:13},T:[.5,1,.6,1.3],n:[["D\xE9part","Haut du dos contre le banc, barre au pli des hanches."],["Mont\xE9e","Pousse dans les talons, menton rentr\xE9."],["Haut","Hanches tendues, tibias verticaux, pause d\u2019une seconde."],["Descente","Redescends sans poser les fesses."]],ch:t=>{let n=I(38,1,t),s=[0,.485-.36*ie(n),0+.36*te(n)],r=-(90-n),a=ft(s,r,[.37,-0,I(.175,.165,t)]);return{p:s,pr:[r],hd:[I(8,38,t)],f:[.17,0,.84,0,14,0],k:[.3,1,.2],h:a,e:[1,-.3,-.5],t:it,w:[0],c:1}}});{let i=[["D\xE9part","Bras tendus, \xE9paules \xE9tir\xE9es, buste droit."],["Tirage","Descends les \xE9paules, puis tire les coudes vers le bas."],["Bas",""],["Retour","Remonte lentement jusqu\u2019aux bras tendus."]];{let e=[0,.52,0];le("tirage-vertical-prise-large",{sexe:"m",objets:{poulie:{de:[0,2.16,.14],col:.78,prise:"barre",haut:2.25},banc:{y:.42,l:.4,z:.05,pieds:[.05]},cale:{t:.22,b:[.42,.74],fixe:1}},fort:["dorsaux"],aide:["biceps","trap\xE8zes","\xE9paules"],cam:{c:[0,1.05,.15],h:2.4,l:1.75,az:140,el:6},T:[.5,1.1,.35,1.5],n:i.map((t,n)=>n===2?["Bas","La barre arrive en haut de la poitrine, omoplates serr\xE9es."]:t),ch:t=>{let n=I(-3,-17,t),s=gt("m",e,n);return{p:e,pr:[n],hd:[I(-4,6,t)],f:[.16,0,.5,0,10,0],k:[.15,1,.4],h:pn([.43,s[1]+.635,.12],[.43,s[1]+0,s[2]+.225],t),e:[1,-.9,I(.15,-.25,t)],t:it,w:[0],c:1,g:[I(8,-6,t),0]}}})}{let e=[0,.5,0];le("tirage-vertical-prise-neutre",{sexe:"f",objets:{poulie:{de:[0,2.05,.2],col:.78,prise:"v",haut:2.15},banc:{y:.4,l:.4,z:.05,pieds:[.05]},cale:{t:.22,b:[.4,.74],fixe:1}},fort:["dorsaux"],aide:["biceps","trap\xE8zes"],cam:{c:[0,.98,.15],h:2.25,l:1.6,az:128,el:6},T:[.5,1.1,.35,1.5],n:i.map((t,n)=>n===2?["Bas","La poign\xE9e arrive en haut de la poitrine, coudes vers les poches."]:t),ch:t=>{let n=I(-2,-18,t),s=gt("f",e,n);return{p:e,pr:[n],hd:[I(-4,6,t)],f:[.14,0,.45,0,10,0],k:[.15,1,.4],h:pn([.05,s[1]+.565,.16],[.05,s[1]-.03,s[2]+.2],t),e:[.55,-1,-.35],t:[0,-.2*t,-1],w:[0],c:1,g:[I(8,-6,t),0]}}})}}{let i=[0,.45,0];le("rowing-assis-a-la-poulie",{sexe:"m",objets:{poulie:{de:[0,.62,1.12],col:1.3,prise:"v",haut:1.5},banc:{y:.35,l:.75,z:.05},plaque:{y:.322,z:.957,inc:-68}},fort:["dorsaux","trap\xE8zes"],aide:["biceps","lombaires","\xE9paules"],cam:{c:[0,.62,.45],h:1.45,l:1.9,az:62,el:10},T:[.5,1.1,.35,1.5],n:[["D\xE9part","Bras tendus, \xE9paules vers l\u2019avant, dos droit."],["Tirage","Redresse le buste et tire les coudes vers l\u2019arri\xE8re."],["Fin","La poign\xE9e arrive au nombril, omoplates serr\xE9es."],["Retour","Laisse les bras se tendre et \xE9tire les dorsaux."]],ch:e=>{let t=I(14,-4,e),n=gt("m",i,t),s=ft(i,t,[.05,.17,.215]);return{p:i,pr:[t],hd:[I(-10,2,e)],f:Jr(zt,.13,.32,.84,-68,6),k:[.15,1,0],h:pn([.05,n[1]-.17,n[2]+.575],s,e),e:[.35,-.9,-.7],t:[0,1,.1],w:[0],c:1,g:[0,I(8,-10,e)]}}})}{let i=[0,.56,0];le("leg-extension",{sexe:"f",objets:{banc:{y:.46,l:.42,z:.12,w:.42,inc:76,dos:.62,dz:-.11,dy:.04,pieds:[.1]},levier:{sens:1},poignees:{x:.27,y:.47,z:.02}},fort:["quadriceps"],aide:[],cam:{c:[0,.68,.3],h:1.5,l:1.6,az:62,el:9},T:[.5,1,.7,1.4],n:[["D\xE9part","Genoux dans l\u2019axe de la machine, rouleau devant les chevilles."],["Extension","Tends les jambes sans d\xE9coller le bassin."],["Haut","Une seconde de pause, jambes tendues."],["Descente","Freine le retour."]],ch:e=>({p:i,pr:[-13],hd:[8],f:yt(fn,i,.1,87,I(92,6,e),I(5,0,e)),k:[.02,1,.35],h:[.27,.475,.02],e:[.7,.2,-1],t:[0,0,1],w:[0,1,.35,-.9,0],c:1})})}{let i=[0,.56,0];le("leg-curl-assis",{sexe:"m",objets:{banc:{y:.455,l:.42,z:.12,w:.42,inc:80,dos:.66,dz:-.14,dy:.04,pieds:[.1]},levier:{sens:-1,e:.09},cale:{t:.2,e:.12,b:[.5,.62],fixe:1},poignees:{x:.27,y:.47,z:.04}},fort:["ischios"],aide:["mollets"],cam:{c:[0,.7,.35],h:1.6,l:1.75,az:62,el:9},T:[.5,1.1,.4,1.5],n:[["D\xE9part","Jambes presque tendues, cuisses cal\xE9es, buste l\xE9g\xE8rement pench\xE9."],["Flexion","Ram\xE8ne les talons sous le si\xE8ge."],["Bas","Marque un temps d\u2019arr\xEAt, genoux bien fl\xE9chis."],["Retour","Laisse les jambes se tendre lentement."]],ch:e=>({p:i,pr:[6],hd:[-4],f:yt(zt,i,.11,87,I(10,112,e),-4),k:[.02,1,.35],h:[.27,.475,.06],e:[.7,.2,-1],t:[0,0,1],w:[0,1,.35,-.9,0],c:1})})}{let i=[0,.63,0];le("leg-curl-allonge",{sexe:"f",objets:{banc:{y:.52,l:1.2,z:.2,w:.36},levier:{sens:-1,e:.09},poignees:{x:.2,y:.44,z:.62,bx:.14,by:.47}},fort:["ischios"],aide:["mollets"],cam:{c:[0,.62,-.05],h:1.3,l:1.95,az:118,el:12},T:[.5,1.1,.4,1.6],n:[["D\xE9part","\xC0 plat ventre, genoux juste au bord du banc."],["Flexion","Ram\xE8ne les talons vers les fesses."],["Haut","Les hanches restent coll\xE9es au banc."],["Descente","Descends lentement, presque jusqu\u2019aux jambes tendues."]],ch:e=>({p:i,pr:[90],hd:[-14],f:yt(fn,i,.1,-91,I(6,112,e),I(18,0,e)),k:[.02,-1,0],h:[.2,.455,.62],e:[1,.1,-.3],t:[0,0,1],w:[0,1,.2,-1,0],c:1})})}{let i=[0,.4,0],e=45;le("presse-a-cuisses",{sexe:"m",objets:{banc:{y:.3,l:.34,z:.06,w:.44,inc:38,dos:.86,dz:-.05,dy:.03,pieds:[.05]},presse:{inc:e,r0:[.6,.32]},poignees:{x:.3,y:.33,z:.08,by:.2}},fort:["quadriceps","fessiers"],aide:["ischios"],cam:{c:[0,.72,.3],h:1.75,l:2,az:74,el:9},T:[.5,1.5,.35,1.2],n:[["D\xE9part","Jambes presque tendues, pieds \xE0 largeur de hanches."],["Descente","Plie les genoux dans l\u2019axe des pieds."],["Bas","Bassin coll\xE9 au si\xE8ge, talons \xE0 plat."],["Pouss\xE9e","Pousse avec tout le pied, sans verrouiller les genoux."]],ch:t=>{let n=I(.875,.5,t),s=i[1]+n*ie(e)+0,r=i[2]+n*te(e);return{p:i,pr:[-52],hd:[16],f:Jr(zt,.17,s,r,-(180-e),-10),k:[.28,.75,-.6],h:[.3,.335,.08],e:[.7,.3,-1],t:[0,0,1],w:[0,1,.35,-.9,0],c:1}}})}le("mollets-debout",{sexe:"m",objets:{marche:{y:.12,l:.3,z:.235},epaulieres:{z:.62}},fort:["mollets"],aide:[],cam:{c:[0,1,.15],h:2.3,l:1.5,az:112,el:5},T:[.5,1.1,.6,1.3],n:[["Bas","Avant du pied sur la marche, talons sous le niveau de la marche."],["Mont\xE9e","Monte sur la pointe des pieds, jambes tendues."],["Haut","Une seconde de pause, tout en haut."],["Descente","Descends lentement jusqu\u2019\xE0 l\u2019\xE9tirement."]],ch:e=>{let t=I(-17,40,e),[n,s]=cs(zt,.12,.14,t),r=[0,n+.906,.02];return{p:r,pr:[0],hd:[0],f:[.1,.12,.14,t,5,0],k:[.05,0,1],h:[.165,r[1]+.6,.3],e:[.6,-1,.1],t:it,w:[0],c:1}}}),le("mollets-assis",{sexe:"f",objets:{marche:{y:.1,l:.24,z:.535},banc:{y:.42,l:.38,z:.02,w:.4,pieds:[0]},cale:{t:.1,e:.105,b:[.1,.78]}},fort:["mollets"],aide:[],cam:{c:[0,.66,.25],h:1.5,l:1.4,az:64,el:9},T:[.5,1,.6,1.3],n:[["Bas","Talons sous le niveau de la marche, coussin sur les cuisses."],["Mont\xE9e","Monte les talons le plus haut possible."],["Haut","Une seconde de pause, tout en haut."],["Descente","Descends lentement, sans rebond."]],ch:e=>{let t=I(-14,34,e);return{p:[0,.52,0],pr:[6],hd:[0],f:[.1,.1,.46,t,4,0],k:[.03,1,.6],h:[.13,I(.7,.77,e),.33],e:[.8,-.5,-.6],t:it,w:[0],c:.8}}});{let i=(t,n=.004)=>[[0,t],[1.6,{p:[t.p[0],t.p[1]+n,t.p[2]]}],[3.2,t]],e=(t,n)=>le(t,{T:[.5,1,.5,1],n:[[],[],[],[]],...n});{let t=[0,.262,0],n=gt("f",t,82);e("gainage-planche",{sexe:"f",objets:{tapis:{w:.75,l:1.9,z:-.1}},fort:["abdos"],aide:["obliques","\xE9paules","fessiers","quadriceps"],cam:{c:[0,.2,-.1],h:.95,l:1.95,az:62,el:11},k:i({p:t,pr:[82],hd:[-14],f:[.09,.012,-.87,74,0,0],k:[0,-1,0],h:[.15,.05,n[2]+.27],e:[.15,-1,-.5],t:[0,1,0],w:[0],c:1}),debut:1,etapes:[[0,"Position","Coudes sous les \xE9paules, corps droit de la t\xEAte aux talons.",.4],[1.6,"Maintien","Bassin rentr\xE9, abdos et fessiers serr\xE9s, respire.",2]]})}{let n=te(75),s=ie(75),r=[0,.415,0],a=(m,f)=>[r[0]+m*n-f*s,r[1]+m*s+f*n],o=a(-.207,.464),l=a(.207,.464),c=a(-.09,-.91),h=a(.035,-.91);e("gainage-lateral",{sexe:"m",objets:{tapis:{w:2,l:.8,z:.08}},fort:["obliques"],aide:["abdos","\xE9paules","fessiers"],cam:{c:[.15,.32,0],h:1.05,l:2.05,az:20,el:9},k:i({p:r,pr:[0,0,75],hd:[0],fR:[c[0]+.084,c[1]-.022,.12,0,0,75],fL:[h[0]+.084,h[1]-.022,.15,0,0,75],kL:[0,0,1],kR:[0,0,1],hR:[o[0]+.02,.055,.32],eR:[0,-1,-.4],tR:[0,1,0],wR:[0],cR:[1],hL:[l[0]+.6,l[1]-.07,.02],eL:[-.1,.6,-1],tL:[0,0,1],wL:[0],cL:[.15]}),debut:1,etapes:[[0,"Position","Coude sous l\u2019\xE9paule, pieds superpos\xE9s.",.4],[1.6,"Maintien","Bassin haut, corps align\xE9, respire.",2]]})}}{let i=[0,-.93],e=[0,1,0,0,1],t=s=>{let r=84-s,[a,o]=cs(zt,.012,i[1],r);return{p:[0,a+.91*ie(s),o+.91*te(s)],pr:[90-s],P:r}},n=gt("m",t(20.5).p,90-20.5);le("pompes",{sexe:"m",objets:{tapis:{w:.9,l:2.1,z:-.1}},fort:["pectoraux","triceps"],aide:["\xE9paules","abdos"],cam:{c:[0,.32,-.1],h:1.15,l:2,az:60,el:11},T:[.5,1.3,.25,1],n:[["D\xE9part","Mains sous les \xE9paules, corps gain\xE9."],["Descente","Coudes \xE0 45\xB0 du buste, le corps descend d\u2019un bloc."],["Bas","La poitrine arrive pr\xE8s du sol."],["Pouss\xE9e","Pousse le sol sans creuser le dos."]],ch:s=>{let r=t(I(20.5,4.5,s));return{p:r.p,pr:r.pr,hd:[-12],f:[.1,.012,i[1],r.P,0,0],k:[0,-1,0],h:[.29,.036,n[2]-.02],e:[.85,.4,-1],t:it,w:e,c:.02}}})}le("tractions-pronation",{sexe:"m",objets:{fixe:1},fort:["dorsaux"],aide:["biceps","trap\xE8zes","avant-bras","\xE9paules"],cam:{c:[0,1.55,-.05],h:2.45,l:1.9,az:146,el:0},T:[.5,1.1,.35,1.5],n:[["D\xE9part","Bras tendus, corps gain\xE9, \xE9paules actives."],["Mont\xE9e","Tire les coudes vers le bas, sans balancer les jambes."],["Haut","La poitrine monte vers la barre, menton au-dessus."],["Descente","Descends lentement jusqu\u2019aux bras tendus."]],ch:i=>{let e=I(-1,-17,i),t=[0,I(1.275,1.865,i),I(-.005,-.075,i)-0];return{p:t,pr:[e],hd:[I(0,-2,i)],f:yt(zt,t,.09,I(4,2,i),I(12,26,i),38),k:[.03,0,1],h:[.34,2.42,0],e:[1,-1,I(.3,-.1,i)],t:it,w:[0],c:1,g:[I(6,-8,i),0]}}});le("dips",{sexe:"m",objets:{paralleles:{x:.27,y:1.18}},fort:["triceps","pectoraux"],aide:["\xE9paules"],cam:{c:[0,1.12,0],h:2.2,l:1.6,az:52,el:4},T:[.5,1.3,.3,1.1],n:[["D\xE9part","Bras tendus, \xE9paules basses."],["Descente","Penche un peu le buste, coudes vers l\u2019arri\xE8re."],["Bas","Descends jusqu\u2019\xE0 avoir les coudes \xE0 90\xB0."],["Pouss\xE9e","Pousse jusqu\u2019aux bras tendus."]],ch:t=>{let n=I(8,30,t),s=[0,I(1.18+.602,1.18+.325,t),I(.02,.145,t)],r=[0,s[1]-.464*te(n)+.025*ie(n),s[2]-.464*ie(n)-.025*te(n)];return{p:r,pr:[n],hd:[I(-4,-16,t)],f:yt(zt,r,.09,I(6,2,t),I(62,82,t),30),k:[.03,0,1],h:[.27,1.18,0],e:[.25,.15,-1],t:[0,0,1],w:[0,1,.65,-.75,0],c:1,g:[I(-6,2,t),0]}}});{let i=[0,.9,-.02];le("face-pull",{sexe:"f",objets:{poulie:{de:[0,1.55,.92],col:1.05,prise:"corde",haut:2}},fort:["\xE9paules","trap\xE8zes"],aide:["dorsaux"],cam:{c:[0,.95,.3],h:2.15,l:1.75,az:60,el:7},T:[.5,1.1,.5,1.4],n:[["D\xE9part","Bras tendus devant toi, poulie \xE0 hauteur du visage."],["Tirage","Tire la corde vers le front, coudes hauts."],["Fin","Mains de chaque c\xF4t\xE9 de la t\xEAte, pouces vers l\u2019arri\xE8re."],["Retour","Tends les bras sans pencher le buste."]],ch:e=>{let t=gt("f",i,-3);return{p:i,pr:[-3],hd:[0],...Tn("f",.13),h:pn([.05,1.455,t[2]+.52],[.27,1.555,.12],e),e:[1,I(-.2,-.12,e),I(-.4,-.35,e)],t:[0,I(1,.35,e),I(.1,-1,e)],w:[0],c:1,g:[0,I(6,-10,e)]}}})}{let i=[.485,-.7],e=Jr(zt,-.1,i[0],i[1],168,0);le("squat-bulgare-halteres",{sexe:"m",objets:{halteres:1,banc:{y:.42,w:.95,l:.32,z:-.78,trans:1}},fort:["quadriceps","fessiers"],aide:["ischios"],cam:{c:[0,.8,-.18],h:1.95,l:1.65,az:58,el:8},T:[.5,1.5,.3,1.2],n:[["D\xE9part","Pied arri\xE8re pos\xE9 sur le banc, appui sur la jambe avant."],["Descente","Descends \xE0 la verticale, buste \xE0 peine pench\xE9."],["Bas","Cuisse avant \xE0 l\u2019horizontale, talon au sol."],["Remont\xE9e","Pousse dans le talon avant."]],ch:t=>{let n=[0,I(.955,.565,t),I(-.05,-.135,t)],s=I(4,17,t),r=gt("m",n,s);return{p:n,pr:[s],hd:[I(-2,-10,t)],fL:[.12,0,.32,0,6,0],kL:[.12,0,1],fR:e,kR:[-.03,-1,.8],h:[r[0]+.055,r[1]-.605,r[2]],e:[.3,0,-1],t:[0,0,1],w:[0],c:1}}})}{let i=(e,t,n,s)=>{let r=gt("f",e,t);return{p:e,pr:[t],hd:[-t],fL:[.1,0,.1,0,4,0],kL:[.06,0,1],fR:n,kR:s,h:[r[0]+.06,r[1]-.535,r[2]],e:[.3,0,-1],t:[0,0,1],w:[0],c:1}};le("fente-arriere-halteres",{sexe:"f",objets:{halteres:1},fort:["quadriceps","fessiers"],aide:["ischios","mollets"],cam:{c:[0,.78,-.2],h:1.85,l:1.65,az:58,el:8},T:[.5,1.5,.3,1.3],n:[["D\xE9part","Debout, halt\xE8res le long du corps."],["Recul","Recule une jambe et plie les deux genoux."],["Bas","Genou arri\xE8re pr\xE8s du sol, appui sur le talon avant."],["Retour","Pousse avec la jambe avant pour revenir debout."]],ch:[[0,i([0,.903,0],0,[-.1,0,.1,0,-4,0],[-.06,0,1])],[.28,i([.02,.885,-.03],3,[-.1,.07,-.18,28,-2,0],[-.05,0,1])],[.55,i([.01,.8,-.13],7,[-.1,.012,-.64,52,0,0],[-.03,-.3,1])],[1,i([0,.525,-.285],9,[-.1,0,-.735,60,0,0],[-.02,-.7,.8])]]})}var Yr=(i,e)=>e==="mains"?i.mainL.clone().add(i.mainR).multiplyScalar(.5):Array.isArray(e)?k(...e):e==="mainL"||e==="mainR"?i[e].clone():i.p[e].clone();{let i=Xe.halteres;Xe.halteres=e=>{let t=i();return e?.seul&&(t.children["LR".indexOf(e.seul)===0?1:0].visible=!1),t}}Xe.kettlebell=(i={})=>{let e=new Ge,t=(i.mains||"deux")==="LR"?["mainL","mainR"]:i.mains==="L"?["mainL"]:i.mains==="R"?["mainR"]:["mains"],n=t.map(s=>{let r=new Ge,a=ke(new Qn(.098,40,28),Se,0,-.185,0);a.scale.set(1,.95,1);let o=ke(new ei(.062,.015,14,40,Math.PI),lt,0,-.062,0),l=ke(new vi(.05,.062,.03,32),Se,0,-.275,0);r.add(a,o,l);for(let c of[-1,1]){let h=He(.015,lt);h.relie(k(c*.062,-.062,0),k(c*.075,-.13,0)),r.add(h)}return e.add(r),[s,r]});return e.userData.maj=s=>{for(let[r,a]of n){let o=Yr(s,r),l=r==="mainR"?"R":"L",c=r==="mains"?s.p["upperarm01.L"].clone().add(s.p["upperarm01.R"]).multiplyScalar(.5):s.p["upperarm01."+l],h=Array.isArray(i.sens)?k(...i.sens):i.sens==="haut"?k(0,1,0):i.sens==="bras"?o.clone().sub(c):k(0,-1,0);h.normalize();let m=r==="mains"?s.mainL.clone().sub(s.mainR):s.r[l].ax.clone().applyQuaternion(s["qm"+l]);m.addScaledVector(h,-m.dot(h)),m.length()<.05&&(m=k(1,0,0)),m.normalize();let f=h.clone().negate(),u=m.clone().cross(f);a.quaternion.setFromRotationMatrix(new ct().makeBasis(m,f,u)),a.position.copy(o)}},e};Xe.anneaux=(i={})=>{let e=new Ge,t=.105,n=["L","R"].map(l=>{let c=Rn(ke(new ei(t,.014,14,48),Sn)),h=He(.007,Se,8);return e.add(c,h),[l,c,h]}),s=i.y||2.75,r=i.z||0,a=et(.022,1.3,Se);a.position.set(0,s,r),e.add(a);for(let l of[-1,1])e.add(Dt(l*(i.poteau||1.05),0,s+.04,r,Se,.05));let o=He(.022,Se);return o.relie(k(-1.05,s,r),k(1.05,s,r)),e.add(o),e.userData.maj=l=>{for(let[c,h,m]of n){let f=k((c==="L"?1:-1)*(i.x||.27),s,r),u=l["main"+c],g=f.clone().sub(u).normalize(),S=l.r[c].ax.clone().applyQuaternion(l["qm"+c]);S.addScaledVector(g,-S.dot(g)),S.length()<.05&&(S=k(1,0,0)),S.normalize();let p=S.clone().cross(g);h.quaternion.setFromRotationMatrix(new ct().makeBasis(S,g,p)),h.position.copy(u).addScaledVector(g,t),m.relie(f,u.clone().addScaledVector(g,2*t))}},e};Xe.elastique=i=>{let e=new Ge,t=i.liens.map(([n,s])=>{let r=He(.007,Si,10);return e.add(r),[n,s,r]});if(i.poteau){let[n,s,r]=i.poteau;e.add(Dt(n,0,r||2,s,Se,.07),ke(new $e(.4,.03,.4),Se,n,.015,s))}return e.userData.maj=n=>{for(let[s,r,a]of t)a.relie(Yr(n,s),Yr(n,r))},e};Xe.miniband=i=>{let e=new Ge,t=He(.012,Si),n=He(.012,Si);return e.add(t,n),e.userData.maj=s=>{let r=c=>s.p["lowerleg01."+c].clone().lerp(s.p[(i.haut!=null?"upperleg01.":"foot.")+c],i.haut??i.t??.8),a=r("L"),o=r("R"),l=i.r||.06;for(let[c,h]of[[t,1],[n,-1]])c.relie(a.clone().add(k(.03,0,h*l)),o.clone().add(k(-.03,0,h*l)))},e};Xe.mur=i=>{let e=Sn.clone();e.transparent=!0;let t=i.l||2.2,n=i.h||2.4,s=i.x!=null?ke(new $e(.06,n,t),e,i.x+Math.sign(i.x||1)*.03,n/2,i.c||0):ke(new $e(t,n,.06),e,i.c||0,n/2,i.z+Math.sign(i.z||1)*.03);return s.castShadow=!1,s.userData.maj=(r,a,o)=>{let l=i.x!=null?Math.sin(o*Ke)*Math.sign(i.x||1):Math.cos(o*Ke)*Math.sign(i.z||1),c=1-.86*Ue(-.25,.15,l);e.opacity=c*.55,e.depthWrite=!1},s};Xe.box=i=>{let e=Yt(i.w||.6,i.h,i.l||.5,Se,.02);return e.position.set(i.x||0,(i.y||0)+i.h/2,i.z||0),e};Xe.box2=Xe.box3=Xe.box;Xe.rouleau=i=>{let e=et(i.r||.07,i.l||.45,Gt);return e.position.set(i.x||0,i.y??.07,i.z||0),Rn(e)};Xe.parallettes=(i={})=>{let e=new Ge,t=i.y||.2;for(let n of[-1,1]){let s=n*(i.x||.25),r=et(.017,.42,lt,"z");r.position.set(s,t,i.z||0),e.add(r);for(let a of[-.16,.16])e.add(Dt(s,0,t,(i.z||0)+a,Se,.03),ke(new $e(.24,.025,.035),Se,s,.0125,(i.z||0)+a))}return e};Xe.corde=()=>{let i=new Ge,e=36,t=Array.from({length:e},()=>{let n=He(.005,Sn,8);return i.add(n),n});return i.userData.maj=(n,s)=>{let r=s.B[0]*Ke,a=n.mainL,o=n.mainR,l=a.clone().add(o).multiplyScalar(.5),c=Math.cos(r)>0?I(.9,Math.max(.3,l.y-.012),Math.cos(r)**2):1,h=k(0,-Math.cos(r),-Math.sin(r)),m=u=>{let g=a.clone().lerp(o,u),S=Math.sin(Math.PI*u);return g.x+=(u<.5?1:-1)*.16*Math.sin(2*Math.PI*u)*(u<.5?1:-1),g.addScaledVector(h,c*Math.pow(S,.62))},f=m(0);t.forEach((u,g)=>{let S=m((g+1)/e);u.relie(f,S),f=S})},i};Xe.medmain=()=>{let i=Xe.medball();return i.userData.maj=e=>i.position.copy(Yr(e,"mains")),i};Xe.baton=(i={})=>{let e=Rn(et(i.r||.012,i.l||1.5,Sn));return e.userData.maj=t=>{e.position.copy(Yr(t,"mains")),e.quaternion.setFromUnitVectors(k(1,0,0),t.mainL.clone().sub(t.mainR).normalize())},e};Xe.barrebasse=i=>{let e=new Ge,t=i.l||1.8,n=et(.015,t,lt);n.position.set(0,i.y,i.z||0),e.add(n);for(let s of[-1,1])e.add(Dt(s*t/2,0,i.y+.05,i.z||0,Se,.05),ke(new $e(.06,.03,.6),Se,s*t/2,.015,i.z||0));return e};Xe.c1_bande=i=>{let e=new Ge,t=i.pied?3:4,n=Array.from({length:t},()=>{let s=He(.009,Si,10);return e.add(s),s});return e.userData.maj=s=>{if(i.pied){let r=i.pied,a=s.q["foot."+r],o=k(...i.de),l=m=>k(m,-.088,.055).applyQuaternion(a).add(s.p["foot."+r]),c=l(-.05),h=l(.05);n[0].relie(o.clone().add(k(-.012,0,0)),c),n[1].relie(o.clone().add(k(.012,0,0)),h),n[2].relie(c,h)}else{let r=(h,m)=>{let f=s.p["lowerleg01."+h],u=s.p["foot."+h],g=u.clone().sub(f).normalize(),S=k(0,g.z,-g.y);return S.y>0&&S.negate(),f.clone().lerp(u,.3).addScaledVector(S,.06).add(k(m,0,0))},a=r("L",.05),o=r("R",-.05),l=k(...i.de),c=k(-i.de[0],i.de[1],i.de[2]);n[0].relie(l,a),n[1].relie(c,o),n[2].relie(a,o),n[3].visible=!1}},e};Xe.c1_neutre=i=>{let e=new Ge,t=i.y,n=i.z,s=et(.015,2.3,lt);s.position.set(0,t,n),e.add(s);for(let r of[-1,1]){e.add(Dt(r*1.15,0,t+.08,n,Se,.06),ke(new $e(.08,.03,.7),Se,r*1.15,.015,n));let a=et(.015,n+.09,lt,"z");a.position.set(r*i.x,t,(n-.09)/2),e.add(a)}return e};{let i=(M,y,b)=>{let x=M(y)>0;for(let d=0;d<40;d++){let v=(y+b)/2;M(v)>0===x?y=v:b=v}return(y+b)/2},e=(M,y)=>Math.hypot(...M.map((b,x)=>b-y[x])),t=(M,y,b)=>{let x=ft([0,0,0],b,Xr[y]);return[0,M[0]-x[1],M[1]-x[2]]},n=(M,y,b,x)=>{let d=ft([0,0,0],y,[0,b,x]);return[0,M[0]-d[1],M[1]-d[2]]},s={m:.91,f:.833},r=(M,y,b,x)=>x?[M-.012*te(b)+.067*ie(b),y-.012*ie(b)-.067*te(b)]:[M,y],a=(M,y,b=s[M],x=-.93,d)=>(v,w=0)=>{let E=84-v,A=r(y,x,E,d),[R,L]=cs(Kt[M],A[0],A[1],E);return{p:[b*te(v)*ie(w),R+b*ie(v),L+b*te(v)*te(w)],pr:[90-v,w,0],P:E,b:A}},o=({s:M,yF:y=.012,hy:b,hx:x,by:d,bz:v,R:w,L:E,xF:A=.1,ht:R})=>{let L=a(M,y,E,-.93,R),C=i(N=>ft(L(N).p,90-N,[0,d,v])[1]-b,-35,60),F=ft(L(C).p,90-C,[0,d,v])[2],U=i(N=>e(gt(M,L(N).p,90-N),[x,b,F])-w,C,70);return{hz:F,bas:C,haut:U,C:L,pose(N,O=0){let B=L(I(U,C,N),O);return{p:B.p,pr:B.pr,hd:[-12],f:[A,...B.b,B.P,0,0],k:[0,-1,0]}}}},l=M=>({t:[-te(M),0,ie(M)],w:[0,1,ie(M),0,te(M)],c:.02}),c={t:[0,0,1],w:[0,1,.65,-.75,0],c:1},h=[.5,1.3,.25,1];{let M="f",y=o({s:M,yF:0,hy:.454,hx:.25,by:.38,bz:.165,R:.565});le("pompes-inclinees",{sexe:M,objets:{banc:{y:.43,w:.95,l:.32,z:y.hz+.09,trans:1}},fort:["pectoraux","triceps"],aide:["\xE9paules","abdos"],cam:{c:[0,.5,-.25],h:1.4,l:1.95,az:62,el:9},T:h,n:[["D\xE9part","Mains sur le banc, un peu plus larges que les \xE9paules, corps droit."],["Descente","Coudes \xE0 45\xB0 du buste, le corps descend d\u2019un bloc."],["Bas","La poitrine fr\xF4le le bord du banc."],["Pouss\xE9e","Pousse dans le banc en gardant les abdos serr\xE9s."]],ch:b=>({...y.pose(b),h:[.25,.454,y.hz],e:[.85,.4,-1],...l(0)})})}{let M="m",y=o({s:M,yF:.43,ht:1,hy:.036,hx:.29,by:.43,bz:.2,R:.59});le("pompes-declinees",{sexe:M,objets:{banc:{y:.43,w:.95,l:.32,z:-.98,trans:1},tapis:{w:.9,l:1.2,z:.45}},fort:["pectoraux","\xE9paules"],aide:["triceps","abdos"],cam:{c:[0,.38,-.02],h:1.25,l:2.2,az:62,el:10},T:h,n:[["D\xE9part","Pieds sur le banc, mains sous les \xE9paules, bassin align\xE9."],["Descente","Coudes \xE0 45\xB0 du buste, sans creuser le dos."],["Bas","La poitrine arrive pr\xE8s du sol."],["Pouss\xE9e","Repousse le sol, le bassin reste dans l\u2019axe."]],ch:b=>({...y.pose(b),hd:[-18],h:[.29,.036,y.hz],e:[.85,.4,-1],...l(0)})})}{let M="f",y=o({s:M,hy:.036,hx:.07,by:.33,bz:.175,R:.53});le("pompes-diamant",{sexe:M,objets:{tapis:{w:.9,l:2,z:-.12}},fort:["triceps","pectoraux"],aide:["\xE9paules","abdos"],cam:{c:[0,.3,-.12],h:1.1,l:1.9,az:42,el:15},T:h,n:[["D\xE9part","Pouces et index se touchent, mains sous le sternum."],["Descente","Les coudes reculent, proches du corps."],["Bas","La poitrine vient toucher les mains."],["Pouss\xE9e","Tends les bras, corps gain\xE9."]],ch:b=>({...y.pose(b),h:[.07,.036,y.hz],e:[.75,.3,-1],...l(-20)})})}{let M="m",x=o({s:M,hy:.036,hx:.55,by:.38,bz:.195,R:.6,xF:.13,L:.9}),d=.205,v=1.36;le("pompes-archer",{sexe:M,objets:{tapis:{w:1.5,l:2.1,z:-.1}},fort:["pectoraux","triceps"],aide:["\xE9paules","abdos"],cam:{c:[.05,.3,-.05],h:1.25,l:2.1,az:32,el:15},T:[.5,1.5,.3,1.2],n:[["D\xE9part","Mains tr\xE8s \xE9cart\xE9es, doigts tourn\xE9s vers l\u2019ext\xE9rieur."],["Descente","D\xE9place le corps vers un bras, l\u2019autre reste presque tendu."],["Bas","La poitrine arrive pr\xE8s de la main qui travaille."],["Pouss\xE9e","Repousse avec ce bras pour revenir au centre."]],ch:w=>{let E=w;return{...x.pose(E,Math.asin(d*E/v)/Ke),h:[.55,.036,x.hz],eL:[I(.85,.75,w),.5,-1],eR:[-.6,.9,-.9],...l(35)}}})}{let M="f",x=o({s:M,yF:0,hy:.21200000000000002,hx:.25,by:.28,bz:.105,R:.57});le("pompes-sur-parallettes",{sexe:M,objets:{parallettes:{x:.25,y:.2,z:x.hz}},fort:["pectoraux","triceps"],aide:["\xE9paules","abdos"],cam:{c:[0,.38,-.2],h:1.2,l:1.9,az:58,el:11},T:h,n:[["D\xE9part","Poignets droits, \xE9paules au-dessus des poign\xE9es."],["Descente","Coudes \xE0 45\xB0 du buste, corps gain\xE9."],["Bas","La poitrine descend sous le niveau des mains."],["Pouss\xE9e","Pousse jusqu\u2019aux bras tendus."]],ch:d=>({...x.pose(d),h:[.25,.2+.012,x.hz],e:[.6,.4,-1],...c})})}{let M="m",b=o({s:M,yF:0,hy:.26,hx:.27,by:.27,bz:.115,R:.655});le("pompes-aux-anneaux",{sexe:M,objets:{anneaux:{y:2.1,x:.36,z:b.hz,poteau:1.02}},fort:["pectoraux","triceps"],aide:["\xE9paules","abdos"],cam:{c:[0,.55,-.1],h:1.45,l:2.05,az:30,el:10},T:[.6,1.5,.3,1.3],n:[["D\xE9part","Bras tendus, anneaux tourn\xE9s vers l\u2019ext\xE9rieur."],["Descente","Garde les anneaux pr\xE8s du corps, coudes \xE0 45\xB0."],["Bas","La poitrine arrive au niveau des mains."],["Pouss\xE9e","Pousse et retourne les anneaux vers l\u2019ext\xE9rieur."]],ch:x=>{let d=I(55,-5,Ue(0,.75,x));return{...b.pose(x),h:[I(.25,.3,x),.26,b.hz],e:[.6,.4,-1],t:[ie(d),0,te(d)],w:[0,1,.65*te(d),-.75,-.65*ie(d)],c:1}}})}{let M="m",d=o({s:M,hy:.036,hx:.23,by:.33,bz:.205,R:.6,L:.848,xF:.36});le("pompes-a-un-bras",{sexe:M,objets:{tapis:{w:1.1,l:2.1,z:-.1}},fort:["pectoraux","triceps"],aide:["\xE9paules","abdos","obliques"],cam:{c:[0,.32,-.1],h:1.2,l:2,az:40,el:14},T:[.6,1.6,.25,1.3],n:[["D\xE9part","Pieds larges, une main sous l\u2019\xE9paule, l\u2019autre dans le dos."],["Descente","Coude pr\xE8s du corps, \xE9paules parall\xE8les au sol."],["Bas","Descends bas sans laisser tourner le bassin."],["Pouss\xE9e","Pousse d\u2019un bloc, abdos et fessiers serr\xE9s."]],ch:v=>{let w=d.pose(v,-Math.asin(.07575757575757576)/Ke),E=w.pr[0],A=ft([0,w.p[1],w.p[2]],E,[-.03,.16,-.098]);return{...w,hL:[.15,.036,d.hz],eL:[.55,.4,-1],tL:[-1,0,0],wL:[0,1,0,0,1],cL:.02,hR:[A[0]+w.p[0],A[1],A[2]],eR:[-1,.35,0],tR:[0,.1,1],wR:[0,1,1,0,0],cR:.2}}})}{let M="f",y=o({s:M,hy:.036,hx:.22,by:.14,bz:.17,R:.53});le("pompes-pseudo-planche",{sexe:M,objets:{tapis:{w:.9,l:2,z:-.12}},fort:["\xE9paules","pectoraux"],aide:["triceps","abdos"],cam:{c:[0,.28,-.12],h:1.05,l:1.9,az:66,el:11},T:h,n:[["D\xE9part","Mains au niveau des hanches, \xE9paules loin devant les mains."],["Descente","Garde les \xE9paules en avant, coudes vers l\u2019arri\xE8re."],["Bas","Le corps arrive pr\xE8s du sol, bien gain\xE9."],["Pouss\xE9e","Tends les bras sans reculer les \xE9paules."]],ch:b=>({...y.pose(b),h:[.22,.036,y.hz],e:[.5,.6,-1],...l(55)})})}let m=({s:M,yF:y,zF:b=0,ht:x,xF:d=.09,a0:v,a1:w,hx:E,R:A,tete:R,av:L})=>{let C=Kt[M],F=s[M],U=G=>{let q=84-G,ue=r(y,b,q,x),[me,j]=cs(C,ue[0],ue[1],q);return{p:[0,me+F*ie(G),j+F*te(G)],P:q,b:ue}},N=i(G=>ft(U(G).p,w,[0,R,0])[1]-.03,0,80),O=ft(U(N).p,w,[0,R,0])[2]-L,B=i(G=>e(gt(M,U(G).p,v),[E,.036,O])-A,N,88);return{hz:O,l0:B,l1:N,pose(G){let q=I(B,N,G),ue=U(q);return{p:ue.p,pr:[I(v,w,G)],f:[d,...ue.b,ue.P,0,0],k:[0,0,1],h:[E,.036,O],e:[.45,.35,-1],...l(0)}}}};{let M="m",y=m({s:M,yF:.012,a0:152,a1:146,hx:.27,R:.695,tete:.81,av:.17});le("pompes-piquees",{sexe:M,objets:{tapis:{w:.9,l:1.9,z:.55}},fort:["\xE9paules","triceps"],aide:["pectoraux","trap\xE8zes","abdos"],cam:{c:[0,.5,.6],h:1.4,l:1.75,az:66,el:9},T:h,n:[["D\xE9part","Hanches hautes, corps en V \xE0 l\u2019envers, bras tendus."],["Descente","Les \xE9paules avancent, coudes vers l\u2019arri\xE8re."],["Bas","La t\xEAte descend devant les mains."],["Pouss\xE9e","Repousse le sol vers le haut et l\u2019arri\xE8re."]],ch:b=>({...y.pose(b),hd:[I(6,0,b)]})})}{let M="f",b=m({s:M,yF:.5,ht:1,a0:172,a1:160,hx:.23,R:.59,tete:.77,av:.17});le("pompes-piquees-pieds-sureleves",{sexe:M,objets:{box:{w:.6,h:.5,l:.5,z:-.13}},fort:["\xE9paules","triceps"],aide:["pectoraux","trap\xE8zes","abdos"],cam:{c:[0,.6,.45],h:1.55,l:1.75,az:66,el:8},T:h,n:[["D\xE9part","Pieds sur la box, hanches au-dessus des \xE9paules, bras tendus."],["Descente","Buste presque vertical, coudes vers l\u2019arri\xE8re."],["Bas","Le haut du cr\xE2ne arrive juste devant les mains."],["Pouss\xE9e","Repousse le sol jusqu\u2019aux bras tendus."]],ch:x=>({...b.pose(x),hd:[I(6,0,x)]})})}{let M="m",y=zt,b=.3,x=22,d=(w,E)=>{let A=E+x;return w[2]-s.m*ie(E)+Math.max(...[-.03,-.075].map(L=>L*ie(A)-.078*te(A)))},v=(w,E)=>{let A=i(L=>d(t(w,M,L),L)-(b-.004),150,215),R=t(w,M,A);return{p:R,pr:[A],f:yt(y,R,.09,-A,2,x),k:[.02,0,-1],h:[.29,.036,0],e:[.45,.35,-1],...l(0)}};le("pompes-en-equilibre-au-mur",{sexe:M,objets:{mur:{z:b,l:1.8,h:2.3},tapis:{w:1,l:.8,z:-.1}},fort:["\xE9paules","triceps"],aide:["trap\xE8zes","pectoraux","abdos"],cam:{c:[0,1.05,.05],h:2.5,l:1.5,az:122,el:5},T:[.6,1.5,.35,1.3],n:[["D\xE9part","Dos au mur, talons en appui, bras tendus, corps gain\xE9."],["Descente","La t\xEAte avance devant les mains, coudes vers l\u2019arri\xE8re."],["Bas","T\xEAte et mains forment un tr\xE9pied au sol."],["Pouss\xE9e","Pousse fort, les talons glissent le long du mur."]],ch:w=>({...v([I(.68,.385,w),I(0,.155,Math.pow(w,.8))],w),hd:[I(-6,0,w)]})})}{let M="f",y=fn,b=.22,x=.2;le("pompes-en-equilibre-libres",{sexe:M,objets:{parallettes:{x:b,y:x,z:0}},fort:["\xE9paules","triceps"],aide:["trap\xE8zes","pectoraux","abdos"],cam:{c:[0,1.12,-.08],h:2.5,l:1.6,az:62,el:5},T:[.6,1.7,.35,1.5],n:[["D\xE9part","En \xE9quilibre, corps align\xE9 au-dessus des poign\xE9es."],["Descente","Les \xE9paules avancent, les jambes partent un peu en arri\xE8re."],["Bas","La t\xEAte arrive devant les mains, corps toujours gain\xE9."],["Pouss\xE9e","Repousse et ram\xE8ne les \xE9paules au-dessus des mains."]],ch:d=>{let v=I(181,155,d),w=t([x+.012+I(.605,.25,d),I(0,.165,Math.pow(d,.85))],M,v);return{p:w,pr:[v],hd:[I(-10,-14,d)],f:yt(y,w,.05,-v,2,48),k:[.02,0,-1],h:[b,x+.012,0],e:[.4,.35,-1],...c}}})}let f={m:[.622,.325,.02,.145],f:[.546,.29,.015,.125]},u=(M,y,b,x=8,d=30)=>{let v=I(x,d,y),[w,E,A,R]=f[M];return{p:t([b+I(w,E,y),I(A,R,y)],M,v),pr:[v],hd:[I(-4,-16,y)],k:[.03,0,1],h:[M==="m"?.27:.235,b,0],e:[.25,.15,-1],...c,g:[I(-6,2,y),0]}};{let M="f";le("dips-assistes-a-l-elastique",{sexe:M,objets:{paralleles:{x:.235,y:1.18},c1_bande:{de:[.235,1.18,-.09]}},fort:["triceps","pectoraux"],aide:["\xE9paules"],cam:{c:[0,1.1,0],h:2.3,l:1.6,az:54,el:4},T:[.5,1.3,.3,1.1],n:[["D\xE9part","Tibias sur l\u2019\xE9lastique tendu entre les barres, bras tendus."],["Descente","L\u2019\xE9lastique se tend et t\u2019aide, coudes vers l\u2019arri\xE8re."],["Bas","Coudes \xE0 90\xB0, sans rebondir sur l\u2019\xE9lastique."],["Pouss\xE9e","Pousse jusqu\u2019aux bras tendus."]],ch:x=>{let d=u(M,x,1.18);return{...d,f:yt(fn,d.p,.075,I(12,10,x),I(92,94,x),30)}}})}{let M="m",d=(A=0)=>[.1,.348,.09,A,5,0],v=(A,R)=>{let L=u(M,A,1.18);return{...L,...typeof R=="function"?R(L):R}},w=(A,R)=>L=>({f:yt(zt,L.p,.09,A,R,28)}),E=[.15,.3,.45,.6,.75,.9,1].map(A=>[1.5+5*A,v(A,w(I(8,6,A),I(76,84,A)))]);le("dips-negatifs",{sexe:M,objets:{paralleles:{x:.27,y:1.18},box:{w:.42,h:.348,l:.42,z:.08}},fort:["triceps","pectoraux"],aide:["\xE9paules"],cam:{c:[0,1.05,0],h:2.4,l:1.65,az:58,el:5},debut:3.5,n:[[],[],[],[]],etapes:[[0,"D\xE9part","Debout sur la box, bras tendus sur les barres.",.2],[1,"Descente lente","D\xE9colle les pieds et descends en 5 secondes.",4.2],[6.5,"Bas","Coudes \xE0 90\xB0, repose les pieds sur la box.",7.4],[7.4,"Remont\xE9e","Remonte avec les jambes, sans forcer sur les bras.",8.2]],k:[[0,v(0,{f:d(0)})],[.6,v(0,{f:d(0)})],[.85,v(0,{f:[.1,.348+.05,.09-.03,22,3,0]})],[1.15,v(0,{f:[.095,.348+.11,-.2,58,2,0]})],[1.5,v(0,w(8,72))],...E,[6.75,v(1,w(6,84))],[7.05,v(1,{f:[.095,.348+.15,-.16,45,2,0]})],[7.3,v(1,{f:[.1,.348+.05,.09-.03,18,4,0]})],[7.5,v(1,{f:d(0)})],[8.05,v(.5,{f:d(0)})],[8.6,v(0,{f:d(0)})],[9,v(0,{f:d(0)})]]})}{let M="m";le("dips-aux-anneaux",{sexe:M,objets:{anneaux:{y:2.6,x:.33,z:0,poteau:.95}},fort:["triceps","pectoraux"],aide:["\xE9paules","abdos"],cam:{c:[0,1.18,0],h:2.45,l:1.75,az:38,el:4},T:[.6,1.5,.3,1.4],n:[["D\xE9part","Bras tendus, anneaux pr\xE8s du corps, paumes vers l\u2019avant."],["Descente","Ram\xE8ne les paumes face \xE0 face, coudes vers l\u2019arri\xE8re."],["Bas","Coudes \xE0 90\xB0, anneaux pr\xE8s du buste."],["Pouss\xE9e","Pousse et finis paumes vers l\u2019avant."]],ch:b=>{let x=u(M,b,1.1,4,28),d=I(68,0,Ue(0,.7,b));return{...x,h:[I(.295,.28,b),1.1,I(.03,0,b)],t:[ie(d),0,te(d)],w:[0,1,.65*te(d),-.75,-.65*ie(d)],f:yt(zt,x.p,.08,I(6,4,b),I(8,40,b),34)}}})}le("dips-barre-droite",{sexe:"f",objets:{barrebasse:{y:1.25,l:1.7}},fort:["triceps","pectoraux"],aide:["\xE9paules","abdos"],cam:{c:[0,1.15,-.02],h:2.25,l:1.8,az:58,el:5},T:[.5,1.4,.3,1.2],n:[["D\xE9part","Bras tendus, barre contre les hanches, \xE9paules au-dessus."],["Descente","Penche le buste au-dessus de la barre, coudes vers l\u2019arri\xE8re."],["Bas","La barre arrive en haut du ventre, coudes bien fl\xE9chis."],["Pouss\xE9e","Pousse la barre vers le bas jusqu\u2019aux bras tendus."]],ch:x=>{let d=I(17,47,x),v=n([1.25,0],d,I(-.068,.235,x),I(.147,.139,x));return{p:v,pr:[d],hd:[I(-8,-24,x)],f:yt(fn,v,.07,I(-3,24,x),I(3,6,x),36),k:[.03,0,1],h:[.24,1.25+.012,0],e:[.3,.25,-1],t:it,w:[0,1,0,-.35,1],c:1}}}),le("dips-coreens",{sexe:"m",objets:{barrebasse:{y:1.25,l:1.7}},fort:["\xE9paules","triceps"],aide:["pectoraux","dorsaux","abdos"],cam:{c:[0,1.12,.05],h:2.35,l:1.85,az:66,el:5},T:[.6,1.7,.3,1.5],n:[["D\xE9part","Barre derri\xE8re les hanches, bras tendus."],["Descente","Le buste se penche, la barre glisse le long du dos."],["Bas","Arr\xEAte avant toute g\xEAne \xE0 l\u2019\xE9paule."],["Pouss\xE9e","Pousse la barre vers le bas pour remonter."]],ch:x=>{let d=I(-8,32,x),v=n([1.25,0],d,I(-.114,.2,x),I(-.118,-.115,x));return{p:v,pr:[d],hd:[I(0,-20,x)],f:yt(zt,v,.08,I(-6,-20,x),I(3,8,x),36),k:[.03,0,1],h:[.27,1.25+.012,0],e:[.3,I(.1,.9,x),I(-1,-.7,x)],t:it,w:[0,1,0,-.35,1],c:1}}});let g={m:[.722,.1],f:[.622,.085]},S=(M,y,{y:b=2.42,a0:x=-1,a1:d=-17,z1:v=-.055,haut:w,th:E=[4,10],kn:A=[6,14],x:R=.09,bas:L})=>{let C=I(x,d,y),F=t([b-(L??g[M][0]),.02],M,x),U=t([b-(w??g[M][1]),0],M,d);U[2]=v;let N=pn(F,U,y);return{p:N,pr:[C],hd:[I(0,-2,y)],f:yt(Kt[M],N,R,I(...E,y),I(...A,y),38),k:[.03,0,1],h:[.34,b,0],c:1,w:[0],t:it,g:[I(6,-8,y),0],e:[1,-1,I(.3,-.1,y)]}},p=[.5,1.1,.35,1.5],_={c:[0,1.55,-.05],h:2.45,l:1.9,az:146,el:0};le("tractions-supination",{sexe:"f",objets:{fixe:1},fort:["dorsaux","biceps"],aide:["avant-bras","trap\xE8zes"],cam:{..._,az:40},T:p,n:[["D\xE9part","Paumes vers toi, bras tendus, \xE9paules actives."],["Mont\xE9e","Tire les coudes vers le bas, devant le corps."],["Haut","Menton au-dessus de la barre, coudes pr\xE8s des c\xF4tes."],["Descente","Descends lentement jusqu\u2019aux bras tendus."]],ch:M=>({...S("f",M,{}),h:[.19,2.42,0],t:[1,0,0],e:[.3,-1,I(.7,.45,M)]})}),le("tractions-prise-neutre",{sexe:"m",objets:{c1_neutre:{x:.22,y:2.42,z:.2}},fort:["dorsaux"],aide:["biceps","trap\xE8zes","avant-bras"],cam:{..._,c:[0,1.42,-.05],h:2.75,az:128},T:p,n:[["D\xE9part","Paumes face \xE0 face, bras tendus, corps gain\xE9."],["Mont\xE9e","Tire les coudes vers les c\xF4tes."],["Haut","Menton au-dessus des poign\xE9es, omoplates basses."],["Descente","Descends lentement jusqu\u2019aux bras tendus."]],ch:b=>({...S("m",b,{y:2.42,bas:.735}),h:[.22,2.42,0],t:[0,0,-1],e:[I(.6,.45,b),-1,I(.6,.2,b)]})}),le("tractions-assistees-a-l-elastique",{sexe:"f",objets:{fixe:1,c1_bande:{pied:"L",de:[.12,2.42,.02]}},fort:["dorsaux"],aide:["biceps","trap\xE8zes","avant-bras"],cam:{..._,az:38},T:p,n:[["D\xE9part","Un pied dans l\u2019\xE9lastique, bras tendus."],["Mont\xE9e","Tire les coudes vers le bas, sans t\u2019\xE9lancer."],["Haut","Menton au-dessus de la barre."],["Descente","Freine jusqu\u2019aux bras tendus, sans rebond."]],ch:M=>{let y=S("f",M,{th:[14,20],kn:[6,8]}),b=I(-.075,0,M);y.p[2]+=b;let x=yt(fn,y.p,.095,I(16,22,M),I(5,6,M),6);return{...y,fL:x,fR:qs.f(yt(fn,y.p,.085,I(8,14,M),I(14,16,M),30)),kL:[.03,0,1],kR:[-.03,0,1],h:[.28,2.42,0]}}});{let M="m",x=(w,E={})=>{let A=S(M,w,{th:[2,2],kn:[70,70]});return{...A,...typeof E=="function"?E(A):E}},d=(w,E)=>A=>({f:yt(zt,A.p,.09,w,E,32)}),v=(w=0,E=0,A=0)=>({f:[.11,.45+E,.09+A,w,6,0],k:[.12,0,1]});le("tractions-negatives",{sexe:M,objets:{fixe:1,box:{w:.6,h:.45,l:.42,z:.09}},fort:["dorsaux"],aide:["biceps","trap\xE8zes","avant-bras"],cam:{c:[0,1.5,-.05],h:2.65,l:1.9,az:118,el:3},debut:4,n:[[],[],[],[]],etapes:[[0,"D\xE9part","Pieds sur la box, genoux fl\xE9chis, mains en pronation sur la barre.",.3],[.5,"Saut","Saute pour amener le menton au-dessus de la barre.",1.2],[1.75,"Descente lente","Freine pendant 5 secondes, sans \xE0-coup.",4.4],[6.8,"Bas","Bras tendus, repose les pieds et recommence.",8]],k:[[0,x(0,v())],[.55,x(0,v())],[.85,x(.34,v(38))],[.92,x(.45,v(50,.02))],[1.05,x(.68,w=>({f:yt(zt,w.p,.095,8,14,40)}))],[1.35,x(1,d(6,40))],[1.75,x(1,d(4,60))],...[.1,.25,.4,.55,.7,.85,1].map(w=>[1.75+5*w,x(1-w,d(I(4,2,w),I(60,74,w)))]),[7.1,x(0,d(2,74))],[7.45,x(0,{f:[.1,.45+.14,-.18,40,2,0],k:[.08,0,1]})],[7.75,x(0,v(14,.05,-.03))],[7.95,x(0,v())],[8.5,x(0,v())]]})}le("tractions-scapulaires",{sexe:"f",objets:{fixe:1},fort:["trap\xE8zes","dorsaux"],aide:["avant-bras"],cam:{c:[0,1.55,-.05],h:2.4,l:1.7,az:158,el:0},T:[.5,.9,.7,1.1],n:[["D\xE9part","Suspendu bras tendus, \xE9paules rel\xE2ch\xE9es vers les oreilles."],["Mont\xE9e","Abaisse et serre les omoplates, coudes verrouill\xE9s."],["Haut","Le corps monte de quelques centim\xE8tres, pause."],["Descente","Rel\xE2che lentement les \xE9paules."]],ch:M=>{let y=I(0,-9,M),b=t([2.42-I(.638,.576,M),I(.02,-.02,M)],"f",y);return{p:b,pr:[y],hd:[I(0,-4,M)],f:yt(fn,b,.08,I(3,8,M),6,38),k:[.03,0,1],h:[.28,2.42,0],t:it,w:[0],c:1,e:[1,-.3,.2],g:[I(17,-18,M),0]}}});let T=(M,y,{x:b,a1:x,by:d,bz:v,th:w,kn:E,bas:A})=>{let R=S(M,y,{a1:x}),L=S(M,0,{a1:x,bas:A}).p,C=n([2.42,0],x,d,v),F=pn(L,C,y);return F[2]=I(L[2],C[2],Math.pow(y,1.3))-.03*Math.sin(Math.PI*y),{...R,p:F,f:yt(Kt[M],F,.09,I(...w,y),I(...E,y),38),h:[b,2.42,0],e:[I(1,.6,y),-1,I(.3,-.55,y)],g:[I(6,-10,y),0]}};le("tractions-explosives",{sexe:"m",objets:{fixe:1},lent:.5,fort:["dorsaux"],aide:["biceps","trap\xE8zes","avant-bras","\xE9paules"],cam:{c:[0,1.55,-.05],h:3.05,l:2,az:124,el:0},T:[.4,.55,.08,1.1],n:[["D\xE9part","Bras tendus, corps gain\xE9, \xE9paules actives."],["Mont\xE9e","Tire le plus vite et le plus haut possible."],["Haut","La barre arrive vers le bas de la poitrine."],["Descente","Freine la descente avant de repartir."]],ch:M=>T("m",M,{x:.31,bas:.735,a1:-20,by:.29,bz:.175,th:[3,14],kn:[6,16]})}),le("tractions-poitrine-a-la-barre",{sexe:"f",objets:{fixe:1},fort:["dorsaux","trap\xE8zes"],aide:["biceps","avant-bras","\xE9paules"],cam:{..._,c:[0,1.6,-.05],h:2.75,l:1.95,az:120},T:[.5,1.1,.35,1.5],n:[["D\xE9part","Mains un peu plus larges que les \xE9paules, bras tendus."],["Mont\xE9e","Tire les coudes vers l\u2019arri\xE8re, ouvre la poitrine."],["Haut","Le haut de la poitrine touche la barre."],["Descente","Descends lentement jusqu\u2019aux bras tendus."]],ch:M=>T("f",M,{x:.27,a1:-24,by:.385,bz:.14,th:[3,14],kn:[6,18]})}),le("tractions-archer",{sexe:"m",objets:{fixe:1},fort:["dorsaux","biceps"],aide:["trap\xE8zes","avant-bras","\xE9paules"],cam:{c:[.05,1.45,-.05],h:2.75,l:2.1,az:158,el:0},T:[.5,1.3,.35,1.6],n:[["D\xE9part","Prise tr\xE8s large, bras tendus, corps gain\xE9."],["Mont\xE9e","Tire vers une main, l\u2019autre bras reste presque tendu."],["Haut","Menton au-dessus de la barre, pr\xE8s de la main qui tire."],["Descente","Reviens lentement au centre."]],ch:y=>{let b=S("m",y,{bas:.605,haut:.1}),x=.222*y,d=Ue(.15,.85,y),v=yt(zt,b.p,.09,I(4,10,y),I(6,14,y),38);return b.p[0]=x,{...b,fL:[v[0]+x,...v.slice(1)],fR:[x-.09,...v.slice(1)],h:[.56,2.42,0],eL:[I(1,.8,y),-1,I(.3,-.1,y)],eR:[-.5,-1,I(.3,-.2,y)],hR:[-.56,2.42+.012*d,0],tR:[I(1,.64,d),0,I(0,.77,d)],wR:[0,d,I(0,-.77,d),I(1,-.1,d),I(.1,.64,d)],cR:I(1,.6,d)}}}),le("tractions-en-l",{sexe:"f",objets:{fixe:1},fort:["dorsaux","abdos","fl\xE9chisseurs"],aide:["biceps","quadriceps","avant-bras"],cam:{c:[0,1.75,.2],h:2.25,l:2,az:62,el:0},T:p,n:[["D\xE9part","Bras tendus, jambes tendues \xE0 l\u2019horizontale."],["Mont\xE9e","Tire sans laisser descendre les pieds."],["Haut","Menton au-dessus de la barre, jambes toujours \xE0 l\u2019horizontale."],["Descente","Descends lentement, jambes fixes."]],ch:M=>{let y=S("f",M,{a0:4,a1:-14}),b=y.p;return b[2]+=I(-.12,-.045,M),{...y,p:b,h:[.28,2.42,0],f:yt(fn,b,.055,89,2,22),k:[.02,1,.1]}}}),le("tractions-aux-anneaux",{sexe:"m",objets:{anneaux:{y:2.95,x:.27,z:0,poteau:.95}},fort:["dorsaux"],aide:["biceps","trap\xE8zes","avant-bras","\xE9paules"],cam:{c:[0,1.55,-.05],h:3.1,l:2,az:132,el:0},T:p,n:[["D\xE9part","Bras tendus, paumes vers l\u2019avant."],["Mont\xE9e","Tire et laisse les anneaux tourner librement."],["Haut","Paumes face \xE0 face, menton au-dessus des mains."],["Descente","Descends lentement, les paumes reviennent vers l\u2019avant."]],ch:y=>{let b=I(0,90,Ue(.05,.85,y));return{...S("m",y,{y:2.3,bas:.735}),h:[I(.27,.25,y),2.3,0],t:[-te(b),0,-ie(b)],e:[I(1,.6,y),-1,I(.45,.1,y)]}}})}{let i=b=>k(...b),e=(b,x)=>i(Yn[b].h[x]),t={m:{},f:{}};for(let b of"mf"){let x=t[b],d=U=>e(b,U+".L");x.mid=d("upperleg01").add(e(b,"upperleg01.R")).multiplyScalar(.5),x.hx=d("upperleg01").x;let v=d("lowerarm01").sub(d("upperarm01")),w=d("wrist").sub(d("lowerarm01"));x.LA=v.length()+w.length(),x.L1=v.length(),x.L2=w.length();let E=d("wrist"),A=d("finger3-1"),R=d("finger5-1");x.fd=A.clone().sub(E).normalize(),x.a=d("finger2-1").sub(R).normalize(),x.pn=x.fd.clone().cross(x.a).normalize(),d("finger1-3").sub(A).dot(x.pn)<0&&x.pn.negate(),x.qh=dn(x.fd,x.a);let L=U=>A.clone().add(R).multiplyScalar(.5).lerp(E,U).sub(E);x.grip=L(.12).addScaledVector(x.pn,.03),x.palm=L(.35).addScaledVector(x.pn,.022);let C=d("foot"),F=d("toe1-1");x.th=d("lowerleg01").sub(d("upperleg01")).length(),x.sh=C.clone().sub(d("lowerleg01")).length(),x.ball=k(F.x*.55+C.x*.45,0,F.z-.005).sub(C),x.ay=C.y,x.kp=(F.z-C.z)/.155}let n=[.16,.2,.22,.22,.2],s=b=>Wt(b,0,0),r=(b,x)=>{let d=F=>e(b,F),v=i(x.p),w=Wt(...[0,1,2].map(F=>x.pr[F]||0)),E=w,A=d("root").sub(t[b].mid).applyQuaternion(w).add(v),R="root",L={};["spine05","spine04","spine03","spine02","spine01"].forEach((F,U)=>{A=d(F).sub(d(R)).applyQuaternion(E).add(A),E=E.clone().multiply(Wt(...[0,1,2].map(N=>(x.sp?.[N]||0)*n[U]))),R=F,L[F]=A});let C=d("upperarm01.L").sub(d("spine01")).applyQuaternion(E).add(A);return L.q=E,L.head=d("head").sub(d("spine01")).applyQuaternion(E).add(A).add(k(0,.08,0).applyQuaternion(E)),L.ep=F=>{let U=F.clone().sub(C),N=Ot(U.length()/t[b].LA);U.normalize().applyQuaternion(E.clone().invert());let O=Ue(-.2,1,U.y)*30*N+(x.g?.[0]||0),B=Ot(U.z,-.6,1)*16*N+(x.g?.[1]||0),G=(j,ee)=>E.clone().multiply(an().setFromAxisAngle(k(0,0,1),O*j*Ke)).multiply(an().setFromAxisAngle(k(0,1,0),-B*ee*Ke)),q=G(.62,.8),ue=G(1,1),me=d("clavicle.L").sub(d("spine01")).applyQuaternion(E).add(A);return me.add(d("shoulder01.L").sub(d("clavicle.L")).applyQuaternion(q)),me.add(d("upperarm01.L").sub(d("shoulder01.L")).applyQuaternion(ue))},L},a=(b,x,d,v,w)=>{let E=t[b],A=i(v).normalize(),R=d.clone();R.addScaledVector(A,-R.dot(A)).normalize();let L=E.pn.clone().applyQuaternion(ai(dn(R,A),E.qh)),C=R.clone().cross(L).normalize(),F=w[1]||0;F>0?R=R.lerp(k(w[2],w[3],w[4]).normalize(),F).normalize():R.applyAxisAngle(C,(w[0]||0)*Ke);let U=ai(dn(R,A),E.qh);return x.clone().sub(E.grip.clone().lerp(E.palm,F).applyQuaternion(U))},o=(b,x,d,v,{hf:w=0,kn:E=0,b:A=0,b2:R=A,pf:L=45,plat:C})=>{let F=t[b],U=w-d,N=U-E,O=v==="L"?1:-1,B=k(x[0]+O*F.hx,x[1],x[2]),G=(Q,he)=>k(O*ie(he),-te(Q)*te(he),ie(Q)*te(he)),q=B.clone().addScaledVector(G(U,A),F.th*.9985),ue=q.clone().addScaledVector(G(N,R),F.sh*.9985),me=-N+L,j=[me,0,0],ee=s(me);if(C){let Q=G(N,R),he=k(0,ie(N),te(N)),be=Q.clone().negate().cross(he);ee=an().setFromRotationMatrix(new ct().makeBasis(be.normalize(),Q.clone().negate(),be.clone().cross(Q.clone().negate()))).multiply(s(L));let ce=new yn().setFromQuaternion(ee,"YXZ");j=[ce.x/Ke,ce.y/Ke,ce.z/Ke]}let pe=F.ball.clone();pe.x*=O;let se=ue.clone().add(pe.applyQuaternion(ee));return{hip:B,K:q,N:ue,q:ee,f:[se.x,se.y,se.z,...j],k:[O*.08,ie(U),te(U)]}},l=(b,x,d,v,w)=>{let E=k(),A=(O,B)=>E.addScaledVector(O,B),R=i(x),L=(O,B,G=.5)=>O.clone().lerp(B,G),C=0,F=(O,B)=>{A(O,B),C+=B};F(R.clone().lerp(b.spine04,.6),.142),F(L(b.spine03,b.spine02),.139),F(L(b.spine01,d.clone().setX(0)).lerp(b.spine02,.15),.216),F(b.head,.081);let U=d.clone().setX(0),N=v.clone().setX(0);F(L(U,N),.1);for(let O of w)F(L(O.hip,O.K,.43),.1),F(L(O.K,O.N,.43),.0465),F(O.N,.0145);return E.multiplyScalar(1/C)},c=(b,x)=>{let d=t[b],v=i(x.H),w=x.sg||1,E=[0,0,0,0,1].map((se,Q)=>x.w?.[Q]??se),A=x.t||it,R=x.g||[0,0],L=d.LA*.998,C=[0,v.y-w*.95,v.z],F=k(.2,v.y-w*.6,v.z),U=k(0,w,0),N=x.phi!=null?ie(x.phi):0,O,B,G,q=()=>({p:C,pr:[x.pr],sp:x.sp||[0],g:R}),ue=1;for(let se=0;se<60;se++){let Q;if(x.hs!=null){let Le=F.z;F=k(F.x,v.y+x.hs,v.z+N),ue=1}else{Q=a(b,v,U,A,E);let Le=Ot((Q.x-F.x)/L,-.8,.8),Ae=Math.sqrt(1-Le*Le);N=Ot(N,-.95,.95),U=k(Le,w*Ae*Math.sqrt(1-N*N),-Ae*N);let K=Q.clone().addScaledVector(U,-L);if(x.dist!=null&&x.dist<1){let fe=K.clone().sub(v);F=v.clone().addScaledVector(fe,x.dist),F.x=K.x}else F=K}O=r(b,q());let he=O.ep(v).sub(i(C)),be=C,ce=N;if(C=[0,F.y-he.y,F.z-he.z],F.x=he.x,O=r(b,q()),B=["L","R"].map(Le=>o(b,C,x.pr,Le,x["j"+Le]||x.j||{})),G=l(O,C,F,v,B),x.phi==null){let Le=G.z-(v.z+(x.cz||0));N-=Le*(x.hs!=null?.95:.95/L)}if(se>2&&Math.abs(N-ce)<2e-5&&Math.abs(C[1]-be[1])+Math.abs(C[2]-be[2])<4e-5)break}let me=v.clone().sub(F).normalize(),j=[0,-me.z*w,Math.abs(me.y)],ee=typeof x.E=="function"?x.E(me):x.E||[x.e?.[0]??.9,j[1]*(x.e?.[1]??.6),j[2]*(x.e?.[1]??.6)],pe={p:C,pr:[x.pr],sp:[0,0,0].map((se,Q)=>x.sp?.[Q]||0),hd:[0,0,0].map((se,Q)=>x.hd?.[Q]||0),h:[v.x,v.y,v.z],e:ee,t:A,w:E,c:x.c??1,g:R,fL:B[0].f,fR:B[1].f,kL:B[0].k,kR:B[1].k};return Object.defineProperty(pe,"x",{value:{S:F,G:B,cm:G,T:O}}),pe},h=(b,x=1.6)=>[0,.5,1,.5,0].map((d,v)=>[v*x/2,b(d)]),m=(b,x,d,v)=>p(b,{T:[.5,1,.5,1],n:[[],[],[],[]],debut:1,...x,etapes:[[0,...d,.4],[1.6,...v,2]]}),f=(b,x)=>Array.from({length:b+1},(d,v)=>{let w=v/b;return[w,x(w*w*(3-2*w))]}),u=(b,x)=>{let d=0;for(;d<b.length-2&&x>b[d+1][0];)d++;let v=N=>{let O=b[N-1],B=b[N+1];return O&&B?(B[1]-O[1])/(B[0]-O[0]):0},[w,E]=b[d],[A,R]=b[d+1],L=A-w,C=Ot((x-w)/L),F=C*C,U=F*C;return(2*U-3*F+1)*E+(U-2*F+C)*L*v(d)+(3*F-2*U)*R+(U-F)*L*v(d+1)},g=2.42,S=(b,x,d)=>Array.isArray(b)?b.map((v,w)=>S(v,x[w],d)):typeof b=="object"?Object.fromEntries(Object.keys(b).map(v=>[v,S(b[v],x[v]??b[v],d)])):I(b,x,d),p=(b,{k:x,...d})=>{if(typeof x!="function")return le(b,{k:x,...d});le(b,{...d,k:[]});let v;Object.defineProperty(En[En.length-1],"k",{enumerable:!0,configurable:!0,get:()=>v??(v=x()),set:w=>{v=w}})};{let b={c:[0,2.02,.18],h:1.5,l:2.35,az:62,el:4},x={H:[.27,g,0],pr:-90,hd:[6]},d=(A,R)=>c(A,{...x,...R}),v=["dorsaux","abdos"],w=["trap\xE8zes","avant-bras","\xE9paules","triceps"],E=(A,R,L=1.9)=>h(C=>d(A,{...R,sp:[(R.sp?.[0]||0)+L*C],pr:(R.pr||-90)-L*.4*C}));m("front-lever-groupe",{sexe:"m",objets:{fixe:1},fort:v,aide:w,cam:{...b,l:1.7,h:1.45,c:[0,2.05,-.05]},k:()=>E("m",{pr:-103,sp:[26],hd:[8],j:{hf:122,kn:138,b:3,b2:-4}})},["Position","Bras tendus, genoux contre la poitrine, dos \xE0 l\u2019horizontale."],["Maintien","Pousse la barre vers les hanches, omoplates abaiss\xE9es, respire."]),m("front-lever-groupe-avance",{sexe:"f",objets:{fixe:1},fort:v,aide:w,cam:{...b,l:1.75,h:1.45,c:[0,2.05,-.02]},k:()=>E("f",{sp:[4],j:{hf:90,kn:95,b:2,b2:-3}})},["Position","Hanches ouvertes \xE0 90\xB0, cuisses verticales, dos bien plat."],["Maintien","Bras tendus, garde les \xE9paules et les hanches \xE0 la m\xEAme hauteur."]),m("front-lever-une-jambe",{sexe:"m",objets:{fixe:1},fort:v,aide:[...w,"fl\xE9chisseurs"],cam:b,k:()=>E("m",{sp:[4],jL:{hf:2,kn:2,b:-2},jR:{hf:112,kn:130,b:2,b2:-2}})},["Position","Une jambe tendue dans l\u2019axe du corps, l\u2019autre genou vers la poitrine."],["Maintien","Hanches hautes, bras tendus, abdos serr\xE9s."]),m("front-lever-ecarte",{sexe:"f",objets:{fixe:1},fort:v,aide:[...w,"fessiers"],cam:{...b,az:48,el:-8},k:()=>E("f",{sp:[4],j:{hf:3,kn:1,b:36,plat:1,pf:50}})},["Position","Jambes tendues et bien \xE9cart\xE9es, dans le plan du corps."],["Maintien","Bassin rentr\xE9, bras tendus, corps \xE0 l\u2019horizontale."]),m("front-lever",{sexe:"m",objets:{fixe:1},fort:v,aide:[...w,"fessiers"],cam:b,k:()=>E("m",{sp:[3],pr:-92,hd:[4],j:{hf:3,kn:1,b:-3,pf:50}})},["Position","Corps droit \xE0 l\u2019horizontale sous la barre, bras tendus."],["Maintien","Omoplates abaiss\xE9es, abdos et fessiers serr\xE9s, respire."]),p("rowing-front-lever-groupe",{sexe:"f",objets:{fixe:1},fort:["dorsaux","trap\xE8zes"],aide:["biceps","abdos","\xE9paules","avant-bras"],cam:{...b,l:1.7,h:1.45,c:[0,2.05,-.05]},T:[.6,1,.35,1.5],n:[["D\xE9part","Front lever group\xE9, bras tendus, dos horizontal."],["Tirage","Tire la barre vers les hanches, coudes vers le bas."],["Haut","Le dos reste horizontal, omoplates serr\xE9es."],["Descente","Redescends lentement jusqu\u2019aux bras tendus."]],k:()=>kn(f(12,A=>d("f",{pr:-101,sp:[22],hd:[8],H:[.29,g,0],dist:I(1,.7,A),g:[0,I(4,-10,A)],E:[I(.9,.75,A),I(-.3,-1,A),I(.55,.35,A)],j:{hf:126,kn:142,b:3,b2:-4}})),[.6,1,.35,1.5])}),p("montees-en-front-lever-groupe",{sexe:"m",objets:{fixe:1},fort:["dorsaux","abdos"],aide:["trap\xE8zes","fl\xE9chisseurs","avant-bras","triceps"],cam:{c:[0,1.45,.02],h:2.75,l:1.8,az:62,el:2},T:[.6,1.5,.7,1.8],n:[["D\xE9part","Suspendu, bras tendus, \xE9paules actives."],["Mont\xE9e","Regroupe les genoux et bascule en arri\xE8re, bras tendus."],["Haut","Dos \xE0 l\u2019horizontale, genoux \xE0 la poitrine."],["Descente","Freine la descente sans plier les bras."]],k:()=>kn(f(14,A=>{let R=Ue(0,.8,A);return d("m",{pr:I(0,-102,A),sp:[I(0,24,R)],hd:[I(0,8,A)],j:{hf:I(2,122,R),kn:I(4,138,Ue(0,.7,A)),b:I(-2,3,A),b2:I(-2,-4,A),pf:45}})}),[.6,1.5,.7,1.8])})}{let b={c:[0,2.02,-.18],h:1.5,l:2.35,az:62,el:4},x=(E,A)=>c(E,{H:[.25,g,0],pr:90,hd:[-14],...A}),d=["dorsaux","\xE9paules"],v=["lombaires","fessiers","abdos","biceps","avant-bras"],w=(E,A,R=1.9)=>h(L=>x(E,{...A,sp:[(A.sp?.[0]||0)-R*L],pr:(A.pr||90)+R*.4*L}));m("back-lever-groupe",{sexe:"f",objets:{fixe:1},fort:d,aide:v,cam:{...b,l:1.7,c:[0,1.98,.05]},k:()=>w("f",{sp:[6],pr:88,j:{hf:112,kn:128,b:3,b2:-3}})},["Position","Dos plat face au sol, genoux sous la poitrine, bras tendus derri\xE8re toi."],["Maintien","Respire et arr\xEAte d\xE8s que l\u2019\xE9paule tire."]),m("back-lever",{sexe:"m",objets:{fixe:1},fort:d,aide:v,cam:b,k:()=>w("m",{sp:[0],j:{hf:0,kn:1,b:-3,pf:50}})},["Position","Corps droit face au sol, bras tendus derri\xE8re toi."],["Maintien","Fessiers serr\xE9s, bassin rentr\xE9, respire."])}{let b=[.6,3.4,.6,3.2],x=f(28,w=>w).map(([w])=>w),d=[[0,0],[.28,-70],[.55,-172],[.8,-235],[1,-264]],v=w=>{let E=w,A=u(d,E),R=u([[0,4],[.25,112],[.55,124],[.8,112],[1,88]],E),L=u([[0,6],[.22,132],[.55,138],[.8,130],[1,112]],E),C=2.2,F=c("m",{H:[.27,C,0],pr:A,sp:[u([[0,0],[.3,24],[.6,24],[1,6]],E)],hd:[u([[0,0],[.4,6],[.7,0],[1,-10]],E)],t:[0,0,-1],j:{hf:R,kn:L,b:0,b2:-3,pf:45}});for(let U=0;U<3;U++){let N=i(F.h).sub(F.x.S).normalize();F=c("m",{H:[.27,C,0],pr:A,sp:F.sp,hd:F.hd,t:[-.25,N.z,-Math.abs(N.y)],j:{hf:R,kn:L,b:0,b2:-3,pf:45},e:[.6,1]})}return F};p("skin-the-cat",{sexe:"m",objets:{anneaux:{y:3}},fort:["dorsaux","\xE9paules"],aide:["abdos","fl\xE9chisseurs","pectoraux","avant-bras"],cam:{c:[0,1.5,0],h:3.1,l:2,az:62,el:3},T:b,n:[["D\xE9part","Suspendu aux anneaux, bras tendus."],["Rotation","Groupe les genoux et passe les jambes entre les bras."],["\xC9tirement","Descends les hanches derri\xE8re toi, sans forcer sur l\u2019\xE9paule."],["Retour","Remonte les hanches et reviens par le m\xEAme chemin."]],k:()=>kn(x.map(w=>{let E=w;return[E,v(.5*(E+E*E*(3-2*E)))]}),b)})}{let d=[0,1,.55,-.83,0],v=(C,F)=>c(C,{sg:-1,H:[.23,.3,0],pr:90,hd:[-24],g:[0,16],t:[0,0,1],w:d,E:[.45,.2,-1],...F}),w={parallettes:{x:.23,y:.3}},E=["\xE9paules","abdos"],A=["pectoraux","triceps","biceps","trap\xE8zes"],R={c:[0,.58,-.12],h:1.4,l:2.1,az:62,el:7},L=(C,F,U=1.9)=>h(N=>v(C,{...F,sp:[(F.sp?.[0]||0)+U*N],pr:(F.pr||90)-U*.5*N}));m("planche-groupee",{sexe:"f",objets:w,fort:E,aide:A,cam:{...R,l:1.5,h:1.25,c:[0,.55,.02]},k:()=>L("f",{pr:78,sp:[24],j:{hf:120,kn:134,b:2,b2:-3}})},["Position","Bras tendus, \xE9paules devant les mains, genoux \xE0 la poitrine."],["Maintien","Repousse les barres pour \xE9carter les omoplates, respire."]),m("planche-groupee-avancee",{sexe:"m",objets:w,fort:E,aide:A,cam:{...R,l:1.65,h:1.3,c:[0,.58,0]},k:()=>L("m",{pr:87,sp:[4],j:{hf:84,kn:112,b:2,b2:-3}})},["Position","Dos plat, hanches ouvertes et \xE0 hauteur d\u2019\xE9paules."],["Maintien","Penche les \xE9paules plus loin devant, bras verrouill\xE9s."]),m("planche-ecartee",{sexe:"f",objets:w,fort:E,aide:[...A,"fessiers"],cam:{...R,az:42,el:16},k:()=>L("f",{sp:[6],pr:86,j:{hf:-3,kn:1,b:38,plat:1,pf:50}})},["Position","Jambes tendues et larges, corps \xE0 l\u2019horizontale."],["Maintien","Forte inclinaison des \xE9paules, bassin rentr\xE9, bras tendus."]),m("planche",{sexe:"m",objets:w,fort:E,aide:[...A,"fessiers"],cam:R,k:()=>L("m",{sp:[6],pr:86,j:{hf:-3,kn:1,b:-3,pf:50}})},["Position","Corps droit \xE0 l\u2019horizontale, \xE9paules loin devant les mains."],["Maintien","Bras verrouill\xE9s, omoplates pouss\xE9es, fessiers serr\xE9s."]),p("pompes-en-planche-groupee",{sexe:"m",objets:w,fort:["\xE9paules","triceps"],aide:["pectoraux","abdos","biceps"],cam:{...R,l:1.6,h:1.3,c:[0,.55,.02]},T:[.6,1.5,.25,1.1],n:[["D\xE9part","Planche group\xE9e, bras tendus, \xE9paules devant les mains."],["Descente","Plie les coudes vers l\u2019arri\xE8re, le corps descend d\u2019un bloc."],["Bas","Les hanches restent \xE0 hauteur d\u2019\xE9paules."],["Pouss\xE9e","Pousse jusqu\u2019aux bras tendus sans lever le bassin."]],k:()=>kn(f(12,C=>v("m",{pr:80,sp:[20],dist:I(1,.66,C),g:[0,I(16,2,C)],E:[I(.45,.4,C),I(.2,.75,C),-1],j:{hf:124,kn:140,b:-2,b2:0}})),[.6,1.5,.25,1.1])})}let _=(b,x,d,v,w={})=>{let E=t[b],A=d==="plat"?-x:w.pf??0,R={b:w.b??-1,pf:A},L=o(b,[0,0,0],x,"L",R),C;if(d==="pointe")C=[0,(w.y??.012)-L.f[1],v-L.f[2]];else{let N=k(0,-E.ay+.03,-.045*E.kp).applyQuaternion(s(x+A)),O=d==="plat"?E.ay:.03-N.y,B=d==="plat"?v:v-N.z;C=[0,O-L.N.y,B-L.N.z]}let F=o(b,C,x,"L",R),U=o(b,C,x,"R",R);return{p:C,pr:[x],fL:F.f,fR:U.f,kL:F.k,kR:U.k}},T=(b,x,d)=>{let v=b(x),w=b(d);if(v*w>0)return Math.abs(v)<Math.abs(w)?x:d;for(let E=0;E<30&&Math.abs(d-x)>1e-4;E++){let A=E%3===2?(x+d)/2:x-v*(d-x)/(w-v),R=b(A);if(Math.abs(R)<1e-6)return A;R*v>0?(x=A,v=R):(d=A,w=R)}return Math.abs(v)<Math.abs(w)?x:d},M=(b,x,d)=>r(b,x).ep(d),y=(b,x,d,v,w,E)=>T(A=>{let R=M(b,x(A),d),L=d.clone().sub(R).normalize();return a(b,d,L,v,[0,0,0,0,1]).distanceTo(R)-t[b].LA*.997},w,E);{let b=A=>({..._("m",-(90-A),"talon",1,{pf:28,b:-2}),g:[0,2]}),d=b(33),v=i(ft(d.p,d.pr[0],[.33,.345,.178])),w=y("m",b,v,it,2,27),E=[.6,1,.35,1.5];p("tractions-australiennes",{sexe:"m",objets:{barrebasse:{y:v.y,z:v.z}},fort:["dorsaux","trap\xE8zes"],aide:["biceps","\xE9paules","abdos","avant-bras"],cam:{c:[0,.5,.3],h:1.35,l:2.25,az:58,el:9},T:E,n:[["D\xE9part","Sous la barre basse, bras tendus, corps droit, appui sur les talons."],["Tirage","Tire la poitrine vers la barre, le corps monte d\u2019un bloc."],["Haut","La poitrine touche la barre, omoplates serr\xE9es."],["Descente","Redescends lentement jusqu\u2019aux bras tendus."]],k:()=>kn(f(12,A=>{let R=I(w,33,A);return{...b(R),hd:[I(4,0,A)],h:[v.x,v.y,v.z],e:[I(1,.8,A),-1,I(.2,.35,A)],t:it,w:[0],c:1,g:[0,I(2,-12,A)]}}),E)})}{let x=F=>({..._("f",-(90-F),"talon",.95,{pf:28,b:-1}),g:[0,2]}),v=x(40),w=i(ft(v.p,v.pr[0],[.225,.22,.075])),E=2.75-w.y,A=F=>[F,2.75-Math.sqrt(E*E-(F-.225)**2),w.z],R=i(A(.2)),L=y("f",x,R,[0,0,-1],2,34),C=[.6,1,.35,1.5];p("rowing-aux-anneaux",{sexe:"f",objets:{anneaux:{y:2.75,z:w.z,x:.225}},fort:["dorsaux","trap\xE8zes"],aide:["biceps","\xE9paules","abdos","avant-bras"],cam:{c:[0,.72,.25],h:1.75,l:2.15,az:58,el:8},T:C,n:[["D\xE9part","Bras tendus, corps gain\xE9, appui sur les talons."],["Tirage","Tire les anneaux vers les c\xF4tes, coudes pr\xE8s du corps."],["Haut","Anneaux de chaque c\xF4t\xE9 du buste, omoplates serr\xE9es."],["Retour","Redescends lentement. Avance les pieds pour durcir."]],k:()=>kn(f(12,F=>{let U=I(L,40,F);return{...x(U),hd:[I(4,0,F)],h:A(I(.2,.225,F)),e:[I(.5,.3,F),-1,I(.2,.35,F)],t:[0,0,-1],w:[0],c:1,g:[0,I(2,-12,F)]}}),C)})}{let x=({s:A,sgn:R,mode:L,s0:C,e0:F,e1:U=F,b0:N,b1:O,x:B,dz:G,pf:q,z:ue=0,g:me})=>{let j=t[A],ee=Zr[A][1],pe=Ae=>({..._(A,R*(90-Ae),L,ue,{pf:q,b:-1}),g:[0,me||0]}),se=(Ae,K,fe)=>{let ge=pe(Ae),_e=i(ft(ge.p,ge.pr[0],[B,.464,.5])),ve;for(let Ze=0;Ze<6;Ze++){let Fe=M(A,ge,_e),st=i(ft([0,0,0],ge.pr[0],[0,ie(fe),te(fe)])),ht=i(ft([0,0,0],ge.pr[0],[0,ie(fe+K),te(fe+K)]));ve=Fe.clone().addScaledVector(st,j.L1),_e=ve.clone().addScaledVector(ht,ee),_e.x=B}return{q:ge,H:_e}},Q=se(C,N,F).H,he=k(B,2.9,Q.z+G),be=he.distanceTo(Q),ce=28,Le=[C];for(let Ae=1;Ae<=ce;Ae++){let K=I(N,O,Ae/ce),fe=I(F,U,Ae/ce),ge=Fe=>se(Fe,K,fe).H.distanceTo(he)-be,_e=Le[Ae-1],ve=ge(_e),Ze=_e;for(let Fe=1;Fe<=60;Fe++){let st=_e+Fe*.25,ht=_e-Fe*.25;if(ge(st)*ve<=0){Ze=T(ge,_e+(Fe-1)*.25,st);break}if(ge(ht)*ve<=0){Ze=T(ge,ht,_e-(Fe-1)*.25);break}}Le.push(Ze)}return{An:he,Lt:be,tab:Le,f:Ae=>{let K=I(N,O,Ae),fe=I(F,U,Ae),ge=Ae*ce,_e=Math.min(ce-1,Math.floor(ge)),ve=I(Le[_e],Le[_e+1],ge-_e),{q:Ze,H:Fe}=se(ve,K,fe),st=ft([0,0,0],Ze.pr[0],[0,-te(fe)+.5*ie(fe),ie(fe)+.5*te(fe)]);return{...Ze,h:[Fe.x,Fe.y,Fe.z],e:[.12,st[1],st[2]],w:[0],c:1}}}},d=x({s:"m",sgn:-1,mode:"plat",s0:46,e0:5,b0:12,b1:126,x:.2,dz:.28}),v=[.6,1.2,.35,1.6];p("curl-aux-anneaux",{sexe:"m",objets:{anneaux:{y:2.9,z:d.An.z,x:.2}},fort:["biceps"],aide:["avant-bras","\xE9paules","abdos"],cam:{c:[0,.98,-.35],h:2.25,l:2.1,az:46,el:6},T:v,n:[["D\xE9part","Pench\xE9 en arri\xE8re, bras tendus, paumes vers le haut."],["Flexion","Plie seulement les coudes, ils restent \xE0 hauteur d\u2019\xE9paules."],["Fin","Les mains arrivent au front, corps toujours gain\xE9."],["Retour","Tends les bras lentement, sans casser aux hanches."]],k:()=>kn(f(14,A=>({...d.f(A),t:[1,0,0],hd:[I(2,4,A)]})),v)});let w=x({s:"f",sgn:1,mode:"pointe",s0:56,e0:-6,e1:4,b0:4,b1:104,x:.17,dz:-.04,pf:-6,g:4}),E=[.6,1.5,.3,1.1];p("extension-triceps-aux-anneaux",{sexe:"f",objets:{anneaux:{y:2.9,z:w.An.z,x:.17}},fort:["triceps"],aide:["\xE9paules","abdos","avant-bras"],cam:{c:[0,.8,.55],h:1.95,l:2.1,az:38,el:7},T:E,n:[["D\xE9part","Pench\xE9 vers l\u2019avant, bras tendus sur les anneaux."],["Descente","Plie seulement les coudes, ils restent fixes et serr\xE9s."],["Bas","Les mains arrivent au niveau du front, corps gain\xE9."],["Extension","Tends les bras sans \xE9carter les coudes."]],k:()=>kn(f(14,A=>({...w.f(A),t:it,hd:[I(-10,-14,A)]})),E)})}{let b=[0,1,0,0,1],x=.036,d=-1,v=t.m,w=U=>.012+.045*Ue(72,104,U),E=U=>{let N=k(0,v.ball.y,v.ball.z).applyQuaternion(s(U));return[w(U)-N.y,d-N.z]},A=(U,N,O)=>c("m",{sg:-1,H:[.21,x,O],pr:N,phi:U,t:it,w:b,g:[0,I(6,14,Ue(5,24,U))],hd:[-14],E:[.5,.15,-1],c:.02,j:{b:-1,pf:0}}),R=(U,N)=>{let[O]=E(N),B=T(G=>A(U,G,0).x.G[0].N.y-O,55,95);return[B,E(N)[1]-A(U,B,0).x.G[0].N.z]},L=R(5,43)[1],C=U=>{let N=U<=5?43:T(q=>R(U,q)[1]-L,43,112),[O]=R(U,N),B=A(U,O,L),G=B.fL[0];return{...B,fL:[G,w(N),d,N,0,0],fR:[-G,w(N),d,N,0,0]}},F=[.6,1.6,1.4,1.6];p("inclinaison-planche",{sexe:"m",objets:{tapis:{w:.9,l:2.1,z:-.2}},fort:["\xE9paules"],aide:["pectoraux","abdos","biceps","triceps"],cam:{c:[0,.36,-.15],h:1.2,l:2.1,az:66,el:9},T:F,n:[["D\xE9part","Position de pompe, bras tendus, corps gain\xE9."],["Avance","Avance les \xE9paules devant les poignets, sans plier les bras."],["Maintien","Repousse le sol, bassin rentr\xE9, respire."],["Retour","Recule lentement les \xE9paules au-dessus des mains."]],k:()=>kn(f(12,U=>C(I(5,21,U))),F)})}{let b="f",x=t.f,d=k(.185,.036,0),v=[0,1,.12,0,1],w=E=>{let A=0,R,L=[90+1*E],C=[44+1.5*E],F=[4,12];for(let U=0;U<30;U++){let N=[0,0,0],O=k(0,.365+.004*E,.14+A);for(let me=0;me<8;me++){let j=M(b,{p:N,pr:L,sp:C,g:F},d);N=[0,N[1]+O.y-j.y,N[2]+O.z-j.z]}let B=r(b,{p:N,pr:L,sp:C,g:F}),G=B.ep(d),q=["L","R"].map(me=>{let j=me==="L"?1:-1,ee=k(j*x.hx,N[1],N[2]),pe=k(j*.235,G.y+.035,G.z-.115),se=pe.clone().sub(ee).normalize();pe.copy(ee).addScaledVector(se,x.th*.9985);let Q=k(j*.05,N[1]-.1,0),he=Q.clone().sub(pe),be=(x.sh*.9985)**2-he.x**2-he.y**2;Q.z=pe.z-Math.sqrt(be);let ce=128,Le=x.ball.clone();Le.x*=j;let Ae=Q.clone().add(Le.applyQuaternion(s(ce))),K=pe.clone().sub(ee.clone().lerp(Q,.5));return{hip:ee,K:pe,N:Q,f:[Ae.x,Ae.y,Ae.z,ce,0,0],k:[K.x,K.y,K.z]}}),ue=l(B,N,G,d,q);R={p:N,pr:L,sp:C,hd:[-46],h:[d.x,d.y,d.z],e:[.45,.35,-1],t:[-1,0,.12],w:v,c:.02,g:F,fL:q[0].f,fR:q[1].f,kL:q[0].k,kR:q[1].k},A-=(ue.z-.02)*.8}return R};m("crow-pose",{sexe:"f",objets:{tapis:{w:.9,l:1.5,z:-.1}},fort:["\xE9paules","abdos"],aide:["triceps","avant-bras","fl\xE9chisseurs","pectoraux"],cam:{c:[0,.42,-.05],h:1.1,l:1.35,az:52,el:10},k:()=>h(w)},["Position","Mains \xE0 plat, coudes fl\xE9chis, genoux pos\xE9s sur l\u2019arri\xE8re des bras."],["Maintien","Poids vers l\u2019avant, pieds d\xE9coll\xE9s, regard devant les mains."])}{let b=[0,1,0,0,1],x=.036,d=(w,E)=>c(w,{sg:-1,H:[.21,x,0],t:it,w:b,E:[.8,0,-.7],c:.02,g:[10,0],hd:[8],...E}),v=(w,E,A)=>{let R=t[w],L=null;for(let[C,F]of A<0?[[-R.ay+.02,.214*R.kp],[-R.ay+.045,.205*R.kp]]:[[-R.ay+.035,-.076*R.kp],[-R.ay+.065,-.07*R.kp]]){let U=k(0,C,F).applyQuaternion(E.q).add(E.N);(L==null||A*U.z>A*L)&&(L=U.z)}return L};{let E=(N,O,B={})=>d(N,{pr:180-O,phi:-O,sp:[2],j:{hf:0,kn:1,b:-2,pf:42},...B}),A=N=>T(O=>v(N,E(N,O).x.G[0],-1)- -.235-.004,-3,12),R=A("f");m("equilibre-ventre-au-mur",{sexe:"f",objets:{mur:{z:-.235}},fort:["\xE9paules","abdos"],aide:["trap\xE8zes","triceps","fessiers","avant-bras"],cam:{c:[0,1.08,-.05],h:2.45,l:1.5,az:62,el:5},k:()=>h(N=>E("f",R,{g:[10+3*N,0]}))},["Position","Mains pr\xE8s du mur, face au mur, pointes de pieds en appui."],["Maintien","Pousse le sol, \xE9paules pr\xE8s des oreilles, corps en ligne."]);let L=A("m"),C=T(N=>E("m",N).x.cm.z-.004,-6,L+4),F=(N,O=0)=>E("m",I(L,C,N),{sp:[I(2,0,N)]}),U=[[0,0],[.8,0],[1.1,.18],[1.4,.62],[1.7,.95],[1.95,1.04],[2.3,.98],[2.8,1.02],[3.3,.99],[3.8,1],[4.1,.82],[4.5,.35],[4.8,.06],[5,0],[5.8,0]];p("decolles-d-equilibre-au-mur",{sexe:"m",objets:{mur:{z:-.235}},fort:["\xE9paules","avant-bras"],aide:["abdos","trap\xE8zes","triceps","fessiers"],cam:{c:[0,1.15,-.05],h:2.65,l:1.6,az:80,el:5},T:[.5,1,.5,1],n:[[],[],[],[]],debut:2.8,k:()=>U.map(([N,O])=>[N,F(O)]),etapes:[[0,"D\xE9part","Ventre au mur, corps en ligne, pointes de pieds en appui.",.3],[.8,"D\xE9coll\xE9","Appuie dans les doigts et ram\xE8ne les pieds au-dessus des mains.",1.4],[1.9,"\xC9quilibre","Tiens 2 secondes sans toucher le mur, bras tendus.",2.8],[3.8,"Retour","Repose doucement les pieds sur le mur.",4.5]]})}{let E=(U,N=0,O=0)=>d("f",{pr:180+U,phi:U,sp:[-3],hd:[-6],jL:{hf:N,kn:1+N*.5,b:-1,pf:32},jR:{hf:O,kn:1+O*.5,b:-1,pf:32}}),A=T(U=>v("f",E(U).x.G[0],1)-.215+.004,-3,14),R=(U,N)=>T(O=>E(O,U,N).x.cm.z-.03,-8,A+6),L=R(0,0),C=U=>I(A,L,U),F=[[0,0,0,0],[.8,0,0,0],[1.4,0,16,0],[1.9,0,16,0],[2.3,.35,14,1],[2.7,.85,7,4],[3.1,1,.5,1],[3.6,1.03,0,0],[4.1,.98,0,0],[4.6,1,0,0],[5,.75,3,0],[5.4,.2,3,0],[5.65,0,2,0],[6,0,0,0],[6.6,0,0,0]];p("equilibre-dos-au-mur",{sexe:"f",objets:{mur:{z:.215}},fort:["\xE9paules","abdos"],aide:["trap\xE8zes","triceps","avant-bras","fessiers"],cam:{c:[0,1.08,.05],h:2.5,l:1.6,az:102,el:5},T:[.5,1,.5,1],n:[[],[],[],[]],debut:3.6,k:()=>F.map(([U,N,O,B])=>[U,E(C(N),O,B)]),etapes:[[0,"D\xE9part","Dos au mur, bras tendus, talons en appui.",.3],[.8,"Un pied","D\xE9colle un pied, puis l\u2019autre.",1.7],[2.7,"\xC9quilibre","Corps en ligne, corrige avec les doigts.",3.6],[4.6,"Retour","Repose les talons sur le mur.",5.4]]})}}{let b=Kt.m,x=.27,d=[x,g,0],v=(R,L,C,F,{pf:U=42,...N})=>({p:R,pr:[L],f:yt(b,R,.1,C,F,U),k:[.05,0,1],h:d,t:it,c:1,...N}),w={sp:[0],hd:[0],e:[1,-.3,.5],w:[0,0,0,0,1]},E={c:[0,1.42,-.05],h:2.75,l:2,az:56,el:2,suit:[0,1.245,0],fs:[0,.62,0]};p("muscle-up-negatif",{sexe:"m",fondu:1,objets:{fixe:1},fort:["dorsaux","pectoraux","triceps"],aide:["biceps","avant-bras","abdos","\xE9paules"],cam:E,T:[.5,1,.5,1],n:[[],[],[],[]],debut:4.1,etapes:[[0,"D\xE9part","En appui au-dessus de la barre, bras tendus.",.3],[.8,"Descente","Penche le buste et plie les coudes vers l\u2019arri\xE8re.",2],[3,"Transition","Freine le plus longtemps possible, barre contre le buste.",4.1],[5.4,"Fin","Continue lentement jusqu\u2019aux bras tendus.",6.6]],k:[[0,v([0,2.565,-.165],12,2,3,{sp:[2],hd:[-6],e:[.5,.1,-1],w:[0,1,0,-.35,1]})],[.8,{}],[2.4,v([0,2.28,-.36],30,2,10,{sp:[10],hd:[0],e:[.25,.3,-1],w:[0,1,0,-.35,1]})],[3.6,v([0,2.17,-.39],30,10,18,{sp:[14],hd:[0],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]})],[4.7,v([0,1.95,-.3],-4,20,12,{sp:[6],hd:[4],e:[.55,-.6,-.8],w:[0,0,0,0,1]})],[5.7,v([0,1.62,-.13],-14,16,6,{sp:[2],hd:[2],e:[.8,-1,.1]})],[7.2,v([0,1.238,-.005],0,3,2,w)],[7.9,{}]]}),Xe.c2_elastique=()=>{let R=new Ge,L=7,C=[1,-1].map(()=>Array.from({length:L},()=>{let N=He(.008,Si,10);return R.add(N),N})),F=He(.008,Si,10),U=et(.026,.05,Si);return U.position.set(0,g,0),R.add(F,U),R.userData.maj=N=>{let O=(be,ce,Le,Ae)=>k(0,ce,Le).applyQuaternion(N.q[Ae||be]).add(N.p[be]).setX(0),B=N.p["foot.L"].clone().add(N.p["foot.R"]).multiplyScalar(.5).setX(0),G=N.q["foot.L"],q=k(0,-.098,.085).applyQuaternion(G).add(B),ue=k(0,-.03,.135).applyQuaternion(G).add(B),me=be=>{let ce=N.p["upperleg01.L"].clone().lerp(N.p["lowerleg01.L"],be).setX(0),Le=k(0,0,.088).applyQuaternion(N.q["upperleg01.L"]);return ce.add(Le)},j=[O("head",0,.135),O("head",-.06,.125),O("spine01",.03,.2),O("spine01",-.06,.195),O("spine03",0,.17),O("root",.03,.2),me(.25),me(.6),me(.95)].filter(be=>be.y<g-.03&&be.y>ue.y),ee=[k(0,g-.02,.012)],pe=ee[0];for(j.push(ue);pe!==ue;){let be=null,ce=-1e9;for(let Le of j)if(Le.y<pe.y-1e-4){let Ae=(Le.z-pe.z)/(pe.y-Le.y);Ae>ce+1e-9&&(ce=Ae,be=Le)}if(!be)break;ee.push(be),pe=be}let se=[0];for(let be=1;be<ee.length;be++)se.push(se[be-1]+ee[be].distanceTo(ee[be-1]));let Q=be=>{let ce=1;for(;ce<ee.length-1&&be>se[ce];)ce++;return ee[ce-1].clone().lerp(ee[ce],Ot((be-se[ce-1])/(se[ce]-se[ce-1]||1)))},he=[...ee];C.forEach((be,ce)=>{let Le=ce?-1:1,Ae=(K,fe)=>K.clone().setX(Le*I(.012,.115,fe));be.forEach((K,fe)=>{fe<he.length-1?(K.visible=!0,K.relie(Ae(he[fe],se[fe]/se[se.length-1]),Ae(he[fe+1],se[fe+1]/se[se.length-1]))):fe===he.length-1?(K.visible=!0,K.relie(Ae(ue,1),Ae(q,1))):K.visible=!1})}),F.relie(q.clone().setX(.115),q.clone().setX(-.115))},R};let A=(R={})=>({pf:4,...R});p("muscle-up-a-l-elastique",{sexe:"m",lent:.5,objets:{fixe:1,c2_elastique:1},fort:["dorsaux","pectoraux","triceps"],aide:["biceps","avant-bras","abdos","\xE9paules"],cam:E,T:[.5,1,.5,1],n:[[],[],[],[]],debut:1.75,etapes:[[0,"Suspension","Pieds dans l\u2019\xE9lastique, bras tendus, corps gain\xE9.",0],[.5,"Tirage","Tire fort la barre vers le bas des c\xF4tes.",1.05],[1.4,"Bascule","Passe les deux coudes ensemble derri\xE8re la barre, sans tra\xEEner.",1.75],[2,"Pouss\xE9e","Tends les bras jusqu\u2019au soutien.",2.7],[3.3,"Descente","Reviens par le m\xEAme chemin en freinant.",4.2]],k:[[0,v([0,1.238,-.03],-3,10,4,A(w))],[.5,{}],[.8,v([0,1.33,-.06],-14,18,5,A({sp:[6],hd:[4]}))],[1.12,v([0,1.66,-.15],-22,22,6,A({sp:[8],hd:[6],e:[.8,-1,.1]}))],[1.42,v([0,2,-.3],-4,18,10,A({sp:[6],hd:[6],e:[.55,-.6,-.8]}))],[1.68,v([0,2.19,-.39],32,10,14,A({sp:[14],hd:[0],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]}))],[1.98,v([0,2.28,-.35],30,4,8,A({sp:[10],e:[.25,.3,-1],w:[0,1,0,-.35,1]}))],[2.65,v([0,2.565,-.165],12,4,4,A({sp:[2],hd:[-6],e:[.5,.1,-1]}))],[3.3,{}],[3.9,v([0,2.28,-.35],30,4,8,A({sp:[10],hd:[0],e:[.25,.3,-1]}))],[4.25,v([0,2.17,-.39],30,10,14,A({sp:[14],e:[.3,.45,-1],w:[-20,.5,0,-.4,1]}))],[4.6,v([0,1.95,-.3],-4,18,10,A({sp:[6],hd:[4],e:[.55,-.6,-.8],w:[0,0,0,0,1]}))],[5.05,v([0,1.62,-.13],-14,16,6,A({hd:[2],e:[.8,-1,.1]}))],[5.8,v([0,1.238,-.03],-3,10,4,A(w))],[6.2,{}]]})}{let v=1.3499999999999996,w=N=>O=>u(N,O),E=[[0,-.6,0,0,4,4,0,.24,0,0],[.5,-.6,0,0,4,4,0,.24,0,0],[1,-.43,-12,3,16,8,4,.235,0,0],[1.45,-.18,-16,6,28,14,6,.21,-.05,.03],[1.8,0,2,12,38,26,4,.19,-.14,.06],[2.1,.15,26,16,46,34,-4,.195,-.12,.05],[2.5,.3,24,12,36,28,-6,.215,-.05,.02],[3.2,.614,6,2,3,4,-4,.25,0,0],[4,.614,6,2,3,4,-4,.25,0,0],[4.7,.3,24,12,36,28,-6,.215,-.05,.02],[5.2,.15,26,16,46,34,-4,.195,-.12,.05],[5.6,0,2,12,38,26,4,.19,-.14,.06],[6.1,-.18,-12,6,26,14,4,.21,-.05,.03],[6.7,-.43,-6,3,12,6,2,.235,0,0],[7.4,-.6,0,0,4,4,0,.24,0,0],[7.8,-.6,0,0,4,4,0,.24,0,0]],A=N=>E.map(O=>[O[0],O[N]]),R=[[-.6,[0,0,-1]],[-.17,[-.5,0,-.87]],[.03,[-1,0,-.1]],[.15,[-.9,0,.45]],[.29,[-.5,0,.87]],[.6,[-.1,0,1]]],L=[[-.6,[30,0]],[-.17,[25,0]],[.03,[0,.6]],[.15,[0,1]],[.6,[0,1]]],C=(N,O)=>N[0][1].map((B,G)=>u(N.map(([q,ue])=>[q,ue[G]]),O)),F=N=>{let[O,B,G,q,ue,me,j,ee,pe]=[1,2,3,4,5,6,7,8,9].map(he=>{let be=A(he),ce=0;for(;ce<be.length-2&&N>be[ce+1][0];)ce++;let Le=st=>{let ht=be[st-1],bt=be[st],W=be[st+1];if(!ht||!W)return 0;let Bt=(bt[1]-ht[1])/(bt[0]-ht[0]),pt=(W[1]-bt[1])/(W[0]-bt[0]);return Bt*pt<=0?0:2*Bt*pt/(Bt+pt)},[Ae,K]=be[ce],[fe,ge]=be[ce+1],_e=fe-Ae,ve=Ot((N-Ae)/_e),Ze=ve*ve,Fe=Ze*ve;return(2*Fe-3*Ze+1)*K+(Fe-2*Ze+ve)*_e*Le(ce)+(3*Ze-2*Fe)*ge+(Fe-Ze)*_e*Le(ce+1)}),se=C(L,O),Q=1-Ue(.03,.35,O);return c("m",{H:[j,3.55-Math.sqrt(v*v-(j-.24)**2-pe*pe),pe],hs:O,cz:ee-pe,pr:B,sp:[G],hd:[me],j:{hf:q,kn:ue,b:-1,pf:42},t:C(R,O),E:he=>[.45,-he.z,he.y],w:[se[0],se[1],I(.1,.45,1-Q),-.8,.9*Q],g:[0,0]})},U=[];for(let N=0;N<7.801;N+=.1)U.push(+N.toFixed(2));p("muscle-up-aux-anneaux",{sexe:"m",lent:.6,objets:{anneaux:{y:3.55,x:.24,poteau:1.05}},fort:["dorsaux","pectoraux","triceps"],aide:["biceps","avant-bras","abdos","\xE9paules"],cam:{c:[0,1.36,0],h:3.05,l:2,az:56,el:2,suit:[0,1.02,0],fs:[0,.62,0]},T:[.5,1,.5,1],n:[[],[],[],[]],debut:2.1,etapes:[[0,"Suspension","Fausse prise, bras tendus, corps gain\xE9.",0],[.5,"Tirage","Tire les anneaux vers la poitrine, coudes pr\xE8s du corps.",1.3],[1.6,"Transition","Bascule les \xE9paules par-dessus, anneaux coll\xE9s au buste.",2],[2.3,"Pouss\xE9e","Tends les bras jusqu\u2019au soutien.",3.4],[4,"Descente","Redescends en contr\xF4lant, anneaux pr\xE8s du corps.",5.2]],k:()=>U.map(N=>[N,F(N)])})}}{let i={},e=p=>i[p]??(i[p]=(()=>{let _=Object.create(Xs.prototype);_.h={};for(let T of Nn)_.h[T]=k(...Yn[p].h[T]);return _.bones=Nn.map(()=>({matrixWorld:{compose(){}}})),_.repos(),_})()),t=(p,_)=>{let T=e(p),M=Bc([[0,_],[1,_]]).K[0].o;return T.pose(M),T.H=M.hL,T.W=M.wL,T},n=p=>{let _=p.p,T=k(),M=0,y=(x,d)=>{T.addScaledVector(_[x],d),M+=d},b=(x,d,v,w=.5)=>{y(x,v*(1-w)),y(d,v*w)};b("root","spine02",26),b("spine03","spine01",17),y("head",8);for(let x of"LR"){let d=v=>v+"."+x;b(d("upperleg01"),d("lowerleg01"),10,.43),b(d("lowerleg01"),d("foot"),4.5,.43),b(d("foot"),d("toe1-1"),1.5),b(d("upperarm01"),d("lowerarm01"),2.7),b(d("lowerarm01"),d("wrist"),1.6),y(d("finger3-1"),.6)}return T.divideScalar(M)},s={};for(let p of"mf"){let _=e(p).r.L;s[p]=_.ua.length()+_.fa.length()}let r=(p,_,T,M=.9955,y=[0,1,0])=>{for(let b=0;b<40;b++){let x=t(p,_(y)),d=x.p["upperarm01.L"],v=k(...x.H).sub(x.r.L.grip.clone().lerp(x.r.L.palm,Ot(x.W[1])).applyQuaternion(x.qmL)),w=v.x-d.x,E=Math.sqrt(Math.max(.01,(M*s[p])**2-w*w)),A=v.y+E*te(T)-d.y,R=v.z+E*ie(T)-d.z;if(y=[y[0],y[1]+A,y[2]+R],Math.hypot(A,R)<2e-4)break}return y},a=(p,_,T=0,M=0,y=.9955,b)=>{let x=A=>{let R=r(p,_,A,y,b);return[n(t(p,_(R))).z-T,R]},d=M,[v,w]=x(d),E=M+6;for(let A=0;A<8&&Math.abs(v)>.001;A++){let[R,L]=x(E);w=L;let C=E-R*(E-d)/(R-v||1e-6);d=E,v=R,E=Math.max(M-50,Math.min(M+50,C))}return a.th=d,_(w)},o=(p,_,T,[M,y],b=[0,1,0])=>{for(let x=0;x<4;x++){let d=t(p,_(b)).p[T];b=[b[0],b[1]+M-d.y,b[2]+y-d.z]}return _(b)},l=(p,_=.05)=>[_,ie(p),te(p)],c=(p,_,T,M=7,y=0,b=.09)=>({f:yt(Kt[p],_,b,T,M,y),k:l(T-M*.5)}),h=(p,_,T,M,y,b=7,x=0,d=0,v=[0,0,0])=>{let w=Wt(...T),E=Kt[p],A=M==="L"?1:-1,R=q=>k(0,-te(q),ie(q)).applyAxisAngle(k(0,0,1),A*d*Ke),L=k(A*e(p).h["upperleg01.L"].x,0,0).addScaledVector(R(y),E.L1).addScaledVector(R(y-b),E.L2),C=Wt(0,0,A*d).multiply(Wt(-(y-b)+x,0,0)),F=w.clone().multiply(C),U=L.applyQuaternion(w).add(k(..._)).add(e(p).r[M].ball.clone().applyQuaternion(F)),N=new yn().setFromQuaternion(F,"YXZ"),O=(q,ue)=>{for(q/=Ke;q-ue>180;)q-=360;for(;q-ue<-180;)q+=360;return q},B=y-b*.5,G=k(0,ie(B),te(B)).applyAxisAngle(k(0,0,1),A*d*Ke).applyQuaternion(w);return{["f"+M]:[U.x,U.y,U.z,O(N.x,v[0]),O(N.y,v[1]),O(N.z,v[2])],["k"+M]:[G.x,G.y,G.z]}},m=[0,1,0,0,1],f=[0,1,.65,-.75,0],u=(p,_,T)=>{le(p,{..._,k:[[0,{}],[1,{}]]}),Object.defineProperty(En[En.length-1],"k",{configurable:!0,enumerable:!0,get(){let M=T();return Object.defineProperty(this,"k",{value:M,writable:!0,configurable:!0,enumerable:!0}),M}})},g=(p,_,T)=>u(p,_,()=>kn(T(),_.T)),S=(p,_,T,{am:M=-.004,D:y=3.2}={})=>{u(p,{T:[.5,1,.5,1],debut:1,..._,etapes:[[0,..._.n[0],.4],[y/2,..._.n[1],y/2+.4]]},()=>{let b=T(),x=typeof M=="function"?M(b):{...b,p:[b.p[0],b.p[1]+M,b.p[2]]};return[[0,b],[y/2,x],[y,b]]})};{let p="m",T=(y,b=5)=>x=>({p:x,pr:[180-b*.5+y],sp:[b],hd:[-24],h:[.225,.035,0],e:[.7,0,-1],t:it,w:m,c:[.02],...c(p,x,-180-y+2,7,58,.07)}),M=(y,b)=>T(y)(r(p,T(y),b));u("equilibre-libre",{sexe:p,objets:{},fort:["\xE9paules"],aide:["trap\xE8zes","triceps","avant-bras","abdos"],cam:{c:[0,1.08,0],h:2.6,l:1.5,az:62,el:5},boucle:1,debut:1,n:[[],[],[],[]],etapes:[[0,"Alignement","Mains \xE0 largeur d\u2019\xE9paules, regard entre les mains, corps align\xE9.",.2],[1.8,"\xC9quilibre","Pousse le sol et corrige avec les doigts.",2.4]]},()=>{a(p,T(0),.03,0);let y=a.th;return[[0,M(0,y)],[.9,{...M(-.9,y-.9),c:[.05]}],[1.9,M(.8,y+.8)],[2.8,{...M(-.4,y-.4),c:[.04]}],[3.6,M(0,y)]]})}{let p="f",T=(x,d,v)=>({pr:[x],sp:[d],hd:[v],h:[.18,.03,0],e:[.7,0,-1],t:it,w:m,c:[.02]}),M=(x,d,v,w,E=0,A=-.33)=>{let R=L=>({p:L,...T(x,d,-34),f:[.085,E,A,w,4,0],k:[.12,.5,1]});return R(r(p,R,v))},y=(x,d,v,w,E,A=40)=>{let R=L=>({p:L,...T(x,d,-30),...c(p,L,w-x,E,A,.085),k:l(w-x-E*.5,.1)});return R(r(p,R,v))},b=()=>a(p,x=>({p:x,...T(174,18,-26),...c(p,x,-48,130,40,.085),k:l(-113,.1)}),.03,3);u("montee-en-equilibre-groupee",{sexe:p,objets:{},fort:["\xE9paules","abdos"],aide:["trap\xE8zes","triceps","avant-bras","quadriceps"],cam:{c:[0,.63,-.15],h:1.7,l:1.5,az:68,el:8},debut:2.2,n:[[],[],[],[]],lent:.8,etapes:[[0,"D\xE9part","Mains \xE0 plat, bras tendus, \xE9paules au-dessus des mains.",.1],[.6,"Impulsion","Petite pouss\xE9e des deux pieds, les hanches montent.",1.03],[1.45,"\xC9quilibre","Genoux ramen\xE9s vers la poitrine, hanches au-dessus des \xE9paules.",2.2],[2.8,"Retour","Repose les pieds sans bruit et recommence.",3.4]]},()=>{let x=b();return[[0,M(102,16,4,38)],[.6,M(98,18,8,26)],[.85,M(112,20,12,56)],[1.03,y(122,22,13,130,80,44)],[1.3,y(146,24,11,128,126)],[1.75,x],[2.75,x],[3.15,y(146,24,11,128,126)],[3.4,y(122,22,13,130,80,44)],[3.6,M(111,20,11,54)],[3.9,M(99,18,6,30)],[4.3,M(102,16,4,38)],[4.6,M(102,16,4,38)]]})}{let T={parallettes:{x:.25,y:.24,z:0}},M=(x,d,v)=>({pr:[x],sp:[d],hd:[v],h:[.25,.24+.012,0],e:[.25,.1,-1],t:[0,0,1],w:f,c:1,g:[-6,0]}),y={fort:["abdos","fl\xE9chisseurs"],aide:["quadriceps","triceps","\xE9paules"]},b=(x,d)=>[["Position",x],["Maintien",d],[],[]];{let x="m",d=w=>({p:w,...M(-2,8,-4),...c(x,w,92,7,42,.075)}),v=()=>a(x,d,0,-8);S("l-sit-au-sol",{sexe:x,objets:T,...y,cam:{c:[0,.68,.28],h:1.5,l:1.65,az:58,el:9},n:b("Bras tendus, \xE9paules basses, jambes \xE0 l\u2019horizontale.","Pousse dans les poign\xE9es, genoux tendus, respire court.")},v)}{let x="f",d=w=>({p:w,...M(-6,22,-6),...c(x,w,122,124,30,.075)}),v=()=>a(x,d,0,-4);S("l-sit-groupe",{sexe:x,objets:T,...y,cam:{c:[0,.62,.12],h:1.4,l:1.2,az:58,el:9},n:b("Bras verrouill\xE9s, genoux ramen\xE9s vers la poitrine.","\xC9paules loin des oreilles, pieds d\xE9coll\xE9s du sol.")},v)}{let x="m",d=w=>({p:w,...M(-30,24,6),...c(x,w,138,7,42,.075)}),v=()=>a(x,d,0,-20);S("v-sit",{sexe:x,objets:T,...y,cam:{c:[0,.8,.1],h:1.7,l:1.6,az:62,el:8},n:b("Hanches en avant des mains, bras tendus derri\xE8re.","Jambes tendues, bien au-dessus de l\u2019horizontale.")},v)}}{let p=(b,x,d,v)=>({pr:[x],sp:[d],hd:[v],h:[b,2.42,0],e:[1,-.15,.45],t:it,w:[0],c:1,g:[4,0]}),_={fixe:1},T=["avant-bras","dorsaux","obliques"],M=["abdos","fl\xE9chisseurs"],y=(b,x,d)=>d.map(([v,w,E,A,R,L,C=35])=>[v,a(b,F=>({p:F,...p(x,w,E,A),...c(b,F,R,L,C,.07)}),0,180,.9955,[0,1.3,0])]);g("releve-de-genoux-suspendu",{sexe:"f",objets:_,fort:M,aide:T,cam:{c:[0,1.42,.05],h:2.45,l:1.7,az:62,el:3},T:[.5,1.1,.4,1.6],n:[["D\xE9part","Suspendu, bras tendus, \xE9paules actives."],["Mont\xE9e","Monte les genoux et enroule le bassin."],["Haut","Genoux vers la poitrine, sans partir en arri\xE8re."],["Descente","Freine le retour pour ne pas balancer."]]},()=>y("f",.23,[[0,0,0,0,3,6],[.2,-4,4,2,24,38],[.42,-10,12,5,56,78],[.65,-18,22,8,88,104],[.84,-28,33,11,112,116],[1,-34,40,13,124,120]])),g("releve-de-jambes-suspendu",{sexe:"m",objets:_,fort:M,aide:[...T,"quadriceps"],cam:{c:[0,1.38,.15],h:2.65,l:1.9,az:64,el:3},T:[.5,1.3,.35,1.9],n:[["D\xE9part","Bras tendus, jambes serr\xE9es, corps immobile."],["Mont\xE9e","Monte les jambes tendues, sans \xE9lan."],["Haut","Jambes \xE0 l\u2019horizontale ou plus haut, bassin enroul\xE9."],["Descente","Freine la descente jusqu\u2019en bas."]]},()=>y("m",.27,[[0,0,0,0,5,7],[.25,-5,5,2,28,7],[.5,-11,12,4,54,7],[.75,-19,20,7,80,7],[1,-28,29,10,102,7]]))}{let p="f",T=(y,b,x)=>({pr:[y],sp:[b],hd:[x],h:[.27,2.42,0],e:[1,-.15,.45],t:it,w:[0],c:1,g:[4,0]});g("pieds-a-la-barre",{sexe:p,objets:{fixe:1},fort:["abdos","fl\xE9chisseurs"],aide:["dorsaux","avant-bras","obliques","quadriceps"],cam:{c:[0,1.48,.1],h:2.55,l:1.9,az:64,el:3},T:[.5,1.3,.3,1.8],n:[["D\xE9part","Bras tendus, corps gain\xE9, sans balancer."],["Mont\xE9e","Monte les jambes tendues en enroulant le bassin."],["Contact","Les deux pieds touchent la barre entre les mains."],["Descente","Freine jusqu\u2019\xE0 la suspension compl\xE8te."]]},()=>[[0,0,0,0,5,7],[.18,-8,6,2,28,7],[.36,-20,15,5,60,7],[.54,-36,26,10,94,7],[.72,-52,36,16,130,7],[.87,-65,42,20,163,8],[1,-73,46,22,186,10]].map(([y,b,x,d,v,w])=>[y,a(p,E=>({p:E,...T(b,x,d),...c(p,E,v,w,I(35,48,y),.07)}),0,180,.9955,[0,1.3,0])]))}{let p="m",y=x=>{let d=Wt(-58,0,0),v=d.clone().multiply(Wt(0,x,0)),w=new yn().setFromQuaternion(v,"YXZ"),E=[w.x/Ke,w.y/Ke,w.z/Ke];return R=>({p:R,pr:E,sp:[0,-x,0],hd:[22,0,0],h:[.3,2.42,0],e:[1,-.15,.45],t:it,w:[0],c:1,g:[0,0],...h(p,R,E,"L",116,8,40,-4,[-55,180,180]),...h(p,R,E,"R",116,8,40,-4,[-55,180,180])})};u("essuie-glaces",{sexe:p,objets:{fixe:1},fort:["obliques","abdos"],aide:["dorsaux","avant-bras","fl\xE9chisseurs","quadriceps"],cam:{c:[0,1.75,.05],h:2.3,l:2.3,az:34,el:4},debut:2,n:[[],[],[],[]],etapes:[[0,"D\xE9part","Buste inclin\xE9 vers l\u2019arri\xE8re, jambes hautes devant la barre.",.2],[.5,"Rotation","Tourne le bassin, les jambes descendent d\u2019un c\xF4t\xE9.",1.75],[2.1,"Passage","Repasse par le haut et va de l\u2019autre c\xF4t\xE9, lentement.",3.15],[4.6,"Retour","Reviens au centre, bras tendus et buste stable.",5.3]]},()=>{let x=a(p,y(0),0,180,.9955,[0,1.6,0]),d=t(p,x).p["upperarm01.L"].clone(),v=R=>{let L=[...x.p];for(let C=0;C<14;C++){let F=t(p,y(R)(L)),U=F.p["upperarm01.L"].clone().add(F.p["upperarm01.R"]).multiplyScalar(.5);L=[L[0]-U.x,L[1]+d.y-U.y,L[2]+d.z-U.z]}return y(R)(L)},w=[[0,x],[.4,x]],E=.4,A=(R,L,C)=>{for(let U=1;U<=8;U++){let N=U/8;w.push([E+L*N,v(62*(R[0]+(R[1]-R[0])*N*N*(3-2*N)))])}E+=L,C&&w.push([E+=C,v(62*R[1])])};return A([0,1],1.3,.25),A([1,-1],2.4,.25),A([-1,0],1.3,.3),w})}{let p="m",M={hd:[0],h:[.155,.415,-.55],e:[.55,.9,.5],t:[0,.15,-1],w:[0,.5,-.6,-.8,0],c:.85},y=(w,E=7,A=0)=>{let R=-90-w,L=w*.36;return o(p,F=>({p:F,pr:[R],sp:[L],...M,hd:[(w-L)*.95+w*.32],...c(p,F,-R+A,E,42,.07)}),"neck01",[.43+I(.104,.064,w/62),-.34-.05])},b={banc:{y:.43,l:1.2,z:0}},x={c:[0,.95,.3],h:2.1,l:2.35,az:70,el:9},d={fort:["abdos"],aide:["obliques","dorsaux","fl\xE9chisseurs","fessiers","triceps"]};g("dragon-flag",{sexe:p,objets:b,...d,cam:x,T:[.5,2,.3,1.5],n:[["D\xE9part","Mains agripp\xE9es au banc derri\xE8re la t\xEAte, corps en appui sur le haut du dos."],["Descente","Descends d\u2019un bloc, de la poitrine aux pieds."],["Bas","Arr\xEAte juste au-dessus du banc, hanches ouvertes."],["Remont\xE9e","Remonte sans plier les hanches."]]},()=>w=>y(I(62,7,w)));let v=()=>{let w=[[0,y(62)],[.6,y(62)]];for(let E=1;E<=8;E++)w.push([.6+5*E/8,y(I(62,4,Ue(-.12,1.08,E/8)/1))]);return w.push([6,{...y(1,40,30)}],[6.45,y(2,100,78)],[6.95,y(16,116,104)],[7.5,y(42,100,82)],[8,y(60,45,36)],[8.45,y(62)],[8.8,y(62)]),w};u("dragon-flag-negatif",{sexe:"m",objets:b,...d,cam:x,debut:3,n:[[],[],[],[]],etapes:[[0,"D\xE9part","Corps droit au-dessus des \xE9paules, mains agripp\xE9es au banc.",.3],[.6,"Descente frein\xE9e","Freine pendant 5 secondes, corps d\u2019un seul bloc.",3],[4.8,"Bas","Garde les hanches ouvertes jusqu\u2019au bout.",5.5],[5.75,"Retour","Plie les genoux pour remonter sans forcer, puis recommence.",7]]},v)}{let p="m",b=.17777777777777778,x=20,d=E=>{if(E=(E%1+1)%1,E<=.62)return[.1984*(.5-E/.62),0];let A=(E-.62)/(1-.62);return[.1984*(-.5+A*A*(3-2*A)),.09*Math.sin(Math.PI*A)**1.5]},v=(E,A,R)=>{let L=d(R),C=d(R+.5);return{p:E,pr:[176,0,A],sp:[6,0,0],hd:[-26],hL:[.21,.033+L[1],L[0]],hR:[-.21,.033+C[1],C[0]],e:[.8,0,-1],t:it,w:m,c:[.02],f:yt(Kt[p],E,.07,-176,8,58),k:l(-180)}};u("marche-en-equilibre",{sexe:p,objets:{piste:1},vit:b,boucle:1,debut:.55,fort:["\xE9paules"],aide:["trap\xE8zes","triceps","avant-bras","abdos"],cam:{c:[0,1.08,0],h:2.6,l:1.6,az:58,el:6},n:[[],[],[],[]],etapes:[[0,"Transfert","D\xE9place le poids sur une main avant de lever l\u2019autre.",.56],[4.5,"Petits pas","Avance de quelques centim\xE8tres, bras tendus, corps gain\xE9.",5.96]]},()=>{let E=[],A=a(p,R=>v(R,0,.31),.035,0,.992).p[1];for(let R=0;R<=5*x;R++){let L=R/x,C=Math.cos(2*Math.PI*(L-.31)),F=[.055*C,A,.015],U=3.2*C,N=v(F,U,L);E.push([L*1.8,{...N,...h(p,F,[176,0,U],"L",0,8,58,-2,[-60,180,180]),...h(p,F,[176,0,U],"R",0,8,58,-2,[-60,180,180])}])}return E})}{let p=(y,b,x=0,d=0,v=.62)=>{let w=y==="m"?.628:.555,E=d*Ke,A=v+.012,R=x,L=B=>{let G=B[1]-A,q=B[2]-R;return[B[0],A+G*Math.cos(E)-q*Math.sin(E)-(d>0?.022:.008)*(d/13)**2,R+v*E+G*Math.sin(E)+q*Math.cos(E)]},C=[0,b,x],F=L(C),U=t(y,{p:C,pr:[-104],sp:[46],h:[.17,.5,-1.3]}).p["upperarm01.L"],N=[.15,U.y+w*ie(24),U.z-w*te(24)];return{p:F,pr:[-104+d],sp:[46],hd:[8],h:L(N),e:[1,.5,0],t:[-.8,-.5,-.1],w:[0],c:[.08],...c(y,F,108-d,7,55,.06)}},_={tapis:{w:.8,l:2.2,z:0}},T={fort:["abdos"],aide:["fl\xE9chisseurs","obliques","quadriceps"]};S("hollow-hold",{sexe:"f",objets:_,...T,cam:{c:[0,.22,-.06],h:.95,l:2.35,az:64,el:9},n:[["Position","Bas du dos coll\xE9 au sol, bras tendus derri\xE8re la t\xEAte."],["Maintien","\xC9paules et jambes d\xE9coll\xE9es, respire sans rel\xE2cher le ventre."],[],[]]},()=>p("f",.108),{am:y=>({...y,sp:[47],hd:[7]})});let M=1.5;u("hollow-rocks",{sexe:"m",objets:_,...T,boucle:1,debut:.38,lent:.8,cam:{c:[0,.28,0],h:1.15,l:2.45,az:66,el:9},n:[[],[],[],[]],etapes:[[0,"Vers l\u2019avant","Le corps garde la m\xEAme forme, bas du dos arrondi.",.375],[M/2,"Vers l\u2019arri\xE8re","Bascule jusqu\u2019aux \xE9paules, sans plier les hanches ni donner d\u2019\xE9lan avec les jambes.",M*.75]]},()=>Array.from({length:13},(y,b)=>[M*b/12,p("m",.108,0,13*Math.sin(2*Math.PI*b/12))]))}{let p="m",_=[0,.165,0],T=97,M=-36;S("arch-hold",{sexe:p,objets:{tapis:{w:.8,l:2.2,z:0}},fort:["lombaires","fessiers"],aide:["ischios","trap\xE8zes","\xE9paules"],cam:{c:[0,.24,.13],h:1.05,l:2.6,az:62,el:10},n:[["Position","\xC0 plat ventre, d\xE9colle la poitrine et les cuisses."],["Maintien","Fessiers serr\xE9s, bras et jambes longs, regard vers le sol."],[],[]]},()=>{let y=t(p,{p:_,pr:[T],sp:[M],h:[.2,.5,1.2]}).p["upperarm01.L"];return{p:_,pr:[T],sp:[M],hd:[-2],h:[.17,y.y+.62*ie(24),y.z+.62*te(24)],e:[1,-.4,0],t:[-.5,.8,0],w:[0],c:[.08],...c(p,_,-103,7,55,.08)}},{am:y=>({...y,sp:[M-1.5],hL:[y.h[0],y.h[1]+.012,y.h[2]-.004],hR:[-y.h[0],y.h[1]+.012,y.h[2]-.004]})})}{Xe.c3_poteau=d=>{let v=new Ge,w=et(.02,d.h||2.4,lt,"y");return w.position.set(d.x,(d.h||2.4)/2,0),v.add(w,ke(new vi(.26,.28,.03,48),Se,d.x,.015,0),ke(new vi(.045,.045,.05,32),Se,d.x,.05,0)),v};let p=.45,_=1.25,T=.12,M=[0,0,90],y=d=>T-Xr[d][1]-p,b=(d,v,w,E,A,R=0)=>{let L=y(d),C=[T,_,0],F={p:C,pr:M,sp:[R],hd:[0,0,0],eL:[.3,.4,-1],eR:[.3,-.4,-1],tL:[0,1,0],tR:[0,1,0],w:[0],c:1,...h(d,C,M,"L",v,w,E,A),...h(d,C,M,"R",v,w,E,A)},U=.6,N=.6,O;for(let B=0;B<14;B++){O=t(d,{...F,hL:[L,_+U,0],hR:[L,_-N,0]});for(let G of"LR"){let q=O.p["upperarm01."+G],ue=k(L,G==="L"?_+U:_-N,0).sub(O.r[G].grip.clone().applyQuaternion(O["qm"+G])),me=.9955*s[d],j=Math.sqrt(Math.max(.01,me*me-(ue.x-q.x)**2-(ue.z-q.z)**2))-Math.abs(ue.y-q.y);G==="L"?U+=j:N+=j}}return{...F,hL:[L,_+U,0],hR:[L,_-N,0]}},x={fort:["obliques","\xE9paules","dorsaux"],aide:["abdos","avant-bras","fessiers","triceps"]};{let d=y("f"),v=()=>b("f",112,122,30,-1,14);S("drapeau-groupe",{sexe:"f",objets:{c3_poteau:{x:d}},...x,cam:{c:[-.25,1.2,.1],h:2.6,l:1.7,az:18,el:26},n:[["Position","Main du haut qui tire, main du bas qui pousse, bras tendus."],["Maintien","Genoux vers la poitrine, buste \xE0 l\u2019horizontale."],[],[]]},v,{am:w=>({...w,hd:[1,0,1]})})}{let d=y("m"),v=()=>b("m",0,7,55,-3);S("drapeau",{sexe:"m",objets:{c3_poteau:{x:d}},...x,cam:{c:[.12,1.2,0],h:2.6,l:2.4,az:18,el:3},n:[["Position","Bras verrouill\xE9s, la main du haut tire, celle du bas pousse."],["Maintien","Corps droit \xE0 l\u2019horizontale, fessiers et flancs serr\xE9s."],[],[]]},v,{am:w=>({...w,hd:[1,0,1]})})}}{let p=(M,y,b,[x,d],v=[0,b,0])=>{for(let w=0;w<10;w++){let E=n(t(M,y(v)));v=[x==null?v[0]:v[0]+(x-E.x)*1.15,b,d==null?v[2]:v[2]+(d-E.z)*1.15]}return y(v)},_=(M,y,b,{c:x="LR",x:d=0,l:v=M==="m"?.632:.555,ec:w=.3}={})=>{let E={},A=Object.fromEntries([...x].map(R=>["h"+R,[(R==="L"?1:-1)*.2,y.p[1]+.45-v*te(b),y.p[2]+.1+v*ie(b)]]));for(let R=0;R<3;R++){let L=t(M,{...y,...A});E={};for(let C of x){let F=C==="L"?1:-1,U=L.p["upperarm01."+C];E["h"+C]=[U.x+F*d,U.y-Math.sqrt(v*v-d*d)*te(b),U.z+Math.sqrt(v*v-d*d)*ie(b)],E["e"+C]=[F*w,-ie(b),-te(b)],E["t"+C]=[-F*.1,ie(b),te(b)],E["w"+C]=[0],A["h"+C]=E["h"+C],E["c"+C]=[.18]}}return E},T=M=>Array.from({length:9},(y,b)=>{let x=b/8;return[x,M(x*x*(3-2*x))]});{let M="f",y=b=>p(M,d=>{let v={p:d,pr:[I(1,33,b)],sp:[I(0,4,b)],hd:[I(0,-24,b)],f:[.17,0,.1,0,15,0],k:[.36,0,1]};return{...v,..._(M,v,I(6,86,Ue(0,.85,b)))}},I(.904,.365,b),[null,I(.02,.035,b)]);g("squat-au-poids-du-corps",{sexe:M,objets:{},fort:["quadriceps","fessiers"],aide:["ischios","abdos","lombaires"],cam:{c:[0,.84,.05],h:2,l:1.5,az:54,el:8},T:[.5,1.4,.3,1.1],n:[["D\xE9part","Pieds \xE0 largeur d\u2019\xE9paules, buste droit."],["Descente","Hanches et genoux plient ensemble, genoux dans l\u2019axe des pieds."],["Bas","Hanches plus basses que les genoux, talons au sol."],["Remont\xE9e","Pousse le sol jusqu\u2019\xE0 tendre les jambes."]]},()=>T(y))}{let M=(b,x)=>[["D\xE9part",b],["Descente","Recule les hanches et descends lentement, talon au sol."],["Bas",x],["Remont\xE9e","Pousse dans le talon, genou dans l\u2019axe du pied."]],y=(b,x,d)=>{let v=c(b,x,I(29,91,Ue(0,.75,d)),I(12,7,d),I(8,0,d),-.075);return{fL:[.055,0,.1,0,5,0],kL:[.08,0,1],fR:v.f,kR:[-.05,v.k[1],v.k[2]]}};{let b="m",x=d=>p(b,w=>{let E={p:w,pr:[I(1,38,d)],sp:[I(0,20,d)],hd:[I(0,-30,d)],...y(b,w,d)};return{...E,..._(b,E,I(14,88,Ue(0,.6,d)))}},I(.978,.35,d),[.045,I(.03,.045,d)]);g("pistol-squat",{sexe:b,objets:{},fort:["quadriceps","fessiers"],aide:["ischios","fl\xE9chisseurs","abdos","mollets"],cam:{c:[0,.86,.2],h:2.05,l:1.8,az:60,el:8},T:[.5,1.8,.3,1.4],n:M("Debout sur une jambe, l\u2019autre tendue devant toi.","Cuisse contre le mollet, jambe libre tendue sans toucher le sol.")},()=>T(x))}{let b="f",w=E=>{let A=I(.3,.475,E),R=[.2,2.75-Math.sqrt(1.7*1.7-(A-.42)**2-.05**2),A];return p(b,C=>({p:C,pr:[I(-1,20,E)],sp:[I(0,14,E)],hd:[I(0,-14,E)],...y(b,C,E),h:R,e:[.55,-1,I(-.6,-.1,E)],t:it,w:[0],c:1}),I(.89,.335,E),[.045,I(.01,-.045,E)])};g("pistol-squat-assiste",{sexe:b,objets:{anneaux:{y:2.75,x:.25,z:.42}},fort:["quadriceps","fessiers"],aide:["ischios","fl\xE9chisseurs","dorsaux","biceps"],cam:{c:[0,1.32,.2],h:3,l:2,az:34,el:4},T:[.5,1.8,.3,1.4],n:M("Tiens les anneaux sans tirer, une jambe tendue devant toi.","Garde le talon au sol, les mains servent surtout \xE0 l\u2019\xE9quilibre.")},()=>T(w))}}{let M="f",y=Kt[M],b=x=>{let d=I(-6,-17,x),v=I(145,153,x),w=I(58,66,x);return p(M,A=>{let R=yt(y,A,-.085,d,v,w),L=R[3],C=[R[1]-(y.by*te(L)-y.bz*ie(L)),R[2]-(y.by*ie(L)+y.bz*te(L))],F=[I(C[0],R[1],.62),I(C[1],R[2],.62)],U={p:A,pr:[I(3,31,x)],sp:[I(0,6,x)],hd:[I(0,-26,x)],fL:[.05,0,.1,0,4,0],kL:[.08,0,1],fR:R,kR:[-.05,ie(d-v*.5),te(d-v*.5)],hR:[-.1,F[0]+.062*te(L),F[1]+.062*ie(L)],eR:[-1,.1,-.2],tR:[1,0,0],wR:[0],cR:[.7]};return{...U,..._(M,U,I(20,84,Ue(0,.6,x)),{c:"L"})}},I(.894,.445,x),[.04,I(.02,.03,x)])};g("shrimp-squat",{sexe:M,objets:{},fort:["quadriceps","fessiers"],aide:["ischios","abdos","mollets"],cam:{c:[0,.82,-.05],h:2,l:1.7,az:62,el:8},T:[.5,1.7,.3,1.4],n:[["D\xE9part","Debout sur une jambe, l\u2019autre pied tenu derri\xE8re toi."],["Descente","Penche le buste et descends le genou arri\xE8re vers le sol."],["Bas","Le genou effleure le sol derri\xE8re le talon d\u2019appui."],["Remont\xE9e","Pousse le sol sans rebond, talon au sol."]]},()=>T(b))}{let M="m",y=Kt[M],b=.62,x=d=>{let v=Ue(.25,1,d),w=-66*v,E=I(-18,-52,v),A=Wt(w,E,0),R=k(0,0,-.216).applyQuaternion(Wt(0,-18,0)).add(k(-b,0,.1)),L=k(0,0,.216).applyQuaternion(A).add(R),C=I(.845,.365,d),F=B=>{let G={p:B,pr:[I(2,30,d),I(0,8,d),0],sp:[I(0,8,d)],hd:[I(0,-26,d)],fL:[b,0,.1,0,26,0],kL:[I(.7,.62,d),0,1],fR:[L.x,L.y+.004*v,L.z,w,E,0],kR:[-.1,I(.05,1,v),I(1,.55,v)]};return{...G,..._(M,G,I(10,80,Ue(0,.7,d)),{x:-.1,l:.6})}},U=k(0,-y.by,-y.bz).applyQuaternion(A).add(L),N=0,O;for(let B=0;B<8;B++){O=p(M,F,C,[null,I(.02,0,d)],[N,C,0]);let G=t(M,O).p["upperleg01.R"],q=Math.sqrt(Math.max(.01,(.996*.9142)**2-(G.y-U.y)**2-(G.z-U.z)**2));N+=(U.x+q-G.x)*Ue(0,.12,d)}return p(M,F,C,[null,I(.02,0,d)],[N,C,0])};g("squat-cosaque",{sexe:M,objets:{},fort:["quadriceps","fessiers"],aide:["adducteurs","ischios","abdos"],cam:{c:[0,.78,0],h:1.95,l:2.1,az:26,el:9},T:[.5,1.7,.3,1.4],n:[["D\xE9part","Pieds tr\xE8s \xE9cart\xE9s, buste droit."],["Descente","Assieds-toi sur un c\xF4t\xE9, talon au sol."],["Bas","L\u2019autre jambe reste tendue, pointe de pied vers le haut."],["Remont\xE9e","Pousse dans la jambe pli\xE9e pour revenir au centre."]]},()=>T(x))}{let M="m",y=Kt[M],b=x=>{let d=I(0,54,Ue(0,.8,x)),[v,w]=cs(y,0,.1,d),E=I(1,60,x),A=U=>{let N=[0,v+y.L2*te(E)+y.L1*te(U),w+y.L2*ie(E)-y.L1*ie(U)],O={p:N,pr:[-U],sp:[0],hd:[I(0,24,x)],f:[.1,0,.1,d,4,0],k:[.05,-.4*x,1]};return{...O,..._(M,O,I(6,72,Ue(0,.7,x)))}},R=I(.03,.1,Ue(0,.6,x)),L=I(1,45,x),C=L+4,F=n(t(M,A(L))).z-R;for(let U=0;U<8;U++){let N=n(t(M,A(C))).z-R;if(Math.abs(N)<5e-4)break;let O=C-N*(C-L)/(N-F||1e-6);L=C,F=N,C=O}return A(C)};g("sissy-squat",{sexe:M,objets:{},fort:["quadriceps"],aide:["abdos","mollets","fl\xE9chisseurs"],cam:{c:[0,.86,.05],h:2.05,l:1.7,az:72,el:7},T:[.5,1.8,.3,1.4],n:[["D\xE9part","Debout, pieds \xE0 largeur de hanches, hanches ouvertes."],["Descente","Genoux vers l\u2019avant, talons d\xE9coll\xE9s, le buste recule en bloc."],["Bas","\xC9paules, hanches et genoux restent align\xE9s."],["Remont\xE9e","Pousse sur l\u2019avant des pieds sans casser les hanches."]]},()=>T(b))}{let M="f",y=Kt[M],b=-.32,x=[0,y.L2-y.by,b+.105],d={p:x,pr:[-1],sp:[0],hd:[0],f:[.12,0,x[2]+y.L1+y.bz+0,0,5,0],k:[.06,1,1]};S("chaise-au-mur",{sexe:M,objets:{mur:{z:b}},fort:["quadriceps"],aide:["fessiers","mollets"],cam:{c:[0,.72,.05],h:1.75,l:1.6,az:58,el:8},n:[["Position","Dos plaqu\xE9 au mur, cuisses \xE0 l\u2019horizontale."],["Maintien","Tibias verticaux, pieds \xE0 plat, respire r\xE9guli\xE8rement."],[],[]]},()=>{let v=t(M,d).p["upperarm01.L"];return{...d,h:[v.x+.085,v.y-.535,b+.1],e:[.5,-.1,-.3],t:[-.3,0,1],w:[0],c:[.2]}},{am:v=>({...v,sp:[-1],hd:[1]})})}{let M="m",y=Kt[M],b=-.38,x=d=>{let v=I(-93,-119,d);return o(M,E=>({p:E,pr:[v],sp:[I(2,-2,d)],hd:[I(2,27,d)],f:[.15,.012,.6,0,8,0],k:[.22,1,.5],h:[.33,.05,b+.59],e:[1,.25,0],t:it,w:m,c:[.02]}),"neck01",[I(.13,.112,d),b-.1])};g("pont-fessier",{sexe:M,objets:{tapis:{w:.85,l:2,z:-.05}},fort:["fessiers"],aide:["ischios","lombaires"],cam:{c:[0,.28,0],h:1,l:1.85,az:66,el:11},T:[.5,1,.6,1.3],n:[["D\xE9part","Sur le dos, genoux pli\xE9s, pieds \xE0 plat."],["Mont\xE9e","Pousse dans les talons et monte les hanches."],["Haut","Fessiers serr\xE9s, \xE9paules, hanches et genoux align\xE9s."],["Descente","Redescends lentement, vert\xE8bre apr\xE8s vert\xE8bre."]]},()=>T(x))}}{let p="m",_=Kt[p],T=.42,M=.27,y=.035,b={h:[M,y,T],t:it,w:m,c:[.02]},x=4,d=1.75,v=9.81,w=2*d/v,E=1.084,A=()=>{let R=(se,Q)=>{let he=84-se,[be,ce]=cs(_,.02,Q,he);return{p:[0,be+.91*ie(se),ce+.91*te(se)],pr:[90-se],P:he}},L=t(p,{p:R(19.1,0).p,pr:R(19.1,0).pr,h:[M,y,1.3]}).p["upperarm01.L"].z,C=T-L+.02,F=(se,Q={})=>{let he=R(se,C);return{p:he.p,pr:he.pr,sp:[0],hd:[-12],f:[.13,.02,C,he.P,0,0],k:[0,-1,.02],e:[.85,.4,-1],...b,...Q}},U=(se,Q,he,be,ce=0,Le=22)=>{let Ae=K=>({p:K,pr:[Q],sp:[Le],hd:[-34],f:[.15,ce,be,he,8,0],k:[.45,.25,1],e:[.8,.2,-1],...b});return Ae(r(p,Ae,se,.99))},N=(se,Q,he,be={})=>{let ce={p:se,pr:[Q],sp:[0],hd:[-Q*.6],f:[.15,0,.1,0,8,0],k:[.3,0,1],...be};return{...ce,...O(p,ce,he)}},O=(se,Q,he,be=.625)=>{let ce=[.25,Q.p[1]+.45-be*te(he),Q.p[2]+be*ie(he)];for(let Le=0;Le<3;Le++){let Ae=t(se,{...Q,h:ce}).p["upperarm01.L"];ce=[Ae.x+.05,Ae.y-be*te(he),Ae.z+be*ie(he)]}return{h:ce,e:[.4,-ie(he),-te(he)],t:[-.15,ie(he),te(he)],w:[0],c:[.15]}},B=se=>{let Q=[0,E+d*se-v*se*se/2,.03],he={p:Q,pr:[0],sp:[-3],hd:[-6],...c(p,Q,0,10,56,.13)};return{...he,...O(p,he,I(166,172,se/w))}},G=(se,Q,he)=>{let be={};for(let _e of["p","pr","sp","hd","f","k"])be[_e]=pn(se[_e],Q[_e],he);let ce=t(p,{...be,h:[M,.12,T]}).p["upperarm01.L"],Le=.6,Ae=ce.y-.115,K=T-ce.z,fe=Math.hypot(Ae,K,M-ce.x),ge=Math.min(1,Le/fe);return{...be,h:[M,ce.y-Ae*ge,ce.z+K*ge],e:[.7,.1,-1],t:[-1,.1,.25],w:[0,.85,0,-.25,1],c:[.06]}},q=N([0,.56,-.13],62,40,{sp:[14],hd:[-34],f:[.15,0,.1,8,8,0]}),ue=U(-8,72,30,.1),me=U(-8,72,24,.1),j=N([0,.6,-.12],56,30,{sp:[12],hd:[-30],f:[.15,0,.1,4,8,0]}),ee=[[0,N([0,.99,.02],2,6)],[.3,N([0,.8,-.09],30,24)],[.5,q],[.7,G(q,ue,.75)],[.84,ue],[.97,U(-3,76,40,.1)],[1.08,U(1,84,52,-.18,.07,16)],[1.2,U(1,84,58,-.62,.09,8)],[1.34,F(18.2)],[1.5,F(19.1)],[2,F(4.2)],[2.12,F(4.2)],[2.55,F(19.1)],[2.68,F(19.1)],[2.81,U(1,84,58,-.62,.09,8)],[2.94,U(1,84,52,-.18,.07,16)],[3.08,U(-3,76,34,.1)],[3.2,me],[3.31,G(me,j,.3)],[3.5,j],[3.78,N([0,.86,-.03],18,100)]];ee.push([x,B(0)]);for(let se=1;se<=6;se++)ee.push([x+w*se/6,B(w*se/6)]);let pe=x+w;return ee.push([pe+.19,N([0,.87,-.045],15,132,{f:[.15,0,.1,4,8,0]})],[pe+.38,N([0,.88,-.045],13,88)],[pe+.58,N([0,.94,-.01],7,44)],[pe+.85,N([0,.99,.02],2,6)],[pe+1.15,N([0,.99,.02],2,6)]),ee};u("burpees",{sexe:p,objets:{},lent:.6,fort:["pectoraux","quadriceps"],aide:["triceps","\xE9paules","fessiers","abdos","mollets"],cam:{c:[0,1.14,-.1],h:2.95,l:2.5,az:66,el:7},debut:1.4,n:[[],[],[],[]],etapes:[[0,"Accroupi","Plie les jambes et pose les mains devant les pieds.",.9],[.98,"Planche et pompe","Jette les pieds derri\xE8re, corps gain\xE9, et descends la poitrine pr\xE8s du sol.",2.05],[2.7,"Retour des pieds","Ram\xE8ne les deux pieds pr\xE8s des mains d\u2019un petit saut.",3.08],[3.4,"Saut","Redresse-toi et saute bras en l\u2019air, r\xE9ception souple.",x+w/2]]},A)}}Xe.m1_=()=>null;Xe.m1_.epaule=(i,e,t,n,s=[0,0])=>{let r=Yn[i].h,a=k(...r["upperleg01.L"]).add(k(...r["upperleg01.R"])).multiplyScalar(.5),o=Wt(t,0,0),l=p=>k(...r[p]),c=p=>l(p).sub(a).applyQuaternion(o).add(k(...e)),h=l("lowerarm01.L").distanceTo(l("upperarm01.L"))+l("wrist.L").distanceTo(l("lowerarm01.L")),m=k(...n).sub(c("upperarm01.L")),f=Ot(m.length()/h);m.normalize().applyQuaternion(o.clone().invert());let u=Ue(-.2,1,m.y)*30*f+s[0],g=Ot(m.z,-.6,1)*16*f+s[1],S=(p,_)=>o.clone().multiply(an().setFromAxisAngle(k(0,0,1),p*Ke)).multiply(an().setFromAxisAngle(k(0,1,0),-_*Ke));return c("clavicle.L").add(l("shoulder01.L").sub(l("clavicle.L")).applyQuaternion(S(u*.62,g*.8))).add(l("upperarm01.L").sub(l("shoulder01.L")).applyQuaternion(S(u,g))).toArray()};Xe.m1_.main=(i,e,t,n,s,r)=>{let a=jr(gt(i,e,t),s,r);for(let o=0;o<8;o++)a=jr(Xe.m1_.epaule(i,e,t,a,n),s,r);return a};Xe.m1_.pend=(i,e,t,n,s,r,a)=>{let o=[s,gt(i,e,t)[1]-a,r];for(let l=0;l<8;l++){let c=Xe.m1_.epaule(i,e,t,o,n);o=[s,c[1]-Math.sqrt(a*a-(s-c[0])**2-(r-c[2])**2),r]}return o};{let i=[0,.53,0],e=gt("f",i,-90),t=.175;le("developpe-couche-prise-serree",{sexe:"f",objets:{barre:1,banc:{y:.43,l:1.15,z:-.4}},fort:["triceps"],aide:["pectoraux","\xE9paules"],cam:{c:[0,.62,-.1],h:1.55,l:2.2,az:56,el:16},T:[.6,1.5,.3,1.1],n:[["D\xE9part","Mains \xE0 largeur d\u2019\xE9paules, bras tendus au-dessus de la poitrine."],["Descente","Garde les coudes pr\xE8s du corps."],["Bas","La barre touche le bas des pectoraux, avant-bras verticaux."],["Pouss\xE9e","Tends les bras sans \xE9carter les coudes."]],ch:n=>({p:i,pr:[-90],hd:[4],f:[.24,0,.47,0,14,0],k:[.3,1,.3],h:[t,I(e[1]+.6,.674,n),I(e[2]+.01,-.3,Math.pow(n,.85))],e:[.38,-1,.6],t:it,w:[-16],c:1})})}{let i=[0,.545,0],e=gt("m",i,-60),t=.36,n=ft(i,-60,[t,.367,.174]);le("developpe-incline-barre",{sexe:"m",objets:{barre:1,banc:{y:.44,l:.36,z:.06,inc:30,dos:.82,dz:-.04,dy:0,pieds:[.1]}},fort:["pectoraux","\xE9paules"],aide:["triceps"],cam:{c:[0,.8,-.08],h:1.95,l:2.2,az:58,el:12},T:[.6,1.5,.3,1.1],n:[["D\xE9part","Banc \xE0 30\xB0, bras tendus au-dessus des \xE9paules."],["Descente","Coudes sous la barre, \xE0 45\xB0 du buste."],["Bas","La barre touche le haut des pectoraux."],["Pouss\xE9e","Pousse \xE0 la verticale, omoplates serr\xE9es."]],ch:s=>({p:i,pr:[-60],hd:[8],f:[.27,0,.52,0,14,0],k:[.3,1,.3],h:pn([t,e[1]+.68,e[2]+.01],n,s),e:[1,-.9,.3],t:it,w:[-16],c:1})})}{Xe.m1_decline=r=>{let a=new Ge,o=u=>k(...ft(r.p,r.a,[0,u,-.14])),l=Yt(.3,.07,1.26,Gt);l.position.copy(o(.27)),l.quaternion.setFromUnitVectors(k(0,0,-1),o(1).sub(o(0)).normalize()),a.add(l);let c=o(-.2),h=o(.62);a.add(Dt(0,0,c.y-.02,c.z,je),Dt(0,0,h.y-.02,h.z,je),ke(new $e(.05,.03,c.z-h.z),je,0,.015,(c.z+h.z)/2));for(let u of[c,h])a.add(ke(new $e(.5,.035,.05),je,0,.018,u.z));let m=et(.045,.44,Gt),f=He(.02,je);return a.add(m,f),a.userData.maj=u=>{let g=u.p["foot.L"].clone().add(u.p["foot.R"]).multiplyScalar(.5),S=g.clone().add(k(0,.075,.09));m.position.copy(S),f.relie(S,k(0,c.y-.06,c.z+.02))},a};let i=[0,.6,0],e=-108,t=gt("m",i,e),n=.38,s=ft(i,e,[n,.315,.173]);le("developpe-decline-barre",{sexe:"m",objets:{barre:1,m1_decline:{p:i,a:e}},fort:["pectoraux"],aide:["triceps","\xE9paules"],cam:{c:[0,.64,-.12],h:1.65,l:2.2,az:58,el:14},T:[.6,1.5,.3,1.1],n:[["D\xE9part","Chevilles cal\xE9es, omoplates serr\xE9es, bras tendus."],["Descente","Descends en contr\xF4lant, coudes \xE0 45\xB0 du buste."],["Bas","La barre touche le bas des pectoraux."],["Pouss\xE9e","Pousse \xE0 la verticale, sans rebond."]],ch:r=>({p:i,pr:[e],hd:[4],f:yt(zt,i,.13,110,100,0,4),k:[.1,1,.5],h:pn([n,t[1]+.662,t[2]+.01],s,r),e:[1,-.8,.5],t:it,w:[-16],c:1})})}{Xe.m1_leviers=l=>{let c=new Ge,h=[];c.add(ke(new $e(2*l.P[0]+.06,.035,.06),Se,0,.018,l.P[2]),ke(new $e(.06,.035,l.P[2]+(l.zb||.3)),Se,0,.018,(l.P[2]-(l.zb||.3))/2));for(let m of"LR"){let f=m==="L"?1:-1,u=k(f*l.P[0],l.P[1],l.P[2]),g=et(.045,.06,Se),S=He(.02,je),p=Rn(et(.015,.15,lt)),_=ke(new Qn(.02,16,12),je);g.position.copy(u),c.add(g,Dt(u.x,0,u.y,u.z,Se),S,p,_),h.push([m,f,u,S,p,_])}return c.userData.maj=m=>{for(let[f,u,g,S,p,_]of h){let T=m.r[f].ax.clone().applyQuaternion(m["qm"+f]),M=m["main"+f];p.position.copy(M),p.quaternion.setFromUnitVectors(k(1,0,0),T);let y=l.d?k(u*l.d[0],l.d[1],l.d[2]):T.clone().multiplyScalar(Math.sign(T.x)*u*.085),b=M.clone().add(y);_.position.copy(b),S.relie(g,b)}},c};let i=[0,.555,0],e=-8,t=gt("f",i,e),n=[.52,.14,.33],s=[.36,.12],r=[.13,t[2]+.56],a=ft(i,e,[0,.345,0])[1],o=(s[0]+.085-n[0])**2+(a-n[1])**2+(s[1]-n[2])**2;le("developpe-machine-convergente",{sexe:"f",objets:{banc:{y:.45,l:.4,z:.07,inc:82,dos:.72,dz:-.1,dy:.04,pieds:[.08]},m1_leviers:{P:n}},fort:["pectoraux"],aide:["triceps","\xE9paules"],cam:{c:[0,.68,.18],h:1.75,l:1.75,az:50,el:10},T:[.5,1.1,.4,1.5],n:[["D\xE9part","Poign\xE9es \xE0 hauteur du milieu des pectoraux, dos coll\xE9 au dossier."],["Pouss\xE9e","Pousse vers l\u2019avant, les mains se rapprochent."],["Fin","Bras presque tendus, \xE9paules basses."],["Retour","Freine le retour jusqu\u2019\xE0 l\u2019\xE9tirement."]],ch:l=>{let c=I(s[0],r[0],Math.pow(l,1.2)),h=I(s[1],r[1],l),m=n[1]+Math.sqrt(o-(c+.085-n[0])**2-(h-n[2])**2);return{p:i,pr:[e],hd:[6],f:[.2,0,.47,0,12,0],k:[.3,1,.4],h:[c,m,h],e:[1,-.45,I(-.9,-.4,l)],t:it,w:[-10],c:1,g:[-4,0]}}})}{let i=[0,.118,0],e=gt("m",i,-90);le("developpe-au-sol-halteres",{sexe:"m",objets:{halteres:1,tapis:{w:.95,l:1.9,z:-.15}},fort:["pectoraux","triceps"],aide:["\xE9paules"],cam:{c:[0,.34,-.12],h:1.3,l:2.1,az:56,el:16},T:[.5,1.4,.7,1],n:[["D\xE9part","Allong\xE9 au sol, genoux pli\xE9s, bras tendus."],["Descente","Avant-bras verticaux, coudes \xE0 45\xB0 du buste."],["Pause","Les coudes touchent le sol, marque un temps d\u2019arr\xEAt."],["Pouss\xE9e","Repousse \xE0 partir de l\u2019arr\xEAt, sans \xE9lan."]],ch:t=>({p:i,pr:[-90],hd:[4],f:[.17,.012,.5,0,8,0],k:[.1,1,0],...tl("m",e,t,{dr:.095,ho:[.75,.66],haut:.688,ecart:0})})})}{let{main:i}=Xe.m1_;Xe.m1_cables=t=>{var r;let n=new Ge,s=[];for(let[a,o,l]of t.col||[]){let c=Se.clone();c.transparent=!0,((r=n.userData).mats??(r.mats=[])).push([c,a,o]),n.add(Dt(a,0,l,o,c,.08),ke(new $e(.4,.03,.5),Se,a,.015,o))}for(let a of"LR"){if(!t[a])continue;let o=k(...t[a]),l=Rn(et(.014,.13,lt)),c=He(.006,lt),h=He(.006,lt),m=He(.004,Se,8),f=et(.045,.025,je,t.ax||"z");if(f.position.copy(o),n.add(l,c,h,m,f),t.col){let u=t.col.length>1?t.col[a==="L"?0:1]:t.col[0],g=He(.02,Se);g.relie(k(u[0],o.y+.03,u[1]),o.clone().add(k(0,.03,0))),n.add(g)}s.push([a,o,l,c,h,m])}return n.userData.maj=a=>{for(let[o,l,c,h,m,f]of s){let u=a["main"+o],g=a.r[o].ax.clone().applyQuaternion(a["qm"+o]);c.position.copy(u),c.quaternion.setFromUnitVectors(k(1,0,0),g);let S=l.clone().sub(u).normalize(),p=u.clone().addScaledVector(S,.13);h.relie(u.clone().addScaledVector(g,.062),p),m.relie(u.clone().addScaledVector(g,-.062),p),f.relie(p,l)}},n};let e=(t,n)=>[ie(t)*te(n),ie(n),te(t)*te(n)];{let t=[0,.965,-.06],n=16;le("ecarte-poulie-vis-a-vis",{sexe:"m",objets:{m1_cables:{L:[1.12,1.86,-.12],R:[-1.12,1.86,-.12],col:[[1.2,-.12,2.15],[-1.2,-.12,2.15]]}},fort:["pectoraux"],aide:["\xE9paules"],cam:{c:[0,1.05,.05],h:2.45,l:2.9,az:28,el:8},T:[.5,1.3,.5,1.6],n:[["D\xE9part","Un pied devant, buste pench\xE9, bras ouverts, coudes \xE0 peine fl\xE9chis."],["Fermeture","Ram\xE8ne les mains en arc de cercle, sans plier les coudes."],["Fin","Mains devant le sternum, serre les pectoraux."],["Retour","Ouvre lentement jusqu\u2019\xE0 l\u2019\xE9tirement."]],ch:s=>{let r=I(84,-15,s),a=e(r,I(4,-24,s)),o=[-6,I(-4,8,s)];return{p:t,pr:[n],hd:[-8],fL:[.12,0,.3,0,6,0],kL:[.1,0,1],fR:[-.12,0,-.3,22,-8,0],kR:[-.1,0,1],h:i("m",t,n,o,a,.6),e:[te(r)+.1,-.35,-ie(r)*1.1-.15],t:[0,1,.1],w:[-4],c:1,g:o}}})}{let t=[0,.88,-.03],n=6;le("ecarte-poulie-basse",{sexe:"f",objets:{m1_cables:{L:[1.05,.2,-.12],R:[-1.05,.2,-.12],col:[[1.13,-.12,1.95],[-1.13,-.12,1.95]]}},fort:["pectoraux"],aide:["\xE9paules"],cam:{c:[0,.95,.05],h:2.2,l:2.75,az:28,el:8},T:[.5,1.3,.5,1.6],n:[["D\xE9part","Un pied devant, bras ouverts vers le bas, paumes vers l\u2019avant."],["Mont\xE9e","Monte les mains en arc, coudes \xE0 peine fl\xE9chis."],["Haut","Les mains se rejoignent \xE0 hauteur du visage."],["Retour","Redescends lentement par le m\xEAme chemin."]],ch:s=>{let r=I(78,-13,s),a=I(-48,17,s),o=e(r,a),l=[-4,I(-4,6,s)];return{p:t,pr:[n],hd:[-4],fL:[.1,0,.24,0,6,0],kL:[.08,0,1],fR:[-.1,0,-.27,20,-8,0],kR:[-.08,0,1],h:i("f",t,n,l,o,.53),e:[te(r)+.15,-.5*te(a),-ie(r)-.1],t:pn([.7,.72,.1],[.75,.65,-.1],s),w:[-4],c:1,g:l}}})}}{Xe.m1_pecdeck=r=>{let a=new Ge,o=[],l=Se.clone();l.transparent=!0;let c=r.zc,h=r.y+.05;a.add(Dt(0,0,h,c,Se,.08),ke(new $e(.6,.03,.4),Se,0,.015,c));for(let m of"LR"){let f=m==="L"?1:-1,u=k(f*r.P[0],r.y,r.P[1]),g=He(.03,Se);g.relie(k(0,r.y+.02,c),u.clone().add(k(0,.02,0)));let S=et(.035,.08,je,"y"),p=He(.02,je),_=He(.016,je),T=He(.02,lt);S.position.copy(u),a.add(g,S,p,_,T),o.push([m,u,p,_,T])}return a.userData.maj=m=>{for(let[f,u,g,S,p]of o){let _=m["main"+f],T=k(_.x,r.y-.03,_.z);g.relie(u.clone().add(k(0,-.03,0)),T),S.relie(T,_.clone().add(k(0,.07,0))),p.relie(_.clone().add(k(0,.09,0)),_.clone().add(k(0,-.08,0)))}},a};let i=[0,.555,0],e=-6,t=gt("m",i,e),n=[t[0],t[2]+.055],s=.592;le("pec-deck",{sexe:"m",objets:{banc:{y:.45,l:.4,z:.07,inc:84,dos:.7,dz:-.1,dy:.04,pieds:[.08]},m1_pecdeck:{P:n,y:1.62,zc:-.42}},fort:["pectoraux"],aide:["\xE9paules"],cam:{c:[0,.82,.05],h:2.15,l:1.95,az:32,el:12},T:[.5,1.2,.6,1.6],n:[["D\xE9part","Dos coll\xE9 au dossier, bras ouverts, coudes \xE0 peine fl\xE9chis."],["Fermeture","Rapproche les poign\xE9es en arc de cercle, \xE9paules basses."],["Fin","Une seconde de contraction, mains devant le sternum."],["Retour","Contr\xF4le l\u2019ouverture, sans d\xE9passer la ligne des \xE9paules."]],ch:r=>{let a=I(80,-15,r);return{p:i,pr:[e],hd:[4],f:[.24,0,.5,0,12,0],k:[.3,1,.4],h:[n[0]+s*ie(a),t[1]-.1,n[1]+s*te(a)],e:[te(a)+.05,-.45,-ie(a)],t:[0,1,0],w:[0],c:1,g:[-8,I(-4,6,r)]}}})}{Xe.m1_haltere=()=>{let t=new Ge;t.add(et(.014,.16,lt,"y"));for(let n of[-1,1]){let s=oi([[0,-.04],[.058,-.04],[.068,-.03],[.068,.03],[.058,.04],[0,.04]],Se,40);s.position.y=n*.108,t.add(s)}return t.userData.maj=n=>{let s=["L","R"].map(l=>n.r[l].pn.clone().applyQuaternion(n["qm"+l])),r=s[0].add(s[1]).normalize(),a=l=>n.r[l].palm.clone().applyQuaternion(n["qm"+l]).add(n.p["wrist."+l]),o=a("L").add(a("R")).multiplyScalar(.5);t.position.copy(o).addScaledVector(r,-.066),t.quaternion.setFromUnitVectors(k(0,1,0),r)},t};let i=[0,.53,0],e=gt("f",i,-90);le("pull-over-haltere",{sexe:"f",objets:{m1_haltere:1,banc:{y:.43,l:.98,z:-.3}},fort:["pectoraux","dorsaux"],aide:["triceps"],cam:{c:[0,.62,-.25],h:1.5,l:2,az:64,el:12},T:[.5,1.7,.3,1.4],n:[["D\xE9part","Halt\xE8re au-dessus de la poitrine, bras presque tendus."],["Descente","Descends l\u2019halt\xE8re en arc derri\xE8re la t\xEAte, c\xF4tes basses."],["\xC9tirement","Arr\xEAte quand les bras arrivent dans l\u2019axe du corps."],["Remont\xE9e","Remonte par le m\xEAme arc, sans plier les coudes."]],ch:t=>{let n=I(-2,90,t),s=I(66,98,t),r=ls([-.22,te(n),-ie(n)]);return{p:i,pr:[-90],hd:[2],f:[.24,0,.47,0,14,0],k:[.3,1,.3],h:Xe.m1_.main("f",i,-90,[4,0],r,I(.497,.525,Ue(0,.6,t))),e:[1,.45*ie(n),.45*te(n)],t:[-1,0,0],w:[0,1,-.35,te(s),-ie(s)],c:.05,g:[4,0]}}})}{let e={f:[.44,0,.125,0,38,0],k:[.8,0,.75],t:it,w:[0],c:1,e:[1,0,-.5]},t=(n,s,r,a=.634)=>({...e,p:n,pr:[s],hd:[-.5*s],h:Xe.m1_.pend("m",n,s,[0,0],.17,r,a)});le("souleve-de-terre-sumo",{sexe:"m",objets:{barre:1},fort:["fessiers","quadriceps"],aide:["adducteurs","ischios","lombaires","trap\xE8zes","dorsaux","avant-bras"],cam:{c:[0,.83,0],h:2.05,l:2.15,az:44,el:9},T:[.6,1.5,.5,1.5],debut:.1,n:[["D\xE9part","Pieds larges, mains entre les genoux, buste droit."],["Mont\xE9e","Pousse les genoux vers l\u2019ext\xE9rieur, la barre reste contre toi."],["Haut","Hanches et genoux tendus, sans te pencher en arri\xE8re."],["Descente","Redescends par le m\xEAme chemin, dos plat."]],ch:[[0,{...t([0,.562,-.2],44,.12)}],[.4,t([0,.725,-.17],39,.138)],[.72,t([0,.865,-.09],22,.155)],[1,t([0,.93,-.005],1,.174)]]})}{let i=[0,.717,-.3],e=79,t=.3,n=Xe.m1_.pend("f",i,e,[0,4],t,.135,.554),s=ft(i,e,[t,.345,.143]);le("rowing-pendlay",{sexe:"f",objets:{barre:1},fort:["dorsaux","trap\xE8zes"],aide:["biceps","lombaires","\xE9paules"],cam:{c:[0,.54,.02],h:1.4,l:2.15,az:50,el:10},T:[.8,.6,.12,1],n:[["D\xE9part","Barre au sol, buste \xE0 l\u2019horizontale, dos plat, bras tendus."],["Tirage","Tire d\u2019un coup vers le bas des pectoraux."],["Haut","La barre touche le buste, qui n\u2019a pas boug\xE9."],["Retour","Repose la barre au sol avant chaque r\xE9p\xE9tition."]],ch:r=>({p:i,pr:[e],hd:[-34],...Tn("f",.14,.1,10),h:[t,I(n[1],s[1],r),I(n[2],s[2],r*r)],e:[.75,.35+.2*r,-.9],t:it,w:[0],c:1,g:[0,I(4,-10,r)]})})}{let i=[.15,.925,-.13],e=80,t=.632,n=yt(zt,i,.035,2,93,24,0),s=jr(Xe.m1_.pend("m",[0,i[1],i[2]],e,[0,8],.215,.36,t),[i[0],0,0]),r=ft(i,e,[.235,.19,.215]);le("rowing-haltere-a-un-bras",{sexe:"m",objets:{halteres:{seul:"L"},banc:{y:.43,l:1.2,z:.07}},fort:["dorsaux","trap\xE8zes"],aide:["biceps","\xE9paules"],cam:{c:[.08,.66,0],h:1.6,l:1.8,az:52,el:10},T:[.5,1,.35,1.5],n:[["D\xE9part","Un genou et une main sur le banc, dos plat, bras tendu."],["Tirage","Tire le coude vers la hanche, pr\xE8s du corps."],["Haut","Halt\xE8re \xE0 c\xF4t\xE9 du ventre, \xE9paules face au sol."],["Descente","Redescends lentement et laisse l\u2019omoplate s\u2019\xE9tirer."]],ch:a=>({p:i,pr:[e],hd:[-22],fL:[.36,0,-.02,0,10,0],kL:[.15,0,1],fR:n,kR:[0,-1,.3],hR:[-.03,.455,.55],eR:[-.7,.1,-.7],tR:[1,0,0],wR:[0,1,0,0,1],cR:[.03],gR:[0,6],hL:[I(s[0],r[0],a),I(s[1],r[1],a),I(s[2],r[2],Math.pow(a,1.15))],eL:[.2,.15+.6*a,-1],tL:[0,0,1],wL:[0],cL:[1],gL:[0,I(8,-12,a)]})})}{Xe.m1_appui=s=>{let r=new Ge,a=(h,m=0)=>k(...ft(s.p,s.a,[0,h,s.e+.035+m])),o=Yt(.28,.07,s.k[1]-s.k[0],Gt);o.position.copy(a((s.k[0]+s.k[1])/2)),o.quaternion.setFromUnitVectors(k(0,0,1),a(1).sub(a(0)).normalize()),r.add(o);let l=a(s.k[1]-.12,.04),c=a(s.k[0]+.06,.04);r.add(Dt(0,0,l.y,l.z),Dt(0,0,c.y,c.z),ke(new $e(.05,.03,Math.abs(l.z-c.z)),je,0,.015,(l.z+c.z)/2));for(let h of[l,c])r.add(ke(new $e(.5,.035,.05),je,0,.018,h.z));return r};let i=[0,.74,-.22],e=55,t=Xe.m1_.pend("f",i,e,[0,8],.19,.17,.553),n=ft(i,e,[.225,.13,.1]);le("rowing-buste-appuye",{sexe:"f",objets:{halteres:1,m1_appui:{p:i,a:e,e:.115,k:[-.06,.47]}},fort:["dorsaux","trap\xE8zes"],aide:["biceps","\xE9paules"],cam:{c:[0,.62,-.1],h:1.55,l:1.6,az:56,el:10},T:[.5,1,.4,1.5],n:[["D\xE9part","Poitrine sur le banc inclin\xE9, bras tendus sous les \xE9paules."],["Tirage","Tire les coudes vers les hanches, le buste reste coll\xE9."],["Haut","Omoplates serr\xE9es, halt\xE8res \xE0 hauteur du ventre."],["Descente","Redescends lentement jusqu\u2019aux bras tendus."]],ch:s=>({p:i,pr:[e],hd:[-20],f:[.13,0,-.72,38,4,0],k:[.05,0,1],h:pn(t,n,s),e:[.25,.1+.5*s,-1],t:[0,0,1],w:[0],c:1,g:[0,I(8,-12,s)]})})}{Xe.m1_tbar=c=>{let h=new Ge,m=k(...c.P),f=He(.014,lt),u=He(.025,lt),g=oi([[.025,-.05],[.165,-.05],[.175,-.04],[.175,.04],[.165,.05],[.025,.05]],Se),S=[0,1].map(()=>Rn(et(.014,.13,lt))),p=[0,1].map(()=>He(.008,lt)),_=ke(new $e(.16,.06,.16),Se,m.x,.03,m.z);return h.add(f,u,g,_,...S,...p),h.userData.maj=T=>{let M=T.mainL.clone().add(T.mainR).multiplyScalar(.5),y=M.clone().sub(m).normalize(),b=M.clone().addScaledVector(y,.42);f.relie(m,b),u.relie(b,b.clone().addScaledVector(y,.22)),g.position.copy(b).addScaledVector(y,.1),g.quaternion.setFromUnitVectors(k(0,1,0),y),["L","R"].forEach((x,d)=>{let v=T.r[x].ax.clone().applyQuaternion(T["qm"+x]);v.multiplyScalar(Math.sign(v.dot(y))||1),S[d].position.copy(T["main"+x]),S[d].quaternion.setFromUnitVectors(k(1,0,0),v),p[d].relie(T["main"+x].clone().addScaledVector(v,.062),M.clone().addScaledVector(y,.12))})},h};let i=[0,.8,-.3],e=46,t=[0,.06,-1.62],n=.075,s=Xe.m1_.pend("m",i,e,[0,6],n,.12,.632),r=Math.hypot(s[1]-t[1],s[2]-t[2]),a=Math.atan2(s[1]-t[1],s[2]-t[2])/Ke,o=ft(i,e,[n,.2,.195]),l=Math.atan2(o[1]-t[1],o[2]-t[2])/Ke;le("rowing-t-bar",{sexe:"m",objets:{m1_tbar:{P:t}},fort:["dorsaux","trap\xE8zes"],aide:["biceps","lombaires","\xE9paules"],cam:{c:[0,.7,-.38],h:1.75,l:2.5,az:62,el:10},T:[.5,1,.4,1.4],n:[["D\xE9part","Barre entre les jambes, buste pench\xE9, dos plat, bras tendus."],["Tirage","Tire les coudes vers l\u2019arri\xE8re, pr\xE8s du corps."],["Haut","La poign\xE9e arrive au ventre, omoplates serr\xE9es."],["Descente","Contr\xF4le le retour, le buste reste fixe."]],ch:c=>{let h=I(a,l,c);return{p:i,pr:[e],hd:[-24],...Tn("m",.22,.02,12),h:[n,t[1]+r*ie(h),t[2]+r*te(h)],e:[.4,.1+.3*c,-1],t:[0,ie(h),te(h)],w:[0],c:1,g:[0,I(6,-10,c)]}}})}{Xe.m1_poitrine=a=>{let o=new Ge,l=Yt(.26,.07,.34,Gt);l.rotation.x=Math.PI/2+(a.a||0)*Ke,l.position.set(0,a.y,a.z+.035);let c=He(.022,je);return c.relie(k(0,a.y-.02,a.z+.07),k(0,a.y-.02,a.z2)),o.add(l,c,Dt(0,0,a.y+0,a.z2,je)),o};let i=[0,.555,0],e=5,t=gt("f",i,e),n=[.32,.14,.36],s=.86,r=(s-.08-n[1])**2+(.1-n[2])**2;le("rowing-machine",{sexe:"f",objets:{banc:{y:.45,l:.38,z:.03,pieds:[0]},m1_poitrine:{y:.9,z:.165,z2:.36,a:5},m1_leviers:{P:n,d:[0,-.08,0],zb:.12}},fort:["dorsaux","trap\xE8zes"],aide:["biceps","\xE9paules"],cam:{c:[0,.68,.18],h:1.7,l:1.65,az:58,el:10},T:[.5,1,.4,1.5],n:[["D\xE9part","Poitrine contre l\u2019appui, bras tendus, omoplates rel\xE2ch\xE9es."],["Tirage","Tire avec les coudes, vers l\u2019arri\xE8re."],["Fin","Omoplates serr\xE9es, la poitrine reste contre l\u2019appui."],["Retour","Laisse les bras se tendre lentement."]],ch:a=>{let o=I(.592,.1,a),l=n[1]+.08+Math.sqrt(r-(o-n[2])**2);return{p:i,pr:[e],hd:[-2],f:[.2,0,.42,0,10,0],k:[.3,1,.4],h:[n[0],l,o],e:[.45,I(-.8,-.3,a),I(-.5,-1,a)],t:[0,1,0],w:[0],c:1,g:[0,I(8,-12,a)]}}})}{let i=[0,.52,0];le("tirage-vertical-a-un-bras",{sexe:"m",objets:{m1_cables:{L:[.2,2.16,.15],col:[[0,.8,2.25]],ax:"x"},banc:{y:.42,l:.4,z:.05,pieds:[.05]},cale:{t:.22,b:[.42,.76],fixe:1}},fort:["dorsaux"],aide:["biceps","trap\xE8zes"],cam:{c:[0,1.09,.17],h:2.6,l:1.75,az:128,el:6},T:[.6,1.1,.35,1.6],n:[["D\xE9part","Bras tendu, laisse l\u2019omoplate monter."],["Tirage","Descends l\u2019\xE9paule, puis tire le coude vers la hanche."],["Bas","Coude pr\xE8s du corps, poign\xE9e \xE0 hauteur d\u2019\xE9paule."],["Retour","Remonte lentement jusqu\u2019\xE0 l\u2019\xE9tirement."]],ch:t=>{let n=I(-2,-9,t),s=gt("m",i,n),r=Xe.m1_.main("m",i,-2,[14,0],ls([0,1,.13]),.634),a=I(0,1,t);return{p:i,pr:[n],hd:[I(0,2,t)],f:[.17,0,.5,0,10,0],k:[.15,1,.4],hL:pn(r,[s[0]+.03,s[1]+0,s[2]+.2],a),eL:[.55,-1,I(.45,-.3,t)],tL:[0,-.15*t,-1],wL:[0],cL:[1],gL:[I(14,-8,t),0],hR:[-.17,.625,.27],eR:[-1,.1,-.5],tR:[1,.1,0],wR:[0,1,.12,-.12,1],cR:[.12],gR:[0,0]}}})}{let i=[0,.885,-.1],e=20;le("pull-over-a-la-poulie",{sexe:"f",objets:{poulie:{de:[0,2.02,.66],col:.98,prise:"barre",haut:2.15}},fort:["dorsaux"],aide:["triceps","\xE9paules","abdos"],cam:{c:[0,1.05,.2],h:2.5,l:1.75,az:62,el:6},T:[.5,1.2,.4,1.6],n:[["D\xE9part","Buste l\xE9g\xE8rement pench\xE9, bras presque tendus devant toi."],["Tirage","Descends la barre en arc, sans plier les coudes."],["Bas","La barre arrive aux cuisses, \xE9paules basses."],["Retour","Remonte lentement jusqu\u2019\xE0 l\u2019\xE9tirement des dorsaux."]],ch:t=>{let n=I(122,1.5,t),s=[I(4,-6,t),I(4,-4,t)];return{p:i,pr:[e],hd:[-12],...Tn("f",.12),h:Xe.m1_.main("f",i,e,s,ls([.12,-te(n),ie(n)]),.546),e:[1,-.3*ie(n),-.3*te(n)],t:it,w:[0],c:1,g:s}}})}{let i=[0,.988,0],e=2;le("shrugs-halteres",{sexe:"m",objets:{halteres:1},fort:["trap\xE8zes"],aide:["avant-bras"],cam:{c:[0,.98,0],h:2.1,l:1.5,az:144,el:7},T:[.5,.8,.7,1.2],n:[["D\xE9part","Bras tendus le long du corps, \xE9paules basses."],["Mont\xE9e","Monte les \xE9paules vers les oreilles, tout droit."],["Haut","Une seconde de pause, sans rouler les \xE9paules."],["Descente","Redescends lentement jusqu\u2019en bas."]],ch:t=>{let n=[I(-6,23,t),0];return{p:i,pr:[e],hd:[-2],...Tn("m",.12),h:Xe.m1_.main("m",i,e,n,ls([I(.105,.115,t),-1,.02]),.63),e:[.35,0,-1],t:[0,0,1],w:[0],c:1,g:n}}})}{let e=[0,.875,.1],t=zt,n=(t.L1+t.L2)*.997,s=[e[1]-n*te(45),e[2]-n*ie(45)];Xe.m1_lombaire=()=>{let r=new Ge,a=(u,g)=>k(0,e[1]-u*te(45)-g*ie(45),e[2]-u*ie(45)+g*te(45)),o=Yt(.4,.08,.26,Gt);o.position.copy(a(.25,.135)),o.quaternion.setFromUnitVectors(k(0,0,1),a(0,0).sub(a(1,0)).normalize()),r.add(o);let l=Yt(.46,.03,.32,Se,.02);l.position.copy(a(n+.095,.045)),l.quaternion.setFromUnitVectors(k(0,1,0),a(0,0).sub(a(1,0)).normalize()),r.add(l);let c=et(.045,.46,Gt);c.position.copy(a(n-.075,-.098)),r.add(c);let h=a(.25,.18),m=a(n+.12,.18),f=He(.028,je);f.relie(a(.2,.19),a(n+.1,.19)),r.add(f,Dt(0,0,h.y,h.z,je),ke(new $e(.6,.035,.06),je,0,.018,h.z),ke(new $e(.6,.035,.06),je,0,.018,s[1]-.05),ke(new $e(.05,.03,h.z-s[1]+.05),je,0,.015,(h.z+s[1]-.05)/2));for(let u of[-1,1]){let g=He(.014,je);g.relie(a(n-.075,-.098).setX(u*.235),a(n+.095,.05).setX(u*.235)),r.add(g)}return r},le("extension-lombaire-au-banc",{sexe:"m",objets:{m1_lombaire:1},fort:["lombaires"],aide:["fessiers","ischios"],cam:{c:[0,.72,.1],h:1.75,l:1.9,az:66,el:9},T:[.5,1.7,.3,1.4],n:[["Haut","Corps align\xE9 des talons \xE0 la t\xEAte, appui juste sous les hanches."],["Descente","Penche le buste depuis les hanches, dos plat."],["Bas","Arr\xEAte quand les ischios sont bien \xE9tir\xE9s."],["Remont\xE9e","Remonte jusqu\u2019\xE0 l\u2019alignement, sans cambrer au-del\xE0."]],ch:r=>{let a=I(45,112,r),o=l=>ft(e,a,l);return{p:e,pr:[a],hd:[I(-2,-8,r)],f:Jr(t,.1,s[0],s[1],45,4),k:[.02,-.7,.7],hL:o([-.1,.385,.182]),eL:ft([0,0,0],a,[.7,-1,.5]),tL:ft([0,0,0],a,[.35,.9,.1]),wL:[0,1,...ft([0,0,0],a,[-1,.22,-.42])],cL:[.22],hR:o([.095,.315,.17]),eR:ft([0,0,0],a,[-.7,-1,.7]),tR:ft([0,0,0],a,[-.35,.9,.1]),wR:[0,1,...ft([0,0,0],a,[1,.12,-.42])],cR:[.22],g:[0,6]}}})}{let i=(t,n)=>({p:t,pr:[n],h:ft(t,n,[.4,.505,-.089]),e:ft([0,0,0],n,[.35,-1,-.5]),hd:[-.33*n]}),e={f:[.15,0,.11,0,10,0],k:[.2,0,1],t:it,w:[-25],c:1};le("good-morning",{sexe:"m",objets:{barre:1},fort:["ischios","fessiers"],aide:["lombaires"],cam:{c:[0,.95,0],h:2.15,l:2.1,az:58,el:9},T:[.5,1.8,.3,1.4],n:[["D\xE9part","Barre sur le haut du dos, genoux d\xE9verrouill\xE9s."],["Descente","Recule les hanches, dos plat, abdos serr\xE9s."],["Bas","Arr\xEAte quand les ischios sont bien \xE9tir\xE9s."],["Remont\xE9e","Pousse les hanches vers l\u2019avant pour te redresser."]],ch:[[0,{...e,...i([0,.983,-.005],3)}],[.5,{...e,...i([0,.962,-.15],36)}],[1,{...e,...i([0,.915,-.285],68)}]]})}{let i=[0,.565,0],e=gt("m",i,-10),t=(n,s,r,a)=>n.map((o,l)=>o*(1-a)*(1-2*a)+s[l]*4*a*(1-a)+r[l]*a*(2*a-1));le("developpe-arnold",{sexe:"m",objets:{halteres:1,banc:{y:.45,l:.36,z:.05,inc:80,dos:.66,dz:-.1,dy:.06,pieds:[.08]}},fort:["\xE9paules"],aide:["triceps","trap\xE8zes"],cam:{c:[0,.92,.08],h:2.2,l:1.6,az:36,el:7},T:[.6,1.5,.4,1.6],debut:.1,n:[["D\xE9part","Halt\xE8res devant les \xE9paules, paumes vers toi."],["Mont\xE9e","Ouvre les coudes et tourne les paumes vers l\u2019avant en poussant."],["Haut","Bras tendus au-dessus des \xE9paules, paumes vers l\u2019avant."],["Descente","Reviens par le m\xEAme chemin, en contr\xF4lant."]],ch:n=>{let s=180*Ue(-.02,.92,n);return{p:i,pr:[-10],hd:[6],f:[.22,0,.52,0,12,0],k:[.3,1,.4],h:t([e[0]-.03,e[1]+.16,e[2]+.2],[e[0]+.2,e[1]+.345,e[2]+.12],[e[0]+.03,e[1]+.722,e[2]+0],n),e:t([.12,-1,.75],[.85,-.6,.2],[1,-.4,.2],n),t:[te(s),0,-ie(s)],w:[0],c:1}}})}Xe.m2_ez=(i={})=>{let e=new Ge,t=[[0,0],[.05,0],[.08,-.026],[.22,.026],[.28,0],[.55,0]],n=i.r||.115;for(let s of[-1,1]){for(let l=0;l<t.length-1;l++)e.add(He(.014,lt,20).relie(k(s*t[l][0],t[l][1],0),k(s*t[l+1][0],t[l+1][1],0))),l&&e.add(ke(new Qn(.014,16,12),lt,s*t[l][0],t[l][1],0));let r=et(.02,.06,lt);r.position.x=s*.39;let a=oi([[.02,-.024],[n-.008,-.024],[n,-.016],[n,.016],[n-.008,.024],[.02,.024]],Se);a.rotation.z=Math.PI/2,a.position.x=s*.445;let o=et(.021,.15,lt);o.position.x=s*.48,e.add(r,a,o)}return e.userData.maj=s=>{let r=s.mainL.clone().sub(s.mainR).normalize(),a=s.r.L.ax.clone().applyQuaternion(s.qmL);a.addScaledVector(r,-a.dot(r)).normalize(),e.quaternion.setFromRotationMatrix(new ct().makeBasis(r,a,r.clone().cross(a))),e.position.copy(s.mainL).add(s.mainR).multiplyScalar(.5)},e};Xe.m2_pupitre=i=>{let e=new Ge,t=i.i*Ke,n=k(0,Math.cos(t),Math.sin(t)),s=k(0,-Math.sin(t),Math.cos(t)),r=k(0,i.y,i.z),a=Yt(.52,.06,i.l,Gt);a.rotation.x=t,a.position.copy(r).addScaledVector(s,i.l/2).addScaledVector(n,-.03);let o=r.clone().addScaledVector(s,i.l*.55).addScaledVector(n,-.06);return e.add(a,He(.028,je).relie(o,k(0,.03,o.z)),ke(new $e(.45,.035,.05),je,0,.018,o.z),ke(new $e(.05,.035,o.z-i.zs),je,0,.018,(o.z+i.zs)/2)),e};Xe.m2_cable=i=>{let e=new Ge,t=k(...i.de),[n,s]=i.col,r=i.haut||2,a=He(.004,Se,8),o=et(.045,.025,je,"z"),l=Rn(et(.014,.13,lt)),c=He(.006,lt),h=He(.006,lt);return o.position.copy(t),e.add(Dt(n,0,r,s,Se,.08),ke(new $e(.4,.03,.6),Se,n,.015,s),He(.022,Se).relie(k(n,t.y+.03,s),k(t.x,t.y+.03,s)),a,o,l,c,h),e.userData.maj=m=>{let f=m.mainL,u=m.r.L.ax.clone().applyQuaternion(m.qmL),g=t.clone().sub(f).normalize(),S=f.clone().addScaledVector(g,.12);l.position.copy(f),l.quaternion.setFromUnitVectors(k(1,0,0),u),c.relie(f.clone().addScaledVector(u,.06),S),h.relie(f.clone().addScaledVector(u,-.06),S),a.relie(t,S)},e};Xe.m2_leviers=i=>{let e=new Ge,[t,n]=i.piv,s=i.haut||t+.12,r=[];for(let a of[1,-1]){let o=a*(i.x+(i.axe==="x"?.1:0)),l=He(.02,je),c=He(.017,Se),h=et(.045,.06,Se);h.position.set(o,t,n),e.add(l,c,h,ke(new $e(.06,s,.07),Se,a*.24,s/2,n),ke(new $e(.06,.03,.6),Se,a*.24,.015,n+.1),He(.02,je).relie(k(a*.24,t,n),k(o,t,n))),r.push([a,o,l,c])}e.add(ke(new $e(.54,.06,.06),Se,0,s-.03,n));for(let a=0;a<9;a++)e.add(ke(new $e(.3,.042,.12),a<4?je:Se,0,.52-a*.05,n));for(let a of[-1,1])e.add(He(.01,lt).relie(k(a*.1,.05,n),k(a*.1,s-.05,n)));return e.userData.maj=a=>{for(let[o,l,c,h]of r){let m=a[o>0?"mainL":"mainR"],f=k(l,t,n);if(i.axe==="x"){let u=k(l,m.y,m.z);c.relie(f,u),h.relie(k(m.x-o*.06,m.y,m.z),u)}else{let u=k(m.x,m.y,m.z).sub(f).normalize();c.relie(f,m.clone().addScaledVector(u,-.06)),h.relie(m.clone().addScaledVector(u,-.07),m.clone().addScaledVector(u,.07))}}},e};Xe.m2_ouverture=i=>{let e=new Ge,t=[],n=Yt(.27,.06,.3,Gt);n.rotation.x=Math.PI/2+(i.inc||0)*Ke,n.position.set(0,i.pad[0],i.pad[1]),e.add(n,He(.025,je).relie(k(0,i.pad[0]-.04,i.pad[1]+.03),k(0,i.pad[0]-.04,i.col)),Dt(0,0,i.yt+.04,i.col,Se,.07),ke(new $e(.6,.03,.4),Se,0,.015,i.col),He(.026,Se).relie(k(0,i.yt+.05,i.col),k(0,i.yt+.05,i.z)),He(.026,Se).relie(k(-i.x,i.yt+.05,i.z),k(i.x,i.yt+.05,i.z)));for(let s of[1,-1]){let r=et(.04,.07,Se,"y"),a=He(.018,je),o=He(.014,je),l=He(.018,Se);r.position.set(s*i.x,i.yt+.02,i.z),e.add(r,a,o,l),t.push([s,a,o,l])}return e.userData.maj=s=>{for(let[r,a,o,l]of t){let c=s[r>0?"mainL":"mainR"],h=k(c.x,i.yt,c.z);a.relie(k(r*i.x,i.yt,i.z),h),o.relie(h,k(c.x,c.y+.05,c.z)),l.relie(k(c.x,c.y+.065,c.z),k(c.x,c.y-.065,c.z))}},e};Xe.m2_landmine=i=>{let e=new Ge,t=k(...i.piv),n=He(.014,lt),s=He(.022,lt,24),r=Rn(oi([[.02,-.024],[.142,-.024],[.15,-.016],[.15,.016],[.142,.024],[.02,.024]],Se)),a=Rn(et(.034,.03,lt,"y")),o=ke(new $e(.34,.02,.34),Se,t.x,.01,t.z),l=He(.03,je);return e.add(n,s,r,a,o,l),e.userData.maj=c=>{let h=c.mainL,m=h.clone().sub(t).normalize(),f=u=>h.clone().addScaledVector(m,u);n.relie(t,f(-.32)),s.relie(f(-.36),f(.055)),l.relie(t.clone().addScaledVector(m,-.03),t.clone().addScaledVector(m,.2)),r.quaternion.setFromUnitVectors(k(0,1,0),m),r.position.copy(f(-.3)),a.quaternion.copy(r.quaternion),a.position.copy(f(-.36))},e};{let i={};for(let f of"mf"){let u={h:{}};for(let g of Nn)u.h[g]=k(...Yn[f].h[g]);Xs.prototype.repos.call(u),i[f]=u}let e=(f,u)=>{let{h:g,r:S}=i[f],p=u.pr||[0],_=u.sp||[0],T=[.16,.2,.22,.22,.2],M=Wt(p[0],p[1]||0,p[2]||0),y=S.root.clone().applyQuaternion(M).add(k(...u.p)),b="root";return["spine05","spine04","spine03","spine02","spine01"].forEach((x,d)=>{y=g[x].clone().sub(g[b]).applyQuaternion(M).add(y),M=M.clone().multiply(Wt(_[0]*T[d],(_[1]||0)*T[d],(_[2]||0)*T[d])),b=x}),{ch:M,P:y}},t=(f,u,g,S,p)=>{let{h:_,r:T}=i[f],M=T[p],y=M.sg,b=U=>_[U+"."+p],x=M.ua.length()+M.fa.length(),d=g.clone().sub(b("upperarm01").clone().sub(_.spine01).applyQuaternion(u.ch).add(u.P)),v=Ot(d.length()/x);d.normalize().applyQuaternion(u.ch.clone().invert());let w=Ue(-.2,1,d.y)*30*v+S[0],E=Ot(d.z,-.6,1)*16*v+S[1],A=k(0,0,1),R=k(0,1,0),L=U=>u.ch.clone().multiply(an().setFromAxisAngle(A,y*w*U[0]*Ke)).multiply(an().setFromAxisAngle(R,-y*E*U[1]*Ke)),C=L([.62,.8]),F=L([1,1]);return b("clavicle").clone().sub(_.spine01).applyQuaternion(u.ch).add(u.P).add(b("shoulder01").clone().sub(b("clavicle")).applyQuaternion(C)).add(b("upperarm01").clone().sub(b("shoulder01")).applyQuaternion(F))},n=(f,u,{u:g,E:S,v:p,t:_,w:T=[0],g:M=[0,0],c:y=1,e:b=[0,0,-1]},x="LR")=>{let d=x==="LR"?"L":x,v=i[f].r[d],w=e(f,u),E=v.ua.length(),A=v.fa.length(),R=k(...p).normalize(),L=k(..._).normalize(),C=k(...S||u.p).addScaledVector(R,A),F,U,N;for(let me=0;me<25;me++){F=t(f,w,C,M,d);let j=S?k(...S).sub(F).normalize():k(...g).normalize();U=F.clone().addScaledVector(j,E),N=U.clone().addScaledVector(R,A);let ee=R.clone().addScaledVector(L,-R.dot(L)).normalize(),pe=v.pn.clone().applyQuaternion(ai(dn(ee,L),v.qh)),se=ee.clone().cross(pe).normalize();ee.applyAxisAngle(se,T[0]*Ke),C=N.clone().add(v.grip.clone().applyQuaternion(ai(dn(ee,L),v.qh)))}let O=N.clone().sub(F).normalize(),B=U.clone().sub(F);B.addScaledVector(O,-B.dot(O));let G=k(...b);G.addScaledVector(O,-G.dot(O)).normalize(),B.addScaledVector(G,Math.max(0,.05-B.length())+1e-4).normalize(),globalThis.M2DBG&&S&&console.log("coude",f,(F.distanceTo(k(...S))-E).toFixed(3));let q={h:C.toArray(),e:B.toArray(),t:_,w:T,c:y,g:M};if(x==="LR")return q;let ue={};for(let me in q)ue[me+x]=q[me];return ue},s=(f,u)=>{let g=Object.create(Xs.prototype);return g.h=i[f].h,g.r=i[f].r,g.put=(S,p,_)=>{g.q[S]=p,g.p[S]=_},g.pose(Bc([[0,u],[1,u]]).at(0)),g.p},r=(f,u,g,S,p)=>{let _=s(f,u),T=_["upperleg01."+g],M=_["lowerleg01."+g],y=M.clone().sub(T).normalize(),b=k(...p);return b.addScaledVector(y,-b.dot(y)).normalize(),{d:y.toArray(),n:b.toArray(),pt:(x,d)=>T.clone().lerp(M,x).addScaledVector(b,d).toArray()}},a=(f,u=0)=>[u,-te(f),ie(f)],o=(f,u,g,S)=>[f,u,g,S],l=f=>[te(20),ie(20)*ie(f),ie(20)*te(f)],c=(f,u,{x:g,b0:S,b1:p,a0:_,a1:T,ez:M,pr:y=[0],w:b=0})=>x=>{let d={p:u,pr:y,hd:[-2]},v=I(S,p,x),w=I(_,T,x);return{...d,...Tn(f,.13),...n(f,d,{u:a(v,g),v:a(w),t:M?l(w):[1,0,0],w:[b],e:[.1,-.2,-1]})}};le("curl-barre",{sexe:"m",objets:{barre:{r:.17}},fort:["biceps"],aide:["avant-bras"],cam:{c:[0,.95,.05],h:2.1,l:2,az:50,el:7},T:[.5,1.2,.35,1.7],n:o(["D\xE9part","Bras presque tendus, paumes vers l\u2019avant, mains \xE0 largeur d\u2019\xE9paules."],["Mont\xE9e","Monte la barre en arc, coudes fixes le long du corps."],["Haut","La barre arrive devant les \xE9paules, buste immobile."],["Descente","Freine la descente jusqu\u2019en bas."]),ch:c("m",[0,.988,0],{x:.09,b0:4,b1:9,a0:23,a1:138})}),le("curl-barre-ez",{sexe:"f",objets:{m2_ez:1},fort:["biceps"],aide:["avant-bras"],cam:{c:[0,.88,.05],h:1.9,l:1.5,az:42,el:7},T:[.5,1.2,.35,1.7],n:o(["D\xE9part","Mains sur les parties inclin\xE9es de la barre, bras presque tendus."],["Mont\xE9e","Monte la barre, coudes fixes le long du corps."],["Haut","Contracte sans avancer les coudes ni cambrer."],["Descente","Freine la descente, poignets dans l\u2019axe."]),ch:c("f",[0,.903,0],{x:.06,b0:4,b1:9,a0:24,a1:138,ez:1})}),le("curl-a-la-poulie",{sexe:"m",objets:{poulie:{de:[0,.12,.72],col:.95,prise:"courte",haut:1.9}},fort:["biceps"],aide:["avant-bras"],cam:{c:[0,.95,.3],h:2.1,l:1.7,az:62,el:7},T:[.5,1.2,.4,1.7],n:o(["D\xE9part","Un pas en arri\xE8re de la poulie, c\xE2ble d\xE9j\xE0 tendu."],["Mont\xE9e","Plie les bras, coudes l\xE9g\xE8rement en avant."],["Haut","Une seconde de contraction, buste immobile."],["Descente","Retiens le c\xE2ble jusqu\u2019aux bras presque tendus."]),ch:c("m",[0,.988,0],{x:-.02,b0:12,b1:14,a0:26,a1:136})});{let f=[0,.545,0],u={p:f,pr:[-30],hd:[14]};le("curl-incline-halteres",{sexe:"m",objets:{halteres:1,banc:{y:.44,l:.36,z:.06,inc:60,dos:.78,dz:-.04,dy:0,pieds:[.1]}},fort:["biceps"],aide:["avant-bras"],cam:{c:[0,.68,.05],h:1.6,l:1.6,az:62,el:9},T:[.6,1.2,.35,1.8],n:o(["D\xE9part","Banc \xE0 60\xB0, bras pendants derri\xE8re le buste."],["Mont\xE9e","Plie les coudes, le haut des bras reste vertical."],["Haut","Paumes vers les \xE9paules, sans avancer les coudes."],["Descente","Descends lentement jusqu\u2019\xE0 l\u2019\xE9tirement."]),ch:g=>{let S=I(7,130,g),p=88*Ue(.64,1,g),_=.02+.2*Ue(0,.5,g)*(1-Ue(.7,1,g));return{...u,f:[.13,0,.5,0,6,0],k:[.05,1,.3],...n("m",u,{u:[.24,-1,-.03],v:a(S,_),t:[ie(p),ie(S)*te(p),te(S)*te(p)],e:[.1,-.2,-1]})}}})}{let f=[0,.5,-.03],u={p:f,pr:[9],hd:[4]};le("curl-pupitre",{sexe:"f",objets:{m2_ez:1,banc:{y:.4,l:.34,z:-.03,w:.34,pieds:[-.03]},m2_pupitre:{y:.8,z:.145,i:45,l:.34,zs:-.03}},fort:["biceps"],aide:["avant-bras"],cam:{c:[0,.68,.2],h:1.5,l:1.5,az:62,el:9},T:[.6,1.2,.35,1.8],n:o(["D\xE9part","Aisselles cal\xE9es en haut du pupitre, bras pos\xE9s, coudes \xE0 peine fl\xE9chis."],["Mont\xE9e","Plie les coudes sans d\xE9coller les bras."],["Haut","Arr\xEAte avant que les avant-bras soient verticaux."],["Descente","Freine jusqu\u2019en bas, sans verrouiller brutalement."]),ch:g=>{let S=I(59,160,g);return{...u,f:[.23,0,.33,0,16,0],k:[.4,1,.6],...n("f",u,{u:a(45,.06),v:a(S),t:l(S),e:[0,-1,-1]})}}})}{let f=[0,.903,0],u=gt("f",f,3);le("elevations-laterales-poulie",{sexe:"f",objets:{m2_cable:{de:[-.7,.12,.2],col:[-.85,.2],haut:1.75}},fort:["\xE9paules"],aide:["trap\xE8zes"],cam:{c:[0,.86,.05],h:1.95,l:1.95,az:18,el:6},T:[.5,1.2,.35,1.7],n:o(["D\xE9part","La main oppos\xE9e \xE0 la poulie tient la poign\xE9e, c\xE2ble devant toi."],["Mont\xE9e","Monte le bras sur le c\xF4t\xE9, coude \xE0 peine fl\xE9chi."],["Haut","Arr\xEAte \xE0 hauteur d\u2019\xE9paule, buste droit."],["Descente","Freine le c\xE2ble jusque devant la cuisse."]),ch:g=>{let S=I(-14,86,g),p=.525;return{p:f,pr:[3],hd:[-2],...Tn("f",.13),hR:[-.235,.815,.05],eR:[-.4,0,-1],tR:[.25,0,1],cR:[.3],hL:[u[0]+p*ie(S),u[1]-p*te(S)+.012*g,u[2]+.165],eL:[-.1*te(S),.3*ie(S),-1],tL:[0,-.1*ie(S),1],wL:[0],cL:[1],gL:[-8*g,0]}}})}{let f=[0,.988,0];le("elevations-frontales",{sexe:"m",objets:{halteres:1},fort:["\xE9paules"],aide:["pectoraux","trap\xE8zes"],cam:{c:[0,1,.2],h:2.15,l:1.7,az:58,el:6},T:[.5,1.1,.35,1.6],n:o(["D\xE9part","Halt\xE8res devant les cuisses, paumes vers toi."],["Mont\xE9e","Monte les bras devant toi, coudes \xE0 peine fl\xE9chis."],["Haut","Arr\xEAte \xE0 hauteur des yeux, buste immobile."],["Descente","Redescends lentement, sans \xE9lan."]),ch:u=>{let g=I(17,102,u),S={p:f,pr:[0],hd:[0]};return{...S,...Tn("m",.13),...n("m",S,{u:a(g-3,.16),v:a(g+5,-.05),t:it,g:[-7*u,0]})}}})}{let f=[0,.825,-.225],u=70,g={p:f,pr:[u],hd:[-22]};le("oiseau-halteres",{sexe:"f",objets:{halteres:1},fort:["\xE9paules"],aide:["trap\xE8zes","dorsaux"],cam:{c:[0,.68,.05],h:1.6,l:1.7,az:36,el:10},T:[.5,1.1,.35,1.6],n:o(["D\xE9part","Buste pench\xE9, dos plat, bras pendants sous les \xE9paules."],["Ouverture","Ouvre les bras sur les c\xF4t\xE9s, coudes \xE0 peine fl\xE9chis."],["Haut","Arr\xEAte quand les bras arrivent \xE0 hauteur des \xE9paules."],["Retour","Referme lentement, le buste ne bouge pas."]),ch:S=>{let p=I(12,84,S),_=T=>[ie(T),-te(T),.02];return{...g,...Tn("f",.12,.1,8),...n("f",g,{u:_(p+7),v:_(p-9),t:[0,0,1],g:[0,I(0,-10,S)]})}}})}{let f=[0,.825,-.2],u={p:f,pr:[68],hd:[-24],fR:[-.11,0,.24,0,-6,0],kR:[-.1,0,1],fL:[.09,0,-.12,0,6,0],kL:[.1,0,1]},g=r("f",u,"R",.8,[0,1,.6]),S=g.pt(.8,.074);le("kickback-haltere",{sexe:"f",objets:{halteres:{seul:"L"}},fort:["triceps"],aide:["\xE9paules"],cam:{c:[0,.66,-.05],h:1.5,l:1.6,az:72,el:9},T:[.5,1,.45,1.5],n:o(["D\xE9part","Buste pench\xE9, main libre sur la cuisse, coude \xE0 90\xB0 contre le buste."],["Extension","Tends l\u2019avant-bras vers l\u2019arri\xE8re, le bras ne bouge pas."],["Haut","Bras tendu et parall\xE8le au sol, une seconde de pause."],["Retour","Laisse revenir l\u2019avant-bras \xE0 la verticale."]),ch:p=>{let _=I(-4,88,p);return{...u,hR:S,eR:[-1,.2,-.5],tR:[1,0,0],wR:[0,1,...g.d],cR:[.12],...n("f",u,{u:[.2,.02,-1],v:[.22*te(_),-te(_),-ie(_)],t:[0,-ie(_),te(_)],e:[.1,1,0]},"L")}}})}{let f=[0,.52,0],u={p:f,pr:[44,0,0],sp:[14,0,-9],hd:[-8],f:[.3,0,.4,0,24,0],k:[.55,1,.8]},g=r("f",u,"L",.8,[-1,.35,0]),S=g.pt(.86,.088),p=r("f",u,"R",.8,[0,1,0]),_=p.pt(.82,.074);le("curl-concentre",{sexe:"f",objets:{halteres:{seul:"L"},banc:{y:.42,l:.36,z:-.04,w:.5,pieds:[-.04]}},fort:["biceps"],aide:["avant-bras"],cam:{c:[0,.58,.15],h:1.35,l:1.3,az:28,el:10},T:[.5,1.2,.45,1.7],n:o(["D\xE9part","Assis, buste pench\xE9, coude cal\xE9 contre l\u2019int\xE9rieur de la cuisse."],["Mont\xE9e","Plie le bras, le coude ne quitte pas la cuisse."],["Haut","Contracte une seconde, paume vers l\u2019\xE9paule."],["Descente","Descends lentement, bras presque tendu."]),ch:T=>{let M=I(10,127,T);return{...u,hR:_,eR:[-1,.3,-.6],tR:[1,0,.2],wR:[0,1,...p.d],cR:[.12],...n("f",u,{E:S,v:a(M,-.12),t:[1,0,0],e:[.1,-.3,-1]},"L")}}})}let h=(f,u,g,S,p,_)=>{let T=[0,u,0],M={p:T,pr:[36],sp:[16],hd:[-20],f:[f==="m"?.205:.165,0,g,0,6,0],k:[.12,1,.5]},y=r(f,M,"L",.5,[0,1,0]),b=y.pt(.56,.112),x=y.pt(1.02,.108),d=b.map((E,A)=>x[A]-E),v=20,w=60;for(let E=0;E<24;E++){let A=(v+w)/2,R={...M,pr:[A]};t(f,e(f,R),k(...x),[0,0],"L").distanceTo(k(...b))>i[f].r.L.ua.length()?v=A:w=A}return M.pr=[v],E=>({...M,...n(f,M,{E:b,v:d,t:[_,0,0],w:[I(S,p,E)],c:I(.82,1,E),e:[.4,-.2,-1]})})};le("curl-poignets",{sexe:"m",objets:{halteres:1,banc:{y:.46,l:.36,z:-.04,w:.45,pieds:[-.04]}},fort:["avant-bras"],aide:[],cam:{c:[0,.62,.25],h:1.4,l:1.35,az:55,el:12},T:[.5,1,.4,1.4],n:o(["D\xE9part","Avant-bras pos\xE9s sur les cuisses, paumes vers le haut, poignets au-del\xE0 des genoux."],["Mont\xE9e","Enroule les poignets vers toi."],["Haut","Contracte sans d\xE9coller les avant-bras."],["Descente","Laisse descendre les halt\xE8res sur toute l\u2019amplitude."]),ch:h("m",.555,.42,-48,48,1)}),le("extension-des-poignets",{sexe:"f",objets:{halteres:1,banc:{y:.42,l:.36,z:-.04,w:.45,pieds:[-.04]}},fort:["avant-bras"],aide:[],cam:{c:[0,.58,.25],h:1.35,l:1.35,az:55,el:12},T:[.5,1.2,.4,1.6],n:o(["D\xE9part","Avant-bras pos\xE9s sur les cuisses, paumes vers le sol."],["Mont\xE9e","Rel\xE8ve le dos des mains, mouvement lent."],["Haut","Une courte pause, avant-bras immobiles."],["Descente","Redescends lentement, halt\xE8res l\xE9gers."]),ch:h("f",.52,.4,45,-42,-1)});let m=(f,u,g,S)=>u+Math.sqrt(g*g-(S-f)**2);{let f=[0,.555,0];le("developpe-epaules-machine",{sexe:"m",objets:{banc:{y:.45,l:.38,z:.05,w:.36,inc:82,dos:.62,dz:-.105,dy:.06,pieds:[.08]},m2_leviers:{x:.39,piv:[1.42,-.72],axe:"x"}},fort:["\xE9paules"],aide:["triceps","trap\xE8zes"],cam:{c:[0,.9,-.15],h:2.05,l:1.8,az:42,el:8},T:[.6,1.1,.4,1.5],n:o(["D\xE9part","Dos plaqu\xE9, poign\xE9es \xE0 hauteur du menton, coudes sous les mains."],["Pouss\xE9e","Pousse vers le haut, abdos serr\xE9s."],["Haut","Bras presque tendus, \xE9paules basses."],["Descente","Redescends lentement jusqu\u2019au menton."]),ch:u=>{let g=I(1.2,1.675,u);return{p:f,pr:[-8],hd:[8],f:[.2,0,.5,0,12,0],k:[.3,1,.4],h:[.39,g,m(1.42,-.72,.83,g)],e:[1,-1,I(.15,.35,u)],t:it,w:[-8],c:1}}})}{let f=[0,.555,0],u=5,g=.5,S=-.78,p=.85;le("dips-machine",{sexe:"m",objets:{banc:{y:.45,l:.38,z:.05,w:.3,inc:86,dos:.6,dz:-.1,dy:.08,pieds:[.08]},m2_leviers:{x:.305,piv:[g,S],axe:"z",haut:1.25}},fort:["triceps"],aide:["pectoraux","\xE9paules"],cam:{c:[0,.72,-.12],h:1.7,l:1.75,az:62,el:9},T:[.5,1.1,.4,1.5],n:o(["D\xE9part","Dos droit, poign\xE9es pr\xE8s des c\xF4tes, coudes vers l\u2019arri\xE8re."],["Pouss\xE9e","Pousse les poign\xE9es vers le bas."],["Bas","Bras tendus, \xE9paules loin des oreilles."],["Retour","Remonte en freinant, coudes serr\xE9s."]),ch:_=>{let T=I(.625,.372,_),M=m(g,S,p,T);return{p:f,pr:[u],hd:[-3],f:[.12,0,.5,0,6,0],k:[.1,1,.4],h:[.305,T,M],e:[.22,.25,-1],t:ls([0,T-g,M-S]),w:[I(0,-12,_)],c:1,g:[-7,0]}}})}{let f=[0,.52,0],u={p:f,pr:[5],hd:[-3]},g=gt("m",f,5);le("oiseau-machine",{sexe:"m",objets:{banc:{y:.415,l:.36,z:-.03,w:.34,pieds:[-.03]},m2_ouverture:{yt:1.44,z:g[2],x:.17,col:.8,pad:[.8,.225],inc:5}},fort:["\xE9paules"],aide:["trap\xE8zes","dorsaux"],cam:{c:[0,.78,.15],h:1.75,l:1.9,az:146,el:12},T:[.5,1.1,.4,1.5],n:o(["D\xE9part","Poitrine contre l\u2019appui, bras devant toi \xE0 hauteur d\u2019\xE9paules."],["Ouverture","Ouvre les bras, coudes \xE0 peine fl\xE9chis."],["Fin","Arr\xEAte quand les bras sont dans l\u2019axe des \xE9paules."],["Retour","Retiens les poign\xE9es jusqu\u2019\xE0 l\u2019avant."]),ch:S=>{let p=I(4,82,S),_=T=>[ie(T),-.02,te(T)];return{...u,f:[.26,0,.3,0,18,0],k:[.6,1,.6],...n("m",u,{u:_(p+8),v:_(p-7),t:[0,1,0],g:[-6,I(0,-8,S)]})}}})}{let f=[0,.965,.02],u={p:f,pr:[9],hd:[2]};le("extension-triceps-au-dessus-de-la-tete",{sexe:"m",objets:{poulie:{de:[0,1.62,-.8],col:-1.08,prise:"corde",haut:2.05}},fort:["triceps"],aide:["\xE9paules","abdos"],cam:{c:[0,1.08,-.25],h:2.4,l:1.95,az:68,el:6},T:[.6,1.1,.4,1.6],n:o(["D\xE9part","Dos \xE0 la poulie, coudes vers l\u2019avant, mains derri\xE8re la t\xEAte."],["Extension","Tends les bras, seuls les avant-bras bougent."],["Haut","Bras tendus, abdos serr\xE9s, sans cambrer."],["Retour","Redescends lentement jusqu\u2019\xE0 l\u2019\xE9tirement complet."]),ch:g=>{let S=I(276,164,g);return{...u,fL:[.12,0,.3,0,6,0],fR:[-.12,0,-.12,16,-8,0],k:[.06,0,1],...n("m",u,{u:[-.02,-te(154),ie(154)],v:[I(-.24,-.12,g),-te(S),ie(S)],t:[0,ie(S),te(S)],e:[.15,.4,1]})}}})}{let f=[.12,.06,1.72],u=2;le("landmine-press-a-un-bras",{sexe:"f",objets:{m2_landmine:{piv:f}},fort:["\xE9paules"],aide:["pectoraux","triceps","abdos"],cam:{c:[.03,.86,.76],h:1.95,l:2.45,az:66,el:8},T:[.6,1.1,.4,1.5],n:o(["D\xE9part","Bout de la barre devant l\u2019\xE9paule, coude dessous, c\xF4tes basses."],["Pouss\xE9e","Pousse vers l\u2019avant et vers le haut."],["Haut","Bras tendu, l\u2019\xE9paule accompagne la barre."],["Retour","Ram\xE8ne la main \xE0 l\u2019\xE9paule en contr\xF4lant."]),ch:g=>{let S=I(.235,.585,g),p=I(.205,.165,g),_=f[1]+Math.sqrt(u*u-(f[2]-S)**2-(p-f[0])**2),T=[p,_,S];return{p:[0,.885,I(-.02,.02,g)],pr:[I(3,9,g)],hd:[I(-3,-8,g)],fR:[-.11,0,.26,0,-6,0],fL:[.11,0,-.12,I(8,16,g),8,0],k:[.08,0,1],hR:[-.25,.81,.05],eR:[-.4,0,-1],tR:[.25,0,1],cR:[.3],hL:T,eL:[.35,-1,I(.1,.5,g)],tL:ls(jr(T,f,-1)),wL:[I(0,-8,g)],cL:[.92],gL:[0,I(-4,6,g)]}}})}{let u=(_,T=[0,0])=>({..._,g:T}),g=(_,T=0)=>[0,_,T],S={h:[.29,1.46,.165],e:[.55,-1,.45]},p=[.15,0,.1,0,8,0];le("push-press",{sexe:"m",objets:{barre:1},lent:.5,fort:["\xE9paules","quadriceps"],aide:["triceps","fessiers","mollets","abdos"],cam:{c:[0,1.19,0],h:2.72,l:2.1,az:52,el:6},debut:.95,T:[.5,1,.5,1],n:[[],[],[],[]],etapes:[[0,"D\xE9part","Barre sur le haut des \xE9paules, coudes l\xE9g\xE8rement devant.",.2],[.5,"Flexion","Fl\xE9chis un peu les genoux, buste vertical, talons au sol.",.95],[1,"Pouss\xE9e","\xC9tends les jambes d\u2019un coup, la barre d\xE9colle des \xE9paules.",1.27],[1.4,"Verrouillage","Finis avec les bras, barre au-dessus de la t\xEAte.",1.9],[2.4,"Descente","Ram\xE8ne la barre sur les \xE9paules, genoux souples.",3.2]],k:[[0,u({p:g(.988),pr:[-3],hd:[-6],f:p,k:[.2,0,1],t:it,w:[-16],c:1,...S})],[.5,{}],[.93,u({p:g(.875,-.035),pr:[1],hd:[-6],h:[.29,1.347,.15]})],[.98,{}],[1.19,u({p:g(1.012,0),pr:[-3],hd:[-10],f:[.15,0,.1,14,8,0],h:[.29,1.51,.165]})],[1.27,u({p:g(1.035,.01),pr:[-5],hd:[-12],f:[.15,0,.1,24,8,0],h:[.29,1.66,.185],e:[.8,-1,.3]})],[1.4,u({p:g(1.01,.008),pr:[-4],hd:[-6],f:[.15,0,.1,10,8,0],h:[.29,1.88,.11],e:[1,-.6,.3]})],[1.62,u({p:g(.988),pr:[1],hd:[4],f:p,h:[.29,2.105,.02],e:[1,-.2,.2]},[10,0])],[2.4,{}],[2.85,u({p:g(.988,.01),pr:[-4],hd:[-6],h:[.29,1.86,.11],e:[1,-.6,.3]},[4,0])],[3.15,u({p:g(.985,.01),pr:[-5],hd:[-12],h:[.29,1.63,.185],e:[.8,-1,.3]})],[3.42,u({p:g(.955,-.012),pr:[-2],hd:[-8],h:[.29,1.427,.165],e:[.55,-1,.45]})],[3.85,u({p:g(.988),pr:[-3],hd:[-6],...S})],[4.2,{}]]})}{let f=[0,.903,0],u=gt("f",f,2),g=.37;le("tirage-menton-prise-large",{sexe:"f",objets:{barre:{r:.16}},fort:["\xE9paules","trap\xE8zes"],aide:["biceps"],cam:{c:[0,.9,.05],h:1.95,l:1.95,az:46,el:7},T:[.5,1.1,.35,1.6],n:o(["D\xE9part","Mains plus larges que les \xE9paules, bras tendus devant les cuisses."],["Tirage","Monte les coudes sur les c\xF4t\xE9s, barre pr\xE8s du corps."],["Haut","Arr\xEAte les coudes \xE0 hauteur d\u2019\xE9paules."],["Descente","Redescends la barre lentement."]),ch:S=>({p:f,pr:[2],hd:[-2],...Tn("f",.13),h:[g,I(.852,1.115,S),I(.165,.175,S)+.012*Math.sin(Math.PI*S)],e:[1,I(.1,1,S),I(-.3,-.12,S)],t:it,w:[I(0,-6,S)],c:1,g:[I(0,3,S),0]})})}{let S=.7777777777777777,p=.22,_=(T,M)=>{M=(M%1+1)%1;let y=.275,b=y-.42;if(M<=.6){let C=M<.09?-13*(1-Ue(0,.09,M)):36*Ue(.34,.64,M),F=y-.42*M/.6,U=Math.max(0,-C);return[T,p*ie(U),F-p*(1-te(U)),C,T>0?5:-5,0]}let x=(M-.6)/(1-.6),d=x*x,v=d*x,w=-S*.9*(1-.6),E=(2*v-3*d+1)*b+(v-2*d+x)*w+(3*d-2*v)*y+(v-d)*w,A=36*Ue(.34,.6+.04,.6),R=I(A+14*Math.sin(Math.PI*Math.min(1,x*1.6))*(x<.625?1:0),-13,Ue(.12,.95,x)),L=13*Ue(.6,1,x);return[T,.032*Math.sin(Math.PI*x)**1.2+p*ie(L),E-p*(1-te(L)),R,T>0?5:-5,0]};En.push({id:"marche-du-fermier",debut:.27,nom:"marche-du-fermier",famille:"",cle:"",sexe:"f",objets:{halteres:1,piste:1},boucle:1,vit:S,lent:.7,fort:["avant-bras"],aide:["trap\xE8zes","abdos","obliques","mollets"],cam:{c:[0,.88,0],h:1.95,l:1.5,az:48,el:7},etapes:[[0,"Pose","Petits pas rapides, le talon se pose en premier.",.02],[.12*.9,"Appui","Grand, \xE9paules basses, abdos serr\xE9s.",.27],[.5*.9,"Autre pas","Les halt\xE8res restent immobiles le long du corps.",.5*.9],[.62*.9,"Appui","Regarde loin devant et respire.",.72]],k:[[0,{p:[0,.9,0],pr:[2],hd:[-2],c:1}],[.9,{}]],pre(T,M){let y=M/.9,b=.904+.008*Math.cos(4*Math.PI*(y-.3)),x=Math.cos(2*Math.PI*y),d=Math.sin(2*Math.PI*y);T.p=[.008*d,b,0],T.pr=[2,-4*x,1.2*d],T.sp=[0,5*x,-1.6*d],T.hd=[-2,-1*x,0],T.fL=_(.075,y),T.fR=_(-.075,y+.5),T.kL=[.04,0,1],T.kR=[-.04,0,1];for(let[v,w]of[["L",1],["R",-1]]){let E=-.012*w*x;T["h"+v]=[w*.262,b+.449-.551+.004*w*d,.045+E],T["e"+v]=[w*.35,0,-1],T["t"+v]=[w*-.05,0,1],T["w"+v]=[0,0,0,0,1],T["c"+v]=[1],T["g"+v]=[-6,-3]}}})}{let u=(p,_,T={})=>{let M=[0,p,-.01];return{p:M,pr:[0],hd:[0],f:yt(zt,M,.075,3,9,34),k:[.03,0,1],h:[.24,2.42,0],e:[1,-.2,-.5],t:it,w:[0],c:1,g:[_,0],...T}};le("suspension-a-la-barre",{sexe:"m",objets:{fixe:1},fort:["avant-bras"],aide:["dorsaux","trap\xE8zes","\xE9paules"],cam:{c:[0,1.38,0],h:2.75,l:2,az:36,el:2},T:[.5,1,.5,1],n:[[],[],[],[]],debut:2.6,etapes:[[0,"Suspension","Prise compl\xE8te, pouces autour de la barre, bras tendus.",.2],[.8,"\xC9paules actives","\xC9loigne les \xE9paules des oreilles sans plier les bras.",1.8],[2,"Maintien","Corps gain\xE9 et immobile, respire calmement.",3.2],[5.4,"Rel\xE2chement","Rel\xE2che doucement avant de recommencer.",6.2]],k:[[0,u(1.222,8)],[.7,{}],[1.7,u(1.274,-10)],[2.8,u(1.274+.003,-10)],[4,u(1.274,-10)],[5.2,u(1.274+.003,-10)],[6.1,u(1.222,8)],[6.6,{}]]})}}{let i=(s,r)=>{let a=Yn[s].h,o=E=>k(...a[E]),l=o("upperleg01.L").add(o("upperleg01.R")).multiplyScalar(.5),c=E=>[].concat(E??0,0,0).slice(0,3),h=c(r.pr),m=c(r.sp),f=c(r.hd),u=Wt(...h),g=o("root").sub(l).applyQuaternion(u).add(k(...r.p)),S="root",p=["spine05","spine04","spine03","spine02","spine01"],_=[.16,.2,.22,.22,.2],T=(E,A)=>{g=o(E).sub(o(S)).applyQuaternion(A).add(g),S=E};p.forEach((E,A)=>{let R=u;u=u.clone().multiply(Wt(m[0]*_[A],m[1]*_[A],m[2]*_[A])),T(E,R)});let M=u,y=g.clone(),b=M.clone().multiply(Wt(...f)),x=M.clone().slerp(b,.5);T("neck01",M),T("head",x);let d=g.clone(),v=(E,A,R)=>L=>k(...L).add(l).sub(o(E)).applyQuaternion(A).add(R).toArray(),w=E=>A=>k(...A).applyQuaternion(E).toArray();return{b:v("spine01",M,y),bd:w(M),t:v("head",b,d),td:w(b)}},e=(s,r,a,o=.095,l=null)=>{let c=gt(s,r,a);return{h:[c[0]+o,c[1]-(l??(s==="m"?.605:.535)),c[2]],e:[.3,0,-1],t:[0,0,1],w:[0],c:1}},t=(s,r)=>le(s,{T:[.5,1,.5,1],n:[[],[],[],[]],...r});Xe.m3_goblet=()=>{let s=new Ge;s.add(et(.016,.2,lt,"y"));for(let r of[-1,1]){let a=oi([[0,-.045],[.062,-.045],[.075,-.033],[.075,.033],[.062,.045],[0,.045]],Se,40);a.position.y=r*.125,s.add(a)}return s.userData.maj=r=>{let a=k(0,1,0).applyQuaternion(r.chest);s.position.copy(r.mainL).add(r.mainR).multiplyScalar(.5).addScaledVector(a,-.105),s.quaternion.copy(r.chest)},s},Xe.m3_hack=s=>{let r=new Ge,a=s.inc*Ke,o=k(0,Math.cos(a),-Math.sin(a)),l=new Ge,c=Yt(.62,.05,.42,Se,.02);c.position.set(0,s.pl[0],s.pl[1]),c.rotation.x=-s.pinc*Ke,r.add(c,l);let h=k(0,...s.hb),m=p=>h.clone().addScaledVector(o,p).add(k(0,-.21*Math.sin(-a)*-1,-.21*Math.cos(a))),f=m(-.36),u=m(1.42);for(let p of[-1,1]){let _=M=>M.clone().setX(p*.3),T=He(.022,je);T.relie(_(f),_(u)),r.add(T,Dt(p*.3,0,u.y,u.z,Se,.06),ke(new $e(.06,.03,s.pl[1]-u.z+.2),Se,p*.3,.015,(s.pl[1]+u.z)/2+.05),Dt(p*.24,0,s.pl[0]-.02,s.pl[1]+.05,Se,.05),Dt(p*.24,0,s.pl[0]-.05,s.pl[1]-.1,Se,.05),Dt(p*.3,0,f.y,f.z,Se,.05))}r.add(ke(new $e(.66,.05,.05),Se,0,u.y,u.z));let g=Yt(.36,.06,.74,Gt);g.rotation.x=Math.PI/2,g.position.set(0,.27,-.145),l.add(g);for(let p of[-1,1]){let _=Yt(.12,.06,.24,Gt);_.position.set(p*.155,.565,0),l.add(_);let T=et(.014,.14,lt,"y");T.position.set(p*.29,.5,.17),l.add(T);let M=He(.014,je);M.relie(k(p*.29,.57,.17),k(p*.29,.57,-.14)),l.add(M);let y=He(.018,je);y.relie(k(p*.31,.57,-.16),k(p*.12,.57,-.16)),l.add(y);let b=He(.02,je);b.relie(k(p*.3,-.05,-.19),k(p*.3,.6,-.19)),l.add(b);let x=et(.02,.24,lt);x.position.set(p*.42,.08,-.2),l.add(x);let d=oi([[.03,-.03],[.17,-.03],[.18,-.02],[.18,.02],[.17,.03],[.03,.03]],Se);d.rotation.z=Math.PI/2,d.position.set(p*.46,.08,-.2),l.add(d)}let S=He(.02,je);return S.relie(k(-.3,.1,-.19),k(.3,.1,-.19)),l.add(S),r.userData.maj=(p,_)=>{l.position.set(0,_.p[1],_.p[2]),l.rotation.x=_.pr[0]*Ke},r},Xe.m3_reperes=s=>{let r=new Ge;for(let a=s.z0;a<=s.z1;a+=s.pas)for(let o of[-1,1]){let l=ke(new $n(.05,s.pas*.55),Sn,o*.48,.003,a);l.rotation.x=-Math.PI/2,l.castShadow=!1,r.add(l)}return r};{let s=[.18,0,.147,0,18,0],r=[.4,0,1],a=[0,.978,.003],o=[0,.405,-.165],l=21;le("front-squat",{sexe:"m",objets:{barre:1},fort:["quadriceps","fessiers"],aide:["abdos","lombaires","ischios"],cam:{c:[0,.88,0],h:2.1,l:2.1,az:52,el:8},T:[.5,1.6,.3,1.3],n:[["D\xE9part","Barre sur les \xE9paules, coudes hauts, bouts des doigts sous la barre."],["Descente","Descends entre tes hanches, buste droit."],["Bas","Hanches sous les genoux, talons au sol, coudes toujours hauts."],["Remont\xE9e","Pousse le sol en montant les coudes."]],ch:c=>{let h=I(3,l,c),m=pn(a,o,c),f=ft(m,h,[.35,I(.51,.532,c),.106]);return{p:m,pr:[h],hd:[I(-2,-14,c)],f:s,k:r,h:f,t:it,e:[.03,-.03,.27],w:[0,1,0,.9,-.1],c:.6,g:[8,14]}}})}{let s=[.2,0,.13,0,22,0],r=[.46,0,1],a=[0,.892,0],o=[0,.36,-.15];le("goblet-squat",{sexe:"f",objets:{m3_goblet:1},fort:["quadriceps","fessiers"],aide:["abdos","ischios"],cam:{c:[0,.78,0],h:1.9,l:1.5,az:46,el:8},T:[.5,1.6,.35,1.3],n:[["D\xE9part","Halt\xE8re vertical contre la poitrine, mains sous la t\xEAte haute."],["Descente","Descends \xE0 la verticale, genoux dans l\u2019axe des orteils."],["Bas","Les coudes passent entre les genoux, talons au sol."],["Remont\xE9e","Pousse le sol, la charge reste contre la poitrine."]],ch:l=>{let c=I(1,20,l),h=pn(a,o,l),m=ft(h,c,[.078,.375,I(.19,.197,l)]),f=u=>ft([0,0,0],c,u);return{p:h,pr:[c],hd:[I(0,-14,l)],f:s,k:r,h:m,e:f([I(.32,.12,l),-1,-.1]),t:f([-.1,0,-1]),w:[0,1,...f([.05,1,.45])],c:.22}}})}{let r=[.36,.3],a=[te(34),-ie(34)],o=[r[0]+.895*te(41),r[1]-.895*ie(41)],l=.55,c=[o[0]-l*a[0],o[1]-l*a[1]],h=-24,m=Jr(zt,.16,r[0],r[1],h,12);le("hack-squat",{sexe:"m",objets:{m3_hack:{inc:34,hb:c,pinc:-h,pl:[r[0]-.0868-.005,r[1]+.09]}},fort:["quadriceps"],aide:["fessiers","ischios"],cam:{c:[0,.88,-.3],h:2.05,l:1.9,az:66,el:8},T:[.5,1.6,.3,1.2],n:[["D\xE9part","Dos et t\xEAte contre le dossier, \xE9paules sous les coussins."],["Descente","Freine le chariot, genoux dans l\u2019axe des pieds."],["Bas","Cuisses sous la parall\xE8le, talons et bassin plaqu\xE9s."],["Pouss\xE9e","Pousse dans tout le pied sans claquer les genoux."]],ch:f=>{let u=[0,o[0]-l*f*a[0],o[1]-l*f*a[1]],g=-34;return{p:u,pr:[g],hd:[4],f:m,k:[.35,.8,.75],h:ft(u,g,[.29,.5,.17]),e:[.5,-1,-.1],t:ft([0,0,0],g,[0,1,0]),w:[0],c:1}}})}{let s=(r,a,o,l,c=[-.04,0,1])=>({p:r,pr:[a],hd:[-a],fL:o,kL:[.06,0,1],fR:[-.1,0,.1,l,-2,0],kR:c,...e("f",r,a)});le("fente-avant-halteres",{sexe:"f",objets:{halteres:1},fort:["quadriceps","fessiers"],aide:["ischios","mollets"],cam:{c:[0,.78,.42],h:1.85,l:1.75,az:58,el:8},T:[.5,1.6,.3,1.35],n:[["D\xE9part","Debout, halt\xE8res le long du corps."],["Pas","Avance d\u2019un grand pas et pose le talon."],["Bas","Genou arri\xE8re pr\xE8s du sol, tibia avant presque vertical."],["Retour","Repousse le sol avec la jambe avant pour revenir debout."]],ch:[[0,s([0,.9,0],0,[.1,0,.1,0,4,0],0)],[.2,s([-.012,.887,.05],3,[.1,.07,.26,16,3,0],6)],[.42,s([-.02,.86,.26],5,[.1,.1,.72,-10,2,0],24)],[.56,s([0,.8,.385],7,[.1,.035,.935,-12,2,0],36)],[.66,s([0,.735,.45],8,[.1,0,.935,0,2,0],45,[-.03,-.3,1])],[1,s([0,.515,.55],8,[.1,0,.935,0,2,0],60,[-.02,-.7,.8])]]})}{let r=(u,g,S,p,_=[.05,0,1],T=[-.05,0,1])=>({p:u,pr:[g],hd:[-g],fL:S,kL:_,fR:p,kR:T,...e("m",u,g)}),a=(u,g,S)=>[.1,u,g,S,2,0],o=(u,g,S)=>[-.1,u,g,S,-2,0],m=[-.03,-.7,.8],f=[.03,-.7,.8];t("fentes-marchees",{sexe:"m",fondu:1,objets:{halteres:1,m3_reperes:{z0:-.8,z1:3,pas:.46}},fort:["quadriceps","fessiers"],aide:["ischios","mollets"],cam:{c:[0,.85,.05],h:2,l:1.8,az:62,el:8,suit:[0,0,0],fs:[0,0,1]},debut:1.95,etapes:[[0,"Premier pas","Avance d\u2019un grand pas, buste droit.",.75],[1.2,"Descente","Descends \xE0 la verticale, genou arri\xE8re pr\xE8s du sol.",1.95],[2.15,"Pas suivant","Pousse sur le pied avant et encha\xEEne sans te reposer.",2.75],[3.25,"Deuxi\xE8me fente","M\xEAme longueur de pas, genou stable.",4],[4.2,"Fin","Ram\xE8ne le pied arri\xE8re et redresse-toi.",4.9]],k:[[0,r([0,.985,0],0,a(0,.1,0),o(0,.1,0))],[.3,r([0,.985,0],0,a(0,.1,0),o(0,.1,0))],[.55,r([-.03,.975,.09],2,a(.09,.1+.18,16),o(0,.1,6))],[.9,r([-.02,.94,.3],3,a(.11,.1+.66,-8),o(0,.1,24))],[1.15,r([0,.87,.43],4,a(.035,1.02,-12),o(0,.1,36))],[1.32,r([0,.79,.5],5,a(0,1.02,0),o(0,.1,45),void 0,[-.03,-.3,1])],[1.85,r([0,.575,.6],5,a(0,1.02,0),o(0,.1,60),void 0,m)],[2.1,{}],[2.5,r([.02,.82,.77],7,a(0,1.02,0),o(.03,.1+.12,62),void 0,[-.04,-.3,1])],[2.78,r([.035,.965,.95],3,a(0,1.02,0),o(.13,1.02-.12,24))],[3.02,r([.02,.94,1.21],3,a(0,1.02,22),o(.11,1.02+.62,-8))],[3.25,r([0,.87,1.35],4,a(0,1.02,36),o(.035,1.94,-12))],[3.42,r([0,.79,1.42],5,a(0,1.02,45),o(0,1.94,0),[.03,-.3,1])],[3.95,r([0,.575,1.52],5,a(0,1.02,60),o(0,1.94,0),f)],[4.2,{}],[4.65,r([-.02,.83,1.69],7,a(.03,1.02+.12,60),o(0,1.94,0),[.04,-.3,1])],[4.95,r([-.015,.965,1.81],3,a(.11,1.94-.28,20),o(0,1.94,0))],[5.25,r([0,.985,1.84],0,a(0,1.94,0),o(0,1.94,0))],[5.8,{}]]})}{let a=(o,l,c,h=[-.05,0,1])=>({p:o,pr:[l],hd:[-l*.8],fL:[.1,.42,.34,0,4,0],kL:[.08,0,1],fR:c,kR:h,...e("m",o,l)});le("montee-sur-box-halteres",{sexe:"m",objets:{halteres:1,box:{w:.6,h:.42,l:.5,z:.37}},fort:["quadriceps","fessiers"],aide:["ischios","mollets"],cam:{c:[0,1.12,.12],h:2.55,l:1.8,az:62,el:7},T:[.5,1.5,.45,1.6],n:[["D\xE9part","Pied entier sur la box, halt\xE8res le long du corps."],["Mont\xE9e","Penche-toi un peu et pousse avec la jambe du haut."],["Haut","Debout sur la box, hanche tendue."],["Descente","Redescends en freinant avec la jambe du haut."]],ch:[[0,a([0,.975,-.09],8,[-.1,0,0,2,-4,0])],[.25,a([.02,1,.03],19,[-.1,0,0,28,-4,0])],[.5,a([.04,1.13,.13],20,[-.1,.16,-.08,50,-3,0])],[.72,a([.04,1.29,.175],12,[-.1,.42,-.02,36,-3,0])],[.86,a([.03,1.375,.19],6,[-.1,.5,.17,12,-4,0])],[1,a([0,1.405,.2],1,[-.1,.42,.34,0,-4,0])]]})}{let s=(r,a,o,l)=>({p:r,pr:[a],hd:[o],f:[.12,0,.12,0,8,0],k:[.15,0,1],h:l,t:it,w:[0],c:1,e:[.5,0,-1]});le("souleve-de-terre-roumain-halteres",{sexe:"m",objets:{halteres:1},fort:["ischios","fessiers"],aide:["lombaires","avant-bras"],cam:{c:[0,.86,-.02],h:2,l:1.7,az:112,el:7},T:[.5,1.6,.35,1.2],n:[["D\xE9part","Debout, halt\xE8res devant les cuisses, genoux d\xE9verrouill\xE9s."],["Descente","Recule les hanches, dos plat, halt\xE8res pr\xE8s des jambes."],["Bas","Arr\xEAte quand les ischios sont bien \xE9tir\xE9s, sous les genoux."],["Remont\xE9e","Pousse les hanches vers l\u2019avant, sans cambrer."]],ch:[[0,s([0,.985,.005],2,0,[.2,.845,.22])],[.5,s([0,.962,-.135],37,-14,[.2,.69,.205])],[1,s([0,.915,-.235],70,-28,[.2,.425,.19])]]})}Xe.m3_cuisses=s=>{let r=new Ge,a=["L","R"].map(o=>{let l=Yt(.055,.17,.2,Gt,.02),c=He(.02,je),h=He(.02,je),m=He(.016,je),f=Yt(.13,.025,.3,Se,.015),u=He(.02,je),g=et(.035,.06,Se,"y");return r.add(l,c,h,m,f,u,g),[o,l,c,h,m,f,u,g]});return r.add(ke(new $e(.42,.04,.06),Se,0,s.y,s.z)),r.userData.maj=o=>{for(let[l,c,h,m,f,u,g,S]of a){let p=l==="L"?1:-1,_=o.p["upperleg01."+l],T=o.p["lowerleg01."+l],M=o.p["foot."+l],y=o.p["toe1-1."+l],b=T.clone().sub(_).setY(0).normalize(),x=k(b.z*p,0,-b.x*p).multiplyScalar(s.sens),d=Math.atan2(b.x,b.z);c.position.copy(T).addScaledVector(b,-.05).addScaledVector(x,.098).add(k(0,.01,0)),c.rotation.y=d;let v=k(p*.17,s.y,s.z),w=c.position.clone().addScaledVector(x,.045),E=w.clone().setY(s.y),A=v.clone();S.position.copy(v),h.relie(A,E),m.relie(E,w);let R=M.clone().lerp(y,.42);u.position.set(R.x,R.y<0?0:M.y-s.sem-.014,R.z),u.rotation.y=d;let L=u.position.clone().addScaledVector(x,.09);f.relie(E.clone().addScaledVector(b,-.01),k(E.x,L.y,E.z)),g.relie(k(E.x,L.y,E.z),u.position)}},r};{let s=fn;le("souleve-de-terre-jambes-tendues-sur-une-jambe",{sexe:"f",objets:{halteres:1},fort:["ischios","fessiers"],aide:["lombaires","avant-bras"],cam:{c:[0,.8,-.16],h:1.9,l:2.1,az:112,el:7},T:[.6,1.8,.45,1.5],n:[["D\xE9part","Appui sur une jambe, genou \xE0 peine fl\xE9chi, halt\xE8res devant toi."],["Bascule","Penche le buste, la jambe arri\xE8re monte en m\xEAme temps."],["Bas","Buste et jambe arri\xE8re align\xE9s, bassin de face."],["Remont\xE9e","Serre le fessier et reviens debout d\u2019un bloc."]],ch:r=>{let a=I(3,80,r),o=[0,I(.893,.868,Math.pow(r,1.5)),I(0,-.1,r)],l=gt("f",o,a),c=I(24,5,Ue(0,.6,r)),h=I(4,-79,r),m=.17*Math.sin(Math.min(1,r*1.2)*Math.PI*.5);return{p:o,pr:[a],hd:[I(-2,-22,r)],fL:[.055,0,.1,0,4,0],kL:[.05,0,1],fR:yt(s,o,-.09,h,c,I(-14,16,r)),kR:[-.02,-ie(-h)*1,te(h)],h:[.178,l[1]-I(.525,.55,r),I(.185,.2,r)],t:it,w:[0],c:1,e:[.5,0,-1]}}})}le("hip-thrust-sur-une-jambe",{sexe:"f",objets:{banc:{y:.4,w:1.3,l:.32,z:-.13,trans:1}},fort:["fessiers"],aide:["ischios","quadriceps","abdos"],cam:{c:[0,.45,.3],h:1.35,l:1.9,az:52,el:12},T:[.5,1,.6,1.3],n:[["D\xE9part","Haut du dos contre le banc, un pied au sol, l\u2019autre jambe lev\xE9e."],["Mont\xE9e","Pousse dans le talon, le bassin reste horizontal."],["Haut","Hanche tendue, tibia vertical, pause d\u2019une seconde."],["Descente","Redescends lentement sans tourner le bassin."]],ch:r=>{let a=I(36,1,r),o=[0,.485-.36*ie(a),.36*te(a)],l=-(90-a),c=I(88,80,r),h=c-l,m=gt("f",o,l);return{p:o,pr:[l],hd:[I(8,34,r)],fL:[.07,0,.84,0,6,0],kL:[.08,1,.2],fR:yt(fn,o,-.105,h,92,8),kR:[-.03,ie(h),te(h)],h:[.54,.425,-.16],e:[.3,.35,-1],t:[0,0,1],w:[0,1,1,0,.15],c:.05}}});{let s=(r,a,o,l,c,h=.612,m=.036)=>{let f=gt("m",r,a);return{p:r,pr:[a],hd:[l],f:[.3,0,.12,0,20,0],k:[.55,0,1],h:[m,f[1]-h*te(o),f[2]-h*ie(o)],e:c,t:[0,-ie(o)*.6,te(o)],w:[0],c:1}};le("pull-through-a-la-poulie",{sexe:"m",objets:{poulie:{de:[0,.17,-1.15],col:-1.4,prise:"corde",haut:2.1}},fort:["fessiers","ischios"],aide:["lombaires"],cam:{c:[0,.92,-.45],h:2.15,l:2.1,az:68,el:7},T:[.5,1.5,.35,1.1],n:[["D\xE9part","Dos \xE0 la poulie, corde entre les jambes, debout."],["Recul","Recule les hanches, dos plat, genoux \xE0 peine fl\xE9chis."],["Bas","Les mains passent entre les cuisses, ischios \xE9tir\xE9s."],["Extension","Avance les hanches et finis fessiers serr\xE9s, bras rel\xE2ch\xE9s."]],ch:[[0,s([0,.963,.03],0,-17,0,[1,0,-.4],.614)],[.5,s([0,.915,-.12],34,-3,-14,[1,.1,-.4],.612)],[1,s([0,.862,-.228],61,19,-26,[1,.2,-.2],.632)]]})}{let s=(a,o,l,c,h)=>{let m=l+a.L1*te(4)*ie(c),f=o[2]+0+a.L1*te(4)*te(c),u=o[1]-a.L1*ie(4),g=u-h,S=Math.sqrt(a.L2*a.L2-g*g),p=m+S*ie(c),_=f+S*te(c);return[p+a.bz*ie(c),h+a.by,_+a.bz*te(c),0,c,0]},r=(a,o,l,c,h,m,f=.475)=>({p:l,pr:[c],hd:[6],f:s(a,l,a.hx,h,m),k:[ie(h)*1.2,1,te(h)*.6],h:[.3,f,0],e:[.7,.2,-1],t:[0,0,1],w:[0,1,.2,-.95,.1],c:1});{let a=[0,.56,0],o=.172;le("abduction-machine",{sexe:"f",objets:{banc:{y:.46,l:.36,z:.08,w:.42,inc:76,dos:.62,dz:-.11,dy:.04,pieds:[-.02]},m3_cuisses:{sens:1,y:.33,z:.06,sem:.082},poignees:{x:.3,y:.495,z:-0}},fort:["fessiers"],aide:[],cam:{c:[0,.62,.25],h:1.4,l:1.7,az:32,el:18},T:[.5,1.1,.5,1.6],n:[["D\xE9part","Dos contre le dossier, coussins contre l\u2019ext\xE9rieur des genoux."],["Ouverture","Pousse les genoux vers l\u2019ext\xE9rieur, sans \xE9lan."],["Ouvert","Marque un temps d\u2019arr\xEAt, bassin immobile."],["Retour","Freine le retour, sans laisser retomber la charge."]],ch:l=>r(fn,"f",a,-13,I(4,40,l),o,.5)})}{let a=[0,.56,0],o=.147;le("adduction-machine",{sexe:"m",objets:{banc:{y:.455,l:.36,z:.08,w:.42,inc:76,dos:.66,dz:-.11,dy:.04,pieds:[-.02]},m3_cuisses:{sens:-1,y:.33,z:.06,sem:.087},poignees:{x:.3,y:.47,z:-0}},fort:["adducteurs"],aide:[],cam:{c:[0,.68,.28],h:1.5,l:1.8,az:30,el:18},T:[.6,1.5,.4,1.8],n:[["D\xE9part","Jambes ouvertes sans forcer, coussins contre l\u2019int\xE9rieur des genoux."],["Fermeture","Rapproche les genoux lentement, dos plaqu\xE9."],["Ferm\xE9","Serre une seconde quand les coussins se rejoignent."],["Retour","Laisse les jambes s\u2019ouvrir en freinant."]],ch:l=>r(zt,"m",a,-13,I(36,8,l),o)})}}le("mollets-sur-une-jambe",{sexe:"m",objets:{box:{w:.6,h:.14,l:.3,z:.235},barrebasse:{y:1.18,z:.37,l:1.1}},fort:["mollets"],aide:[],cam:{c:[0,1,.15],h:2.3,l:1.5,az:118,el:5},T:[.5,1.1,.6,1.4],n:[["Bas","Avant du pied sur la marche, talon sous le bord, une seule jambe."],["Mont\xE9e","Monte en appuyant sur le gros orteil."],["Haut","Une seconde de pause, tout en haut."],["Descente","Descends lentement jusqu\u2019\xE0 l\u2019\xE9tirement."]],ch:r=>{let a=I(-17,40,r),[o]=cs(zt,.14,.14,a),l=[-.03,o+.906,.02];return{p:l,pr:[0],hd:[0],fL:[.045,.14,.14,a,3,0],kL:[.03,0,1],fR:yt(zt,l,-.12,4,64,26),kR:[-.05,0,1],hL:[.19,1.18,.37],hR:[-.22,1.18,.37],e:[.6,-.8,-.7],t:it,w:[0],c:.85}}});{let r=[0,.105+.448*te(-14),.448*ie(-14)];le("crunch-a-la-poulie",{sexe:"m",objets:{poulie:{de:[0,2.1,.62],col:.95,prise:"corde",haut:2.2},tapis:{w:.7,l:.9,z:-.15}},fort:["abdos"],aide:["obliques"],cam:{c:[0,1.1,.17],h:2.5,l:1.7,az:66,el:7},T:[.5,1.2,.45,1.5],n:[["D\xE9part","\xC0 genoux face \xE0 la poulie, mains devant le front."],["Enroulement","Souffle et enroule la colonne, c\xF4tes vers le bassin."],["Bas","Les hanches n\u2019ont pas boug\xE9, les bras non plus."],["Retour","D\xE9roule lentement en gardant la tension."]],ch:a=>{let o={p:r,pr:[14],sp:[I(-6,72,a)],hd:[I(2,14,a)]},l=i("m",o);return{...o,f:[.11,0,-.508,75,0,0],k:[0,-.4,1],h:l.t([.095,I(.75,.84,a),I(.18,.13,a)]),e:l.bd([.6,-.9,.15]),t:l.td([-.15,1,0]),w:[0],c:1}}})}Xe.m3_roue=()=>{let s=new Ge,r=Rn(et(.09,.045,Se)),a=Rn(et(.014,.36,lt)),o=[-1,1].map(l=>{let c=ke(new ei(.055,.004,8,48),Sn);return c.rotation.y=Math.PI/2,c.position.x=l*.024,c});for(let l of[0,1,2]){let c=ke(new $e(.05,.1,.008),Sn);c.rotation.x=l*Math.PI/3,r.add(c)}return r.add(...o),s.add(r,a),s.userData.maj=l=>{s.position.copy(l.mainL).add(l.mainR).multiplyScalar(.5),r.rotation.x=s.position.z/.09},s},Xe.m3_decline=s=>{let r=new Ge,a=s.inc*Ke,o=k(0,Math.sin(a),Math.cos(a)),l=k(0,Math.cos(a),-Math.sin(a)),c=k(0,...s.p),h=(_,T)=>c.clone().addScaledVector(o,_).addScaledVector(l,T),m=s.a1-s.a0,f=Yt(.32,.07,m,Gt);f.rotation.x=-a,f.position.copy(h((s.a0+s.a1)/2,-.14)),r.add(f);let u=_=>{let T=et(.05,.5,Gt);T.position.copy(_),r.add(T)};u(h(s.a1+.015,-.135)),u(k(0,...s.rl));let g=(_,T,M=je,y=.022)=>{let b=He(y,M);b.relie(_,T),r.add(b)},S=h(s.a0+.12,-.17),p=h(s.a1-.12,-.17);g(S,k(0,.03,S.z)),g(p,k(0,.03,p.z)),g(h(s.a1-.02,-.17),k(0,s.rl[0]-.11,s.rl[1]+.09)),g(k(0,s.rl[0]-.11,s.rl[1]+.09),k(0,...s.rl));for(let _ of[S.z,p.z])r.add(ke(new $e(.5,.035,.05),je,0,.018,_));return r.add(ke(new $e(.05,.03,p.z-S.z),je,0,.018,(p.z+S.z)/2)),r},Xe.m3_kettle=()=>{let s=Xe.kettlebell({mains:"L"}),r=s.children[0];return s.userData.maj=a=>{let o=a.mainL,l=a.qmL,c=a.r.L,h=c.pn.clone().applyQuaternion(l).negate(),m=a.wc?o.clone().sub(a.p["lowerarm01.L"]).normalize():k(0,1,0);h.addScaledVector(m,-h.dot(m)).normalize();let f=h.multiplyScalar(.8).addScaledVector(m,-.68).normalize(),u=c.ax.clone().applyQuaternion(l);u.addScaledVector(f,-u.dot(f)).normalize();let g=f.clone().negate(),S=u.clone().cross(g);r.quaternion.setFromRotationMatrix(new ct().makeBasis(u,g,S)),r.position.copy(o)},s};let n=(s,r)=>({h:r.t(s==="m"?[.128,.655,.035]:[.118,.64,.03]),e:r.td([1,-.1,.35]),t:r.td([0,-.8,-.6]),w:[0,1,...r.td([-.12,.6,-.8])],c:.22});{let s=[0,.115,0];le("crunch-au-sol",{sexe:"f",objets:{tapis:{w:.8,l:1.75,z:-.15}},fort:["abdos"],aide:["obliques"],cam:{c:[0,.27,-.1],h:1,l:1.95,az:58,el:13},T:[.5,1,.45,1.3],n:[["D\xE9part","Sur le dos, genoux pli\xE9s, pieds \xE0 plat, mains aux tempes."],["Mont\xE9e","Souffle et d\xE9colle les omoplates en enroulant le haut du dos."],["Haut","Le bas du dos reste au sol, coudes ouverts."],["Descente","Repose vert\xE8bre par vert\xE8bre, sans tirer sur la nuque."]],ch:r=>{let a={p:s,pr:[-90],sp:[I(0,36,r)],hd:[I(2,12,r)]};return{...a,f:[.12,.012,.46,0,6,0],k:[.12,1,.2],...n("f",i("f",a))}}})}{let s=[0,.122,0],r=gt("m",s,-90);le("releve-de-jambes-au-sol",{sexe:"m",objets:{tapis:{w:.8,l:1.95,z:0}},fort:["abdos","fl\xE9chisseurs"],aide:["obliques"],cam:{c:[0,.5,.12],h:1.4,l:2.2,az:62,el:12},T:[.5,1.2,.35,1.9],n:[["D\xE9part","Sur le dos, jambes tendues juste au-dessus du sol."],["Mont\xE9e","Monte les jambes ensemble sans \xE9lan."],["Haut","Jambes \xE0 la verticale, bas du dos plaqu\xE9."],["Descente","Descends lentement, arr\xEAte avant que le dos se creuse."]],ch:a=>{let o=I(98,175,a);return{p:s,pr:[-90],hd:[6],f:yt(zt,s,.08,o,I(4,8,a),22),k:[0,ie(o),te(o)],h:[.3,.036,r[2]+.575],e:[1,.25,-.1],t:it,w:[0,1,0,0,1],c:.03}}})}le("roue-abdominale",{sexe:"f",objets:{m3_roue:1,tapis:{w:.7,l:.9,z:-.15}},fort:["abdos"],aide:["dorsaux","\xE9paules","obliques"],cam:{c:[0,.42,.35],h:1.25,l:2.1,az:68,el:9},T:[.5,1.7,.3,1.5],n:[["D\xE9part","\xC0 genoux, roue sous les \xE9paules, dos l\xE9g\xE8rement rond."],["Avanc\xE9e","Avance hanches et bras ensemble, bassin rentr\xE9."],["Loin","Arr\xEAte-toi avant que le bas du dos se creuse."],["Retour","Ram\xE8ne la roue avec les abdos, bras tendus."]],ch:r=>{let a=I(-4,55,r),o=[0,.1+fn.L1*te(a),fn.L1*ie(a)],l={p:o,pr:[I(62,74,r)],sp:[I(24,10,r)],hd:[I(-22,-26,r)]},c=i("f",l).b(Xr.f),h=.6;return{...l,f:[.09,.012,-.484,75,0,0],k:[0,-1,.25],h:[.12,.09,c[2]+Math.sqrt(h*h-(c[1]-.09)**2)],e:[.5,.25,-.35],t:it,w:[0],c:1}}});{let s=[0,.112,0],r=l=>{let c={p:s,pr:[-38],sp:[14,l,0],hd:[8,-l*.12,0]},h=i("m",c),m=l*.28,f=g=>[g[0]*te(m)+g[2]*ie(m),g[1],-g[0]*ie(m)+g[2]*te(m)],u={...c,f:yt(zt,s,.085,122,60,4),k:[.02,1,.5]};for(let[g,S]of[["L",1],["R",-1]])u["h"+g]=h.b(f([S*.168,.33,.375])),u["e"+g]=h.bd(f([S*.7,-1,-.2])),u["t"+g]=h.bd([0,1,-.2]),u["w"+g]=[0,1,...h.bd(f([-S*.12,.1,1]))],u["c"+g]=[.12];return u},a=52,o=[];for(let l=0;l<=16;l++){let c=l/16,h=Math.sin(2*Math.PI*c),m=Math.sign(h)*Math.pow(Math.abs(h),.8);o.push([c*3.2,r(a*m)])}t("russian-twist",{sexe:"m",boucle:1,objets:{medmain:1,tapis:{w:.9,l:1.3,z:.05}},fort:["obliques","abdos"],aide:["fl\xE9chisseurs"],cam:{c:[0,.45,.15],h:1.3,l:1.75,az:28,el:12},debut:.8,etapes:[[0,"Centre","Buste inclin\xE9, dos long, ballon devant la poitrine.",0],[.35,"Rotation","Tourne les \xE9paules, le ballon suit le buste.",.8],[1.25,"Passage","Repasse au centre sans rel\xE2cher les abdos.",1.6],[2,"Autre c\xF4t\xE9","M\xEAme amplitude, genoux et bassin immobiles.",2.4]],k:o})}{let r=[0,.54,0],a=fn,o=[r[1]+a.L1*ie(20),a.L1*te(20)],l=12,c=[o[0]-a.L2*te(l),o[1]+a.L2*ie(l)];le("sit-up-decline",{sexe:"f",objets:{m3_decline:{inc:20,p:[r[1],0],a0:-.98,a1:.31,rl:[c[0]+.075,c[1]+.098]}},fort:["abdos"],aide:["fl\xE9chisseurs","obliques"],cam:{c:[0,.68,-.12],h:1.55,l:1.95,az:66,el:9},T:[.5,1.8,.35,2.2],n:[["D\xE9part","T\xEAte en bas, chevilles cal\xE9es, mains aux tempes."],["Enroulement","D\xE9colle la t\xEAte, puis les \xE9paules, puis le dos."],["Haut","Buste redress\xE9, abdos toujours serr\xE9s."],["Descente","D\xE9roule lentement, vert\xE8bre par vert\xE8bre."]],ch:h=>{let m={p:r,pr:[I(-110,-14,Math.pow(Math.max(0,(h-.2)/.8),1.15))],sp:[56*Math.sin(Math.min(1,h*1.7)*Math.PI/2)-30*Math.pow(Math.max(0,(h-.5)/.5),1.4)],hd:[I(2,8,h)]};return{...m,f:yt(a,r,.09,110,110-l,14),k:[.02,1,.35],...n("f",i("f",m))}}})}{let s=(r,a,o,l,c=0)=>{let h=gt("m",r,a),m=.602+.02*Ue(10,60,o);return{p:r,pr:[a],hd:[l],f:[.27,0,.12,0,18,0],k:[.46,0,1],h:[.034,h[1]-m*te(o),h[2]+m*ie(o)],e:[1,-.3*ie(o),-.3*te(o)],t:[-1,0,0],w:[0],c:1,g:[0,c]}};t("swing-kettlebell",{sexe:"m",boucle:1,lent:.5,objets:{kettlebell:{mains:"deux",sens:"bras"}},fort:["fessiers","ischios"],aide:["lombaires","abdos","quadriceps"],cam:{c:[0,.92,.1],h:2.1,l:2,az:64,el:7},debut:.72,etapes:[[0,"Haut","Debout, fessiers serr\xE9s, kettlebell \xE0 hauteur de poitrine.",.02],[.22,"Retomb\xE9e","Laisse-la redescendre, puis recule les hanches au dernier moment.",.5],[.62,"Charni\xE8re","Dos plat, avant-bras contre les cuisses.",.74],[.88,"Extension","Hanches vers l\u2019avant d\u2019un coup, les bras ne tirent pas.",1.08]],k:[[0,s([0,.978,.02],-2,84,0)],[.2,s([0,.978,.018],-1,68,0)],[.38,s([0,.978,-.01],6,36,-3)],[.5,s([0,.945,-.08],22,8,-9)],[.62,s([0,.9,-.175],46,-10,-18)],[.74,s([0,.865,-.225],62,-22,-24)],[.86,s([0,.89,-.18],49,-12,-19)],[.97,s([0,.945,-.075],22,6,-9)],[1.08,s([0,.978,.015],1,30,0)],[1.24,s([0,.978,.028],-3,60,1)],[1.42,s([0,.978,.024],-2.5,79,0)],[1.56,s([0,.978,.02],-2,84,0)]]})}{let s=fn,r=Xr.f,a=[-.5,.03,-.155],o=Math.atan2(r[0],r[1]),l=(R,L,C,F)=>{let U=k(...L).sub(k(...R)).normalize(),N=k(...C);N.addScaledVector(U,-N.dot(U)).normalize();let O=U.clone().multiplyScalar(Math.cos(o)).addScaledVector(N,Math.sin(o)),B=N.clone().multiplyScalar(Math.cos(o)).addScaledVector(U,-Math.sin(o)),G=B.clone().cross(O),q=new yn().setFromRotationMatrix(new ct().makeBasis(B,O,G),"YXZ"),ue=[q.x/Ke,q.y/Ke,q.z/Ke];if(!F)return ue;let me=se=>se.map((Q,he)=>Q+360*Math.round((F[he]-Q)/360)),j=se=>se.reduce((Q,he,be)=>Q+Math.abs(he-F[be]),0),ee=me(ue),pe=me([180-ue[0],ue[1]+180,ue[2]+180]);return j(ee)<=j(pe)?ee:pe},c=[.17,0,.42,0,6,0],h=[-.39,.17,.865,-78,-20,0],m=[0,.108,0],f=[0,.125,0],u=l(f,[-.25,.265,-.38],[.75,.75,.1],[-60,0,0]),g=(u[1]-u[2])/2,S=[-90,g,-g],p=[0,.118,0],_=l(p,[-.285,.48,-.1],[.8,.6,.1],u),T=[-.04,.29,.06],M=l(T,[-.395,.525,-.145],[.5,1,.15],_),y=[-.035,.44,-.03],b=l(y,[-.47,.53,-.165],[.3,1,.05],M),x=[-.04,.55,-.11],d=l(x,[-.5,.53,-.165],[.2,1,0],b),v=R=>{let L=i("f",R),C=L.b(r),F=.55+.06*Math.max(0,L.bd([0,1,0])[1]);return{hL:[C[0],C[1]+F,C[2]],eL:[1,0,-.25],tL:[-.45,0,-1],wL:[0],cL:[1]}},w=(R,L,C,F)=>{let U={p:R,pr:L,hd:C,sp:[0]};return{...U,fL:c,kL:[.12,1,.35],...v(U),...F}},E={hR:a,tR:[.75,0,.65],wR:[0,1,-.65,0,.75],cR:[.03]},A=[-.09,.012,-.605,75,0,0];t("turkish-get-up",{sexe:"f",fondu:1,lent:.8,objets:{m3_kettle:1,tapis:{w:1.4,l:1.9,z:0,x:-.1}},fort:["\xE9paules","abdos","fessiers"],aide:["obliques","quadriceps","triceps"],cam:{c:[-.05,1.02,.05],h:2.4,l:2.1,az:38,el:9},debut:6.1,etapes:[[0,"D\xE9part","Sur le dos, bras gauche vertical, genou gauche pli\xE9, bras droit au sol.",.2],[.6,"Sur le coude","Pousse dans le pied gauche et roule sur le coude droit.",1.6],[2,"Sur la main","Tends le bras droit, buste redress\xE9.",2.9],[3.3,"Pont","D\xE9colle les hanches, en appui sur la main et le pied.",4.2],[4.5,"Genou au sol","Passe la jambe droite dessous et pose le genou derri\xE8re.",6.1],[6.4,"Fente","Redresse le buste, regard devant.",7.8],[8.1,"Debout","L\xE8ve-toi. Refais les \xE9tapes \xE0 l\u2019envers pour redescendre.",9.7]],k:[[0,w(m,S,[0,0,0],{fR:h,kR:[-.1,1,.1],...E,eR:[-.7,.1,-.8]})],[.6,{}],[1.6,w(f,u,[4,18,0],{fR:h,kR:[-.1,1,.1],...E,eR:[.35,-.2,-1]})],[2,{}],[2.9,w(p,_,[-20,25,0],{fR:h,...E,eR:[.2,-.1,-1]})],[3.3,{}],[4.2,w(T,M,[-10,48,0],{fR:h,kR:[-.1,1,.35],...E})],[4.5,{}],[5,w([-.035,.36,.02],l([-.035,.36,.02],[-.435,.528,-.155],[.4,1,.1],M),[-6,54,0],{fR:[-.27,.1,.5,-5,-14,0],kR:[-.1,.8,1],...E})],[5.5,w(y,b,[-4,58,0],{fR:[-.16,.09,.02,35,-4,0],kR:[-.1,-.05,1],...E})],[6.1,w(x,d,[0,60,0],{fR:A,kR:[-.03,-1,.7],...E})],[6.4,{}],[6.75,w([-.034,.543,-.112],[2,1,58],[-2,48,0],{hR:[-.53,.17,-.08],eR:[-.3,.1,-1],tR:[.75,.1,.7],wR:[0,1,-.55,-.5,.5],cR:[.06],fR:A})],[7.15,w([-.015,.518,-.116],[2,1,30],[-4,26,0],{hR:[-.52,.4,0],eR:[-.4,.1,-1],tR:[.6,.1,.8],wR:[0,1,-.3,-.9,.35],cR:[.15],fR:A})],[7.8,w([0,.495,-.12],[2,0,0],[-6,0,0],{hR:[-.33,.46,-.03],eR:[-.4,0,-1],tR:[.2,.2,1],wR:[0,1,-.1,-1,.3],cR:[.25],fR:A})],[8.1,{}],[8.6,w([.03,.6,.07],[14,0,0],[-14,0,0],{fR:[-.1,0,-.5,48,0,0],kR:[-.03,-.4,1],hR:[-.35,.56,.17]})],[9.1,w([.03,.8,.25],[8,0,0],[-8,0,0],{kL:[.12,.3,1],fR:[-.12,.1,.1,24,-4,0],kR:[-.05,.1,1],hR:[-.31,.77,.28]})],[9.7,w([0,.908,.32],[0,0,0],[-4,0,0],{kL:[.1,0,1],fR:[-.13,0,.42,0,-6,0],kR:[-.06,0,1],hR:[-.29,.84,.34]})],[10.6,{}]]})}}export{td as AMBIANCES,En as EX,bv as NOMS,Ot as cl,Ue as ss,Sv as studio};
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
