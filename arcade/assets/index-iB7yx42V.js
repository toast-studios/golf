(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Oc="188",Qp=0,Nu=1,Jp=2,Ar=1,jp=2,Sr=3,us=0,tn=1,Nt=2,zs=0,Tr=1,Uu=2,Fu=3,Ou=4,Cd=5,Fs=100,em=101,tm=102,nm=103,im=104,Sl=200,bl=201,sm=202,rm=203,Pd=204,Ld=205,am=206,om=207,lm=208,cm=209,um=210,hm=211,dm=212,fm=213,pm=214,wl=0,El=1,Al=2,Nr=3,Tl=4,Rl=5,Cl=6,Pl=7,Bc=0,mm=1,gm=2,ti=0,Dd=1,Id=2,Nd=3,Ud=4,kc=5,Fd=6,Od=7,Bd=300,Hi=301,hs=302,Oa=303,Ba=304,Ur=1e3,xi=1001,Ll=1002,wt=1003,Po=1004,Bu=1005,Xt=1006,vm=1007,$i=1008,vn=1009,kd=1010,zd=1011,Fr=1012,zc=1013,ii=1014,Rn=1015,Wn=1016,Hc=1017,$c=1018,Vs=1020,Hd=35902,$d=35899,Gd=1021,Vd=1022,$n=1023,Si=1026,fi=1027,Gc=1028,Vc=1029,ds=1030,Wc=1031,Xc=1033,ka=33776,za=33777,Ha=33778,$a=33779,Dl=35840,Il=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,kl=37488,zl=37489,Wa=37490,Hl=37491,$l=37808,Gl=37809,Vl=37810,Wl=37811,Xl=37812,Yl=37813,ql=37814,Zl=37815,Kl=37816,Ql=37817,Jl=37818,jl=37819,ec=37820,tc=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Xa=36285,oc=36286,xm=3200,Ya=0,_m=1,pi="",gn="srgb",qa="srgb-linear",Za="linear",ot="srgb",Lo=7680,Mm=519,ym=512,Sm=513,bm=514,Wd=515,wm=516,Em=517,Xd=518,Yd=519,Am=35044,ku="300 es",Gn=2e3,Or=2001;function Tm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rm(){const n=Ka("canvas");return n.style.display="block",n}const zu={};function Hu(...n){const e="THREE."+n.shift();console.log(e,...n)}function qd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=qd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=qd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _i(...n){const e=n.join(" ");e in zu||(zu[e]=!0,Ne(...n))}function Cm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Pm={[wl]:wl,[Al]:Cl,[Tl]:Tl,[Nr]:Rl,[El]:El,[Cl]:Al,[Pl]:Pl,[Rl]:Nr};class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Do=Math.PI/180,lc=180/Math.PI;function Vr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function Lm(n,e){return(n%e+e)%e}function Io(n,e,t){return(1-t)*n+t*e}function cc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Yc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Im(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class ke{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*x;m<0&&(h=-h,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){const M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+x*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+x*o;const M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($u.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new O,$u=new Qs;class He{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],M=s[1],b=s[4],_=s[7],A=s[2],S=s[5],v=s[8];return r[0]=a*x+o*M+l*A,r[3]=a*m+o*b+l*S,r[6]=a*p+o*_+l*v,r[1]=c*x+u*M+d*A,r[4]=c*m+u*b+d*S,r[7]=c*p+u*_+d*v,r[2]=h*x+f*M+g*A,r[5]=h*m+f*b+g*S,r[8]=h*p+f*_+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Uo=new He,Gu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){const n={enabled:!0,workingColorSpace:qa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qa]:{primaries:e,whitePoint:i,transfer:Za,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}const Je=Nm();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ss;class Um{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ss===void 0&&(Ss=Ka("canvas")),Ss.width=e.width,Ss.height=e.height;const s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ss}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ka("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fm=0;class qc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fo(s[a].image)):r.push(Fo(s[a]))}else r=Fo(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Fo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Um.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let Om=0;const Oo=new O;class cn extends ms{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=xi,s=xi,r=Xt,a=$i,o=$n,l=vn,c=cn.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Vr(),this.name="",this.source=new qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ur:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ur:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Bd;cn.DEFAULT_ANISOTROPY=1;class lt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ye(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,_=(f+1)/2,A=(p+1)/2,S=(u+h)/4,v=(d+x)/4,y=(g+m)/4;return b>_&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=v/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=y/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bm extends ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new qc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends Bm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Zd extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class km extends cn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class rt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,d,h,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,x,m)}set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,Hm)}lookAt(e,t,i){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ci.crossVectors(i,dn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ci.crossVectors(i,dn)),Ci.normalize(),jr.crossVectors(dn,Ci),s[0]=Ci.x,s[4]=jr.x,s[8]=dn.x,s[1]=Ci.y,s[5]=jr.y,s[9]=dn.y,s[2]=Ci.z,s[6]=jr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],b=i[7],_=i[11],A=i[15],S=s[0],v=s[4],y=s[8],C=s[12],w=s[1],R=s[5],L=s[9],D=s[13],I=s[2],F=s[6],z=s[10],k=s[14],X=s[3],V=s[7],J=s[11],fe=s[15];return r[0]=a*S+o*w+l*I+c*X,r[4]=a*v+o*R+l*F+c*V,r[8]=a*y+o*L+l*z+c*J,r[12]=a*C+o*D+l*k+c*fe,r[1]=u*S+d*w+h*I+f*X,r[5]=u*v+d*R+h*F+f*V,r[9]=u*y+d*L+h*z+f*J,r[13]=u*C+d*D+h*k+f*fe,r[2]=g*S+x*w+m*I+p*X,r[6]=g*v+x*R+m*F+p*V,r[10]=g*y+x*L+m*z+p*J,r[14]=g*C+x*D+m*k+p*fe,r[3]=M*S+b*w+_*I+A*X,r[7]=M*v+b*R+_*F+A*V,r[11]=M*y+b*L+_*z+A*J,r[15]=M*C+b*D+_*k+A*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],M=l*f-c*h,b=o*f-c*d,_=o*h-l*d,A=a*f-c*u,S=a*h-l*u,v=a*d-o*u;return t*(x*M-m*b+p*_)-i*(g*M-m*A+p*S)+s*(g*b-x*A+p*v)-r*(g*_-x*S+m*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=t*o-i*a,b=t*l-s*a,_=t*c-r*a,A=i*l-s*o,S=i*c-r*o,v=s*c-r*l,y=u*x-d*g,C=u*m-h*g,w=u*p-f*g,R=d*m-h*x,L=d*p-f*x,D=h*p-f*m,I=M*D-b*L+_*R+A*w-S*C+v*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/I;return e[0]=(o*D-l*L+c*R)*F,e[1]=(s*L-i*D-r*R)*F,e[2]=(x*v-m*S+p*A)*F,e[3]=(h*S-d*v-f*A)*F,e[4]=(l*w-a*D-c*C)*F,e[5]=(t*D-s*w+r*C)*F,e[6]=(m*_-g*v-p*b)*F,e[7]=(u*v-h*_+f*b)*F,e[8]=(a*L-o*w+c*y)*F,e[9]=(i*w-t*L-r*y)*F,e[10]=(g*S-x*_+p*M)*F,e[11]=(d*_-u*S-f*M)*F,e[12]=(o*C-a*R-l*y)*F,e[13]=(t*R-i*C+s*y)*F,e[14]=(x*b-g*A-m*M)*F,e[15]=(u*A-d*b+h*M)*F,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,x=a*u,m=a*d,p=o*d,M=l*c,b=l*u,_=l*d,A=i.x,S=i.y,v=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+_)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(h+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(g+b)*v,s[9]=(m-M)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=bs.set(s[0],s[1],s[2]).length();const o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);const c=1/a,u=1/o,d=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,t.setFromRotationMatrix(Un),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Gn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Gn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Gn,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Gn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const bs=new O,Un=new rt,zm=new O(0,0,0),Hm=new O(1,1,1),Ci=new O,jr=new O,dn=new O,Wu=new rt,Xu=new Qs;class bi{constructor(e=0,t=0,i=0,s=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Kd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $m=0;const Yu=new O,ws=new Qs,oi=new rt,ea=new O,or=new O,Gm=new O,Vm=new Qs,qu=new O(1,0,0),Zu=new O(0,1,0),Ku=new O(0,0,1),Qu={type:"added"},Wm={type:"removed"},Es={type:"childadded",child:null},Bo={type:"childremoved",child:null};let ko=!0,zo=!0;class Ht extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new O,t=new bi,i=new Qs,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new He}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=ko,this.matrixWorldAutoUpdate=zo,this.matrixWorldNeedsUpdate=!1,this.layers=new Kd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(Zu,e)}rotateZ(e){return this.rotateOnAxis(Ku,e)}translateOnAxis(e,t){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(Zu,e)}translateZ(e){return this.translateOnAxis(Ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ea.copy(e):ea.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(or,ea,this.up):oi.lookAt(ea,or,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(oi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qu),Es.child=e,this.dispatchEvent(Es),Es.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qu),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ko}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ko=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo=e}}Ht.DEFAULT_UP=new O(0,1,0);class Hn extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xm={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function $o(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Fe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Je.workingColorSpace){if(e=Lm(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=$o(a,r,e+1/3),this.g=$o(a,r,e),this.b=$o(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){const i=Qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Je.workingToColorSpace(Jt.copy(this),e),Math.round(Ye(Jt.r*255,0,255))*65536+Math.round(Ye(Jt.g*255,0,255))*256+Math.round(Ye(Jt.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Jt.copy(this),t);const i=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=gn){Je.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,i=Jt.g,s=Jt.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Ki),Fn.s===0&&(Fn.h=Ki.h),Ki.s===0&&(Ki.h=Fn.h);const i=Io(Fn.h,Ki.h,t),s=Io(Fn.s,Ki.s,t),r=Io(Fn.l,Ki.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new Fe;Fe.NAMES=Qd;class Jd extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const On=new O,li=new O,Go=new O,ci=new O,As=new O,Ts=new O,Ju=new O,Vo=new O,Wo=new O,Xo=new O,Yo=new lt,qo=new lt,Zo=new lt;class ki{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),li.subVectors(i,t),Go.subVectors(e,t);const a=On.dot(On),o=On.dot(li),l=On.dot(Go),c=li.dot(li),u=li.dot(Go),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Yo.setScalar(0),qo.setScalar(0),Zo.setScalar(0),Yo.fromBufferAttribute(e,t),qo.fromBufferAttribute(e,i),Zo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector(Zo,r.z),a}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),li.subVectors(e,t),On.cross(li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ki.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ki.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;As.subVectors(s,i),Ts.subVectors(r,i),Vo.subVectors(e,i);const l=As.dot(Vo),c=Ts.dot(Vo);if(l<=0&&c<=0)return t.copy(i);Wo.subVectors(e,s);const u=As.dot(Wo),d=Ts.dot(Wo);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(As,a);Xo.subVectors(e,r);const f=As.dot(Xo),g=Ts.dot(Xo);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ts,o);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Ju.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Ju,o);const p=1/(m+x+h);return a=x*p,o=h*p,t.copy(i).addScaledVector(As,a).addScaledVector(Ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Wi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lr),na.subVectors(this.max,lr),Rs.subVectors(e.a,lr),Cs.subVectors(e.b,lr),Ps.subVectors(e.c,lr),!Ko(Ym,Rs,Cs,Ps,na)))return!1;Pi.subVectors(Cs,Rs),Li.subVectors(Ps,Cs),Qi.subVectors(Rs,Ps);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return Ko(t,Rs,Cs,Ps,na)?(ia.crossVectors(Pi,Li),t=[ia.x,ia.y,ia.z],Ko(t,Rs,Cs,Ps,na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ui=[new O,new O,new O,new O,new O,new O,new O,new O],Bn=new O,ta=new Wi,Rs=new O,Cs=new O,Ps=new O,Pi=new O,Li=new O,Qi=new O,lr=new O,na=new O,ia=new O,Ji=new O,Ym=[1,0,0,0,1,0,0,0,1];function Ko(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ji.fromArray(n,r);const o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=i.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Lt=new O,sa=new ke;let qm=0;class xn extends ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Am,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dm(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Im(e,this.array)}}class jd extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ef extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class je extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Zm=new Wi,cr=new O,Qo=new O;class gs{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Zm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);const t=cr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Qo)),this.expandByPoint(cr.copy(e.center).sub(Qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Km=0;const wn=new rt,Jo=new Ht,Ls=new O,fn=new Wi,ur=new Wi,Yn=new O,ra=new O,aa=new O;class Rt extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?ef:jd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Jo.lookAt(e),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,fn.min),aa.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(ra.addVectors(fn.min,ur.min),aa.addVectors(fn.max,ur.max),fn.expandByPoint(ra),fn.expandByPoint(aa)):(fn.expandByPoint(ur.min),fn.expandByPoint(ur.max))}fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yn.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(e,c),Yn.add(Ls)),s=Math.max(s,i.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;const u=new O,d=new O,h=new O,f=new ke,g=new ke,x=new ke,m=new O,p=new O;function M(C,w,R){c[C]=c[w]=c[R]=1,u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,w),h.fromBufferAttribute(i,R),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,w),x.fromBufferAttribute(r,R),d.sub(u),h.sub(u),g.sub(f),x.sub(f);const L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(L),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(L),o[C].add(m),o[w].add(m),o[R].add(m),l[C].add(p),l[w].add(p),l[R].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,w=b.length;C<w;++C){const R=b[C],L=R.start,D=R.count;for(let I=L,F=Math.min(e.count,L+D);I<F;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const _=new O,A=new O,S=new O,v=new O;function y(C){S.fromBufferAttribute(s,C),v.copy(S);const w=o[C];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),A.crossVectors(v,w);const L=A.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,L)}for(let C=0,w=i.count;C<w;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,d=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new xn(h,u,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jo=new O,Qm=new O,Jm=new He;class Oi{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=jo.subVectors(i,t).cross(Qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(jo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Jm.getNormalMatrix(e),s=this.coplanarPoint(jo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jm=0;class Xi extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Tr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pd,this.blendDst=Ld,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const hi=new O,el=new O,oa=new O,la=new O;class Zc{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){el.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),la.copy(this.origin).sub(el);const r=e.distanceTo(t)*.5,a=-this.direction.dot(oa),o=la.dot(this.direction),l=-la.dot(oa),c=la.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){const x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(el).addScaledVector(oa,h),f}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);const i=hi.dot(this.direction),s=hi.dot(hi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=i.x-a.x,M=i.y-a.y,b=i.z-a.z,_=Math.abs(l),A=Math.abs(c),S=Math.abs(u);let v,y,C,w,R,L,D,I,F,z,k,X;if(_>=A&&_>=S?(C=l,L=d,F=g,X=p,l>=0?(v=c,y=u,w=h,R=f,D=x,I=m,z=M,k=b):(v=u,y=c,w=f,R=h,D=m,I=x,z=b,k=M)):A>=S?(C=c,L=h,F=x,X=M,c>=0?(v=u,y=l,w=f,R=d,D=m,I=g,z=b,k=p):(v=l,y=u,w=d,R=f,D=g,I=m,z=p,k=b)):(C=u,L=f,F=m,X=b,u>=0?(v=l,y=c,w=d,R=h,D=g,I=x,z=p,k=M):(v=c,y=l,w=h,R=d,D=x,I=g,z=M,k=p)),C===0)return null;const V=v/C,J=y/C,fe=1/C,Me=w-V*L,We=R-J*L,K=D-V*F,ve=I-J*F,Se=z-V*X,Pe=k-J*X,xe=Se*ve-Pe*K,ze=Me*Pe-We*Se,Ct=K*We-ve*Me;if(s){if(xe<0||ze<0||Ct<0)return null}else if((xe<0||ze<0||Ct<0)&&(xe>0||ze>0||Ct>0))return null;const Le=xe+ze+Ct;if(Le===0)return null;const at=fe*(xe*L+ze*F+Ct*X);return(Le>0?at<0:at>0)?null:this.at(at/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Os extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ju=new rt,ji=new Zc,ca=new gs,eh=new O,ua=new O,ha=new O,da=new O,th=new O,nh=new O,ih=new O,fa=new ke,pa=new ke,ma=new ke,tl=new lt,ga=new lt,sh=new O,va=new O;class ut extends Ht{constructor(e=new Rt,t=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){ga.setScalar(0);for(let c=0,u=a.length;c<u;c++){const d=l[c];d!==0&&(tl.fromBufferAttribute(a[c],t),o?ga.addScaledVector(tl,d):ga.addScaledVector(tl.sub(i),d))}i.add(ga)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(ca.containsPoint(ji.origin)===!1&&(ji.intersectSphere(ca,eh)===null||ji.origin.distanceToSquared(eh)>(e.far-e.near)**2))&&(ju.copy(r).invert(),ji.copy(e.ray).applyMatrix4(ju),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,A=b;_<A;_+=3){const S=o.getX(_),v=o.getX(_+1),y=o.getX(_+2);s=xa(this,p,e,i,c,u,d,S,v,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=xa(this,a,e,i,c,u,d,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,A=b;_<A;_+=3){const S=_,v=_+1,y=_+2;s=xa(this,p,e,i,c,u,d,S,v,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=m,b=m+1,_=m+2;s=xa(this,a,e,i,c,u,d,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function e0(n,e,t,i,s,r,a,o){let l;if(e.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===us,o),l===null)return null;va.copy(o),va.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:n}}function xa(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ua),n.getVertexAttribute("position",l,ha),n.getVertexAttribute("position",c,da);const u=e0(n,e,t,i,ua,ha,da,sh);if(u){const d=new O;ki.getBarycoord(sh,ua,ha,da,d),s&&(n.getVertexAttribute("uv",o,fa),n.getVertexAttribute("uv",l,pa),n.getVertexAttribute("uv",c,ma),u.uv=new ke().addScaledVector(fa,d.x).addScaledVector(pa,d.y).addScaledVector(ma,d.z)),r&&(n.getVertexAttribute("uv1",o,fa),n.getVertexAttribute("uv1",l,pa),n.getVertexAttribute("uv1",c,ma),u.uv1=new ke().addScaledVector(fa,d.x).addScaledVector(pa,d.y).addScaledVector(ma,d.z)),a&&(n.getVertexAttribute("normal",o,th),n.getVertexAttribute("normal",l,nh),n.getVertexAttribute("normal",c,ih),u.normal=new O().addScaledVector(th,d.x).addScaledVector(nh,d.y).addScaledVector(ih,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new O,materialIndex:0};ki.getNormal(ua,ha,da,h.normal),u.face=h,u.barycoord=d}return u}class Js extends cn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=wt,u=wt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi extends xn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new rt,rh=new rt,_a=[],ah=new Wi,t0=new rt,hr=new ut,dr=new gs;class Ma extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,t0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ds),ah.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(ah)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ds),dr.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(i),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),rh.multiplyMatrices(i,Ds),hr.matrixWorld=rh,hr.raycast(e,_a);for(let a=0,o=_a.length;a<o;a++){const l=_a[a];l.instanceId=r,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,Gc,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const es=new gs,n0=new ke(.5,.5),ya=new O;class Br{constructor(e=new Oi,t=new Oi,i=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],b=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,p-g,A-M).normalize(),s[1].setComponents(c+a,f+u,p+g,A+M).normalize(),s[2].setComponents(c+o,f+d,p+x,A+b).normalize(),s[3].setComponents(c-o,f-d,p-x,A-b).normalize(),i)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,f-h,p-m,A-_).normalize();else if(s[4].setComponents(c-l,f-h,p-m,A-_).normalize(),t===Gn)s[5].setComponents(c+l,f+h,p+m,A+_).normalize();else if(t===Or)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=n0.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const oh=new rt;class Kc{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Br),i[s].setFromProjectionMatrix(oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Br),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Kc().copy(this)}}class tf extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qa=new O,Ja=new O,lh=new rt,fr=new Zc,Sa=new gs,nl=new O,ch=new O;class i0 extends Ht{constructor(e=new Rt,t=new tf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),Ja.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Qa.distanceTo(Ja);e.setAttribute("lineDistance",new je(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;lh.copy(s).invert(),fr.copy(e.ray).applyMatrix4(lh);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=u.getX(x),M=u.getX(x+1),b=ba(this,e,fr,l,p,M,x);b&&t.push(b)}if(this.isLineLoop){const x=u.getX(g-1),m=u.getX(f),p=ba(this,e,fr,l,x,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=ba(this,e,fr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=ba(this,e,fr,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ba(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(Qa.fromBufferAttribute(o,s),Ja.fromBufferAttribute(o,r),t.distanceSqToSegment(Qa,Ja,nl,ch)>i)return;nl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(nl);if(!(c<e.near||c>e.far))return{distance:c,point:ch.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const uh=new O,hh=new O;class s0 extends i0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)uh.fromBufferAttribute(t,s),hh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uh.distanceTo(hh);e.setAttribute("lineDistance",new je(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class r0 extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dh=new rt,uc=new Zc,wa=new gs,Ea=new O;class a0 extends Ht{constructor(e=new Rt,t=new r0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;dh.copy(s).invert(),uc.copy(e.ray).applyMatrix4(dh);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,x=f;g<x;g++){const m=c.getX(g);Ea.fromBufferAttribute(d,m),fh(Ea,m,l,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,x=f;g<x;g++)Ea.fromBufferAttribute(d,g),fh(Ea,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fh(n,e,t,i,s,r,a){const o=uc.distanceSqToPoint(n);if(o<t){const l=new O;uc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class nf extends cn{constructor(e=[],t=Hi,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ws extends cn{constructor(e,t,i=ii,s,r,a,o=wt,l=wt,c,u=Si,d=1){if(u!==Si&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class sf extends Ws{constructor(e,t=ii,i=Hi,s,r,a=wt,o=wt,l,c=Si){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class rf extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wr extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function g(x,m,p,M,b,_,A,S,v,y,C){const w=_/v,R=A/y,L=_/2,D=A/2,I=S/2,F=v+1,z=y+1;let k=0,X=0;const V=new O;for(let J=0;J<z;J++){const fe=J*R-D;for(let Me=0;Me<F;Me++){const We=Me*w-L;V[x]=We*M,V[m]=fe*b,V[p]=I,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[p]=S>0?1:-1,u.push(V.x,V.y,V.z),d.push(Me/v),d.push(1-J/y),k+=1}}for(let J=0;J<y;J++)for(let fe=0;fe<v;fe++){const Me=h+fe+F*J,We=h+fe+F*(J+1),K=h+(fe+1)+F*(J+1),ve=h+(fe+1)+F*J;l.push(Me,We,ve),l.push(We,K,ve),X+=6}o.addGroup(f,X,C),f+=X,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ja extends Rt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new O,u=new ke;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ja(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Rr extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let g=0;const x=[],m=i/2;let p=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(f,2));function M(){const _=new O,A=new O;let S=0;const v=(t-e)/i;for(let y=0;y<=r;y++){const C=[],w=y/r,R=w*(t-e)+e;for(let L=0;L<=s;L++){const D=L/s,I=D*l+o,F=Math.sin(I),z=Math.cos(I);A.x=R*F,A.y=-w*i+m,A.z=R*z,d.push(A.x,A.y,A.z),_.set(F,v,z).normalize(),h.push(_.x,_.y,_.z),f.push(D,1-w),C.push(g++)}x.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){const w=x[C][y],R=x[C+1][y],L=x[C+1][y+1],D=x[C][y+1];(e>0||C!==0)&&(u.push(w,R,D),S+=3),(t>0||C!==r-1)&&(u.push(R,L,D),S+=3)}c.addGroup(p,S,0),p+=S}function b(_){const A=g,S=new ke,v=new O;let y=0;const C=_===!0?e:t,w=_===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*w,0),h.push(0,w,0),f.push(.5,.5),g++;const R=g;for(let L=0;L<=s;L++){const I=L/s*l+o,F=Math.cos(I),z=Math.sin(I);v.x=C*z,v.y=m*w,v.z=C*F,d.push(v.x,v.y,v.z),h.push(0,w,0),S.x=F*.5+.5,S.y=z*.5*w+.5,f.push(S.x,S.y),g++}for(let L=0;L<s;L++){const D=A+L,I=R+L;_===!0?u.push(I,I+1,D):u.push(I+1,I,D),y+=3}c.addGroup(p,y,_===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qc extends Rt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const b=new O,_=new O,A=new O;for(let S=0;S<t.length;S+=3)f(t[S+0],b),f(t[S+1],_),f(t[S+2],A),l(b,_,A,M)}function l(M,b,_,A){const S=A+1,v=[];for(let y=0;y<=S;y++){v[y]=[];const C=M.clone().lerp(_,y/S),w=b.clone().lerp(_,y/S),R=S-y;for(let L=0;L<=R;L++)L===0&&y===S?v[y][L]=C:v[y][L]=C.clone().lerp(w,L/R)}for(let y=0;y<S;y++)for(let C=0;C<2*(S-y)-1;C++){const w=Math.floor(C/2);C%2===0?(h(v[y][w+1]),h(v[y+1][w]),h(v[y][w])):(h(v[y][w+1]),h(v[y+1][w+1]),h(v[y+1][w]))}}function c(M){const b=new O;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){const M=new O;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];const _=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(_,1-A)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){const b=a[M+0],_=a[M+2],A=a[M+4],S=Math.max(b,_,A),v=Math.min(b,_,A);S>.9&&v<.1&&(b<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,b){const _=M*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function g(){const M=new O,b=new O,_=new O,A=new O,S=new ke,v=new ke,y=new ke;for(let C=0,w=0;C<r.length;C+=9,w+=6){M.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),S.set(a[w+0],a[w+1]),v.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),A.copy(M).add(b).add(_).divideScalar(3);const R=m(A);x(S,w+0,M,R),x(v,w+2,b,R),x(y,w+4,_,R)}}function x(M,b,_,A){A<0&&M.x===1&&(a[b]=M.x-1),_.x===0&&_.z===0&&(a[b]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.vertices,e.indices,e.radius,e.detail)}}class o0{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ne("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ke:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,s=[],r=[],a=[],o=new O,l=new rt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function Jc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const ph=new O,mh=new O,il=new Jc,sl=new Jc,rl=new Jc;class l0 extends o0{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),c=mh);const d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ph),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),il.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,x,m),sl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,x,m),rl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(il.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),sl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),rl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(il.calc(l),sl.calc(l),rl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class jc extends Qc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jc(e.radius,e.detail)}}class Xs extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){const M=p*h-a;for(let b=0;b<c;b++){const _=b*d-r;g.push(_,-M,0),x.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const b=M+c*p,_=M+c*(p+1),A=M+1+c*(p+1),S=M+1+c*p;f.push(b,_,S),f.push(_,A,S)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cr extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new O,h=new O,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const M=[],b=p/i,_=a+b*o,A=e*Math.cos(_),S=Math.sqrt(e*e-A*A);let v=0;p===0&&a===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){const C=y/t,w=s+C*r;d.x=-S*Math.cos(w),d.y=A,d.z=S*Math.sin(w),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(C+v,1-b),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const b=u[p][M+1],_=u[p][M],A=u[p+1][M],S=u[p+1][M+1];(p!==0||a>0)&&f.push(b,_,S),(p!==i-1||l<Math.PI)&&f.push(_,A,S)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ys(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(gh(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(gh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function on(n){const e={};for(let t=0;t<n.length;t++){const i=Ys(n[t]);for(const s in i)e[s]=i[s]}return e}function gh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function c0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function af(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const u0={clone:Ys,merge:on};var h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yt extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=c0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class f0 extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vh extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eu extends Xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class of extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class p0 extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class lf extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class m0 extends lf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const al=new rt,xh=new O,_h=new O;class g0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),_h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_h),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(al,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Aa=new O,Ta=new Qs,qn=new O;class cf extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ta,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ta,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Aa,Ta,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ta,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Di=new O,Mh=new ke,yh=new ke;class An extends cf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,yh),t.subVectors(yh,Mh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Do*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class kr extends cf{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class v0 extends g0{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class x0 extends lf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new v0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class uf extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Is=-90,Ns=1;class tu extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(Is,Ns,e,t);s.layers=this.layers,this.add(s);const r=new An(Is,Ns,e,t);r.layers=this.layers,this.add(r);const a=new An(Is,Ns,e,t);a.layers=this.layers,this.add(a);const o=new An(Is,Ns,e,t);o.layers=this.layers,this.add(o);const l=new An(Is,Ns,e,t);l.layers=this.layers,this.add(l);const c=new An(Is,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class _0 extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const gi=M0();function M0(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function y0(n){Math.abs(n)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),n=Ye(n,-65504,65504),gi.floatView[0]=n;const e=gi.uint32View[0],t=e>>23&511;return gi.baseTable[t]+((e&8388607)>>gi.shiftTable[t])}function S0(n){const e=n>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[e]+(n&1023)]+gi.exponentTable[e],gi.floatView[0]}class b0{static toHalfFloat(e){return y0(e)}static fromHalfFloat(e){return S0(e)}}function Sh(n,e,t,i){const s=w0(i);switch(t){case Gd:return n*e;case Gc:return n*e/s.components*s.byteLength;case Vc:return n*e/s.components*s.byteLength;case ds:return n*e*2/s.components*s.byteLength;case Wc:return n*e*2/s.components*s.byteLength;case Vd:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case Xc:return n*e*4/s.components*s.byteLength;case ka:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:case Ul:return Math.max(n,16)*Math.max(e,8)/4;case Dl:case Nl:return Math.max(n,8)*Math.max(e,8)/2;case Fl:case Ol:case kl:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bl:case Wa:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xa:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(n){switch(n){case vn:case kd:return{byteLength:1,components:1};case Fr:case zd:case Wn:return{byteLength:2,components:1};case Hc:case $c:return{byteLength:2,components:4};case ii:case zc:case Rn:return{byteLength:4,components:1};case Hd:case $d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);function hf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function E0(n){const e=new WeakMap;function t(l,c){const u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){const d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){const x=h[f],m=h[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let g=0,x=h.length;g<x;g++){const m=h[g];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,R0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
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
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ANISOTROPY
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,bg=`uniform sampler2D dfgLUT;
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
}`,wg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u1=`float getShadowMask() {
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
}`,h1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,f1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A1=`uniform sampler2D t2D;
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform float backgroundBlurriness;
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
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
}`,D1=`#if DEPTH_PACKING == 3200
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
}`,I1=`#define DISTANCE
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
}`,N1=`#define DISTANCE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`uniform float scale;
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
}`,B1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,z1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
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
}`,G1=`#define MATCAP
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
}`,V1=`#define MATCAP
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
}`,W1=`#define NORMAL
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
}`,X1=`#define NORMAL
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
}`,Y1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,Z1=`#define STANDARD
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
}`,K1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,J1=`#define TOON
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
}`,j1=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:A0,alphahash_pars_fragment:T0,alphamap_fragment:R0,alphamap_pars_fragment:C0,alphatest_fragment:P0,alphatest_pars_fragment:L0,aomap_fragment:D0,aomap_pars_fragment:I0,batching_pars_vertex:N0,batching_vertex:U0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:B0,iridescence_fragment:k0,bumpmap_pars_fragment:z0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:V0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:Y0,color_vertex:q0,common:Z0,defaultnormal_vertex:K0,displacementmap_pars_vertex:Q0,displacementmap_vertex:J0,emissivemap_fragment:j0,emissivemap_pars_fragment:eg,colorspace_fragment:tg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:vg,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:ug,fog_pars_fragment:hg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:fg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:xg,lights_toon_pars_fragment:_g,lights_phong_fragment:Mg,lights_phong_pars_fragment:yg,lights_physical_fragment:Sg,lights_physical_pars_fragment:bg,lights_fragment_begin:wg,lights_fragment_maps:Eg,lights_fragment_end:Ag,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Lg,map_fragment:Dg,map_pars_fragment:Ig,map_particle_fragment:Ng,map_particle_pars_fragment:Ug,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:kg,morphnormal_vertex:zg,morphtarget_pars_vertex:Hg,morphtarget_vertex:$g,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:Yg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:Jg,opaque_fragment:jg,packing:e1,premultiplied_alpha_fragment:t1,project_vertex:n1,dithering_fragment:i1,dithering_pars_fragment:s1,roughnessmap_fragment:r1,roughnessmap_pars_fragment:a1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:l1,shadowmap_vertex:c1,shadowmask_pars_fragment:u1,skinbase_vertex:h1,skinning_pars_vertex:d1,skinning_vertex:f1,skinnormal_vertex:p1,specularmap_fragment:m1,specularmap_pars_fragment:g1,tonemapping_fragment:v1,tonemapping_pars_fragment:x1,transmission_fragment:_1,transmission_pars_fragment:M1,uv_pars_fragment:y1,uv_pars_vertex:S1,uv_vertex:b1,worldpos_vertex:w1,background_vert:E1,background_frag:A1,backgroundCube_vert:T1,backgroundCube_frag:R1,cube_vert:C1,cube_frag:P1,depth_vert:L1,depth_frag:D1,distance_vert:I1,distance_frag:N1,equirect_vert:U1,equirect_frag:F1,linedashed_vert:O1,linedashed_frag:B1,meshbasic_vert:k1,meshbasic_frag:z1,meshlambert_vert:H1,meshlambert_frag:$1,meshmatcap_vert:G1,meshmatcap_frag:V1,meshnormal_vert:W1,meshnormal_frag:X1,meshphong_vert:Y1,meshphong_frag:q1,meshphysical_vert:Z1,meshphysical_frag:K1,meshtoon_vert:Q1,meshtoon_frag:J1,points_vert:j1,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv};class nu extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new nf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wr(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:zs});r.uniforms.tEquirect.value=t;const a=new ut(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=Xt),new tu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class df{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tu(1,10,null),this._boxMesh=new ut(new Wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Hi||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function eo(n,e,t){return new nu(n,{minFilter:$i,generateMipmaps:e,type:Wn,colorSpace:qa,depthBuffer:t})}function js(n,e,t){return new Yt({name:n,uniforms:e,vertexShader:Ve.cube_vert,fragmentShader:t,side:tn,blending:zs,depthTest:!1,depthWrite:!1})}function bh(n){return js(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wh(n){return js(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const rv=256,Eh=256,av=512;class ov{constructor(e){this._cubeMapGenerator=new df(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cc(6/r),16),rv),o=Math.min(2*a,Eh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=eo(a,!1,!1),i.texture.minFilter=Xt);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=lv());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Hi||e.mapping===hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cc(s),Eh),av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function lv(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ge={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Jn={basic:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:on([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:on([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:on([ge.points,ge.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:on([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:on([ge.common,ge.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:on([ge.sprite,ge.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:on([ge.common,ge.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:on([ge.lights,ge.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Jn.physical={uniforms:on([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Ra={r:0,b:0,g:0},cv=new rt,ff=new He;ff.set(-1,0,0,0,1,0,0,0,1);function uv(n,e,t,i,s,r){const a=new Fe(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){const v=S.mapping;(v===Hi||v===hs||v===Oa||v===Ba)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){const S=A.background;let v=f.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(A,v));const y=A.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==y){const C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new ov(n)),v.renderTarget=g.fromTexture(S,y,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function p(A){let S=!1;const v=x(A);v===null?b(a,o):v&&v.isColor&&(b(v,1),S=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,S){const v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new ut(new Wr(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Ys(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ff),c.material.toneMapped=Je.getTransfer(v.colorSpace)!==ot,(u!==v||d!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ut(new Xs(2,2),new Yt({name:"BackgroundMaterial",uniforms:Ys(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Je.getTransfer(v.colorSpace)!==ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,S){A.getRGB(Ra,af(n)),t.buffers.color.setClear(Ra.r,Ra.g,Ra.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:p,addToRenderList:M,dispose:_}}function hv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(R,L,D,I,F){let z=!1;const k=d(R,I,D,L);r!==k&&(r=k,c(r.object)),z=f(R,I,D,F),z&&g(R,I,D,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(R,L,D,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function d(R,L,D,I){const F=I.wireframe===!0;let z=i[L.id];z===void 0&&(z={},i[L.id]=z);const k=R.isInstancedMesh===!0?R.id:0;let X=z[k];X===void 0&&(X={},z[k]=X);let V=X[D.id];V===void 0&&(V={},X[D.id]=V);let J=V[F];return J===void 0&&(J=h(l()),V[F]=J),J}function h(R){const L=[],D=[],I=[];for(let F=0;F<t;F++)L[F]=0,D[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:I,object:R,attributes:{},index:null}}function f(R,L,D,I){const F=r.attributes,z=L.attributes;let k=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){const fe=F[V];let Me=z[V];if(Me===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(Me=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(Me=R.instanceColor)),fe===void 0||fe.attribute!==Me||Me&&fe.data!==Me.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function g(R,L,D,I){const F={},z=L.attributes;let k=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){let fe=z[V];fe===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor));const Me={};Me.attribute=fe,fe&&fe.data&&(Me.data=fe.data),F[V]=Me,k++}r.attributes=F,r.attributesNum=k,r.index=I}function x(){const R=r.newAttributes;for(let L=0,D=R.length;L<D;L++)R[L]=0}function m(R){p(R,0)}function p(R,L){const D=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;D[R]=1,I[R]===0&&(n.enableVertexAttribArray(R),I[R]=1),F[R]!==L&&(n.vertexAttribDivisor(R,L),F[R]=L)}function M(){const R=r.newAttributes,L=r.enabledAttributes;for(let D=0,I=L.length;D<I;D++)L[D]!==R[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function b(R,L,D,I,F,z,k){k===!0?n.vertexAttribIPointer(R,L,D,F,z):n.vertexAttribPointer(R,L,D,I,F,z)}function _(R,L,D,I){x();const F=I.attributes,z=D.getAttributes(),k=L.defaultAttributeValues;for(const X in z){const V=z[X];if(V.location>=0){let J=F[X];if(J===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){const fe=J.normalized,Me=J.itemSize,We=e.get(J);if(We===void 0)continue;const K=We.buffer,ve=We.type,Se=We.bytesPerElement,Pe=ve===n.INT||ve===n.UNSIGNED_INT||J.gpuType===zc;if(J.isInterleavedBufferAttribute){const xe=J.data,ze=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Ct=J.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Le=0;Le<V.locationSize;Le++)p(V.location+Le,xe.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Le=0;Le<V.locationSize;Le++)m(V.location+Le);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Le=0;Le<V.locationSize;Le++)b(V.location+Le,Me/V.locationSize,ve,fe,ze*Se,(Ct+Me/V.locationSize*Le)*Se,Pe)}else{if(J.isInstancedBufferAttribute){for(let xe=0;xe<V.locationSize;xe++)p(V.location+xe,J.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xe=0;xe<V.locationSize;xe++)m(V.location+xe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let xe=0;xe<V.locationSize;xe++)b(V.location+xe,Me/V.locationSize,ve,fe,Me*Se,Me/V.locationSize*xe*Se,Pe)}}else if(k!==void 0){const fe=k[X];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(V.location,fe);break;case 3:n.vertexAttrib3fv(V.location,fe);break;case 4:n.vertexAttrib4fv(V.location,fe);break;default:n.vertexAttrib1fv(V.location,fe)}}}}M()}function A(){C();for(const R in i){const L=i[R];for(const D in L){const I=L[D];for(const F in I){const z=I[F];for(const k in z)u(z[k].object),delete z[k];delete I[F]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;const L=i[R.id];for(const D in L){const I=L[D];for(const F in I){const z=I[F];for(const k in z)u(z[k].object),delete z[k];delete I[F]}}delete i[R.id]}function v(R){for(const L in i){const D=i[L];for(const I in D){const F=D[I];if(F[R.id]===void 0)continue;const z=F[R.id];for(const k in z)u(z[k].object),delete z[k];delete F[R.id]}}}function y(R){for(const L in i){const D=i[L],I=R.isInstancedMesh===!0?R.id:0,F=D[I];if(F!==void 0){for(const z in F){const k=F[z];for(const X in k)u(k[X].object),delete k[X];delete F[z]}delete D[I],Object.keys(D).length===0&&delete i[L]}}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function dv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==$n&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const y=v===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==vn&&v!==Rn&&!y&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,maxSamples:A,samples:S}}function pv(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Oi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const M=r?0:i,b=M*4;let _=p.clippingState||null;l.value=_,_=u(g,h,b,f);for(let A=0;A!==b;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==x;++b,_+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const Ah=256,mv=3,gv=20,pf=256,mf=16,vv=3,xv=new O,_v=new Fe;class to{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new df(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=xv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(_v));const m=new tu(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ah,cc(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===hs?this._setSize(e.image.length===0?Ah:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=eo(e,!1,!1),i=Math.log2(e)-mv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mv(),this._integrationMaterial=yv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mf);for(let a=0;a<=i;a++){const o=to.lodToRoughness(a,i);if(a>i-vv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(pf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sv());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function Mv(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pf}u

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
	`)}function yv(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mf}},`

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
	`)}function Sv(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gv}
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
	`)}function bv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===Oa||f===Ba)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const x=new nu(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===Oa||f===Ba,x=f===Hi||f===hs;if(g||x){let m=t.get(h);const p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new to(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const M=h.image;return g&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new to(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Oa?h.mapping=Hi:f===Ba&&(h.mapping=hs),h}function l(h){let f=0;const g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function wv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&_i("WebGLRenderer: "+i+" extension not supported."),s}}}function Ev(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){const x=g.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function d(g){const x=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const M=x!==null?x.count:m.count-1,b=m.count>=65535?ef:jd,_=new b(Math.ceil(M/3)*6,1),A=_.array;if(x!==null){const v=x.array;p=x.version;for(let y=0,C=0;y<M;y+=3){const w=v[y+0],R=v[y+1],L=v[y+2];A[C++]=w,A[C++]=R,A[C++]=R,A[C++]=L,A[C++]=L,A[C++]=w}}else{p=m.version;for(let v=0,y=0;v<M;v+=3){const C=v+0,w=v+1,R=v+2;A[y++]=C,A[y++]=w,A[y++]=w,A[y++]=R,A[y++]=R,A[y++]=C}}_.version=p;const S=r.get(g);S&&e.remove(S),r.set(g,_)}function h(g){const x=r.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Av(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Tv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rv(n,e,t){const i=new WeakMap,s=new lt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let C=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const S=new Float32Array(_*A*4*d),v=new Zd(S,_,A,d);v.type=Rn,v.needsUpdate=!0;const y=b*4;for(let w=0;w<d;w++){const R=m[w],L=p[w],D=M[w],I=_*A*4*w;for(let F=0;F<R.count;F++){const z=F*y;f===!0&&(s.fromBufferAttribute(R,F),S[I+z+0]=s.x,S[I+z+1]=s.y,S[I+z+2]=s.z,S[I+z+3]=0),g===!0&&(s.fromBufferAttribute(L,F),S[I+z+4]=s.x,S[I+z+5]=s.y,S[I+z+6]=s.z,S[I+z+7]=0),x===!0&&(s.fromBufferAttribute(D,F),S[I+z+8]=s.x,S[I+z+9]=s.y,S[I+z+10]=s.z,S[I+z+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:v,size:new ke(_,A)},i.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Cv(n,e,t,i,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Pv={[Dd]:"LINEAR_TONE_MAPPING",[Id]:"REINHARD_TONE_MAPPING",[Nd]:"CINEON_TONE_MAPPING",[Ud]:"ACES_FILMIC_TONE_MAPPING",[Fd]:"AGX_TONE_MAPPING",[Od]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function Lv(n,e,t,i,s,r){const a=new Vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Rt;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));const d=new f0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ut(u,d),f=new kr(-1,1,1,-1,0,1);let g=null,x=null,m=!1,p,M=null,b=[],_=!1,A=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let y=0;y<b.length;y++){const C=b[y];C.setSize&&C.setSize(S,v)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;const v=a.width,y=a.height;b.length>0&&o===null&&(o=new Vn(v,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(v,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&b.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ws(v,y),r===!0&&(c.format=fi,c.type=Vs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<b.length;w++){const R=b[w];R.setSize&&R.setSize(v,y),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,v){if(m||S.toneMapping===ti&&b.length===0)return!1;if(M=v,v!==null){const y=v.width,C=v.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return _===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=p,m=!0;const v=performance.now(),y=(v-A)/1e3;A=v;let C=a,w=o;for(let R=0;R<b.length;R++){const L=b[R];L.enabled!==!1&&(L.render(S,w,C,y),L.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,d.defines={},Je.getTransfer(g)===ot&&(d.defines.SRGB_TRANSFER="");const R=Pv[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(M),S.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const gf=new cn,vf=new Ws(1,1),xf=new sf(1),_f=new Zd,Mf=new km,yf=new nf,Th=[],Rh=[],Ch=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function er(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mo(n,e){let t=Rh[e];t===void 0&&(t=new Int32Array(e),Rh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Dv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Fv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Lh.set(i),n.uniformMatrix2fv(this.addr,!1,Lh),Bt(t,i)}}function Ov(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Ph.set(i),n.uniformMatrix3fv(this.addr,!1,Ph),Bt(t,i)}}function Bv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Ch.set(i),n.uniformMatrix4fv(this.addr,!1,Ch),Bt(t,i)}}function kv(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function $v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function Gv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function go(n){return n.version===0&&(n.compareFunction=Yd,n.needsUpdate=!0),n}function Yv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=go(vf):r=gf,t.setTexture2D(e||r,s)}function qv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mf,s)}function Zv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=go(xf):r=yf,t.setTextureCube(e||r,s)}function Kv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_f,s)}function Qv(n){switch(n){case 5126:return Dv;case 35664:return Iv;case 35665:return Nv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return kv;case 35667:case 35671:return zv;case 35668:case 35672:return Hv;case 35669:case 35673:return $v;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Kv}}function Jv(n,e){n.uniform1fv(this.addr,e)}function jv(n,e){const t=er(e,this.size,2);n.uniform2fv(this.addr,t)}function ex(n,e){const t=er(e,this.size,3);n.uniform3fv(this.addr,t)}function tx(n,e){const t=er(e,this.size,4);n.uniform4fv(this.addr,t)}function nx(n,e){const t=er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ix(n,e){const t=er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sx(n,e){const t=er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rx(n,e){n.uniform1iv(this.addr,e)}function ax(n,e){n.uniform2iv(this.addr,e)}function ox(n,e){n.uniform3iv(this.addr,e)}function lx(n,e){n.uniform4iv(this.addr,e)}function cx(n,e){n.uniform1uiv(this.addr,e)}function ux(n,e){n.uniform2uiv(this.addr,e)}function hx(n,e){n.uniform3uiv(this.addr,e)}function dx(n,e){n.uniform4uiv(this.addr,e)}function fx(n,e,t){const i=this.cache,s=e.length,r=mo(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=go(vf):a=gf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function px(n,e,t){const i=this.cache,s=e.length,r=mo(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mf,r[a])}function mx(n,e,t){const i=this.cache,s=e.length,r=mo(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=go(xf):a=yf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gx(n,e,t){const i=this.cache,s=e.length,r=mo(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_f,r[a])}function vx(n){switch(n){case 5126:return Jv;case 35664:return jv;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return ux;case 36295:return hx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}class xx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qv(t.type)}}class _x{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vx(t.type)}}class Mx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function Dh(n,e){n.seq.push(e),n.map[e.id]=e}function yx(n,e,t){const i=n.name,s=i.length;for(ol.lastIndex=0;;){const r=ol.exec(i),a=ol.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dh(t,c===void 0?new xx(o,n,e):new _x(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Mx(o),Dh(t,d)),t=d}}}class Ga{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yx(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Ih(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Sx=37297;let bx=0;function wx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Nh=new He;function Ex(n){Je._getMatrix(Nh,Je.workingColorSpace,n);const e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(n)){case Za:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Uh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wx(n.getShaderSource(e),o)}else return r}function Ax(n,e){const t=Ex(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Tx={[Dd]:"Linear",[Id]:"Reinhard",[Nd]:"Cineon",[Ud]:"ACESFilmic",[Fd]:"AgX",[Od]:"Neutral",[kc]:"Custom"};function Rx(n,e){const t=Tx[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ca=new O;function Cx(){Je.getLuminanceCoefficients(Ca);const n=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Lx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function br(n){return n!==""}function Fh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Oh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(n){return n.replace(Ix,Nx)}function Nx(n,e){const t=Ve[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hc(t)}const Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(n){return n.replace(Ux,Fx)}function Fx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Ox={[Ar]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Bx(n){return Ox[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kx={[hs]:"ENVMAP_MODE_REFRACTION"};function zx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":kx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Hx={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[mm]:"ENVMAP_BLENDING_MIX",[gm]:"ENVMAP_BLENDING_ADD"};function $x(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[n.combine]||"ENVMAP_BLENDING_NONE"}function Gx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Bx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zx(t),d=$x(t),h=Px(t),f=Lx(r),g=s.createProgram();let x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(br).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(br).join(`
`),m.length>0&&(m+=`
`)):(x=[kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Ve.tonemapping_pars_fragment:"",t.toneMapping!==ti?Rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Ax("linearToOutputTexel",t.outputColorSpace),Cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),a=hc(a),a=Fh(a,t),a=Oh(a,t),o=hc(o),o=Fh(o,t),o=Oh(o,t),a=Bh(a),o=Bh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=p+x+a,b=p+m+o,_=Ih(s,s.VERTEX_SHADER,M),A=Ih(s,s.FRAGMENT_SHADER,b);s.attachShader(g,_),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(w){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(A)||"",I=R.trim(),F=L.trim(),z=D.trim();let k=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,A);else{const V=Uh(s,_,"vertex"),J=Uh(s,A,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+V+`
`+J)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(F===""||z==="")&&(X=!1);X&&(w.diagnostics={runnable:k,programLog:I,vertexShader:{log:F,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(_),s.deleteShader(A),v=new Ga(s,g),y=Dx(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,Sx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=A,this}let Vx=0;class Wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Xx(e),t.set(e,i)),i}}class Xx{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}}function Yx(n){return n===ds||n===Wa||n===Xa}function qx(n,e,t,i,s,r){const a=new Kd,o=new Wx,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,y,C,w,R,L){const D=w.fog,I=R.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||F,z),X=h[v.type];let V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&Ne("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,fe=J!==void 0?J.length:0;let Me=0;I.morphAttributes.position!==void 0&&(Me=1),I.morphAttributes.normal!==void 0&&(Me=2),I.morphAttributes.color!==void 0&&(Me=3);let We,K,ve,Se;if(X){const me=Jn[X];We=me.vertexShader,K=me.fragmentShader}else{We=v.vertexShader,K=v.fragmentShader;const me=o.getVertexShaderStage(v),Xe=o.getFragmentShaderStage(v);o.update(v,me,Xe),ve=me.id,Se=Xe.id}const Pe=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),ze=R.isInstancedMesh===!0,Ct=R.isBatchedMesh===!0,Le=!!v.map,at=!!v.matcap,vt=!!k,Ze=vt&&k.isPMREMTexture===!0,$t=!!v.aoMap,St=!!v.lightMap,Mn=!!v.bumpMap&&v.wireframe===!1,xt=!!v.normalMap,Dn=!!v.displacementMap,Gt=!!v.emissiveMap,hn=!!v.metalnessMap,yn=!!v.roughnessMap,Sn=v.anisotropy>0,B=v.clearcoat>0,bn=v.diffuseRoughness>0,_t=v.dispersion>0,Mt=v.retroreflectivity>0,le=v.iridescence>0,Ut=v.sheen>0,De=v.transmission>0,Be=Sn&&!!v.anisotropyMap,P=B&&!!v.clearcoatMap,E=B&&!!v.clearcoatNormalMap,H=B&&!!v.clearcoatRoughnessMap,j=bn&&!!v.diffuseRoughnessMap,Q=le&&!!v.iridescenceMap,re=le&&!!v.iridescenceThicknessMap,ce=Ut&&!!v.sheenColorMap,q=Ut&&!!v.sheenRoughnessMap,Z=!!v.specularMap,oe=!!v.specularColorMap,ye=!!v.specularIntensityMap,N=De&&!!v.transmissionMap,Y=De&&!!v.thicknessMap,ee=!!v.gradientMap,ie=!!v.alphaMap,de=v.alphaTest>0,pe=!!v.alphaHash,Ie=!!v.extensions;let te=ti;v.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(te=n.toneMapping);const Ge=Ze?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ae={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:We,fragmentShader:K,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:Se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Ct,batchingColor:Ct&&R._colorsTexture!==null,instancing:ze,instancingColor:ze&&R.instanceColor!==null,instancingMorph:ze&&R.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Le,matcap:at,envMap:vt,envMapMode:vt&&k.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ge.length-1:null,envMapSize:Ze?Ge[0].width:null,aoMap:$t,lightMap:St,bumpMap:Mn,normalMap:xt,displacementMap:Dn,emissiveMap:Gt,normalMapObjectSpace:xt&&v.normalMapType===_m,normalMapTangentSpace:xt&&v.normalMapType===Ya,packedNormalMap:xt&&v.normalMapType===Ya&&Yx(v.normalMap.format),metalnessMap:hn,roughnessMap:yn,anisotropy:Sn,anisotropyMap:Be,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:bn,diffuseRoughnessMap:j,dispersion:_t,retroreflection:Mt,iridescence:le,iridescenceMap:Q,iridescenceThicknessMap:re,sheen:Ut,sheenColorMap:ce,sheenRoughnessMap:q,specularMap:Z,specularColorMap:oe,specularIntensityMap:ye,transmission:De,transmissionMap:N,thicknessMap:Y,gradientMap:ee,opaque:v.transparent===!1&&v.blending===Tr&&v.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:pe,combine:v.combine,mapUv:Le&&f(v.map.channel),aoMapUv:$t&&f(v.aoMap.channel),lightMapUv:St&&f(v.lightMap.channel),bumpMapUv:Mn&&f(v.bumpMap.channel),normalMapUv:xt&&f(v.normalMap.channel),displacementMapUv:Dn&&f(v.displacementMap.channel),emissiveMapUv:Gt&&f(v.emissiveMap.channel),metalnessMapUv:hn&&f(v.metalnessMap.channel),roughnessMapUv:yn&&f(v.roughnessMap.channel),anisotropyMapUv:Be&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:oe&&f(v.specularColorMap.channel),specularIntensityMapUv:ye&&f(v.specularIntensityMap.channel),transmissionMapUv:N&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:ie&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(xt||Sn),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Le||ie),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&xt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:Le&&v.map.isVideoTexture===!0&&Je.getTransfer(v.map.colorSpace)===ot,decodeVideoTextureEmissive:Gt&&v.emissiveMap.isVideoTexture===!0&&Je.getTransfer(v.emissiveMap.colorSpace)===ot,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nt,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ie&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&v.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function x(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(y,v),p(y,v)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function p(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){const y=h[v.type];let C;if(y){const w=Jn[y];C=u0.clone(w.uniforms)}else C=v.uniforms;return C}function b(v,y){let C=u.get(y);return C!==void 0?++C.usedTimes:(C=new Gx(n,y,v,s),c.push(C),u.set(y,C)),C}function _(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:b,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:S}}function Zx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Kx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,x,m,p){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=a(h),M.groupOrder=x,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function l(h,f,g,x,m,p,M){M.reversedDepth===!0&&(m=-m);const b=o(h,f,g,x,m,p);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(h,f,g,x,m,p){const M=o(h,f,g,x,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||Kx),i.length>1&&i.sort(f||zh),s.length>1&&s.sort(f||zh)}function d(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Qx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Hh,n.set(i,[a])):s>=r.length?(a=new Hh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Jx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Fe};break;case"SpotLight":t={position:new O,direction:new O,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function jx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let e_=0;function t_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function n_(n){const e=new Jx,t=jx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new rt,a=new rt;function o(c){let u=0,d=0,h=0,f=0,g=0,x=0,m=0,p=0,M=0,b=0,_=0,A=0,S=0,v=0,y=0,C=0;c.sort(t_);for(let R=0,L=c.length;R<L;R++){const D=c[R],I=D.color,F=D.intensity,z=D.distance;let k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ds?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=I.r*F,d+=I.g*F,h+=I.b*F;else if(D.isSunLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,J=t.get(D);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=k;const fe=V.getViewportCount();for(let Me=0;Me<fe;Me++)i.sunShadowMatrix[x+Me]=V.getMatrix(Me),i.sunShadowCascade[x+Me]=V._cascadeData[Me];x+=fe,g++}i.sun[f]=X,f++}else if(D.isDirectionalLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,J=t.get(D);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=D.shadow.matrix,A++}i.directional[m]=X,m++}else if(D.isSpotLight){const X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(I).multiplyScalar(F),X.distance=z,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[M]=X;const V=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,V.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[M]=V.matrix,D.castShadow){const J=t.get(D);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=k,v++}M++}else if(D.isRectAreaLight){const X=e.get(D);X.color.copy(I).multiplyScalar(F),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=X,b++}else if(D.isPointLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const V=D.shadow,J=t.get(D);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=X,p++}else if(D.isHemisphereLight){const X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(F),X.groundColor.copy(D.groundColor).multiplyScalar(F),i.hemi[_]=X,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const w=i.hash;(w.sunLength!==f||w.directionalLength!==m||w.pointLength!==p||w.spotLength!==M||w.rectAreaLength!==b||w.hemiLength!==_||w.numSunShadows!==g||w.numDirectionalShadows!==A||w.numPointShadows!==S||w.numSpotShadows!==v||w.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-C,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=C,w.sunLength=f,w.directionalLength=m,w.pointLength=p,w.spotLength=M,w.rectAreaLength=b,w.hemiLength=_,w.numSunShadows=g,w.numDirectionalShadows=A,w.numPointShadows=S,w.numSpotShadows=v,w.numSpotMaps=y,i.version=e_++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,m=0;const p=u.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){const _=c[M];if(_.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(p),d++}else if(_.isDirectionalLight){const A=i.directional[h];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),h++}else if(_.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(_.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const A=i.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function $h(n){const e=new n_(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function i_(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new $h(n),e.set(s,[o])):r>=a.length?(o=new $h(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,a_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],o_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Gh=new rt,pr=new O,ll=new O;function l_(n,e,t){let i=new Br;const s=new ke,r=new ke,a=new lt,o=new of,l=new p0,c={},u=t.maxTextureSize,d={[us]:tn,[tn]:us,[Nt]:Nt},h=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ut(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let p=this.type;this.render=function(S,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===jp&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);const C=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(zs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=p!==this.type;D&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=S.length;I<F;I++){const z=S[I],k=z.shadow;if(k===void 0){Ne("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));const V=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Sr){if(z.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Vn(s.x,s.y,{format:ds,type:Wn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Ws(s.x,s.y,Rn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Si,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=wt,k.map.depthTexture.magFilter=wt}else z.isPointLight?(k.map=new nu(s.x),k.map.depthTexture=new sf(s.x,ii)):(k.map=new Vn(s.x,s.y),k.map.depthTexture=new Ws(s.x,s.y,ii)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Si,this.type===Ar?(k.map.depthTexture.compareFunction=V?Xd:Wd,k.map.depthTexture.minFilter=Xt,k.map.depthTexture.magFilter=Xt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=wt,k.map.depthTexture.magFilter=wt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,y);const fe=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let Me=0;Me<J;Me++){const We=k.getCamera(Me);if(z.isPointLight){const K=k.camera,ve=k.matrix,Se=z.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),pr.setFromMatrixPosition(z.matrixWorld),K.position.copy(pr),ll.copy(K.position),ll.add(a_[Me]),K.up.copy(o_[Me]),K.lookAt(ll),K.updateMatrixWorld(),ve.makeTranslation(-pr.x,-pr.y,-pr.z),Gh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Gh,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(k.map),n.clear());const K=k.getViewport(Me);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(a)}i=k.getFrustum(Me),_(v,y,We,z,fe,this.type)}k.isPointLightShadow!==!0&&this.type===Sr&&M(k,y),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(C,w,R)};function M(S,v){const y=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Vn(s.x,s.y,{format:ds,type:Wn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,y,h,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,y,f,x,null)}function b(S,v,y,C){let w=null;const R=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)w=R;else if(w=y.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const L=w.uuid,D=v.uuid;let I=c[L];I===void 0&&(I={},c[L]=I);let F=I[D];F===void 0&&(F=w.clone(),I[D]=F,v.addEventListener("dispose",A)),w=F}if(w.visible=v.visible,w.wireframe=v.wireframe,C===Sr?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:d[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const L=n.properties.get(w);L.light=y}return w}function _(S,v,y,C,w,R){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Sr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);const I=e.update(S),F=S.material;if(Array.isArray(F)){const z=I.groups;for(let k=0,X=z.length;k<X;k++){const V=z[k],J=F[V.materialIndex];if(J&&J.visible){const fe=b(S,J,C,R);S.onBeforeShadow(n,S,v,y,I,fe,V),n.renderBufferDirect(y,null,I,fe,S,V),S.onAfterShadow(n,S,v,y,I,fe,V)}}}else if(F.visible){const z=b(S,F,C,R);S.onBeforeShadow(n,S,v,y,I,z,null),n.renderBufferDirect(y,null,I,z,S,null),S.onAfterShadow(n,S,v,y,I,z,null)}}const D=S.children;for(let I=0,F=D.length;I<F;I++)_(D[I],v,y,C,w,R)}function A(S){S.target.removeEventListener("dispose",A);for(const y in c){const C=c[y],w=S.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function c_(n,e){function t(){let N=!1;const Y=new lt;let ee=null;const ie=new lt(0,0,0,0);return{setMask:function(de){ee!==de&&!N&&(n.colorMask(de,de,de,de),ee=de)},setLocked:function(de){N=de},setClear:function(de,pe,Ie,te,Ge){Ge===!0&&(de*=te,pe*=te,Ie*=te),Y.set(de,pe,Ie,te),ie.equals(Y)===!1&&(n.clearColor(de,pe,Ie,te),ie.copy(Y))},reset:function(){N=!1,ee=null,ie.set(-1,0,0,0)}}}function i(){let N=!1,Y=!1,ee=null,ie=null,de=null;return{setReversed:function(pe){if(Y!==pe){const Ie=e.get("EXT_clip_control");pe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Y=pe;const te=de;de=null,this.setClear(te)}},getReversed:function(){return Y},setTest:function(pe){pe?xe(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(pe){ee!==pe&&!N&&(n.depthMask(pe),ee=pe)},setFunc:function(pe){if(Y&&(pe=Pm[pe]),ie!==pe){switch(pe){case wl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case Al:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=pe}},setLocked:function(pe){N=pe},setClear:function(pe){de!==pe&&(de=pe,Y&&(pe=1-pe),n.clearDepth(pe))},reset:function(){N=!1,ee=null,ie=null,de=null,Y=!1}}}function s(){let N=!1,Y=null,ee=null,ie=null,de=null,pe=null,Ie=null,te=null,Ge=null;return{setTest:function(Ae){N||(Ae?xe(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Ae){Y!==Ae&&!N&&(n.stencilMask(Ae),Y=Ae)},setFunc:function(Ae,me,Xe){(ee!==Ae||ie!==me||de!==Xe)&&(n.stencilFunc(Ae,me,Xe),ee=Ae,ie=me,de=Xe)},setOp:function(Ae,me,Xe){(pe!==Ae||Ie!==me||te!==Xe)&&(n.stencilOp(Ae,me,Xe),pe=Ae,Ie=me,te=Xe)},setLocked:function(Ae){N=Ae},setClear:function(Ae){Ge!==Ae&&(n.clearStencil(Ae),Ge=Ae)},reset:function(){N=!1,Y=null,ee=null,ie=null,de=null,pe=null,Ie=null,te=null,Ge=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],x=null,m=!1,p=null,M=null,b=null,_=null,A=null,S=null,v=null,y=new Fe(0,0,0),C=0,w=!1,R=null,L=null,D=null,I=null,F=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,X=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=X>=2);let J=null,fe={};const Me=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),K=new lt().fromArray(Me),ve=new lt().fromArray(We);function Se(N,Y,ee,ie){const de=new Uint8Array(4),pe=n.createTexture();n.bindTexture(N,pe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<ee;Ie++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(Y+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return pe}const Pe={};Pe[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),a.setFunc(Nr),xt(!1),Dn(Nu),xe(n.CULL_FACE),St(zs);function xe(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function ze(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Ct(N,Y){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Y&&h[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),h[n.DRAW_FRAMEBUFFER]=Y,h[n.READ_FRAMEBUFFER]=Y,!0):h[N]===Y?!1:(n.bindFramebuffer(N,Y),h[N]=Y,!0)}function Le(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function at(N,Y){let ee=g,ie=!1;if(N){ee=f.get(Y),ee===void 0&&(ee=[],f.set(Y,ee));const de=N.textures;if(ee.length!==de.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Ie=de.length;pe<Ie;pe++)ee[pe]=n.COLOR_ATTACHMENT0+pe;ee.length=de.length,ie=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,ie=!0);ie&&n.drawBuffers(ee)}function vt(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Ze={[Fs]:n.FUNC_ADD,[em]:n.FUNC_SUBTRACT,[tm]:n.FUNC_REVERSE_SUBTRACT};Ze[nm]=n.MIN,Ze[im]=n.MAX;const $t={[Sl]:n.ZERO,[bl]:n.ONE,[sm]:n.SRC_COLOR,[Pd]:n.SRC_ALPHA,[um]:n.SRC_ALPHA_SATURATE,[lm]:n.DST_COLOR,[am]:n.DST_ALPHA,[rm]:n.ONE_MINUS_SRC_COLOR,[Ld]:n.ONE_MINUS_SRC_ALPHA,[cm]:n.ONE_MINUS_DST_COLOR,[om]:n.ONE_MINUS_DST_ALPHA,[hm]:n.CONSTANT_COLOR,[dm]:n.ONE_MINUS_CONSTANT_COLOR,[fm]:n.CONSTANT_ALPHA,[pm]:n.ONE_MINUS_CONSTANT_ALPHA};function St(N,Y,ee,ie,de,pe,Ie,te,Ge,Ae){if(N===zs){m===!0&&(ze(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),N!==Cd){if(N!==p||Ae!==w){if((M!==Fs||A!==Fs)&&(n.blendEquation(n.FUNC_ADD),M=Fs,A=Fs),Ae)switch(N){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uu:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",N);break}else switch(N){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",N);break}b=null,_=null,S=null,v=null,y.set(0,0,0),C=0,p=N,w=Ae}return}de=de||Y,pe=pe||ee,Ie=Ie||ie,(Y!==M||de!==A)&&(n.blendEquationSeparate(Ze[Y],Ze[de]),M=Y,A=de),(ee!==b||ie!==_||pe!==S||Ie!==v)&&(n.blendFuncSeparate($t[ee],$t[ie],$t[pe],$t[Ie]),b=ee,_=ie,S=pe,v=Ie),(te.equals(y)===!1||Ge!==C)&&(n.blendColor(te.r,te.g,te.b,Ge),y.copy(te),C=Ge),p=N,w=!1}function Mn(N,Y){N.side===Nt?ze(n.CULL_FACE):xe(n.CULL_FACE);let ee=N.side===tn;Y&&(ee=!ee),xt(ee),N.blending===Tr&&N.transparent===!1?St(zs):St(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const ie=N.stencilWrite;o.setTest(ie),ie&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),hn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function Dn(N){N!==Qp?(xe(n.CULL_FACE),N!==L&&(N===Nu?n.cullFace(n.BACK):N===Jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),L=N}function Gt(N){N!==D&&(k&&n.lineWidth(N),D=N)}function hn(N,Y,ee){N?(xe(n.POLYGON_OFFSET_FILL),(I!==Y||F!==ee)&&(I=Y,F=ee,a.getReversed()&&(Y=-Y,ee=-ee),n.polygonOffset(Y,ee))):ze(n.POLYGON_OFFSET_FILL)}function yn(N){N?xe(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function Sn(N){N===void 0&&(N=n.TEXTURE0+z-1),J!==N&&(n.activeTexture(N),J=N)}function B(N,Y,ee){ee===void 0&&(J===null?ee=n.TEXTURE0+z-1:ee=J);let ie=fe[ee];ie===void 0&&(ie={type:void 0,texture:void 0},fe[ee]=ie),(ie.type!==N||ie.texture!==Y)&&(J!==ee&&(n.activeTexture(ee),J=ee),n.bindTexture(N,Y||Pe[N]),ie.type=N,ie.texture=Y)}function bn(){const N=fe[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _t(){try{n.compressedTexImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function le(){try{n.texSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function Ut(){try{n.texSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){it("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){it("WebGLState:",N)}}function H(){try{n.texImage2D(...arguments)}catch(N){it("WebGLState:",N)}}function j(){try{n.texImage3D(...arguments)}catch(N){it("WebGLState:",N)}}function Q(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function re(N,Y){d[N]!==Y&&(n.pixelStorei(N,Y),d[N]=Y)}function ce(N){K.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function q(N){ve.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ve.copy(N))}function Z(N,Y){let ee=c.get(Y);ee===void 0&&(ee=new WeakMap,c.set(Y,ee));let ie=ee.get(N);ie===void 0&&(ie=n.getUniformBlockIndex(Y,N.name),n.uniformBlockBinding(Y,ie,ie),ee.set(N,ie))}function oe(N,Y,ee){const de=c.get(Y).get(N);l[de]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,de,ee),l[de]=ee)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,fe={},h={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,M=null,b=null,_=null,A=null,S=null,v=null,y=new Fe(0,0,0),C=0,w=!1,R=null,L=null,D=null,I=null,F=null,K.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:ze,bindFramebuffer:Ct,getBoundFramebuffer:Le,drawBuffers:at,useProgram:vt,setBlending:St,setMaterial:Mn,setFlipSided:xt,setCullFace:Dn,setLineWidth:Gt,setPolygonOffset:hn,setScissorTest:yn,activeTexture:Sn,bindTexture:B,unbindTexture:bn,compressedTexImage2D:_t,compressedTexImage3D:Mt,texImage2D:H,texImage3D:j,pixelStorei:re,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:oe,texStorage2D:P,texStorage3D:E,texSubImage2D:le,texSubImage3D:Ut,compressedTexSubImage2D:De,compressedTexSubImage3D:Be,scissor:ce,viewport:q,reset:ye}}function u_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,u=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return m?new OffscreenCanvas(P,E):Ka("canvas")}function M(P,E,H){let j=1;const Q=Be(P);if((Q.width>H||Q.height>H)&&(j=H/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const re=Math.floor(j*Q.width),ce=Math.floor(j*Q.height);h===void 0&&(h=p(re,ce));const q=E?p(re,ce):h;return q.width=re,q.height=ce,q.getContext("2d").drawImage(P,0,0,re,ce),Ne("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+re+"x"+ce+")."),q}else return"data"in P&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function b(P){return P.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,E,H,j,Q,re=!1){if(P!==null){if(n[P]!==void 0)return n[P];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ce;j&&(ce=e.get("EXT_texture_norm16"),ce||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=E;if(E===n.RED&&(H===n.FLOAT&&(q=n.R32F),H===n.HALF_FLOAT&&(q=n.R16F),H===n.UNSIGNED_BYTE&&(q=n.R8),H===n.UNSIGNED_SHORT&&ce&&(q=ce.R16_EXT),H===n.SHORT&&ce&&(q=ce.R16_SNORM_EXT)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.R8UI),H===n.UNSIGNED_SHORT&&(q=n.R16UI),H===n.UNSIGNED_INT&&(q=n.R32UI),H===n.BYTE&&(q=n.R8I),H===n.SHORT&&(q=n.R16I),H===n.INT&&(q=n.R32I)),E===n.RG&&(H===n.FLOAT&&(q=n.RG32F),H===n.HALF_FLOAT&&(q=n.RG16F),H===n.UNSIGNED_BYTE&&(q=n.RG8),H===n.UNSIGNED_SHORT&&ce&&(q=ce.RG16_EXT),H===n.SHORT&&ce&&(q=ce.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RG8UI),H===n.UNSIGNED_SHORT&&(q=n.RG16UI),H===n.UNSIGNED_INT&&(q=n.RG32UI),H===n.BYTE&&(q=n.RG8I),H===n.SHORT&&(q=n.RG16I),H===n.INT&&(q=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(q=n.RGB16UI),H===n.UNSIGNED_INT&&(q=n.RGB32UI),H===n.BYTE&&(q=n.RGB8I),H===n.SHORT&&(q=n.RGB16I),H===n.INT&&(q=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),H===n.UNSIGNED_INT&&(q=n.RGBA32UI),H===n.BYTE&&(q=n.RGBA8I),H===n.SHORT&&(q=n.RGBA16I),H===n.INT&&(q=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_SHORT&&ce&&(q=ce.RGB16_EXT),H===n.SHORT&&ce&&(q=ce.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),E===n.RGBA){const Z=re?Za:Je.getTransfer(Q);H===n.FLOAT&&(q=n.RGBA32F),H===n.HALF_FLOAT&&(q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(q=Z===ot?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ce&&(q=ce.RGBA16_EXT),H===n.SHORT&&ce&&(q=ce.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(P,E){let H;return P?E===null||E===ii||E===Vs?H=n.DEPTH24_STENCIL8:E===Rn?H=n.DEPTH32F_STENCIL8:E===Fr&&(H=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ii||E===Vs?H=n.DEPTH_COMPONENT24:E===Rn?H=n.DEPTH_COMPONENT32F:E===Fr&&(H=n.DEPTH_COMPONENT16),H}function y(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==wt&&P.minFilter!==Xt?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){const E=new WeakRef(P);i.get(P).__ref=E,g.add(E),x.register(P,E,E)}function w(P){const E=i.get(P).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function R(P){D(P.target)}function L(P){I(P.target)}function D(P){P.removeEventListener("dispose",R),w(P),z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function I(P){P.removeEventListener("dispose",L),w(P),X(P)}function F(){for(const P of g){const E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):D(E))}g.clear(),d.clear()}function z(P){const E=i.get(P);if(E.__webglInit===void 0)return;const H=P.source,j=f.get(H);if(j){const Q=j[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(P),Object.keys(j).length===0&&f.delete(H)}i.remove(P)}function k(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const H=P.source,j=f.get(H);delete j[E.__cacheKey],a.memory.textures--}function X(P){const E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=P.depthTexture;if(H&&H.renderTarget===P&&D(H),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let re=0;re<E.__webglFramebuffer[Q].length;re++)n.deleteFramebuffer(E.__webglFramebuffer[Q][re]);else n.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const j=P.textures;for(let Q=0,re=j.length;Q<re;Q++){const ce=i.get(j[Q]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(j[Q])}i.remove(P)}let V=0;function J(){V=0}function fe(){return V}function Me(P){V=P}function We(){const P=V;return P>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function K(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ve(P,E){const H=i.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const j=P.image;if(j===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{St(H,P,E);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function Se(P,E){const H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){St(H,P,E);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Pe(P,E){const H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){St(H,P,E);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function xe(P,E){const H=i.get(P);if(P.version>0&&H.__version!==P.version){Mn(H,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}const ze={[Ur]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[Ll]:n.MIRRORED_REPEAT},Ct={[wt]:n.NEAREST,[Po]:n.NEAREST_MIPMAP_NEAREST,[Bu]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[vm]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},Le={[ym]:n.NEVER,[Yd]:n.ALWAYS,[Sm]:n.LESS,[Wd]:n.LEQUAL,[bm]:n.EQUAL,[Xd]:n.GEQUAL,[wm]:n.GREATER,[Em]:n.NOTEQUAL};function at(P,E){let H=E.magFilter,j=E.minFilter;if(E.type===Rn&&E.format!==Si&&E.format!==fi&&e.has("OES_texture_float_linear")===!1&&((H!==wt||j!==wt&&j!==Po)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=wt,j=j!==wt&&j!==Xt&&E.mipmaps.length>0?Po:wt),n.texParameteri(P,n.TEXTURE_WRAP_S,ze[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ze[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ze[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ct[H]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ct[j]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===wt||E.minFilter!==Bu&&E.minFilter!==$i||E.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function vt(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R),C(E));const j=E.source;let Q=f.get(j);Q===void 0&&(Q={},f.set(j,Q));const re=K(E);if(re!==P.__cacheKey){Q[re]===void 0&&(Q[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[re].usedTimes++;const ce=Q[P.__cacheKey];ce!==void 0&&(Q[P.__cacheKey].usedTimes--,ce.usedTimes===0&&k(E)),P.__cacheKey=re,P.__webglTexture=Q[re].texture}return H}function Ze(P,E,H){return Math.floor(Math.floor(P/H)/E)}function $t(P,E,H,j){const re=P.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,j,E.data);else{re.sort((ye,N)=>ye.start-N.start);let ce=0;for(let ye=1;ye<re.length;ye++){const N=re[ce],Y=re[ye],ee=N.start+N.count,ie=Ze(Y.start,E.width,4),de=Ze(N.start,E.width,4);Y.start<=ee+1&&ie===de&&Ze(Y.start+Y.count-1,E.width,4)===ie?N.count=Math.max(N.count,Y.start+Y.count-N.start):(++ce,re[ce]=Y)}re.length=ce+1;const q=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ye=0,N=re.length;ye<N;ye++){const Y=re[ye],ee=Math.floor(Y.start/4),ie=Math.ceil(Y.count/4),de=ee%E.width,pe=Math.floor(ee/E.width),Ie=ie,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(n.TEXTURE_2D,0,de,pe,Ie,te,H,j,E.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function St(P,E,H){let j=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=n.TEXTURE_3D);const Q=vt(P,E),re=E.source;t.bindTexture(j,P.__webglTexture,n.TEXTURE0+H);const ce=i.get(re);if(re.version!==ce.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const te=Je.getPrimaries(Je.workingColorSpace),Ge=E.colorSpace===pi?null:Je.getPrimaries(E.colorSpace),Ae=E.colorSpace===pi||te===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=M(E.image,!1,s.maxTextureSize);Z=De(E,Z);const oe=r.convert(E.format,E.colorSpace),ye=r.convert(E.type);let N=S(E.internalFormat,oe,ye,E.normalized,E.colorSpace,E.isVideoTexture);at(j,E);let Y;const ee=E.mipmaps,ie=E.isVideoTexture!==!0,de=ce.__version===void 0||Q===!0,pe=re.dataReady,Ie=y(E,Z);if(E.isDepthTexture)N=v(E.format===fi,E.type),de&&(ie?t.texStorage2D(n.TEXTURE_2D,1,N,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,N,Z.width,Z.height,0,oe,ye,null));else if(E.isDataTexture)if(ee.length>0){ie&&de&&t.texStorage2D(n.TEXTURE_2D,Ie,N,ee[0].width,ee[0].height);for(let te=0,Ge=ee.length;te<Ge;te++)Y=ee[te],ie?pe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Y.width,Y.height,oe,ye,Y.data):t.texImage2D(n.TEXTURE_2D,te,N,Y.width,Y.height,0,oe,ye,Y.data);E.generateMipmaps=!1}else ie?(de&&t.texStorage2D(n.TEXTURE_2D,Ie,N,Z.width,Z.height),pe&&$t(E,Z,oe,ye)):t.texImage2D(n.TEXTURE_2D,0,N,Z.width,Z.height,0,oe,ye,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,N,ee[0].width,ee[0].height,Z.depth);for(let te=0,Ge=ee.length;te<Ge;te++)if(Y=ee[te],E.format!==$n)if(oe!==null)if(ie){if(pe)if(E.layerUpdates.size>0){const Ae=Sh(Y.width,Y.height,E.format,E.type);for(const me of E.layerUpdates){const Xe=Y.data.subarray(me*Ae/Y.data.BYTES_PER_ELEMENT,(me+1)*Ae/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,me,Y.width,Y.height,1,oe,Xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,Y.width,Y.height,Z.depth,oe,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,N,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,Y.width,Y.height,Z.depth,oe,ye,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,N,Y.width,Y.height,Z.depth,0,oe,ye,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(n.TEXTURE_2D,Ie,N,ee[0].width,ee[0].height);for(let te=0,Ge=ee.length;te<Ge;te++)Y=ee[te],E.format!==$n?oe!==null?ie?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,Y.width,Y.height,oe,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,te,N,Y.width,Y.height,0,Y.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?pe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,Y.width,Y.height,oe,ye,Y.data):t.texImage2D(n.TEXTURE_2D,te,N,Y.width,Y.height,0,oe,ye,Y.data)}else if(E.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,N,Z.width,Z.height,Z.depth),pe)if(E.layerUpdates.size>0){const te=Sh(Z.width,Z.height,E.format,E.type);for(const Ge of E.layerUpdates){const Ae=Z.data.subarray(Ge*te/Z.data.BYTES_PER_ELEMENT,(Ge+1)*te/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,Z.width,Z.height,1,oe,ye,Ae)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,oe,ye,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Z.width,Z.height,Z.depth,0,oe,ye,Z.data);else if(E.isData3DTexture)ie?(de&&t.texStorage3D(n.TEXTURE_3D,Ie,N,Z.width,Z.height,Z.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,oe,ye,Z.data)):t.texImage3D(n.TEXTURE_3D,0,N,Z.width,Z.height,Z.depth,0,oe,ye,Z.data);else if(E.isFramebufferTexture){if(de)if(ie)t.texStorage2D(n.TEXTURE_2D,Ie,N,Z.width,Z.height);else{let te=Z.width,Ge=Z.height;for(let Ae=0;Ae<Ie;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,N,te,Ge,0,oe,ye,null),te>>=1,Ge>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const te=n.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==te){te.appendChild(Z),d.add(E),te.onpaint=Xe=>{const Pt=Xe.changedElements;for(const In of d)Pt.includes(In.image)&&(In.needsUpdate=!0)},te.requestPaint();return}let Ge;try{Ge=te.getElementImageDefaultSize(Z)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;te.requestPaint();return}const Ae=Math.ceil(Ge.width),me=Math.ceil(Ge.height);if(Ae===0||me===0)return;(de||P.__width!==Ae||P.__height!==me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ae,me,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Ae,P.__height=me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Ae,height:me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ie&&de){const te=Be(ee[0]);t.texStorage2D(n.TEXTURE_2D,Ie,N,te.width,te.height)}for(let te=0,Ge=ee.length;te<Ge;te++)Y=ee[te],ie?pe&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,oe,ye,Y):t.texImage2D(n.TEXTURE_2D,te,N,oe,ye,Y);E.generateMipmaps=!1}else if(ie){if(de){const te=Be(Z);t.texStorage2D(n.TEXTURE_2D,Ie,N,te.width,te.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,ye,Z)}else t.texImage2D(n.TEXTURE_2D,0,N,oe,ye,Z);b(E)&&E.mipmapsAutoUpdate===!0&&_(j),ce.__version=re.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Mn(P,E,H){if(E.image.length!==6)return;const j=vt(P,E),Q=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);const re=i.get(Q);if(Q.version!==re.__version||j===!0){t.activeTexture(n.TEXTURE0+H);const ce=Je.getPrimaries(Je.workingColorSpace),q=E.colorSpace===pi?null:Je.getPrimaries(E.colorSpace),Z=E.colorSpace===pi||ce===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const oe=E.isCompressedTexture||E.image[0].isCompressedTexture,ye=E.image[0]&&E.image[0].isDataTexture,N=[];for(let me=0;me<6;me++)!oe&&!ye?N[me]=M(E.image[me],!0,s.maxCubemapSize):N[me]=ye?E.image[me].image:E.image[me],N[me]=De(E,N[me]);const Y=N[0],ee=r.convert(E.format,E.colorSpace),ie=r.convert(E.type);let de=S(E.internalFormat,ee,ie,E.normalized,E.colorSpace);const pe=E.isVideoTexture!==!0,Ie=re.__version===void 0||j===!0,te=Q.dataReady;let Ge=y(E,Y);at(n.TEXTURE_CUBE_MAP,E);let Ae;if(E.isDepthTexture){if(de=v(E.format===fi,E.type),Ie)if(pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,Y.width,Y.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,Y.width,Y.height,0,ee,ie,null)}else if(oe){pe&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,de,Y.width,Y.height);for(let me=0;me<6;me++){Ae=N[me].mipmaps;for(let Xe=0;Xe<Ae.length;Xe++){const Pt=Ae[Xe];E.format!==$n?ee!==null?pe?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,Pt.width,Pt.height,ee,Pt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,de,Pt.width,Pt.height,0,Pt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,0,0,Pt.width,Pt.height,ee,ie,Pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe,de,Pt.width,Pt.height,0,ee,ie,Pt.data)}}}else{if(Ae=E.mipmaps,pe&&Ie){Ae.length>0&&Ge++;const me=Be(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,de,me.width,me.height)}for(let me=0;me<6;me++)if(ye){pe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,N[me].width,N[me].height,ee,ie,N[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,N[me].width,N[me].height,0,ee,ie,N[me].data);for(let Xe=0;Xe<Ae.length;Xe++){const In=Ae[Xe].image[me].image;pe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,In.width,In.height,ee,ie,In.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,de,In.width,In.height,0,ee,ie,In.data)}}else{pe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ee,ie,N[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,ee,ie,N[me]);for(let Xe=0;Xe<Ae.length;Xe++){const Pt=Ae[Xe];pe?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,0,0,ee,ie,Pt.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Xe+1,de,ee,ie,Pt.image[me])}}}b(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),re.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,H,j,Q,re){const ce=r.convert(H.format,H.colorSpace),q=r.convert(H.type),Z=S(H.internalFormat,ce,q,H.normalized,H.colorSpace),oe=i.get(E),ye=i.get(H);if(ye.__renderTarget=E,!oe.__hasExternalTextures){const N=Math.max(1,E.width>>re),Y=Math.max(1,E.height>>re);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,re,Z,N,Y,E.depth,0,ce,q,null):t.texImage2D(Q,re,Z,N,Y,0,ce,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),le(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,Q,ye.__webglTexture,0,Mt(E)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,Q,ye.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dn(P,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const j=E.depthTexture,Q=j&&j.isDepthTexture?j.type:null,re=v(E.stencilBuffer,Q),ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(E),re,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(E),re,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,re,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,P)}else{const j=E.textures;for(let Q=0;Q<j.length;Q++){const re=j[Q],ce=r.convert(re.format,re.colorSpace),q=r.convert(re.type),Z=S(re.internalFormat,ce,q,re.normalized,re.colorSpace);le(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(E),Z,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(E),Z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Z,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(P,E,H){const j=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(E.depthTexture);Q.__renderTarget=E;const re=j?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||re.width!==E.width||re.height!==E.height)&&(re.width=E.width,re.height=E.height,E.depthTexture.needsUpdate=!0),j?xe(E.depthTexture,0):ve(E.depthTexture,0);const ce=Q.__webglTexture,q=Mt(E),Z=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,oe=E.depthTexture.format===fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Si)le(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Z,ce,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Z,ce,0);else if(E.depthTexture.format===fi)le(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,Z,ce,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,oe,Z,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(P){const E=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=j}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let j=0;j<6;j++)Gt(E.__webglFramebuffer[j],P,j);else P.texture.mipmaps.length>0?Gt(E.__webglFramebuffer[0],P,0):Gt(E.__webglFramebuffer,P,0);else if(H){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=n.createRenderbuffer(),Dn(E.__webglDepthbuffer[j],P,!1);else{const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,re)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Dn(E.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yn(P,E,H){const j=i.get(P);E!==void 0&&xt(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&hn(P)}function Sn(P){const E=P.texture,H=i.get(P),j=i.get(E);P.addEventListener("dispose",L),C(P);const Q=P.textures,re=P.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=E.version,a.memory.textures++),re){H.__webglFramebuffer=[];for(let q=0;q<6;q++)if(E.mipmaps.length>0){H.__webglFramebuffer[q]=[];for(let Z=0;Z<E.mipmaps.length;Z++)H.__webglFramebuffer[q][Z]=n.createFramebuffer()}else H.__webglFramebuffer[q]=n.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let q=0;q<E.mipmaps.length;q++)H.__webglFramebuffer[q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ce)for(let q=0,Z=Q.length;q<Z;q++){const oe=i.get(Q[q]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&le(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let q=0;q<Q.length;q++){const Z=Q[q];H.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[q]);const oe=r.convert(Z.format,Z.colorSpace),ye=r.convert(Z.type),N=S(Z.internalFormat,oe,ye,Z.normalized,Z.colorSpace,P.isXRRenderTarget===!0),Y=Mt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,H.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Dn(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),at(n.TEXTURE_CUBE_MAP,E);for(let q=0;q<6;q++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)xt(H.__webglFramebuffer[q][Z],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Z);else xt(H.__webglFramebuffer[q],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);b(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let q=0,Z=Q.length;q<Z;q++){const oe=Q[q],ye=i.get(oe);let N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,ye.__webglTexture),at(N,oe),xt(H.__webglFramebuffer,P,oe,n.COLOR_ATTACHMENT0+q,N,0),b(oe)&&_(N)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,j.__webglTexture),at(q,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)xt(H.__webglFramebuffer[Z],P,E,n.COLOR_ATTACHMENT0,q,Z);else xt(H.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,q,0);b(E)?_(q):E.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&hn(P)}function B(P){const E=P.textures;for(let H=0,j=E.length;H<j;H++){const Q=E[H];if(b(Q)&&Q.mipmapsAutoUpdate===!0){const re=A(P),ce=i.get(Q).__webglTexture;t.bindTexture(re,ce),_(re),t.unbindTexture()}}}const bn=[];function _t(P){if(P.samples>0){if(le(P)===!1){const E=P.textures,H=P.width,j=P.height;let Q=n.COLOR_BUFFER_BIT;const re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(P),q=E.length>1;if(q)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const ye=i.get(E[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,Q,n.NEAREST),l===!0&&(bn.length=0,bn.push(n.COLOR_ATTACHMENT0+oe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bn.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const ye=i.get(E[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Mt(P){return Math.min(s.maxSamples,P.samples)}function le(P){const E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ut(P){const E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function De(P,E){const H=P.colorSpace,j=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==qa&&H!==pi&&(Je.getTransfer(H)===ot?(j!==$n||Q!==vn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",H)),E}function Be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=J,this.getTextureUnits=fe,this.setTextureUnits=Me,this.setTexture2D=ve,this.setTexture2DArray=Se,this.setTexture3D=Pe,this.setTextureCube=xe,this.rebindTextures=yn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=le,this.dispose=F}function h_(n,e){function t(i,s=pi){let r;const a=Je.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$d)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kd)return n.BYTE;if(i===zd)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===zc)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===Gd)return n.ALPHA;if(i===Vd)return n.RGB;if(i===$n)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===fi)return n.DEPTH_STENCIL;if(i===Gc)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===ds)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===ka||i===za||i===Ha||i===$a)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Il||i===Nl||i===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Wa||i===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fl||i===Ol)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===kl)return r.COMPRESSED_R11_EAC;if(i===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wa)return r.COMPRESSED_RG11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$l||i===Gl||i===Vl||i===Wl||i===Xl||i===Yl||i===ql||i===Zl||i===Kl||i===Ql||i===Jl||i===jl||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$l)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ql)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ql)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ec)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nc||i===ic||i===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nc)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rc||i===ac||i===Xa||i===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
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

}`;class p_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new rf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yt({vertexShader:d_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Xs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m_ extends ms{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new p_,p={},M=t.getContextAttributes();let b=null,_=null;const A=[],S=[],v=new ke;let y=null,C=null;const w=new An;w.viewport=new lt;const R=new An;R.viewport=new lt;const L=[w,R],D=new _0;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ve=A[K];return ve===void 0&&(ve=new Ho,A[K]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(K){let ve=A[K];return ve===void 0&&(ve=new Ho,A[K]=ve),ve.getGripSpace()},this.getHand=function(K){let ve=A[K];return ve===void 0&&(ve=new Ho,A[K]=ve),ve.getHandSpace()};function z(K){const ve=S.indexOf(K.inputSource);if(ve===-1)return;const Se=A[ve];Se!==void 0&&(Se.update(K.inputSource,K.frame,c||a),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let K=0;K<A.length;K++){const ve=S[K];ve!==null&&(S[K]=null,A[K].disconnect(ve))}I=null,F=null,m.reset();for(const K in p)delete p[K];if(e.setRenderTarget(b),f=null,h=null,d=null,s=null,_=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Pe=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=M.stencil?fi:Si,Pe=M.stencil?Vs:ii);const ze={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Vn(h.textureWidth,h.textureHeight,{format:$n,type:vn,depthTexture:new Ws(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Vn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(K){for(let ve=0;ve<K.removed.length;ve++){const Se=K.removed[ve],Pe=S.indexOf(Se);Pe>=0&&(S[Pe]=null,A[Pe].disconnect(Se))}for(let ve=0;ve<K.added.length;ve++){const Se=K.added[ve];let Pe=S.indexOf(Se);if(Pe===-1){for(let ze=0;ze<A.length;ze++)if(ze>=S.length){S.push(Se),Pe=ze;break}else if(S[ze]===null){S[ze]=Se,Pe=ze;break}if(Pe===-1)break}const xe=A[Pe];xe&&xe.connect(Se)}}function V(K,ve){ve===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ve.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ve=K.near,Se=K.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),D.near=R.near=w.near=ve,D.far=R.far=w.far=Se,(I!==D.near||F!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,F=D.far),D.layers.mask=K.layers.mask|6,w.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;const Pe=K.parent,xe=D.cameras;V(D,Pe);for(let ze=0;ze<xe.length;ze++)V(xe[ze],Pe);D.projectionMatrix.copy(w.projectionMatrix),D.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),J(K,D,Pe)};function J(K,ve,Se){Se===null?K.matrix.copy(ve.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(ve.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ve.projectionMatrix),K.projectionMatrixInverse.copy(ve.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(K){return p[K]};let fe=null;function Me(K,ve){if(u=ve.getViewerPose(c||a),g=ve,u!==null){const Se=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Pe=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let Le=0;Le<Se.length;Le++){const at=Se[Le];let vt=null;if(f!==null)vt=f.getViewport(at);else{const $t=d.getViewSubImage(h,at);vt=$t.viewport,Le===0&&(e.setRenderTargetTextures(_,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(_))}let Ze=L[Le];Ze===void 0&&(Ze=new An,Ze.layers.enable(Le),Ze.viewport=new lt,L[Le]=Ze),Ze.matrix.fromArray(at.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(at.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(vt.x,vt.y,vt.width,vt.height),Le===0&&(D.matrix.copy(Ze.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(Ze)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const Le=d.getDepthInformation(Se[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Le=0;Le<Se.length;Le++){const at=Se[Le].camera;if(at){let vt=p[at];vt||(vt=new rf,p[at]=vt);const Ze=d.getCameraImage(at);vt.sourceTexture=Ze}}}}for(let Se=0;Se<A.length;Se++){const Pe=S[Se],xe=A[Se];Pe!==null&&xe!==void 0&&xe.update(Pe,ve,c||a)}fe&&fe(K,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),g=null}const We=new hf;We.setAnimationLoop(Me),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}}const g_=new rt,Sf=new He;Sf.set(-1,0,0,0,1,0,0,0,1);function v_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,af(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function x_(n,e,t,i){let s={},r={};function a(M,b){const _=b.program;i.uniformBlockBinding(M,_,s[M.id])}function o(M,b){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",m));const A=b.program;i.updateUBOMapping(M,A);const S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){const b=n.createBuffer(),_=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(M){const b=s[M.id],_=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,v=_.length;S<v;S++){const y=_[S];if(Array.isArray(y))for(let C=0,w=y.length;C<w;C++)u(y[C],S,C,A);else u(y,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,b,_,A){if(h(M,b,_,A)===!0){const S=M.__offset,v=M.value;if(Array.isArray(v)){let y=0;for(let C=0;C<v.length;C++){const w=v[C],R=x(w,!0);d(w,M.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}function d(M,b,_){typeof M=="number"||typeof M=="boolean"?b[_]=M:M.isMatrix3?(b[_]=M.elements[0],b[_+1]=M.elements[1],b[_+2]=M.elements[2],b[_+3]=0,b[_+4]=M.elements[3],b[_+5]=M.elements[4],b[_+6]=M.elements[5],b[_+7]=0,b[_+8]=M.elements[6],b[_+9]=M.elements[7],b[_+10]=M.elements[8],b[_+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-_),_):M.toArray(b,_)}function h(M,b,_,A){const S=M.value,v=b+"_"+_;if(Array.isArray(S)){A[v]===void 0&&(A[v]=[]);const y=A[v];let C=!1;for(let w=0;w<S.length;w++)f(S[w],y,w)===!0&&(C=!0);return C}return f(S,A,v)}function f(M,b,_){if(b[_]===void 0)return typeof M=="number"||typeof M=="boolean"?b[_]=M:ArrayBuffer.isView(M)?b[_]=M.slice():b[_]=M.clone(),!0;{const A=b[_];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return b[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function g(M){const b=M.uniforms;let _=0;const A=16;for(let v=0,y=b.length;v<y;v++){const C=Array.isArray(b[v])?b[v]:[b[v]];for(let w=0,R=C.length;w<R;w++){const L=C[w],D=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(b[v])||Array.isArray(L.value);let F=_;for(let k=0,X=D.length;k<X;k++){const V=D[k],J=x(V,I),fe=_%A,Me=fe%J.boundary,We=fe+Me;_+=Me,We!==0&&A-We<J.storage&&(_+=A-We),k===0&&(F=_),_+=J.storage}const z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((_-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}const S=_%A;return S>0&&(_+=A-S),M.__size=_,M.__cache={},this}function x(M,b){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){const b=M.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}const __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function M_(){return Zn===null&&(Zn=new Js(__,16,16,ds,Wn),Zn.name="DFG_LUT",Zn.minFilter=Xt,Zn.magFilter=Xt,Zn.wrapS=xi,Zn.wrapT=xi,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class y_{constructor(e={}){const{canvas:t=Rm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=f,m=new Set([Xc,Wc,Vc]),p=new Set([vn,ii,Fr,Vs,Hc,$c]),M=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,S=null;const v=[],y=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let R=!1,L=null,D=null,I=null,F=null;this._outputColorSpace=gn;let z=0,k=0,X=null,V=-1,J=null;const fe=new lt,Me=new lt;let We=null;const K=new Fe(0);let ve=0,Se=t.width,Pe=t.height,xe=1,ze=null,Ct=null;const Le=new lt(0,0,Se,Pe),at=new lt(0,0,Se,Pe);let vt=!1;const Ze=new Br,$t=new Kc;let St=!1,Mn=!1;const xt=new rt,Dn=new O,Gt=new lt,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yn=!1;function Sn(){return X===null?xe:1}let B=i;function bn(T,U){return t.getContext(T,U)}let _t,Mt,le,Ut,De,Be,P,E,H,j,Q,re,ce,q,Z,oe,ye,N,Y,ee,ie,de,pe;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oc}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){const U="webgl2";if(B=bn(U,T),B===null)throw bn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(T){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",me,!1),it("WebGLRenderer: "+T.message),T}function Ie(){_t=new wv(B),_t.init(),ie=new h_(B,_t),Mt=new fv(B,_t,e,ie),le=new c_(B,_t),Mt.reversedDepthBuffer&&h&&le.buffers.depth.setReversed(!0),D=B.createFramebuffer(),I=B.createFramebuffer(),F=B.createFramebuffer(),Ut=new Tv(B),De=new Zx,Be=new u_(B,_t,le,De,Mt,ie,Ut),P=new bv(w),E=new E0(B),de=new hv(B,E),H=new Ev(B,E,Ut,de),j=new Cv(B,H,E,de,Ut),N=new Rv(B,Mt,Be),Z=new pv(De),Q=new qx(w,P,_t,Mt,de,Z),re=new v_(w,De),ce=new Qx,q=new i_(_t),ye=new uv(w,P,le,j,g,l),oe=new l_(w,j,Mt),pe=new x_(B,Ut,Mt,le),Y=new dv(B,_t,Ut),ee=new Av(B,_t,Ut),Ut.programs=Q.programs,w.capabilities=Mt,w.extensions=_t,w.properties=De,w.renderLists=ce,w.shadowMap=oe,w.state=le,w.info=Ut}x!==vn&&(C=new Lv(x,t.width,t.height,o,s,r));const te=new m_(w,B);this.xr=te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=_t.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=_t.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(Se,Pe,!1))},this.getSize=function(T){return T.set(Se,Pe)},this.setSize=function(T,U,W=!0){if(te.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=T,Pe=U,t.width=Math.floor(T*xe),t.height=Math.floor(U*xe),W===!0&&(t.style.width=T+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Se*xe,Pe*xe).floor()},this.setDrawingBufferSize=function(T,U,W){Se=T,Pe=U,xe=W,t.width=Math.floor(T*W),t.height=Math.floor(U*W),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===vn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(fe)},this.getViewport=function(T){return T.copy(Le)},this.setViewport=function(T,U,W,$){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,U,W,$),le.viewport(fe.copy(Le).multiplyScalar(Sn()).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,U,W,$){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,U,W,$),le.scissor(Me.copy(at).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(T){le.setScissorTest(vt=T)},this.setOpaqueSort=function(T){ze=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,W=!0){let $=0;if(T){let G=!1;if(X!==null){const ue=X.texture.format;G=m.has(ue)}if(G){const ue=X.texture.type,be=p.has(ue),he=ye.getClearColor(),_e=ye.getClearAlpha(),Re=he.r,Ue=he.g,Ke=he.b;be?(M[0]=Re,M[1]=Ue,M[2]=Ke,M[3]=_e,B.clearBufferuiv(B.COLOR,0,M)):(b[0]=Re,b[1]=Ue,b[2]=Ke,b[3]=_e,B.clearBufferiv(B.COLOR,0,b))}else $|=B.COLOR_BUFFER_BIT}U&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",me,!1),C!==null&&C.dispose(),ye.dispose(),ce.dispose(),q.dispose(),Be.dispose(),De.dispose(),P.dispose(),j.dispose(),H.dispose(),de.dispose(),pe.dispose(),Q.dispose(),te.dispose(),te.removeEventListener("sessionstart",wu),te.removeEventListener("sessionend",Eu),Yi.stop()};function Ge(T){T.preventDefault(),Hu("WebGLRenderer: Context Lost."),R=!0}function Ae(){Hu("WebGLRenderer: Context Restored."),R=!1;const T=Ut.autoReset,U=oe.enabled,W=oe.autoUpdate,$=oe.needsUpdate,G=oe.type;Ie(),Ut.autoReset=T,oe.enabled=U,oe.autoUpdate=W,oe.needsUpdate=$,oe.type=G}function me(T){it("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xe(T){const U=T.target;U.removeEventListener("dispose",Xe),Pt(U)}function Pt(T){In(T),De.remove(T)}function In(T){const U=De.get(T).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,W,$,G,ue){U===null&&(U=hn);const be=G.isMesh&&G.matrixWorld.determinantAffine()<0,he=qp(T,U,W,$,G);le.setMaterial($,be);let _e=W.index,Re=1;if($.wireframe===!0){if(_e=H.getWireframeAttribute(W),_e===void 0)return;Re=2}const Ue=W.drawRange,Ke=W.attributes.position;let Ee=Ue.start*Re,qe=(Ue.start+Ue.count)*Re;ue!==null&&(Ee=Math.max(Ee,ue.start*Re),qe=Math.min(qe,(ue.start+ue.count)*Re)),_e!==null?(Ee=Math.max(Ee,0),qe=Math.min(qe,_e.count)):Ke!=null&&(Ee=Math.max(Ee,0),qe=Math.min(qe,Ke.count));const bt=qe-Ee;if(bt<0||bt===1/0)return;de.setup(G,$,he,W,_e);let pt,ft=Y;if(_e!==null&&(pt=E.get(_e),ft=ee,ft.setIndex(pt)),G.isMesh)$.wireframe===!0?(le.setLineWidth($.wireframeLinewidth*Sn()),ft.setMode(B.LINES)):ft.setMode(B.TRIANGLES);else if(G.isLine){let Zt=$.linewidth;Zt===void 0&&(Zt=1),le.setLineWidth(Zt*Sn()),G.isLineSegments?ft.setMode(B.LINES):G.isLineLoop?ft.setMode(B.LINE_LOOP):ft.setMode(B.LINE_STRIP)}else G.isPoints?ft.setMode(B.POINTS):G.isSprite&&ft.setMode(B.TRIANGLES);if(G.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))ft.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Zt=G._multiDrawStarts,we=G._multiDrawCounts,sn=G._multiDrawCount,nt=_e?E.get(_e).bytesPerElement:1,qi=De.get($).currentProgram.getUniforms();for(let Kt=0;Kt<sn;Kt++)qi.setValue(B,"_gl_DrawID",Kt),ft.render(Zt[Kt]/nt,we[Kt])}else if(G.isInstancedMesh)ft.renderInstances(Ee,bt,G.count);else if(W.isInstancedBufferGeometry){const Zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Zt);ft.renderInstances(Ee,bt,we)}else ft.render(Ee,bt)};function bu(T,U,W,$){L!==null&&T.isNodeMaterial&&L.setObject($,T),St===!0&&Z.setState(T,W,!1),T.transparent===!0&&T.side===Nt&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,ar(T,U,$),T.side=us,T.needsUpdate=!0,ar(T,U,$),T.side=Nt):ar(T,U,$)}this.compile=function(T,U,W=null){W===null&&(W=T),L!==null&&L.renderStart(T,U,W),S=q.get(W),S.init(U),y.push(S),W.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),T!==W&&T.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Mn=this.localClippingEnabled,St=Z.init(this.clippingPlanes,Mn),St===!0&&Z.setGlobalState(this.clippingPlanes,U),L!==null&&oe.render(S.state.shadowsArray,W,U);const $=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ue=G.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){const he=ue[be];bu(he,W,U,G),$.add(he)}else bu(ue,W,U,G),$.add(ue)}),S=y.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(T,U,W=null){const $=this.compile(T,U,W);return new Promise(G=>{function ue(){if($.forEach(function(be){const _e=De.get(be).currentProgram;(_e===void 0||_e.isReady())&&$.delete(be)}),$.size===0){G(T);return}setTimeout(ue,10)}_t.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ro=null;function Xp(T){Ro&&Ro(T)}function wu(){Yi.stop()}function Eu(){Yi.start()}const Yi=new hf;Yi.setAnimationLoop(Xp),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(T){Ro=T,te.setAnimationLoop(T),T===null?Yi.stop():Yi.start()},te.addEventListener("sessionstart",wu),te.addEventListener("sessionend",Eu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(T,U);const W=te.enabled===!0&&te.isPresenting===!0,$=C!==null&&(X===null||W)&&C.begin(w,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(U),U=te.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,U,X),S=q.get(T,y.length),S.init(U),S.state.textureUnits=Be.getTextureUnits(),y.push(S),xt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?$t.setFromArrayCamera(U):Ze.setFromProjectionMatrix(xt,Gn,U.reversedDepth),Mn=this.localClippingEnabled,St=Z.init(this.clippingPlanes,Mn),A=ce.get(T,v.length),A.init(),v.push(A),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){const be=w.xr.getDepthSensingMesh();be!==null&&Co(be,U,-1/0,w.sortObjects)}Co(T,U,0,w.sortObjects),A.finish(),L!==null&&L.updateLights(S.state.lightsArray),w.sortObjects===!0&&A.sort(ze,Ct),yn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,yn&&ye.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),St===!0&&Z.beginShadows();const G=S.state.shadowsArray;if(oe.render(G,T,U),St===!0&&Z.endShadows(),($&&C.hasRenderPass())===!1){const be=A.opaque,he=A.transmissive;if(S.setupLights(),U.isArrayCamera){const _e=U.cameras;if(he.length>0)for(let Re=0,Ue=_e.length;Re<Ue;Re++){const Ke=_e[Re];Tu(be,he,T,Ke)}yn&&ye.render(T);for(let Re=0,Ue=_e.length;Re<Ue;Re++){const Ke=_e[Re];Au(A,T,Ke,Ke.viewport)}}else he.length>0&&Tu(be,he,T,U),yn&&ye.render(T),Au(A,T,U)}X!==null&&k===0&&(Be.updateMultisampleRenderTarget(X),Be.updateRenderTargetMipmap(X)),$&&C.end(w),T.isScene===!0&&T.onAfterRender(w,T,U),de.resetDefaultState(),V=-1,J=null,y.pop(),y.length>0?(S=y[y.length-1],Be.setTextureUnits(S.state.textureUnits),St===!0&&Z.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,L!==null&&L.renderEnd()};function Co(T,U,W,$){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){const be=U.isArrayCamera?$t:Ze;if(!T.frustumCulled||T.intersectsFrustum(be)){$&&Gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);const he=j.update(T),_e=T.material;_e.visible&&A.push(T,he,_e,W,Gt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const be=U.isArrayCamera?$t:Ze;if(!T.frustumCulled||T.intersectsFrustum(be)){const he=j.update(T),_e=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Gt.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Gt.copy(he.boundingSphere.center)),Gt.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(_e)){const Re=he.groups;for(let Ue=0,Ke=Re.length;Ue<Ke;Ue++){const Ee=Re[Ue],qe=_e[Ee.materialIndex];qe&&qe.visible&&A.push(T,he,qe,W,Gt.z,Ee,U)}}else _e.visible&&A.push(T,he,_e,W,Gt.z,null,U)}}}const ue=T.children;for(let be=0,he=ue.length;be<he;be++)Co(ue[be],U,W,$)}function Au(T,U,W,$){const{opaque:G,transmissive:ue,transparent:be}=T;S.setupLightsView(W),St===!0&&Z.setGlobalState(w.clippingPlanes,W),$&&le.viewport(fe.copy($)),G.length>0&&Qr(G,U,W),ue.length>0&&Qr(ue,U,W),be.length>0&&Qr(be,U,W),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Tu(T,U,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){const Ee=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Vn(1,1,{generateMipmaps:!0,type:Ee?Wn:vn,minFilter:$i,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}const ue=S.state.transmissionRenderTarget[$.id],be=$.viewport||fe;ue.setSize(be.z*w.transmissionResolutionScale,be.w*w.transmissionResolutionScale);const he=w.getRenderTarget(),_e=w.getActiveCubeFace(),Re=w.getActiveMipmapLevel();w.setRenderTarget(ue),w.getClearColor(K),ve=w.getClearAlpha(),ve<1&&w.setClearColor(16777215,.5),w.clear(),yn&&ye.render(W);const Ue=w.toneMapping;w.toneMapping=ti;const Ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),St===!0&&Z.setGlobalState(w.clippingPlanes,$),Qr(T,W,$),Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let qe=0,bt=U.length;qe<bt;qe++){const pt=U[qe],{object:ft,geometry:Zt,material:we,group:sn}=pt;if(we.side===Nt&&ft.layers.test($.layers)){const nt=we.side;we.side=tn,we.needsUpdate=!0,Ru(ft,W,$,Zt,we,sn),we.side=nt,we.needsUpdate=!0,Ee=!0}}Ee===!0&&(Be.updateMultisampleRenderTarget(ue),Be.updateRenderTargetMipmap(ue))}w.setRenderTarget(he,_e,Re),w.setClearColor(K,ve),Ke!==void 0&&($.viewport=Ke),w.toneMapping=Ue}function Qr(T,U,W){const $=U.isScene===!0?U.overrideMaterial:null;for(let G=0,ue=T.length;G<ue;G++){const be=T[G],{object:he,geometry:_e,group:Re}=be;let Ue=be.material;Ue.allowOverride===!0&&$!==null&&(Ue=$),he.layers.test(W.layers)&&Ru(he,U,W,_e,Ue,Re)}}function Ru(T,U,W,$,G,ue){L!==null&&G.isNodeMaterial&&L.setObject(T,G),T.onBeforeRender(w,U,W,$,G,ue),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(w,U,W,$,T,ue),G.transparent===!0&&G.side===Nt&&G.forceSinglePass===!1?(G.side=tn,G.needsUpdate=!0,w.renderBufferDirect(W,U,$,G,T,ue),G.side=us,G.needsUpdate=!0,w.renderBufferDirect(W,U,$,G,T,ue),G.side=Nt):w.renderBufferDirect(W,U,$,G,T,ue),T.onAfterRender(w,U,W,$,G,ue)}function Cu(T){let U=0;for(const W of T)W.texture!==null&&U++;return U}function ar(T,U,W){U.isScene!==!0&&(U=hn);const $=De.get(T),G=S.state.lights,ue=S.state.shadowsArray,be=G.state.version,he=Q.getParameters(T,G.state,ue,U,W,S.state.lightProbeGridArray),_e=Q.getProgramCacheKey(he);let Re=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,$.fog=U.fog;const Ue=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=P.get(T.envMap||$.environment,Ue),$.envMapRotation=$.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Re===void 0&&(T.addEventListener("dispose",Xe),Re=new Map,$.programs=Re,$.programVariants=new Map);let Ke=Re.get(_e);if(Ke!==void 0){if($.currentProgram===Ke&&$.lightsStateVersion===be)return Lu(T,he),Ke}else he.uniforms=Q.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,W,he),T.onBeforeCompile(he,w),Ke=Q.acquireProgram(he,_e),Re.set(_e,Ke),$.uniforms=he.uniforms;const Ee=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=Z.uniform),Lu(T,he),$.needsLights=Kp(T),$.lightsStateVersion=be,$.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),$.numLightProbeGrids=Cu(S.state.lightProbeGridArray),$.currentProgram=Ke,$.uniformsList=null,Ke}function Yp(T,U,W,$,G){const ue=De.get(T),be=ue.currentProgram.id+","+$+","+G;let he=ue.programVariants.get(be);return he===void 0?(he=ar(T,U,W),ue.programVariants.set(be,he)):(ue.currentProgram=he,ue.uniformsList=null,ue.outputColorSpace=$,ue.toneMapping=G),he}function Pu(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=Ga.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Lu(T,U){const W=De.get(T);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function qp(T,U,W,$,G){U.isScene!==!0&&(U=hn),Be.resetTextureUnits();const ue=U.fog,be=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?U.environment:null,he=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Je.workingColorSpace,_e=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Re=P.get($.envMap||be,_e),Ue=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ke=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ee=!!W.morphAttributes.position,qe=!!W.morphAttributes.normal,bt=!!W.morphAttributes.color;let pt=ti;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(pt=w.toneMapping);const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Zt=ft!==void 0?ft.length:0,we=De.get($),sn=S.state.lights;if(St===!0&&(Mn===!0||T!==J)){const gt=T===J&&$.id===V;Z.setState($,T,gt)}let nt=!1,qi=!1;$.version===we.__version?we.needsLights&&we.lightsStateVersion!==sn.state.version||G.isBatchedMesh&&we.batching===!1||!G.isBatchedMesh&&we.batching===!0||G.isBatchedMesh&&we.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&we.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&we.instancing===!1||!G.isInstancedMesh&&we.instancing===!0||G.isSkinnedMesh&&we.skinning===!1||!G.isSkinnedMesh&&we.skinning===!0||G.isInstancedMesh&&we.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&we.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&we.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&we.instancingMorph===!1&&G.morphTexture!==null||we.envMap!==Re||$.fog===!0&&we.fog!==ue||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Z.numPlanes||we.numIntersection!==Z.numIntersection)||we.vertexAlphas!==Ue||we.vertexTangents!==Ke||we.morphTargets!==Ee||we.morphNormals!==qe||we.morphColors!==bt||we.morphTargetsCount!==Zt||we.numLightProbeGrids!==Cu(S.state.lightProbeGridArray)?nt=!0:(we.outputColorSpace!==he||we.toneMapping!==pt)&&(qi=!0):(nt=!0,we.__version=$.version);let Kt=we.currentProgram;(nt===!0||qi===!0)&&(Kt=qi===!0?Yp($,U,G,he,pt):ar($,U,G),L&&$.isNodeMaterial&&L.onUpdateProgram($,Kt,we));let Jr=!1,Ri=!1,Zi=!1;const et=Kt.getUniforms(),kt=we.uniforms;if(le.useProgram(Kt.program)&&(Jr=!0,Ri=!0,Zi=!0),$.id!==V&&(V=$.id,Ri=!0),Jr||J!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),et.setValue(B,"projectionMatrix",T.projectionMatrix),et.setValue(B,"viewMatrix",T.matrixWorldInverse);const Ft=et.map.cameraPosition;Ft!==void 0&&Ft.setValue(B,Dn.setFromMatrixPosition(T.matrixWorld)),Mt.logarithmicDepthBuffer&&et.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&et.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,Ri=!0,Zi=!0)}if(we.needsLights&&(sn.state.sunShadowMap.length>0&&et.setValue(B,"sunShadowMap",sn.state.sunShadowMap,Be),sn.state.directionalShadowMap.length>0&&et.setValue(B,"directionalShadowMap",sn.state.directionalShadowMap,Be),sn.state.spotShadowMap.length>0&&et.setValue(B,"spotShadowMap",sn.state.spotShadowMap,Be),sn.state.pointShadowMap.length>0&&et.setValue(B,"pointShadowMap",sn.state.pointShadowMap,Be)),G.isSkinnedMesh){et.setOptional(B,G,"bindMatrix"),et.setOptional(B,G,"bindMatrixInverse");const gt=G.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),et.setValue(B,"boneTexture",gt.boneTexture,Be))}G.isBatchedMesh&&(et.setOptional(B,G,"batchingTexture"),et.setValue(B,"batchingTexture",G._matricesTexture,Be),et.setOptional(B,G,"batchingIdTexture"),et.setValue(B,"batchingIdTexture",G._indirectTexture,Be),et.setOptional(B,G,"batchingColorTexture"),G._colorsTexture!==null&&et.setValue(B,"batchingColorTexture",G._colorsTexture,Be));const Nn=W.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&N.update(G,W,Kt),(Ri||we.receiveShadow!==G.receiveShadow)&&(we.receiveShadow=G.receiveShadow,et.setValue(B,"receiveShadow",G.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&U.environment!==null&&(kt.envMapIntensity.value=U.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=M_()),Ri){if(et.setValue(B,"toneMappingExposure",w.toneMappingExposure),we.needsLights&&Zp(kt,Zi),ue&&$.fog===!0&&re.refreshFogUniforms(kt,ue),re.refreshMaterialUniforms(kt,$,xe,Pe,S.state.transmissionRenderTarget[T.id]),we.needsLights&&we.numLightProbeGrids>0){const gt=_;let Ft=0;for(const Xn of S.state.lightProbeGridArray)Xn.texture!==null&&(gt.textures[Ft]=Xn.texture,gt.min[Ft]=Xn.boundingBox.min,gt.max[Ft]=Xn.boundingBox.max,gt.resolution[Ft]=Xn.resolution,gt.intensity[Ft]=Xn.intensity,Ft++);for(const Xn in gt)gt[Xn].length=Ft;kt.probesSH.value=gt.textures,kt.probesMin.value=gt.min,kt.probesMax.value=gt.max,kt.probesResolution.value=gt.resolution,kt.probesIntensity.value=gt.intensity}Ga.upload(B,Pu(we),kt,Be)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ga.upload(B,Pu(we),kt,Be),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&et.setValue(B,"center",G.center),et.setValue(B,"modelViewMatrix",G.modelViewMatrix),et.setValue(B,"normalMatrix",G.normalMatrix),et.setValue(B,"modelMatrix",G.matrixWorld),$.uniformsGroups!==void 0){const gt=$.uniformsGroups;for(let Ft=0,Xn=gt.length;Ft<Xn;Ft++){const Iu=gt[Ft];pe.update(Iu,Kt),pe.bind(Iu,Kt)}}return Kt}function Zp(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Kp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,U,W){const $=De.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),De.get(T.texture).__webglTexture=U,De.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:W,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const W=De.get(T);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,W=0){X=T,z=U,k=W;let $=null,G=!1,ue=!1;if(T){const he=De.get(T);if(he.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(B.FRAMEBUFFER,he.__webglFramebuffer),fe.copy(T.viewport),Me.copy(T.scissor),We=T.scissorTest,le.viewport(fe),le.scissor(Me),le.setScissorTest(We),V=-1;return}else if(he.__webglFramebuffer===void 0)Be.setupRenderTarget(T);else if(he.__hasExternalTextures)Be.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ue=T.depthTexture;if(he.__boundDepthTexture!==Ue){if(Ue!==null&&De.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(T)}}const _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ue=!0);const Re=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?$=Re[U][W]:$=Re[U],G=!0):T.samples>0&&Be.useMultisampledRTT(T)===!1?$=De.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?$=Re[W]:$=Re,fe.copy(T.viewport),Me.copy(T.scissor),We=T.scissorTest}else fe.copy(Le).multiplyScalar(xe).round(),Me.copy(at).multiplyScalar(xe).round(),We=vt;if(W!==0&&($=D),le.bindFramebuffer(B.FRAMEBUFFER,$)&&le.drawBuffers(T,$),le.viewport(fe),le.scissor(Me),le.setScissorTest(We),G){const he=De.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,W)}else if(ue){const he=U;for(let _e=0;_e<T.textures.length;_e++){const Re=De.get(T.textures[_e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+_e,Re.__webglTexture,W,he)}}else if(T!==null&&W!==0){const he=De.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,he.__webglTexture,W)}V=-1};function Du(T){const U=De.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Mt.textureFormatReadable(T.format),U.__typeReadable=Mt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,W,$,G,ue,be,he=0){if(!(T&&T.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be]),Array.isArray(_e)&&(_e=_e[0]),_e){const Re=le.getBoundFramebuffer(B.READ_FRAMEBUFFER);le.bindFramebuffer(B.READ_FRAMEBUFFER,_e);try{const Ue=T.textures[he],Ke=Ue.format,Ee=Ue.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+he);const qe=Du(Ue);if(qe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-$&&W>=0&&W<=T.height-G&&B.readPixels(U,W,$,G,ie.convert(Ke),ie.convert(Ee),ue)}finally{le.bindFramebuffer(B.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,U,W,$,G,ue,be,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(_e=_e[be]),Array.isArray(_e)&&(_e=_e[0]),_e)if(U>=0&&U<=T.width-$&&W>=0&&W<=T.height-G){const Re=le.getBoundFramebuffer(B.READ_FRAMEBUFFER);le.bindFramebuffer(B.READ_FRAMEBUFFER,_e);const Ue=T.textures[he],Ke=Ue.format,Ee=Ue.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+he);const qe=Du(Ue);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.bufferData(B.PIXEL_PACK_BUFFER,ue.byteLength,B.STREAM_READ),B.readPixels(U,W,$,G,ie.convert(Ke),ie.convert(Ee),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(B.READ_FRAMEBUFFER,Re);const pt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cm(B,pt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ue),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(bt),B.deleteSync(pt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,W=0){const $=Math.pow(2,-W),G=Math.floor(T.image.width*$),ue=Math.floor(T.image.height*$),be=U!==null?U.x:0,he=U!==null?U.y:0;Be.setTexture2D(T,0),le.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,be,he,G,ue),le.unbindTexture()},this.copyTextureToTexture=function(T,U,W=null,$=null,G=0,ue=0){let be,he,_e,Re,Ue,Ke,Ee,qe,bt;const pt=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(W!==null)be=W.max.x-W.min.x,he=W.max.y-W.min.y,_e=W.isBox3?W.max.z-W.min.z:1,Re=W.min.x,Ue=W.min.y,Ke=W.isBox3?W.min.z:0;else{const et=Math.pow(2,-G);be=Math.floor(T.width*et),he=Math.floor(T.height*et),T.isDataArrayTexture?_e=pt.depth:T.isData3DTexture?_e=Math.floor(pt.depth*et):_e=1,Re=0,Ue=0,Ke=0}$!==null?(Ee=$.x,qe=$.y,bt=$.z):(Ee=0,qe=0,bt=0);const ft=ie.convert(U.format),Zt=ie.convert(U.type);let we;U.isData3DTexture?(Be.setTexture3D(U,0),we=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),we=B.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),we=B.TEXTURE_2D),le.activeTexture(B.TEXTURE0),le.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),le.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),le.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);const sn=le.getParameter(B.UNPACK_ROW_LENGTH),nt=le.getParameter(B.UNPACK_IMAGE_HEIGHT),qi=le.getParameter(B.UNPACK_SKIP_PIXELS),Kt=le.getParameter(B.UNPACK_SKIP_ROWS),Jr=le.getParameter(B.UNPACK_SKIP_IMAGES);le.pixelStorei(B.UNPACK_ROW_LENGTH,pt.width),le.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt.height),le.pixelStorei(B.UNPACK_SKIP_PIXELS,Re),le.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),le.pixelStorei(B.UNPACK_SKIP_IMAGES,Ke);const Ri=T.isDataArrayTexture||T.isData3DTexture,Zi=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const et=De.get(T),kt=De.get(U),Nn=De.get(et.__renderTarget),gt=De.get(kt.__renderTarget);le.bindFramebuffer(B.READ_FRAMEBUFFER,Nn.__webglFramebuffer),le.bindFramebuffer(B.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Ft=0;Ft<_e;Ft++)Ri&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(T).__webglTexture,G,Ke+Ft),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(U).__webglTexture,ue,bt+Ft)),B.blitFramebuffer(Re,Ue,Re+be,Ue+he,Ee,qe,Ee+be,qe+he,B.DEPTH_BUFFER_BIT,B.NEAREST);le.bindFramebuffer(B.READ_FRAMEBUFFER,null),le.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||De.has(T)){const et=De.get(T),kt=De.get(U);le.bindFramebuffer(B.READ_FRAMEBUFFER,I),le.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Nn=0;Nn<_e;Nn++)Ri?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.__webglTexture,G,Ke+Nn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,et.__webglTexture,G),Zi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.__webglTexture,ue,bt+Nn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kt.__webglTexture,ue),G!==0?B.blitFramebuffer(Re,Ue,Re+be,Ue+he,Ee,qe,Ee+be,qe+he,B.COLOR_BUFFER_BIT,B.NEAREST):Zi?B.copyTexSubImage3D(we,ue,Ee,qe,bt+Nn,Re,Ue,be,he):B.copyTexSubImage2D(we,ue,Ee,qe,Re,Ue,be,he);le.bindFramebuffer(B.READ_FRAMEBUFFER,null),le.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Zi?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(we,ue,Ee,qe,bt,be,he,_e,ft,Zt,pt.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(we,ue,Ee,qe,bt,pt.width,pt.height,_e,ft,pt.data):B.texSubImage3D(we,ue,Ee,qe,bt,be,he,_e,ft,Zt,pt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ue,Ee,qe,be,he,ft,Zt,pt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ue,Ee,qe,pt.width,pt.height,ft,pt.data):B.texSubImage2D(B.TEXTURE_2D,ue,Ee,qe,be,he,ft,Zt,pt);le.pixelStorei(B.UNPACK_ROW_LENGTH,sn),le.pixelStorei(B.UNPACK_IMAGE_HEIGHT,nt),le.pixelStorei(B.UNPACK_SKIP_PIXELS,qi),le.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),le.pixelStorei(B.UNPACK_SKIP_IMAGES,Jr),ue===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(we),le.unbindTexture()},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&Be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Be.setTextureCube(T,0):T.isData3DTexture?Be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Be.setTexture2DArray(T,0):Be.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){z=0,k=0,X=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const bf=["Driver","3-wood","5-wood","4-iron","5-iron","6-iron","7-iron","8-iron","9-iron","Pitching wedge","Gap wedge","Sand wedge","Lob wedge"],iu=n=>n<3?"woods":n<9?"irons":"wedges",rn=(n,e,t,i)=>({long:n,short:e,left:t,right:i}),an=(n,e,t)=>({woods:n,irons:e,wedges:t}),si={bomber:{id:"bomber",name:"Ingrid Halloran",first:"Ingrid",age:29,title:"Bomber",facts:["Driver carries 310","Big high draw, clears tall trees","Misses go long or wide, almost never short"],quote:"The trees are only in the way if you're under them.",background:"Former javelin thrower who took up golf at 22. Impatient, cheerful after disasters.",look:"Tall, sleeveless top, bright visor.",strength:"Over the top: her full shots clear trees nobody else can.",weakness:"Wedges and delicate shots. Her woods always draw.",carry:[310,278,255,232,218,205,191,176,161,146,130,113,95],run:an(.04,.02,.01),peak:an(42,40,34),flight:"Woods always draw, high. Irons and wedges fly straight.",miss:an({text:"Ingrid's woods miss long or wide",arrows:rn(3,0,2,2)},{text:"Ingrid's irons miss long, sometimes wide",arrows:rn(3,0,1,1)},{text:"Ingrid's wedges miss long",arrows:rn(3,1,1,1)})},surgeon:{id:"surgeon",name:"Desmond Clarke-Achebe",first:"Desmond",age:41,title:"Surgeon",facts:["Driver carries 260, dead straight","Deadly with irons","Misses are small and a little short"],quote:"I don't need the shortest way. I need my number.",background:"Piano tuner who still works mornings. Quiet and exact.",look:"Neat knitwear, glasses, one glove folded in a pocket.",strength:"Dead aim: irons finish closer to the target than anyone else's.",weakness:"Shortest hitter, and bad lies cost him more.",carry:[260,236,218,202,190,179,167,155,142,129,115,100,82],run:an(.05,.03,.015),peak:an(30,30,28),flight:"Always straight, medium height.",miss:an({text:"Desmond's woods miss a little short",arrows:rn(1,3,1,1)},{text:"Desmond's irons miss a little short",arrows:rn(0,3,1,1)},{text:"Desmond's wedges miss a little short",arrows:rn(1,3,1,1)})},shaper:{id:"shaper",name:"Lucia Varga",first:"Lucia",age:33,title:"Shaper",facts:["Driver carries 280","Bends it left or right, always","Misses curve too far"],quote:"Straight is just a curve with no imagination.",background:"Builds and flies competition kites, so she reads wind for fun. Playful, a show-off.",look:"Patterned shirt, wide trousers.",strength:"Both ways: choose the curve. Bend it into a crosswind and the wind stops mattering.",weakness:"A curve needs room. Riding the wind makes her wild.",carry:[280,252,232,212,200,188,176,163,149,135,120,104,86],run:an(.055,.03,.02),peak:an(30,30,27),flight:"Every full shot curves, either way by choice. Only punches fly straight.",miss:an({text:"Lucia's woods curve too far",arrows:rn(1,1,2,2)},{text:"Lucia's irons curve too far",arrows:rn(1,1,2,2)},{text:"Lucia's wedges miss any side",arrows:rn(1,1,1,1)})},scrambler:{id:"scrambler",name:"Arjun Kowalski",first:"Arjun",age:26,title:"Scrambler",facts:["Driver carries 275","Sand, rough and trees barely bother him","Misses go wide, either side"],quote:"Find it, hit it, sort it out from there.",background:"Learned on an overgrown nine-hole course where nobody mowed. Never worried.",look:"Scuffed shoes, bucket hat, odd clubs.",strength:"Great escape: bad lies cost him far less, and nobody is better around the green.",weakness:"Wild with woods, on either side.",carry:[275,246,226,207,195,183,171,158,145,131,117,101,84],run:an(.055,.04,.02),peak:an(29,29,27),flight:"Straight on average, wide spread.",miss:an({text:"Arjun's woods miss wide, either side",arrows:rn(1,1,3,3)},{text:"Arjun's irons miss wide, either side",arrows:rn(1,1,2,2)},{text:"Arjun's wedges miss any side",arrows:rn(1,1,1,1)})},veteran:{id:"veteran",name:"Mei-Lin Foster",first:"Mei-Lin",age:58,title:"Veteran",facts:["Driver carries 265, low, and runs 30 more","Wind barely touches it","Cannot stop the ball quickly"],quote:"The ground never lied to me. The wind has.",background:"Retired ferry captain who has played in sea wind for forty years. Calm, dry humour.",look:"Windproof jacket, silver hair, flat cap.",strength:"Under the wind: only a third of it reaches her ball. Calm long putter.",weakness:"Low ball cannot clear trees, and cannot stop short of trouble.",carry:[265,240,222,203,191,179,167,154,141,127,113,97,80],run:an(.115,.09,.05),peak:an(17,16,16),flight:"Always straight, low, with a long run.",miss:an({text:"Mei-Lin's woods come up short or run through",arrows:rn(2,2,1,1)},{text:"Mei-Lin's irons come up short or run through",arrows:rn(3,3,1,1)},{text:"Mei-Lin's wedges run through or come up short",arrows:rn(3,2,1,1)})}},ct={x0:-280,x1:120,y0:-40,y1:610},dc=Math.PI/180,Va=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){const a=n[s],o=n[r];a[1]>t!=o[1]>t&&e<(o[0]-a[0])*(t-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i},fc=(n,e,t,i,s,r)=>{const a=s-t,o=r-i,l=((n-t)*a+(e-i)*o)/(a*a+o*o);return l<0?0:l>1?1:l},su=(n,e,t,i,s,r)=>{const a=fc(n,e,t,i,s,r);return Math.hypot(n-t-a*(s-t),e-i-a*(r-i))},wf=(n,e,t)=>{let i=1/0;for(let s=0,r=n.length-1;s<n.length;r=s++)i=Math.min(i,su(e,t,n[s][0],n[s][1],n[r][0],n[r][1]));return i},cl=(n,e,t)=>(Va(n,e,t)?-1:1)*wf(n,e,t),ul=(n,e,t)=>{let i=1/0;for(let s=1;s<n.length;s++)i=Math.min(i,su(e,t,n[s-1][0],n[s-1][1],n[s][0],n[s][1]));return i},Vh=(n,e,t,i)=>(Math.hypot(n/t,e/i)-1)*Math.min(t,i),S_=["water","green","sand","fringe","trees","fairway","rough"],Kn=1,Wh=.7072;function Ef(n){const e=n.green,t=Math.cos(e.rot*dc),i=Math.sin(e.rot*dc),s=(R,L,D)=>{const I=R-e.c[0],F=L-e.c[1];return Vh(F*t+I*i,I*t-F*i,e.a+D,e.b+D)},r=(R,L)=>{let D=1/0;for(const I of n.water)D=Math.min(D,I.w?ul(I.p,R,L)-I.w:cl(I.p,R,L));return D},a=(R,L)=>{let D=1/0;for(const I of n.bunkers)D=Math.min(D,Vh(R-I[0],L-I[1],I[2],I[3]));return D},o=(R,L)=>{let D=1/0;for(const I of n.trees)D=Math.min(D,cl(I.p,R,L));return D},l=n.fairway,c=(R,L)=>{let D=1/0;for(let I=1;I<l.length;I++){const F=l[I-1],z=l[I],k=fc(R,L,F[0],F[1],z[0],z[1]),X=Math.hypot(z[0]-F[0],z[1]-F[1]),V=Math.hypot(R-F[0]-k*(z[0]-F[0]),L-F[1]-k*(z[1]-F[1]))-(F[2]+k*(z[2]-F[2]));D=Math.min(D,V/(1+Math.abs(z[2]-F[2])/X))}return D},u=[r,(R,L)=>s(R,L,0),a,(R,L)=>s(R,L,3),o,c],d=(R,L,D)=>{if(D<1){for(const I of n.water)if(I.w?ul(I.p,R,L)<=I.w:Va(I.p,R,L))return 0}if(D<2&&s(R,L,0)<=0)return 1;if(D<3&&a(R,L)<=0)return 2;if(D<4&&s(R,L,3)<=0)return 3;if(D<5){for(const I of n.trees)if(Va(I.p,R,L))return 4}return c(R,L)<=0?5:6},h=(ct.x1-ct.x0)/Kn,f=(ct.y1-ct.y0)/Kn,g=new Uint8Array(h*f),x=(R,L)=>{const D=ct.x0+(R+.5)*Kn,I=ct.y0+(L+.5)*Kn;let F=7;for(let z=0;z<6;z++){const k=u[z](D,I);if(Math.abs(k)<Wh){F=9+z;break}if(k<0){F=z+1;break}}return g[L*h+R]=F},m=(R,L)=>{if(!(R>=ct.x0&&R<ct.x1&&L>=ct.y0&&L<ct.y1))return"trees";const D=Math.floor((R-ct.x0)/Kn),I=Math.floor((L-ct.y0)/Kn),F=g[I*h+D]||x(D,I);return S_[F>=9?d(R,L,F-9):F-1]},p=(R,L)=>{let D=0;for(const I of n.trees)I.h>D&&Va(I.p,R,L)&&(D=I.h);return D},M=new Int16Array(h*f).fill(-1),b=[0,...new Set(n.trees.map(R=>R.h))],_=(R,L)=>{if(!(R>=ct.x0&&R<ct.x1&&L>=ct.y0&&L<ct.y1))return 0;const D=Math.floor((R-ct.x0)/Kn),I=Math.floor((L-ct.y0)/Kn),F=I*h+D;if(M[F]===-1){const z=ct.x0+(D+.5)*Kn,k=ct.y0+(I+.5)*Kn;M[F]=n.trees.some(X=>wf(X.p,z,k)<Wh)?-2:b.indexOf(p(z,k))}return M[F]===-2?p(R,L):b[M[F]]},A=n.centreline,S=[0];for(let R=1;R<A.length;R++)S.push(S[R-1]+Math.hypot(A[R][0]-A[R-1][0],A[R][1]-A[R-1][1]));const v=(R,L,D)=>{if(D<=R[0].s)return L(0);for(let I=1;I<R.length;I++)if(D<=R[I].s)return L(I-1)+(D-R[I-1].s)/(R[I].s-R[I-1].s)*(L(I)-L(I-1));return L(R.length-1)},y=(R,L)=>{let D=1/0,I=0,F=0;for(let z=1;z<A.length;z++){const k=A[z-1],X=A[z],V=S[z]-S[z-1],J=fc(R,L,k[0],k[1],X[0],X[1]),fe=R-k[0]-J*(X[0]-k[0]),Me=L-k[1]-J*(X[1]-k[1]),We=Math.hypot(fe,Me);We<D&&(D=We,I=S[z-1]+J*V,F=(fe*(X[1]-k[1])-Me*(X[0]-k[0]))/V)}return v(n.elevation,z=>n.elevation[z].z,I)+v(n.crossfall,z=>n.crossfall[z].pct,I)/100*F},C=(R,L)=>{let D=1/0,I=0,F=0;for(let z=1;z<A.length;z++){const k=A[z-1],X=A[z],V=su(R,L,k[0],k[1],X[0],X[1]);V<D-1e-9&&(D=V,I=w_(k,X),F=((R-k[0])*(X[1]-k[1])-(L-k[1])*(X[0]-k[0]))/Math.hypot(X[0]-k[0],X[1]-k[1]))}return{heading:I,off:F}},w=(R,L)=>{let D=1/0,I="water";for(const F of n.water){const z=F.w?ul(F.p,R,L)-F.w:cl(F.p,R,L);z<D&&(D=z,I=F.w?"creek":"pond")}return I};return{hole:n,lieAt:m,treeTop:_,tallest:n.trees.reduce((R,L)=>Math.max(R,L.h),0),heightAt:y,lineAt:C,waterNoun:w}}const b_=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),w_=(n,e)=>Math.atan2(e[0]-n[0],e[1]-n[1])/dc,Xh=n=>n.centreline.reduce((e,t,i,s)=>i?e+b_(s[i-1],t):0,0),wr=n=>typeof n=="number"&&Number.isFinite(n),kn=(n,e=2)=>Array.isArray(n)&&n.length===e&&n.every(wr);function E_(n){const e=[],t=(a,o)=>(a||e.push(o),a);t(typeof n.id=="string"&&!!n.id,"id"),t(typeof n.name=="string"&&!!n.name,"name"),t([3,4,5].includes(n.par),"par must be 3, 4 or 5"),t(wr(n.yards)&&n.yards>0,"yards"),t(kn(n.tee?.p)&&n.tee.p[0]===0&&n.tee.p[1]===0,"tee must be at 0,0");const i=[t(Array.isArray(n.centreline)&&n.centreline.length>1&&n.centreline.every(a=>kn(a)),"centreline"),t(Array.isArray(n.fairway)&&n.fairway.length>1&&n.fairway.every(a=>kn(a,3)&&a[2]>0),"fairway"),t(kn(n.green?.c)&&n.green.a>0&&n.green.b>0&&wr(n.green.rot)&&kn(n.green.tilt),"green"),t(Array.isArray(n.pins)&&n.pins.length===4&&n.pins.every(a=>kn(a)),"four pins needed"),t(kn(n.bail),"bail"),t(Array.isArray(n.bunkers)&&n.bunkers.every(a=>kn(a,4)&&a[2]>0&&a[3]>0),"bunkers"),t(Array.isArray(n.water)&&n.water.every(a=>Array.isArray(a.p)&&a.p.length>=(a.w?2:3)&&a.p.every(o=>kn(o))&&(a.w===void 0||a.w>0)),"water"),t(Array.isArray(n.trees)&&n.trees.every(a=>wr(a.h)&&a.h>0&&Array.isArray(a.p)&&a.p.length>=3&&a.p.every(o=>kn(o))&&["pine","broadleaf"].includes(a.species)&&wr(a.density)),"trees")];for(const[a,o]of[["elevation",n.elevation?.map(l=>[l.s,l.z])],["crossfall",n.crossfall?.map(l=>[l.s,l.pct])]])i.push(t(!!o&&o.length>0&&o.every(l=>kn(l))&&o.every((l,c)=>!c||l[0]>o[c-1][0]),`${a} must rise in s`));if(i.includes(!1))return e;t(n.centreline[0][0]===0&&n.centreline[0][1]===0,"centreline must start at the tee"),t(Math.abs(Xh(n)-n.yards)<=2,`centreline is ${Xh(n).toFixed(1)}, yards says ${n.yards}`);const s=Ef(n);n.pins.forEach((a,o)=>{t(s.lieAt(a[0],a[1])==="green",`pin ${o} is not on the green`);for(let l=0;l<36;l++){const c=a[0]+2.5*Math.sin(l*Math.PI/18),u=a[1]+2.5*Math.cos(l*Math.PI/18);if(s.lieAt(c,u)!=="green"){e.push(`pin ${o} is within 2.5 yd of the green edge`);break}}}),t(["green","fringe","fairway","rough"].includes(s.lieAt(n.bail[0],n.bail[1])),"bail must be dry and clear"),t(s.lieAt(0,0)!=="water"&&s.lieAt(0,0)!=="trees","tee is in trouble");const r=a=>a[0]>=ct.x0&&a[0]<ct.x1&&a[1]>=ct.y0&&a[1]<ct.y1;return t([...n.centreline,...n.pins,n.bail,...n.trees.flatMap(a=>a.p),...n.water.flatMap(a=>a.p)].every(r),"points outside the data box"),e}const A_="slide",T_="The Slide",R_=5,C_=575,P_={p:[0,0],heading:0},L_=[[0,0],[0,250],[-30,330],[-75,440],[-107,556]],D_=[[0,120,18],[0,205,17],[0,230,21],[0,250,18],[-11,278,20],[-19,301,13],[-30,330,13],[-75,440,20],[-101,530,16]],I_={c:[-107,556],a:12,b:18,rot:15,tilt:[2,30]},N_=[[-118,556],[-107,557],[-97,561],[-107,549]],U_=[-107,530],F_=[[22,305,6,9],[-124,540,8,5],[-88,541,8,5],[-11,286,6,8],[10,210,4,6],[-9,322,4,6]],O_=[],B_=[{h:26,p:[[-200,40],[-36,40],[-34,250],[-62,320],[-110,420],[-146,520],[-150,584],[-200,584]],species:"pine",density:.6},{h:26,p:[[36,40],[115,40],[115,584],[-64,584],[-62,530],[-40,480],[30,320]],species:"pine",density:.6},{h:26,p:[[-200,584],[115,584],[115,608],[-200,608]],species:"pine",density:.6}],k_=[{s:0,z:0},{s:120,z:-10},{s:240,z:-17},{s:340,z:-17},{s:480,z:-22},{s:575,z:-24}],z_=[{s:0,pct:0},{s:230,pct:0},{s:290,pct:-2},{s:400,pct:-2},{s:460,pct:0}],H_={id:A_,name:T_,par:R_,yards:C_,tee:P_,centreline:L_,fairway:D_,green:I_,pins:N_,bail:U_,bunkers:F_,water:O_,trees:B_,elevation:k_,crossfall:z_},$_="fuse",G_="Short Fuse",V_=4,W_=350,X_={p:[0,0],heading:0},Y_=[[0,0],[0,180],[4,260],[14,350]],q_=[[0,110,17],[0,180,18],[1,205,19],[2,230,21],[4,260,15],[6,280,12],[11,325,12]],Z_={c:[14,350],a:13,b:10,rot:0,tilt:[3,-84]},K_=[[8,349],[14,342],[19,354],[14,358]],Q_=[22,332],J_=[[-19,232,4,6],[-23,246,4,6],[-17,257,4,5],[-24,264,4,5],[2,336,5,4],[22,244,4,8],[27,296,6,4],[1,305,6,8]],j_=[],eM=[{h:26,p:[[-115,10],[-34,10],[-40,384],[-115,384]],species:"pine",density:.6},{h:26,p:[[34,10],[115,10],[115,384],[46,384]],species:"pine",density:.6},{h:26,p:[[-115,384],[115,384],[115,424],[-115,424]],species:"pine",density:.6}],tM=[{s:0,z:0},{s:100,z:-7},{s:220,z:-12},{s:300,z:-10},{s:350,z:-7}],nM=[{s:0,pct:0}],iM={id:$_,name:G_,par:V_,yards:W_,tee:X_,centreline:Y_,fairway:q_,green:Z_,pins:K_,bail:Q_,bunkers:J_,water:j_,trees:eM,elevation:tM,crossfall:nM},sM="drop",rM="The Drop",aM=3,oM=180,lM={p:[0,0],heading:0},cM=[[0,0],[0,180]],uM=[[0,145,10],[2,160,12]],hM={c:[0,180],a:14,b:14,rot:0,tilt:[2.5,-180]},dM=[[-7,175],[6,174],[6,187],[-6,187]],fM=[7,166],pM=[[-9,163,8,4],[16,189,6,4]],mM=[],gM=[{h:26,p:[[-115,10],[-30,10],[-32,214],[-115,214]],species:"pine",density:.6},{h:26,p:[[30,10],[115,10],[115,214],[32,214]],species:"pine",density:.6},{h:26,p:[[-115,214],[115,214],[115,250],[-115,250]],species:"pine",density:.6}],vM=[{s:0,z:0},{s:60,z:-8},{s:180,z:-14}],xM=[{s:0,pct:0}],_M={id:sM,name:rM,par:aM,yards:oM,tee:lM,centreline:cM,fairway:uM,green:hM,pins:dM,bail:fM,bunkers:pM,water:mM,trees:gM,elevation:vM,crossfall:xM},MM="elbow",yM="The Elbow",SM=5,bM=510,wM={p:[0,0],heading:0},EM=[[0,0],[0,210],[-25,275],[-95,340],[-205,417]],AM=[[0,120,15],[0,210,16],[-7,229,22],[-16,252,22],[-25,275,11],[-44,292,19],[-62,309,14],[-95,340,17],[-172,394,12]],TM={c:[-205,417],a:15,b:14,rot:-55,tilt:[2,125]},RM=[[-200,413],[-211,413],[-206,424],[-198,423]],CM=[-222,440],PM=[[-222,404,5,4],[-226,424,4,6],[-210,438,6,4],[-190,436,4,4]],LM=[{w:3.5,p:[[-100,-40],[-92,30],[-80,95],[-72,150],[-92,250],[-109,301],[-152,343],[-200,381],[-187,404],[-174,424],[-160,448],[-148,480],[-140,540],[-136,609]]}],DM=[{h:26,p:[[-66,110],[-24,110],[-24,225],[-50,262],[-88,262]],species:"pine",density:.6},{h:28,p:[[-78,0],[-104,252],[-126,306],[-160,352],[-205,388],[-238,398],[-244,456],[-278,456],[-278,0]],species:"pine",density:.6},{h:28,p:[[-278,456],[-150,456],[-100,445],[-60,470],[-60,520],[-278,520]],species:"pine",density:.6},{h:28,p:[[30,10],[115,10],[115,470],[-60,470],[-100,440],[-90,359],[25,280]],species:"pine",density:.6}],IM=[{s:0,z:0},{s:90,z:-8},{s:200,z:-14},{s:320,z:-14},{s:420,z:-12},{s:510,z:-8}],NM=[{s:0,pct:0},{s:180,pct:0},{s:230,pct:4},{s:345,pct:4},{s:400,pct:0}],UM={id:MM,name:yM,par:SM,yards:bM,tee:wM,centreline:EM,fairway:AM,green:TM,pins:RM,bail:CM,bunkers:PM,water:LM,trees:DM,elevation:IM,crossfall:NM},FM="knoll",OM="Bald Knoll",BM=4,kM=440,zM={p:[0,0],heading:0},HM=[[0,0],[0,240],[-10,340],[-14,440]],$M=[[0,120,16],[0,205,20],[0,230,11],[0,240,15],[-1,255,21],[-4,280,11],[-6,305,16],[-9,330,11],[-13,415,14]],GM={c:[-14,440],a:14,b:16,rot:0,tilt:[3,88]},VM=[[-23,441],[-14,434],[-5,442],[-14,448]],WM=[-22,424],XM=[],YM=[],qM=[{h:27,p:[[-115,10],[-29,10],[-21,200],[-34,340],[-50,474],[-115,474]],species:"pine",density:.6},{h:27,p:[[28,10],[115,10],[115,474],[24,474],[26,340],[30,320]],species:"pine",density:.6},{h:27,p:[[-115,474],[115,474],[115,512],[-115,512]],species:"pine",density:.6}],ZM=[{s:0,z:0},{s:120,z:-8},{s:240,z:-9},{s:340,z:-4},{s:440,z:5}],KM=[{s:0,pct:-2}],QM={id:FM,name:OM,par:BM,yards:kM,tee:zM,centreline:HM,fairway:$M,green:GM,pins:VM,bail:WM,bunkers:XM,water:YM,trees:qM,elevation:ZM,crossfall:KM},JM="chime",jM="Wind Chime",ey=3,ty=155,ny={p:[0,0],heading:0},iy=[[0,0],[0,155]],sy=[[0,122,10],[0,129,12]],ry={c:[0,155],a:9,b:17,rot:12,tilt:[1.5,-180]},ay=[[-10,154],[0,155],[9,158],[3,151]],oy=[-10,152],ly=[[1,143.5,6,2.2],[-8,169,6,3],[10,172,6,3]],cy=[{w:4.5,p:[[-280,110],[-200,118],[-130,121],[-70,128],[-20,133],[10,137],[40,141],[80,150],[119,155]]}],uy=[{h:24,p:[[-115,0],[-34,0],[-40,178],[-115,178]],species:"pine",density:.6},{h:24,p:[[34,0],[115,0],[115,186],[42,186]],species:"pine",density:.6},{h:24,p:[[-115,178],[-40,178],[42,186],[115,186],[115,230],[-115,230]],species:"pine",density:.6}],hy=[{s:0,z:0},{s:30,z:-2},{s:137,z:-10},{s:155,z:-8}],dy=[{s:0,pct:0}],fy={id:JM,name:jM,par:ey,yards:ty,tee:ny,centreline:iy,fairway:sy,green:ry,pins:ay,bail:oy,bunkers:ly,water:cy,trees:uy,elevation:hy,crossfall:dy},py="skip",my="Skipping Stone",gy=5,vy=530,xy={p:[0,0],heading:0},_y=[[0,0],[0,300],[-8,400],[-10,530]],My=[[0,120,18],[0,205,18],[0,230,11],[0,255,21],[0,280,14],[0,300,18],[-2,330,11],[-8,400,18],[-9,476,15]],yy={c:[-10,530],a:12,b:15,rot:0,tilt:[2,179]},Sy=[[-18,529],[-10,524],[-3,532],[-10,536]],by=[17,532],wy=[[12,526,4,7],[-14,311,6,5]],Ey=[{p:[[-58,491],[-46,485],[-30,483],[-14,485],[2,484],[18,483],[32,485],[42,491],[45,500],[40,508],[26,512],[8,512],[-10,513],[-28,512],[-46,511],[-58,503]]},{p:[[-48,562],[-38,557],[-22,556],[-8,557],[6,556],[20,558],[30,564],[32,572],[24,579],[8,581],[-10,580],[-28,581],[-44,577],[-51,570]]}],Ay=[{h:26,p:[[-16,297],[-8,297],[-8,341],[-16,341]],species:"pine",density:.6},{h:26,p:[[-115,20],[-36,20],[-36,470],[-115,470]],species:"pine",density:.6},{h:26,p:[[36,20],[115,20],[115,470],[36,470]],species:"pine",density:.6},{h:26,p:[[-115,516],[-46,516],[-46,552],[-115,552]],species:"pine",density:.6},{h:26,p:[[46,516],[115,516],[115,552],[46,552]],species:"pine",density:.6},{h:26,p:[[-115,584],[115,584],[115,608],[-115,608]],species:"pine",density:.6}],Ty=[{s:0,z:0},{s:120,z:-8},{s:240,z:-13},{s:330,z:-12},{s:420,z:-14},{s:480,z:-19},{s:530,z:-20}],Ry=[{s:0,pct:0}],Cy={id:py,name:my,par:gy,yards:vy,tee:xy,centreline:_y,fairway:My,green:yy,pins:Sy,bail:by,bunkers:wy,water:Ey,trees:Ay,elevation:Ty,crossfall:Ry},Py="mirror",Ly="The Mirror",Dy=3,Iy=170,Ny={p:[0,0],heading:0},Uy=[[0,0],[3,170]],Fy=[[2,135,9],[3,148,10]],Oy={c:[3,170],a:16,b:13,rot:-15,tilt:[3,-90]},By=[[-4,176],[-3,164],[10,176],[8,162]],ky=[3,155],zy=[[20,164,4,6],[18,180,5,4],[-9,184,4,4]],Hy=[{p:[[-60,45],[-36,43],[-20,45],[-12,56],[-12,78],[-15,102],[-14,126],[-12,148],[-13,170],[-14,184],[-24,193],[-42,196],[-60,190],[-70,170],[-73,120],[-70,66]]}],$y=[{h:26,p:[[34,10],[115,10],[115,208],[42,208]],species:"pine",density:.6},{h:26,p:[[-115,10],[-74,10],[-74,208],[-115,208]],species:"pine",density:.6},{h:26,p:[[-115,208],[115,208],[115,244],[-115,244]],species:"pine",density:.6}],Gy=[{s:0,z:0},{s:120,z:-11},{s:170,z:-9}],Vy=[{s:0,pct:0}],Wy={id:Py,name:Ly,par:Dy,yards:Iy,tee:Ny,centreline:Uy,fairway:Fy,green:Oy,pins:By,bail:ky,bunkers:zy,water:Hy,trees:$y,elevation:Gy,crossfall:Vy},Xy="chute",Yy="The Chute",qy=4,Zy=465,Ky={p:[0,0],heading:0},Qy=[[0,0],[0,250],[22,330],[62,455]],Jy=[[0,150,15],[0,250,13],[22,330,10],[53,427,22]],jy={c:[62,455],a:16,b:11,rot:18,tilt:[3,-162]},eS=[[58,444],[63,455],[68,464],[59,460]],tS=[58,434],nS=[[-12,285,6,7],[-8,340,6,7],[50,443,5,5],[78,452,4,7]],iS=[],sS=[{h:28,p:[[-115,10],[-17,10],[-19,215],[-52,300],[-42,350],[-3,486],[-115,486]],species:"pine",density:.6},{h:28,p:[[17,10],[115,10],[115,486],[104,486],[114,430],[84,316],[63,310],[22,235]],species:"pine",density:.6},{h:28,p:[[-115,486],[115,486],[115,524],[-115,524]],species:"pine",density:.6}],rS=[{s:0,z:0},{s:120,z:-4},{s:465,z:20}],aS=[{s:0,pct:1}],oS={id:Xy,name:Yy,par:qy,yards:Zy,tee:Ky,centreline:Qy,fairway:Jy,green:jy,pins:eS,bail:tS,bunkers:nS,water:iS,trees:sS,elevation:rS,crossfall:aS},Af=n=>(n&&typeof n=="object"&&!Object.isFrozen(n)&&(Object.freeze(n),Object.values(n).forEach(Af)),n),lS="Larkspur Hollow",yt=Af({slide:H_,fuse:iM,drop:_M,elbow:UM,knoll:QM,chime:fy,skip:Cy,mirror:Wy,chute:oS}),Yh=new Map,Gi=n=>{let e=Yh.get(n);if(!e){const t=E_(yt[n]);if(t.length)throw new Error(`Hole ${n} is invalid: ${t.join("; ")}`);Yh.set(n,e=Ef(yt[n]))}return e},cS=.002;function zi(n,e){const t=n.len?e/n.len:0,i=n.bulge*4*t*(1-t),s=(n.to[0]-n.from[0])/(n.len||1),r=(n.to[1]-n.from[1])/(n.len||1);return[n.from[0]+s*e+r*i,n.from[1]+r*e-s*i]}const Xr=(n,e)=>e>=n.carry?0:4*n.peak*e*(n.carry-e)/(n.carry*n.carry);function uS(n,e,t,i){const s=_=>zi(e,_),r=e.len||1,a=(e.to[0]-e.from[0])/r,o=(e.to[1]-e.from[1])/r,l=e.from[0],c=e.from[1],u=4*e.bulge,d=_=>{const A=_/r,S=u*A*(1-A);return n.lieAt(l+a*_+o*S,c+o*_-a*S)},h=(_,A,S)=>{for(;A-_>cS;){const v=(_+A)/2;S(v)?A=v:_=v}return A};let f=!1;const g=(_,A,S,v=!1)=>({p:s(_),lie:A,end:S,at:_,fell:v,brushed:f,dry:null});if(e.trees&&e.peak>=t.passUnder&&e.carry>t.treeFrom){const _=y=>{const C=Xr(e,y);if(C<t.passUnder||C>=n.tallest)return!1;const w=y/r,R=u*w*(1-w),L=l+a*y+o*R,D=c+o*y-a*R;return n.lieAt(L,D)==="trees"&&C<n.treeTop(L,D)},A=e.peak>n.tallest?Math.sqrt(1-n.tallest/e.peak)/2:0,S=e.carry*(.5-A),v=e.carry*(.5+A);for(let y=t.treeFrom,C=y;;){if(_(y))return g(y===C?y:h(C,y,_),"trees","trees",!0);if(y>=e.carry)break;C=y,y=Math.min(e.carry,y>=S&&y<v?v:y+1)}}const x=_=>{let A=_;for(;A>0&&d(A)==="water";)A=Math.max(0,A-1);const S=d(A)==="water"?0:h(-Math.min(_,A+1),-A,v=>d(-v)!=="water")*-1;return{...g(_,"water","water"),dry:s(Math.max(0,S))}},m=(_,A)=>A==="water"?x(_):A==="sand"?g(_,A,"sand"):A==="trees"&&e.trees?g(_,A,"trees"):null;let p=e.carry,M=e.len-e.carry,b=d(p);for(;;){const _=m(p,b);if(_)return _;if(M<=1e-9)return g(p,b,"rest");const A=b==="rough"?t.roughRoll:1,S=Math.min(e.len,p+Math.min(1,M/A));if(d(S)===b){M-=(S-p)*A,p=S,S>=e.len&&(M=0);continue}const y=b,C=h(p,S,w=>d(w)!==y);M-=(C-p)*A,p=C,b=d(C)}}const mr=(n,e={})=>({dist:n,peak:1,fixedPeak:0,roll:1,fixedRoll:0,wind:1,side:0,...e}),pn={types:{normal:mr(1),draw:mr(1,{side:1}),fade:mr(1,{side:-1}),high:mr(.94,{peak:1.35,roll:0,wind:1.3}),low:mr(.84,{fixedPeak:3,fixedRoll:.35,wind:.5})},short:{run:{roll:.75,peak:1.5},chip:{roll:.4,peak:5},flop:{roll:.08,peak:12}},lieDist:{tee:1,fairway:1,fringe:1,green:1,rough:.93,sand:.85,trees:.78},golfers:{bomber:{bulge:.05,lieFactor:1,windFactor:1},surgeon:{bulge:0,lieFactor:1.15,windFactor:1},shaper:{bulge:.1,lieFactor:1,windFactor:1},scrambler:{bulge:.05,lieFactor:.3,windFactor:1},veteran:{bulge:.025,lieFactor:1,windFactor:.35}},part:{min:.4,peak:.5,roll:.2},headwind:.013,tailwind:.008,cross:.012,shortGameYd:45,shortMinYd:2,tapInFt:3,maxCups:60,roughRoll:3,treeFrom:12,passUnder:3.5,putt:{past:{die:.75,normal:2,firm:4},break:.035}},no=Math.PI/180,vs=n=>Math.hypot(n.pin[0]-n.pos[0],n.pin[1]-n.pos[1]),Tf=n=>n.lie==="tee"?0:(n.lie==="sand"||n.lie==="trees")&&n.golfer.id!=="scrambler"?3:1,vo=n=>n.lie==="tee"&&n.geo.hole.par>3?n.geo.hole.tee.heading:Math.atan2(n.pin[0]-n.pos[0],n.pin[1]-n.pos[1])/no,hS=(n,e=pn)=>n.lie!=="green"&&vs(n)<=e.shortGameYd;function pc(n,e,t,i=pn){const s=si[n.golfer.id];return s.carry[e]*(1+s.run[iu(e)])*(1-(1-i.lieDist[n.lie])*i.golfers[n.golfer.id].lieFactor)*i.types[t].dist}function ru(n,e,t=pn){const i=(vo(n)+e.aim)*no,s=Math.sin(i),r=Math.cos(i),a=n.golfer.id,o=si[a],l=g=>Math.max(1,g-(n.geo.heightAt(n.pos[0]+s*g,n.pos[1]+r*g)-n.geo.heightAt(n.pos[0],n.pos[1])));if(e.kind==="short"){const g=t.short[e.type];return{ux:s,uy:r,full:e.length,part:0,length:l(e.length),share:g.roll,peak:g.peak,side:0,bulge:0,windPart:0,clubType:"wedges"}}const c=t.types[e.type],u=iu(e.club),d=pc(n,e.club,e.type,t),h=e.length??d,f=1-h/d;return{ux:s,uy:r,full:d,part:f,length:l(h),side:c.side,bulge:c.side*t.golfers[a].bulge,windPart:c.wind,clubType:u,share:(c.fixedRoll||c.roll*o.run[u]/(1+o.run[u]))+t.part.roll*f,peak:(c.fixedPeak||o.peak[u]*c.peak)*(1-t.part.peak*f)}}function Rf(n,e,t,i,s){const r=Math.hypot(t[0]-n.pos[0],t[1]-n.pos[1]);return{from:n.pos,to:t,len:r,carry:Math.max(0,r-i),bulge:e.bulge*r,peak:e.peak,trees:!s}}function xo(n){const e=vs(n),t=(n.pin[0]-n.pos[0])/e,i=(n.pin[1]-n.pos[1])/e,[s,r]=n.geo.hole.green.tilt,a=Math.sin(r*no),o=Math.cos(r*no);return{feet:e*3,ux:t,uy:i,down:s*(a*t+o*i),right:s*(a*i-o*t)}}const Cf=["bomber","surgeon","scrambler"],qs={odds:{bad:.068,miss:.406,great:.28},power:{miss:.7,great:-.2},clubs:[3.2,1.8,1.5,1.15,1.1,1.05,1,.96,.93,.9,.87,.84,.81],types:{normal:1,draw:1,high:.9,low:.75,run:.8,chip:1,flop:1.5},wind:{normal:.03,draw:.03,high:.06,low:.007,run:0,chip:0,flop:0},lie:{longer:1.9,soft:.15,club:.05,missPower:.3,great:.17},short:{base:.75,perYd:.012,rough:1.5,sand:2.4},putt:{odds:2.6,at:7.5,power:1.75,great:.35,bad:.18,badPerFt:.004},ring:{at150:16,power:1.3,short0:1.1,shortPerYd:.055,lies:{rough:1.4,sand:1.4,trees:1.3}},starGreat:12,golfers:{bomber:{dist:1,ring:1,grass:[.095,.59],woods:1.2,great:1,rough:[.305,.315],sand:[.35,.28],trees:[.36,.27],safe:.5,short:1.15,lieShort:.7,putt:1,star:.05},surgeon:{dist:.93,ring:.77,grass:[.06,.73],woods:.8,great:1.7,rough:[.37,.27],sand:[.45,.23],trees:[.45,.23],safe:.55,short:1,lieShort:1.25,putt:1.1,star:.05},scrambler:{dist:1.03,ring:1,grass:[.103,.567],woods:1.35,great:2,rough:[.15,.5],sand:[.18,.47],trees:[.19,.46],safe:.38,short:.96,lieShort:.65,putt:1.15,star:.05}}},tr=n=>qs.golfers[n]??qs.golfers.scrambler,ss=n=>n/(1+n),qh=n=>n/(1-n),au=(n,e,t)=>{const i=(1-n)*e,s=(1-n-i)*t;return{great:s,good:1-n-i-s,miss:i,bad:n}},Zh=([n,e],t,i,s)=>au(ss(qh(n)*t),ss(qh(1-e/(1-n))*t**i),ss(s));function dS(n,e,t,i,s,r,a){const o=qs,l=o.lie,c=tr(n),u=o.types[t]*(1+(r?0:o.wind[t]*s)),d=r?c.star:1,h=c.great*(r?o.starGreat:1),f=o.clubs[e]*u*(e<3?c.woods:1)*d,g=Zh(c.grass,f,o.power.miss,o.odds.great*f**o.power.great*h);if(i!=="rough"&&i!=="sand"&&i!=="trees"||r&&n==="scrambler")return g;const x=Zh(c[i],o.clubs[e]**l.club*u**l.soft*(a<0?l.longer**-a:c.safe**a)*d,l.missPower,l.great*h),m=Math.max(x.bad,1.1*g.bad),p=Math.min(x.great+x.good,.97*(g.great+g.good));return au(m,1-p/(1-m),x.great/(x.great+x.good))}function fS(n,e,t,i){const s=qs,r=tr(n),a=s.short,o=(t==="sand"?a.sand:t==="rough"?a.rough:1)**r.lieShort,l=(a.base+a.perYd*i)*s.types[e]*o*r.short;return au(ss(s.odds.bad*l),ss(s.odds.miss*l**s.power.miss),ss(s.odds.great*l**s.power.great))}function pS(n,e){const t=qs.putt,i=ss(t.odds*tr(n).putt*(t.at/Math.max(1,e))**t.power),s=(1-i)*Math.min(.5,t.bad+t.badPerFt*e);return{great:i*t.great,good:i*(1-t.great),miss:1-i-s,bad:s}}const mS=(n,e,t,i)=>{const s=qs.ring;return t?s.short0+s.shortPerYd*e:s.at150*(e/150)**s.power*(s.lies[i]??1)*tr(n).ring},qt=n=>"cups"in n,xs=n=>"club"in n,gS=1800,wi={...pn,tapInFt:5,headwind:.013,tailwind:.009,cross:.005,lieDist:{...pn.lieDist,rough:.82,sand:.86,trees:.85},roughRoll:5,putt:{...pn.putt,break:.028},types:{...pn.types,normal:{...pn.types.normal,roll:1},draw:{...pn.types.draw,roll:1.2},high:{...pn.types.high,peak:1.6,wind:1.8},low:{...pn.types.low,wind:.2}},golfers:{...pn.golfers,bomber:{...pn.golfers.bomber,bulge:.08}}},fs={bomber:{name:"Moonshot",words:"Further, higher, cleaner"},surgeon:{name:"Laser",words:"Almost never misses"},scrambler:{name:"Houdini",words:"Through the branches, no bad lie"}},Pf=(n,e="1v1")=>e==="1v1"?1:n===9?3:2,vS={lastHole:2},xS=(n,e,t)=>t?n+vS.lastHole*(e-n):e,Kh={dist:1.1,peak:1.35};function _S(n,e){const t=wi,i=tr(n).dist,s=e&&n==="bomber",r=Object.fromEntries(Object.entries(t.types).map(([a,o])=>[a,{...o,dist:o.dist*i*(s&&a==="draw"?Kh.dist:1),peak:o.peak*(s&&a==="draw"?Kh.peak:1),wind:e?0:o.wind}]));return{...t,types:r,golfers:e&&n==="scrambler"?{...t.golfers,scrambler:{...t.golfers.scrambler,lieFactor:0}}:t.golfers}}let MS={};const _o=(n,e=!1)=>MS[`${n}${e?"*":""}`]??=_S(n,e),Mo=n=>n==="bomber"?"draw":"normal",yo=n=>hS(n,wi)&&n.lie!=="trees";function ou(n){return n.lie==="green"?[]:yo(n)?[{type:"run",on:n.lie!=="sand"},{type:"chip",on:!0},{type:"flop",on:!0}]:[{type:Mo(n.golfer.id),on:!0},{type:"high",on:!0},{type:"low",on:!0}]}const Lf=n=>n.lie!=="green"&&!yo(n),Df=(n,e)=>e===Mo(n),mc=(n,e)=>{const t=si[n];return t.carry[e]*(1+t.run[iu(e)])*tr(n).dist},yS=.15,SS={10:1.08,11:1,12:.92},If=n=>vs(n)<mc(n.golfer.id,12);function Yr(n){if(If(n))return 11;let e=Tf(n);for(let t=e+1,i=vs(n);t<=12;t++)Math.abs(mc(n.golfer.id,t)-i)<Math.abs(mc(n.golfer.id,e)-i)&&(e=t);return e}const bS=n=>{const e=Math.min(10,Math.max(Tf(n),Yr(n)-1));return[e,e+1,e+2]},Nf=Math.PI/180,Uf=n=>Math.atan2(n.pin[0]-n.pos[0],n.pin[1]-n.pos[1])/Nf,wS=n=>((n+180)%360+360)%360-180;function Ff(n,e,t){const i=ru(n,e,t),s=i.windPart*t.golfers[n.golfer.id].windFactor,r=n.wind.v,a=s*(r[0]*i.ux+r[1]*i.uy),o=s*(r[0]*i.uy-r[1]*i.ux),l=i.length*(1+(a<0?t.headwind:t.tailwind)*a),c=l*i.share,u=t.cross*o*(l-c);return{x:e,q:i,F:[n.pos[0]+i.ux*l+i.uy*u,n.pos[1]+i.uy*l-i.ux*u],run:c}}function Of(n,e){const t={kind:"full",club:e.club,type:e.type,aim:e.aim/10+Uf(n)-vo(n)},i=_o(n.golfer.id,e.star),s=vs(n),r=If(n)&&SS[e.club];if(!r&&!(e.star&&e.club===Yr(n)&&Math.abs(pc(n,e.club,e.type,i)/s-1)<=yS))return t;const a=r||1,o=n.geo.heightAt(...n.pin)-n.geo.heightAt(...n.pos);return{...t,length:Math.min(e.star?1/0:pc(n,e.club,e.type,i),Math.max(3,a*(s+o)))}}function gc(n,e,t){const i=_o(n.golfer.id),s=Math.hypot(t[0]-n.pos[0],t[1]-n.pos[1]);if(s>i.shortGameYd)return"far";if(s<i.shortMinYd)return"near";let r={kind:"short",type:e,aim:Math.atan2(t[0]-n.pos[0],t[1]-n.pos[1])/Nf-vo(n),length:s};for(let a=0;a<6;a++)r={...r,length:Math.max(1,r.length+s-ru(n,r,i).length)};return Ff(n,r,i)}const Qh=n=>[Math.round(Math.min(ct.x1-1,Math.max(ct.x0,n[0]))),Math.round(Math.min(ct.y1-1,Math.max(ct.y0,n[1])))];function lu(n,e,t){const i=Qh(t),s=gc(n,e,i);if(typeof s!="string")return{target:i,held:null};let r=t[0]-n.pos[0],a=t[1]-n.pos[1],o=Math.hypot(r,a);o<.5&&(r=n.pin[0]-n.pos[0],a=n.pin[1]-n.pos[1],o=Math.hypot(r,a)||1);for(let l=s==="far"?wi.shortGameYd:wi.shortMinYd;l>0&&l<50;l+=s==="far"?-.5:.5){const c=Qh([n.pos[0]+r/o*l,n.pos[1]+a/o*l]);if(typeof gc(n,e,c)!="string")return{target:c,held:s}}throw new Error("no legal target")}function Bf(n,e){if(xs(e))return Ff(n,Of(n,e),_o(n.golfer.id,e.star));const t=gc(n,e.type,e.target);if(typeof t=="string")throw new Error("arcade shot out of reach");return t}function kf(n,e,t=!1){if(n.lie==="green"||yo(n))return[];const i=Yr(n),s=_o(n.golfer.id,t);return bS(n).map(r=>({club:r,name:bf[r],yards:Math.round(ru(n,Of(n,{type:e,club:r,aim:0,star:t}),s).length),caddie:r===i}))}function ES(n,e){const t=n.golfer.id;return qt(e)?pS(t,vs(n)*3):xs(e)?dS(t,e.club,e.type,n.lie,n.wind.mph,e.star,e.club-Yr(n)):fS(t,e.type,n.lie,Math.hypot(e.target[0]-n.pos[0],e.target[1]-n.pos[1]))}const zf=(n,e)=>!xs(e)||e.star&&n.golfer.id==="scrambler",Hf=(n,e)=>{const{q:t,F:i,run:s}=Bf(n,e);return Rf(n,t,i,s,zf(n,e))},cu=(n,e)=>xs(e)?e:{...e,target:lu(n,e.type,e.target).target};function $f(n,e){const t=cu(n,e),{q:i,F:s,run:r,x:a}=Bf(n,t),o=Rf(n,i,s,r,zf(n,t)),l=uS(n.geo,o,wi);return{target:s,finish:s,ring:mS(n.golfer.id,i.length,!xs(t),n.lie),path:o,stop:l,landing:zi(o,Math.min(o.carry,l.at)),hitsTrees:l.fell||l.end==="trees",club:bf[a.kind==="short"?t.type==="flop"?12:9:a.club],toPin:Math.hypot(l.p[0]-n.pin[0],l.p[1]-n.pin[1])}}const AS={tee:"fairway",fairway:"fairway",fringe:"green",green:"green",rough:"rough",sand:"sand",water:"water",trees:"trees"},Gf=30,TS=(n,e)=>e<=n.len?zi(n,e):[n.to[0]+(n.to[0]-n.from[0])/n.len*(e-n.len),n.to[1]+(n.to[1]-n.from[1])/n.len*(e-n.len)];function Vf(n,e){const t=Hf(n,cu(n,e)),i=t.len+Gf,s=Math.ceil(i),r=[];for(let a=0;a<s;a++){const o=i*a/s,l=i*(a+1)/s,c=(o+l)/2,u=TS(t,c),d=n.geo.lieAt(...u),h=AS[d],f=h==="trees"?n.geo.treeTop(...u)||n.geo.tallest:0,g=Xr(t,c),x=l<=t.carry&&(h!=="trees"||!t.trees||c<=wi.treeFrom||g<wi.passUnder||g>=f),m=r.at(-1);m?.kind===h?(m.to=l,m.height=Math.max(m.height,f),m.clears&&=x):r.push({from:o,to:l,kind:h,height:f,clears:x})}return r}const RS=(n,e,t)=>Xr(Hf(n,cu(n,e)),Math.max(0,t));function Wf(n,e){const{stop:t,path:i,ring:s}=$f(n,e),r=f=>({text:f,tone:"bad"}),a=t.at<=i.carry+.5;if(t.fell)return r(`Hits the trees at ${Math.round(t.at)} yd`);if(t.end==="water")return r(a?"Lands in the water":"Runs into the water");if(t.end==="sand")return r(a?"Lands in sand":"Runs into sand");if(t.end==="trees"||t.lie==="trees")return r(a?"Lands in the trees":"Runs into the trees");const o=Vf(n,e),l=o.filter(f=>f.kind==="water"),c=l.filter(f=>f.to<=i.carry).at(-1),u=l.find(f=>f.from>=t.at-.5),d=u?u.from-t.at:1/0,h=c?Math.round(i.carry-c.to):1/0;return c&&h<=d&&h<=40?{text:`Clears the water by ${h} yd`,tone:h>s?"good":"bad"}:d<=Gf?{text:`Water ${Math.max(1,Math.round(d))} yd past it`,tone:d>s*1.5?"plain":"bad"}:o.some(f=>f.kind==="trees"&&f.clears&&f.to>wi.treeFrom&&Xr(i,(f.from+f.to)/2)>f.height)?{text:"Clears the trees",tone:"good"}:t.lie==="rough"?{text:"Stops in the rough",tone:"plain"}:null}function Xf(n){if(n.lie==="green")return{cups:0,star:!1};if(yo(n)){const e=n.lie==="rough"||n.lie==="sand"?"chip":"run";return{type:e,target:lu(n,e,n.pin).target,star:!1}}return{type:Mo(n.golfer.id),club:Yr(n),aim:n.lie==="tee"&&n.geo.hole.par>3?Math.round(wS(vo(n)-Uf(n))*10)+0:0,star:!1}}const Yf=4.25;function hl(n,e){const{ux:t,uy:i}=xo(n),s=e*Yf/36;return[n.pin[0]+i*s,n.pin[1]-t*s]}const CS=.95,PS=n=>{const{feet:e,right:t}=xo(n);return wi.putt.break*t*e*CS};function vc(n,e){const{ux:t,uy:i}=xo(n),s=e*Yf/36,r=PS(n)/3,a=vs(n);return Array.from({length:25},(o,l)=>{const c=.6*l/24,u=s*c+r*c*c;return[n.pos[0]+t*a*c+i*u,n.pos[1]+i*a*c-t*u]})}function xc(n){const e=xo(n).right,t=Math.abs(e);return t<.4?"Flat":`Falls ${e>0?"right":"left"}, ${t<1.5?"a little":"a lot"}`}const LS=(n,e,t,i,s)=>({geo:n,golfer:{id:e},pos:t.ball,lie:t.lie,pin:i,wind:s});function DS(n){const e=n.phase==="playoff"&&n.playoff?n.playoff.setup:n.course[Math.max(0,Math.min(n.me.holeIndex,n.course.length-1))];return LS(Gi(e.id),n.golfer,n.me,e.pin,e.wind)}let _c=null,Mc=!1;const IS=new URLSearchParams(location.search).get("mute")==="1",uu=n=>{Mc=n&&!IS,Mc?_c?.resume():_c?.suspend()};function di(n,e,t,i,s,r,a=i){const o=Math.ceil(n.sampleRate*t),l=n.createBuffer(1,o,n.sampleRate),c=l.getChannelData(0);for(let f=0;f<o;f++)c[f]=Math.random()*2-1;const u=n.createBufferSource(),d=n.createBiquadFilter(),h=n.createGain();u.buffer=l,d.type="bandpass",d.frequency.setValueAtTime(i,e),d.frequency.exponentialRampToValueAtTime(a,e+t),d.Q.value=s,h.gain.setValueAtTime(r,e),h.gain.exponentialRampToValueAtTime(8e-4,e+t),u.connect(d).connect(h).connect(n.destination),u.start(e)}function jt(n,e,t,i,s,r=t){const a=n.createOscillator(),o=n.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),a.frequency.exponentialRampToValueAtTime(r,e+i),o.gain.setValueAtTime(s,e),o.gain.exponentialRampToValueAtTime(8e-4,e+i),a.connect(o).connect(n.destination),a.start(e),a.stop(e+i)}function _n(n){if(!Mc)return;const e=_c??=new AudioContext,t=e.currentTime+.005;switch(e.state==="suspended"&&e.resume(),n){case"tick":jt(e,t,900,.04,.05);break;case"last5":jt(e,t,660,.07,.07);break;case"card":jt(e,t,420,.06,.04);break;case"wood":di(e,t,.09,2400,1.2,.5,900),jt(e,t,210,.09,.3,120);break;case"iron":di(e,t,.07,3400,1.6,.45,1500),jt(e,t,320,.06,.18,200);break;case"wedge":di(e,t,.1,1900,1,.35,700);break;case"putter":jt(e,t,1250,.05,.12,900);break;case"turf":jt(e,t,120,.12,.35,60),di(e,t,.08,500,.8,.15);break;case"sand":di(e,t,.28,1500,.6,.3,600);break;case"trees":di(e,t,.4,3200,.6,.22,1800),jt(e,t,260,.07,.25,180);break;case"water":jt(e,t,240,.22,.3,720),di(e,t+.03,.45,900,.6,.25,400);break;case"holed":[0,.07,.13,.18].forEach((i,s)=>jt(e,t+i,520-s*40,.05,.16));break;case"big":[523,659,784].forEach((i,s)=>jt(e,t+s*.09,i,.35,.12));break;case"ooh":jt(e,t,330,.5,.16,150),jt(e,t+.02,415,.5,.09,190),di(e,t,.55,620,2.2,.16,260);break;case"cheer":[659,784,988].forEach((i,s)=>jt(e,t+s*.06,i,.3,.11)),di(e,t+.05,.9,1100,.7,.13,2e3);break;case"win":[523,659,784,1046].forEach((i,s)=>jt(e,t+s*.12,i,.5,.13));break;case"loss":[440,392].forEach((i,s)=>jt(e,t+s*.18,i,.4,.1));break}}function Ei(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Pa=(n,e,t)=>{let i=Math.imul(n,374761393)^Math.imul(e,668265263)^Math.imul(t,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},Jh=n=>n*n*n*(n*(n*6-15)+10);function Er(n,e,t=1,i=0){const s=Math.floor(n),r=Math.floor(e),a=Jh(n-s),o=Jh(e-r),l=i?f=>(f%i+i)%i:f=>f,c=Pa(l(s),l(r),t),u=Pa(l(s+1),l(r),t),d=Pa(l(s),l(r+1),t),h=Pa(l(s+1),l(r+1),t);return c+(u-c)*a+(d-c)*o+(c-u-d+h)*a*o}function jh(n,e,t=4,i=1,s=0){let r=.5,a=0,o=0;for(let l=0;l<t;l++)a+=r*Er(n,e,i+l*17,s),o+=r,r*=.5,n*=2,e*=2,s*=2;return a/o}const Ce=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Tn=(n,e,t)=>{const i=Ce((t-n)/(e-n));return i*i*(3-2*i)},Qe=(n,e,t)=>n+(e-n)*t,qf=[31,17],So=[6,7],Zf=[.4,.18],NS=6,dl=[-.58,-.5,.46],US=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){const[a,o]=n[s],[l,c]=n[r];o>t!=c>t&&e<(l-a)*(t-o)/(c-o)+a&&(i=!i)}return i},ed=(n,e,t,i,s)=>{i=Ce(i,0,e-1.001),s=Ce(s,0,t-1.001);const r=i|0,a=s|0,o=i-r,l=s-a,c=a*e+r;return Qe(Qe(n[c],n[c+1],o),Qe(n[c+e],n[c+e+1],o),l)},FS=n=>(e,t)=>{const i=n.detail,s=(e-i.x0)*i.k-.5,r=(t-i.y0)*i.k-.5,a=Math.min(s,r,i.n-1-s,i.n-1-r)/i.k,o=ed(n.HT,n.W,n.L,e-n.B.x0-.5,t-n.B.y0-.5);return a<=0?o:Qe(o,ed(i.DH,i.n,i.n,s,r),Tn(0,3,a))},OS=(n,e,t)=>{let i=1;for(;i<n.length-1&&e[i]<t;)i++;const s=(t-e[i-1])/(e[i]-e[i-1]);return[Qe(n[i-1][0],n[i][0],s),Qe(n[i-1][1],n[i][1],s)]};function BS(n,e){const t=(i,s)=>Ce(Math.floor(s-n.B.y0),0,n.L-1)*n.W+Ce(Math.floor(i-n.B.x0),0,n.W-1);return{...n,H:e,hAt:FS(n),at:i=>OS(n.ext,n.len,i),sd:(i,s)=>{const r=t(i,s)*4;return{fair:n.A[r],green:n.A[r+1],bunk:n.A[r+2],water:n.A[r+3],s:n.K[r],lat:n.K[r+1],can:n.K[r+2],tee:n.K[r+3]}},level:(i,s)=>n.LV[t(i,s)]}}const td=n=>new Fe(n),Bi=(n,e,t)=>new O(n,e,-t),ts=Bi(dl[0],dl[2],dl[1]).normalize(),Wt={uSun:{value:ts},uSunCol:{value:new Fe(1,.83,.57).multiplyScalar(4.5)},uSky:{value:new Fe(.42,.6,1).multiplyScalar(.78)},uGnd:{value:new Fe(.23,.27,.12).multiplyScalar(.9)},uHazeCool:{value:td("#b4cbdb")},uHazeWarm:{value:td("#f1dcb6")},uHazeD:{value:8e-4},uHazeOn:{value:1},uMist:{value:0},uTime:{value:0},uClr:{value:new lt(0,0,0,0)},uWind:{value:.3}},rs=`
uniform vec3 uSun,uSunCol,uSky,uGnd,uHazeCool,uHazeWarm;uniform float uHazeD,uHazeOn,uTime,uWind,uMist;
vec3 haze(vec3 c,vec3 w){vec3 d=w-cameraPosition;float L=length(d);vec3 v=d/L;
 float f=1.-exp(-pow(L*uHazeD,1.4));float s=pow(max(dot(v,uSun)*.5+.5,0.),5.);
 c=mix(c,mix(uHazeCool,uHazeWarm,s*.7)*.80,f*uHazeOn);
 if(uMist>0.)c=mix(c,vec3(.62,.75,.74)*(1.+.5*s),uMist*uHazeOn*(1.-exp(-pow(L*.0082,2.6)))*mix(.50,.04,smoothstep(-2.,21.,w.y-cameraPosition.y)));
 return c;}
vec3 skyCol(vec3 v){float y=max(v.y,0.);
 vec3 c=mix(vec3(.50,.74,1.02),vec3(.07,.25,.80),pow(smoothstep(0.,.62,y),.55))*1.18;
 float s=max(dot(v,uSun),0.);c+=vec3(1.,.86,.62)*(pow(s,8.)*.16+pow(s,220.)*2.);return c;}
`,as=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function kS(){const n=Ve,e=n.shadowmap_pars_fragment,t=e.indexOf("float phi = interleavedGradientNoise"),i=e.indexOf(") * 0.2;",t);t>0&&i>t&&(n.shadowmap_pars_fragment=`${e.slice(0,t)}shadow = 0.0; for (int sy = -1; sy <= 1; sy ++) for (int sx = -1; sx <= 1; sx ++) { vec2 so = vec2(float(sx), float(sy)); shadow += texture(shadowMap, vec3(shadowCoord.xy + so * radius * 0.62, shadowCoord.z)) * (2.0 - abs(so.x)) * (2.0 - abs(so.y)) / 16.0; }${e.slice(i+8)}`);const s="vec3 CustomToneMapping( vec3 color ) { return color; }";n.tonemapping_pars_fragment=n.tonemapping_pars_fragment.replace(s,"vec3 CustomToneMapping( vec3 color ) { color=AgXToneMapping(color);color=pow(max(color,vec3(0.)),vec3(1.20))*1.22;float l=dot(color,vec3(.2126,.7152,.0722));return clamp(mix(vec3(l),color,1.10),0.,1.); }")}const hu=(n,e)=>(n.minFilter=$i,n.magFilter=Xt,n.generateMipmaps=!0,n.anisotropy=e,n.needsUpdate=!0,n);function zS(){const e=new Uint8Array(1048576);for(let i=0;i<512;i++)for(let s=0;s<512;s++){const r=s/512,a=i/512,o=(i*512+s)*4,l=Er(r*32,a*32,40,32);e[o]=255*Ce(.5+(.65*Er(r*128+l*2,a*64,41,64)+.35*Er(r*256,a*128,42,128)-.5)*1.25),e[o+1]=255*Ce(.5+(jh(r*16,a*16,4,43,16)-.5)*1.7),e[o+2]=255*Ce(.5+(jh(r*5,a*5,4,44,5)-.5)*1.9),e[o+3]=255*Er(r*256,a*256,45,256)}const t=new Js(e,512,512);return t.wrapS=t.wrapT=Ur,hu(t,8)}const Kf=n=>{const e=document.createElement("canvas");return e.width=e.height=n,[e,e.getContext("2d",{willReadFrequently:!0})]};function HS(n){const[,e]=Kf(n),t=Ei(12),i=n/1024;e.fillStyle="rgb(52,128,20)",e.fillRect(0,0,n,n),e.lineCap="round";const s=15e3;for(let l=0;l<s;l++){const c=l/s,u=t()*n,d=t()*n,h=(t()-.5)*2.5-1.57+(t()<.12?2:0),f=(13+t()*25)*i,g=(t()-.5)*.9,x=60+c*105+(t()-.5)*80;e.lineWidth=(1.5+t()*1.7)*i,e.strokeStyle=`rgb(${x|0},${t()*255|0},${c*255|0})`;for(const m of[0,u<45*i?n:u>n-45*i?-n:NaN])for(const p of[0,d<45*i?n:d>n-45*i?-n:NaN]){if(Number.isNaN(m)||Number.isNaN(p))continue;const M=u+m,b=d+p;e.beginPath(),e.moveTo(M,b),e.quadraticCurveTo(M+Math.cos(h)*f*.55,b+Math.sin(h)*f*.55,M+Math.cos(h+g)*f,b+Math.sin(h+g)*f),e.stroke()}}const r=new Uint8Array(e.getImageData(0,0,n,n).data.buffer.slice(0));let a=0;for(let l=0;l<r.length;l+=4)a+=r[l];a/=r.length/4;for(let l=0;l<r.length;l+=4)r[l]=Ce(r[l]/a*127.5,0,255);const o=new Js(r,n,n);return o.wrapS=o.wrapT=Ur,hu(o,16)}function $S(){const[,t]=Kf(1024),i=Ei(5),s=(u,d,h)=>{t.save(),t.beginPath(),t.rect(u*512,d*512,512,512),t.clip(),t.translate(u*512+512/2,d*512+512/2),h(),t.restore()};s(0,0,()=>{const u=[];t.strokeStyle="#4b3a28",t.lineCap="round";for(let d=0;d<9;d++){const h=d/9*6.283+i()*.5,f=110+i()*100,g=Math.cos(h)*f*.5,x=Math.sin(h)*f*.5;t.lineWidth=4,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(g+8,x-8,Math.cos(h)*f,Math.sin(h)*f),t.stroke(),u.push([Math.cos(h)*f,Math.sin(h)*f,h],[g,x,h+.6])}for(let d=0;d<6;d++)u.push([(i()-.5)*70,(i()-.5)*70,i()*6]);u.forEach(([d,h,f],g)=>{for(let x=0;x<46;x++){const m=f+(i()+i()+i()-1.5)*2.5,p=34+i()*34,M=x/46,b=11+M*15+i()*12,_=74+i()*26+g%3*4;t.strokeStyle=`hsl(${_} ${34+i()*18}% ${b}%)`,t.lineWidth=1.1+i()*1.1,t.beginPath(),t.moveTo(d,h),t.quadraticCurveTo(d+Math.cos(m)*p*.6,h+Math.sin(m)*p*.6,d+Math.cos(m+.14)*p,h+Math.sin(m+.14)*p+3),t.stroke()}})});const r=(u,d,h,f)=>{for(let g=0;g<d;g++){const x=i()*6.283,m=Math.sqrt(i())*f*(.8+.2*Math.sin(x*5+1)),p=h*(.6+i()*.8);t.save(),t.translate(Math.cos(x)*m,Math.sin(x)*m),t.rotate(i()*6.283),t.fillStyle=u(g/d),t.beginPath(),t.ellipse(0,0,p,p*.46,0,0,6.283),t.fill(),t.restore()}};s(1,0,()=>r(u=>`hsl(${78+i()*28} ${32+i()*16}% ${9+u*17+i()*8}%)`,1500,8.5,232)),s(0,1,()=>{r(()=>`hsl(${88+i()*20} 36% ${10+i()*13}%)`,950,9,215);for(let u=0;u<330;u++){const d=i()*6.283,h=Math.sqrt(i())*212,f=Math.cos(d)*h,g=Math.sin(d)*h,x=52+i()*44,m=.7+i()*.6;for(let p=0;p<5;p++)t.fillStyle=`hsl(0 0% ${x-p*3}%)`,t.beginPath(),t.ellipse(f+Math.cos(p*1.257)*5.4*m,g+Math.sin(p*1.257)*5.4*m,6.4*m,4.6*m,p*1.257,0,6.283),t.fill();t.fillStyle="hsl(0 0% 34%)",t.beginPath(),t.arc(f,g,1.8,0,7),t.fill()}}),s(1,1,()=>{t.fillStyle="#6b5644",t.fillRect(-512/2,-512/2,512,512);for(let u=0;u<1700;u++){const d=(i()-.5)*512,h=(i()-.5)*512,f=12+i()*34;t.fillStyle=`hsl(${16+i()*14} ${16+i()*18}% ${13+i()*36}%)`,t.beginPath(),t.ellipse(d,h,2.5+i()*6,f*.5,0,0,6.283),t.fill()}});const a=t.getImageData(0,0,1024,1024),o=a.data,l=[[46,60,24],[58,80,32],[140,140,140],[107,86,68]];for(let u=0;u<1024;u++)for(let d=0;d<1024;d++){const h=(u*1024+d)*4,f=(d>=512?1:0)+(u>=512?2:0);o[h+3]<24&&(o[h]=l[f][0],o[h+1]=l[f][1],o[h+2]=l[f][2],o[h+3]=0)}const c=new Js(new Uint8Array(o.buffer.slice(0)),1024,1024);return c.colorSpace=gn,hu(c,4)}const GS=n=>n.total>0&&n.carry>0&&n.total-n.carry>n.total*.25;function Qf(n,e,t){if(!e.length)return[];const i=n.hAt,s=e[0],r=e[e.length-1],a=i(s[0],s[1])-t(s[0],s[1]),o=i(r[0],r[1])-t(r[0],r[1]),l=e.map((d,h)=>Bi(d[0],Math.max(d[2]+Qe(a,o,h/Math.max(1,e.length-1)),Math.min(i(d[0],d[1]),d[2]+3))+.04,d[1]));if(l.length>60)return l;const c=[l[0]],u=d=>d>0&&d<l.length-1&&l[d].y<=l[d-1].y&&l[d].y<=l[d+1].y;for(let d=1;d<l.length;d++){const h=l[d-1],f=l[d],g=d<2||u(d-1)?h.clone().multiplyScalar(2).sub(f):l[d-2],x=d>l.length-2||u(d)?f.clone().multiplyScalar(2).sub(h):l[d+1],m=new l0([g,h,f,x]);for(let p=1;p<=4;p++)c.push(m.getPoint((1+p/4)/3))}return c}const Jf=Math.PI/180,ri=(n,e)=>Math.atan2(e[0]-n[0],e[1]-n[1]),jf=n=>Math.atan2(Math.sin(n),Math.cos(n)),VS=(n,e,t)=>.5-.5*(Math.tan(n)/Math.tan(e*Jf/2))-t;function yc(n,e,t,i,s,r,a=0){const o=r==="tee",l=Math.max(0,a-8),c=r==="trees",u=(o?13:c?15:i>60?12.5:Qe(8,11,Tn(12,60,i)))+l,d=1-Tn(640,800,s.h),h=(o?2.9:c?5.6:i>60?2.7:2.5)*(1-.18*d)+l*.16,f=(o?46:i>60?37:41)+(o?2:5)*d+Math.min(8,a)+Ce((a-55)/3,0,9),g=n.course.hAt(...e),x=e[0]-Math.sin(t)*u+Math.cos(t)*(o?.45:.9),m=e[1]-Math.cos(t)*u-Math.sin(t)*(o?.45:.9),p=new O(x,Math.max(g+h,n.course.hAt(x,m)+1.5),-m),M=Math.atan2(g-p.y,u),b=-3.5*Jf,_=(s.h-s.panel-30)/s.h;return{eye:p,yaw:t,pitch:b,fov:f,lift:Ce(VS(M-b,f,_),-.35,.35)}}const WS=(n,e)=>n*3<4||Math.abs(e)<=.4?0:-Math.sign(e)*n*Math.min(.06,.01*Math.abs(e));function io(n,e,t,i=.5){const s=e.x-n.x,r=-(e.z-n.z),a=Math.hypot(s,r)||.01;return{eye:n,yaw:Math.atan2(s,r),pitch:Math.atan2(e.y-n.y,a),fov:t,lift:.5-i}}function $s(n,e,t){return{eye:n.eye.clone().lerp(e.eye,t),yaw:n.yaw+jf(e.yaw-n.yaw)*t,pitch:Qe(n.pitch,e.pitch,t),fov:Qe(n.fov,e.fov,t),lift:Qe(n.lift,e.lift,t)}}function Zs(n,e,t){const i=So[n.kind]*n.scale*n.wide,s=qf[n.kind]*n.scale,r=n.h+s*Zf[n.kind],a=n.h+s,o=e.x,l=-e.z,c=t.x-o,u=-t.z-l,d=c*c+u*u||1;if(Math.hypot(n.x-o,n.y-l)<i+1&&e.y>r-1&&e.y<a+1)return!0;for(let h=0,f=((n.x-o)*c+(n.y-l)*u)/d;h<5;h++){const g=Ce(f+(h-2)*i*.4/Math.sqrt(d),0,1),x=Qe(e.y,t.y,g);if(Math.hypot(n.x-o-c*g,n.y-l-u*g)<i*.9&&x>r&&x<a)return!0}return!1}function Sc(n,e,t){let i=0;const s=Math.atan2(t.x-e.x,e.z-t.z);for(const r of n.trees){const a=r.x-e.x,o=r.y+e.z,l=Math.hypot(a,o);if(l>45)continue;const c=So[r.kind]*r.scale*r.wide,u=r.h+qf[r.kind]*r.scale*Zf[r.kind];Zs(r,e,t)?i+=l<c+1?4:2:l<c+14&&Math.abs(jf(Math.atan2(a,o)-s))<.5&&e.y>u-4&&(i+=1.2*(1-(l-c)/14))}return i}function XS(n,e,t,i,s){const r=Math.hypot(e[0]-t[0],e[1]-t[1]),a=Math.hypot(i[0]-e[0],i[1]-e[1]),o=a>3&&a<r*1.4?ri(e,i):ri(t,e),l=Ce(r*.16,7,24),c=Ce(r*.055,3,11),u=n.course.hAt(...e),d=new O(e[0],u,-e[1]);let h=d,f=1/0;for(const g of[1,.72,.5])for(const x of[1,.6,1.5])for(const m of[0,.3,-.3,.6,-.6,1,-1]){const p=e[0]-Math.sin(o+m)*l*g,M=e[1]-Math.cos(o+m)*l*g,b=new O(p,Math.max(u,n.course.hAt(p,M))+Math.max(2.4,c*x),-M),_=Math.abs(m)*.9+(1-g)*1.2+Math.abs(x-1)*.8;if(_>=f)continue;const A=_+Sc(n.course,b,d);A<f&&(f=A,h=b)}if(f>=2)for(const g of[.35,.5,.8,1.2])for(const x of[.4,.8,2,3])for(let m=0;m<16;m++){const p=((m>>1)+.5)*.39*(m%2?-1:1),M=e[0]-Math.sin(o+p)*l*g,b=e[1]-Math.cos(o+p)*l*g,_=new O(M,Math.max(u,n.course.hAt(M,b))+Math.max(2.2,c*x),-b),A=Math.abs(p)*.5+Math.abs(1-g)+Math.abs(x-1)*.4;if(A>=f)continue;const S=A+Sc(n.course,_,d);S<f&&(f=S,h=_)}return io(h,d,42,Ce((s.h-s.panel)/s.h-.16,.3,.62))}function YS(n,e,t){const i=n.H.green.c,s=[...n.pts.map(r=>[r[0],r[1],20]),[i[0],i[1],24],...n.H.fairway.map(r=>[r[0],r[1],r[2]+6]),...n.H.bunkers.map(r=>[r[0],r[1],Math.max(r[2],r[3])+3]),[0,0,14]];return ep(s,Math.atan2(i[0],i[1]),e,t)}const qS=(n,e,t,i,s,r)=>ep([[e[0],e[1],8],[n.H.green.c[0],n.H.green.c[1],Math.max(n.H.green.a,n.H.green.b)+5],...i.map(a=>[a[0],a[1],6])],ri(e,t),s,r);function ep(n,e,t,i){const s=Math.cos(e),r=Math.sin(e),a=[],o=[];for(const[x,m,p]of n){const M=x*s-m*r,b=x*r+m*s;a.push(M-p,M+p),o.push(b-p,b+p)}const l=Math.min(...a),c=Math.max(...a),u=Math.min(...o),d=Math.max(...o),h=Math.max((d-u)/(1-i.top-i.bottom),(c-l)/(1-2*i.side)/t),f=(l+c)/2,g=u+h*(.5-i.bottom)+(h*(1-i.top-i.bottom)-(d-u))*-.5;return{cx:f*s+g*r,cy:-f*r+g*s,rot:e,span:h}}const ZS=(n,e,t,i)=>{const s=t-n.cx,r=i-n.cy,a=Math.cos(n.rot),o=Math.sin(n.rot);return[.5+(s*a-r*o)/(n.span*e),.5-(s*o+r*a)/n.span]};function tp(n,e,t,i){n.position.copy(e.eye),n.rotation.order="YXZ",n.rotation.set(e.pitch,-e.yaw,0),n.fov=e.fov,n.aspect=t/i,n.clearViewOffset(),e.lift&&n.setViewOffset(t,i,0,e.lift*i,t,i),n.updateProjectionMatrix(),n.updateMatrixWorld()}const gr=new Map,fl=new Map;let La=null;function KS(n){let e=gr.get(n);return e||(La||(La=new Worker(new URL(""+new URL("build-worker-DgrF5evJ.js",import.meta.url).href,import.meta.url),{type:"module"}),La.onmessage=t=>{fl.get(t.data.id)?.(BS(t.data,yt[t.data.id])),fl.delete(t.data.id)}),e=new Promise(t=>fl.set(n,t)),gr.set(n,e),La.postMessage(n),gr.size>4&&gr.delete(gr.keys().next().value),e)}const vr=(n,e,t)=>{const i=new Uint16Array(n.length);for(let r=0;r<n.length;r++)i[r]=b0.toHalfFloat(n[r]);const s=new Js(i,e,t,$n,Wn);return s.minFilter=s.magFilter=Xt,s.needsUpdate=!0,s};function nd(n,e,t,i,s){const r=new Float32Array(e*t*4),a=s/2;for(let o=0;o<t;o++)for(let l=0;l<e;l++){const c=o*e+l,u=n[o*e+Math.max(0,l-1)],d=n[o*e+Math.min(e-1,l+1)],h=n[Math.max(0,o-1)*e+l],f=n[Math.min(t-1,o+1)*e+l],g=(u-d)/2*i,x=(f-h)/2*i,m=1/Math.hypot(g,1,x);let p=0;for(const[M,b]of[[-s,0],[s,0],[0,-s],[0,s],[-a,-a],[a,a],[a,-a],[-a,a]])p+=n[Ce(o+b,0,t-1)*e+Ce(l+M,0,e-1)];r[c*4]=g*m,r[c*4+1]=x*m,r[c*4+2]=n[c],r[c*4+3]=Ce(1-(p/8-n[c])*.5,.42,1)}return r}const QS=n=>({A:vr(n.A,n.W,n.L),M:vr(n.K,n.W,n.L),N:vr(nd(n.HT,n.W,n.L,1,6),n.W,n.L),DA:vr(n.detail.D,n.detail.n,n.detail.n),DN:vr(nd(n.detail.DH,n.detail.n,n.detail.n,n.detail.k,14),n.detail.n,n.detail.n)}),En={uZ:{value:new lt},uZd:{value:new lt(1,0,0,0)},uArrows:{value:0}},np=`
uniform sampler2D tMA,tMM,tMN,tDA,tDN,tNz,tTf;uniform vec4 uB,uDB,uZ,uZd,uFall;uniform float uArrows;
vec3 S(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
float inDetail(vec2 p,out vec2 u){u=(p-uDB.xy)/uDB.z;vec2 e=min(u,1.-u)*uDB.z;return smoothstep(0.,3.,min(e.x,e.y));}
vec4 maskA(vec2 p){vec4 a=texture2D(tMA,(p-uB.xy)/uB.zw);vec2 u;float d=inDetail(p,u);if(d>0.)a=mix(a,texture2D(tDA,u),d);return a;}
vec4 maskN(vec2 p){vec4 a=texture2D(tMN,(p-uB.xy)/uB.zw);vec2 u;float d=inDetail(p,u);if(d>0.)a=mix(a,texture2D(tDN,u),d);return a;}
struct Surf{vec3 c;float can;float grass;vec2 bump;float sand;float green;};
Surf surf(vec2 p,vec3 V,float dist){
 vec4 a=maskA(p),m=texture2D(tMM,(p-uB.xy)/uB.zw);
 vec4 n1=texture2D(tNz,p*.31),n2=texture2D(tNz,p*.043+.37),n3=texture2D(tNz,p*.0071);
 // far away, clumps are squashed flat by the low angle and smear sideways: use clumps drawn out along the hole, and fade them
 float farN=smoothstep(26.,58.,dist)*(1.-smoothstep(.07,.16,V.y));
#if TIER>0
 vec2 fq=vec2(m.y,m.x*.13);n1=mix(n1,texture2D(tNz,fq*.23),farN);n2=mix(n2,texture2D(tNz,fq*.047+.37),farN);
#endif
 float calm=mix(1.,.30,smoothstep(50.,170.,dist));n1=mix(vec4(.5),n1,calm);n2=mix(vec4(.5),n2,mix(calm,1.,.25));
 // real blades, one repeat every 1.9 yd, broken up by a turned copy at another size
 vec3 b1=texture2D(tTf,p*.53).rgb;
#if TIER>0
 vec3 b2=texture2D(tTf,vec2(p.x*.81-p.y*.59,p.x*.59+p.y*.81)*.197).rgb;
#else
 vec3 b2=b1;
#endif
 float up=smoothstep(.10,.22,V.y);float nearF=1.-smoothstep(mix(14.,34.,up),mix(60.,130.,up),dist),midF=1.-smoothstep(60.,240.,dist);
 float blade=mix((b1.r*.62+b2.r*.38)*2.,1.,.80*smoothstep(30.,95.,dist)),rag=(b1.r-.5)*.30*nearF;
 float e=(n2.g-.5)*1.1+(n1.g-.5)*.6;
 float fair=a.x+(n1.g-.5)*.35+rag,green=a.y+rag*.4,bunk=a.z+(n1.g-.5)*.10+(b1.r-.5)*.10*nearF,crk=a.w,tee=m.w+rag*.4;
 float lw=4.6,aa=clamp(max(fwidth(m.y),.001)/lw,.10,.5);
 float tri=abs(fract(m.y/lw*.5)-.5)*2.,lane=smoothstep(.5-aa,.5+aa,tri);
 float lane2=smoothstep(.40,.60,abs(fract((p.x*.92+p.y*.39)/(lw*2.2)*.5)-.5)*2.);
 vec3 fw=mix(S(56.,90.,27.),S(96.,128.,42.),.5+(lane*2.-1.)*.34*(1.-.5*V.y)*mix(1.,.7,nearF)+(lane2-.5)*.10);
 fw*=.86+.28*n3.b+.18*(n2.g-.5)+.12*(n2.b-.5);fw=mix(fw,fw*vec3(1.20,1.03,.72),smoothstep(.60,.95,n2.b)*.45);
 fw*=mix(1.,.30+.70*blade,.92*mix(.45,1.,nearF))*mix(1.,.82+.36*n1.g,midF);fw*=mix(vec3(1.),mix(vec3(.90,1.,.86),vec3(1.16,1.03,.78),b1.g),.55*nearF);
 float div=smoothstep(.80,.86,n1.g)*smoothstep(.55,.75,n2.r)*nearF;fw=mix(fw,S(112.,98.,58.)*(.6+.5*blade),div*.35);
 vec3 ro=mix(S(38.,61.,18.),S(80.,100.,34.),clamp(n1.g*.70+n2.g*.55-.12,0.,1.));ro*=.80+.34*n3.g;ro*=mix(1.,.10+.90*blade,mix(.55,1.,nearF))*mix(1.,.70+.60*n1.g,midF);ro*=mix(vec3(1.),mix(vec3(.86,1.,.84),vec3(1.13,1.03,.78),b2.g),.7*midF);
 // rough close to the tee is kept lighter, with a mown walk that wanders toward the fairway
 float near0=1.-smoothstep(25.,95.,length(p));ro=mix(ro,mix(S(54.,82.,24.),S(86.,108.,38.),n2.g*.6+n3.g*.4)*(.42+.58*blade),near0*.62);
 vec3 cut=mix(fw,ro,.55)*.93;
 // the green is mown along its level lines, lighter up the slope and darker down it, so the bands show which way it falls
 vec2 gd=p-uDB.xy-uDB.z*.5;float fall=dot(gd,uFall.xy),side=dot(gd,vec2(uFall.y,-uFall.x));
 float gs=smoothstep(.40,.60,abs(fract((fall+side*side*.030)/5.2)-.5)*2.);
 vec3 gr=mix(S(72.,112.,40.),S(106.,146.,58.),gs*mix(.45,.9,midF))*(1.-clamp(fall/15.,-1.,1.)*min(.34,.14*uFall.z))*(.93+.14*n3.b);gr*=mix(1.,.72+.28*blade,.8*nearF)*(.95+.10*n1.g);
 vec3 te=mix(S(66.,103.,30.),S(90.,127.,42.),smoothstep(.46,.54,abs(fract(p.x/mix(3.6,4.6,fract(uDB.w*7.))+.25)-.5)*2.));te*=mix(1.,.34+.66*blade,.9*nearF)*(.86+.28*n1.g)*(.9+.2*n2.g);
 float can=min(m.z,1.),roof=smoothstep(1.01,1.25,m.z);vec3 st=mix(S(74.,49.,31.),S(128.,88.,56.),n1.r*.6+n2.g*.4);st*=.50+.55*blade;
 float straw=smoothstep(.30,.62,can+(n2.g-.5)*.55+(n1.g-.5)*.2)*smoothstep(5.,9.,a.x)*(1.-.6*smoothstep(260.,420.,dist))*(1.-roof);
 Surf s;s.c=mix(ro,st,straw);s.grass=1.-straw;s.bump=(vec2(n1.g,n2.g)-.5)*.55+(vec2(b2.r,b1.r)-.5)*.5*nearF;s.sand=0.;s.green=0.;
 float w=max(fwidth(a.x),.10);
 float fc=1.-smoothstep(2.4-w,2.4+w,fair+e*.5);s.c=mix(s.c,cut,fc*(1.-straw));
 float walk=(1.-smoothstep(.9,1.9,abs(m.y-sin(m.x*.055+uDB.x)*2.4*smoothstep(4.,20.,m.x))+(n1.g-.5)*.8))*smoothstep(1.,4.,p.y)*smoothstep(3.,8.,crk)*smoothstep(1.,3.,bunk)*(1.-smoothstep(70.,110.,length(p)));
 s.c=mix(s.c,cut*1.06,walk*.6*(1.-straw));
 float apron=1.-smoothstep(1.1,2.7,tee+e*.9);s.c=mix(s.c,cut*1.03,apron*.85);s.bump*=1.-apron*.4;
 float ff=1.-smoothstep(-w,w,fair);s.c=mix(s.c,fw,ff);s.bump*=1.-ff*.72;s.grass=mix(s.grass,1.,ff);
 // seen this low, bumps in the rough line up into streaks: let them settle with distance
 s.bump*=mix(1.,mix(.30,1.,smoothstep(.10,.40,V.y)),farN*(1.-ff));
 // low rolls in the mown ground, light only
 // capped well under the height of the sun: a steeper roll would turn its back to the light and show as a hard-edged dark oval
 float q0=texture2D(tNz,p*.012).b;vec2 rl=vec2(texture2D(tNz,(p+vec2(1.6,0.))*.012).b-q0,q0-texture2D(tNz,(p+vec2(0.,1.6))*.012).b)*mix(mix(1.2,.4,farN),3.4,ff);s.bump-=rl/sqrt(1.+dot(rl,rl)*22.)*(1.-smoothstep(150.,320.,dist));
 s.c*=1.-.20*midF*(1.-smoothstep(.0,.35,abs(tee-.25)));float ft=1.-smoothstep(-w*.5-.12,w*.5+.12,tee+(n1.g-.5)*.25);s.c=mix(s.c,te,ft);s.bump*=1.-ft*.8;
#if TIER>0
 // a few fallen leaves
 vec2 lc=floor(p*1.4);vec4 lr=fract(sin(vec4(dot(lc,vec2(12.71,31.17)),dot(lc,vec2(26.95,18.33)),dot(lc,vec2(41.92,37.19)),dot(lc,vec2(7.13,15.71))))*4375.85);vec2 lo=fract(p*1.4)-.15-.7*lr.xy;float la=lr.z*6.28;lo=mat2(cos(la),-sin(la),sin(la),cos(la))*lo;
 float lf=step(.80,lr.w+(n3.g-.5)*.3)*(1.-smoothstep(.045,.07,length(lo*vec2(1.,2.1))))*(1.-smoothstep(18.,42.,dist));s.c=mix(s.c,mix(S(132.,84.,38.),S(172.,138.,64.),lr.x),lf*.8*(1.-ft)*(1.-straw));
#endif
 w=max(fwidth(a.y),.05);
 // the edge of the green: a collar cut a little higher, then a thin shaded step down to the putting surface
 float fr=1.-smoothstep(3.-w,3.+w,green);s.c=mix(s.c,mix(fw*.94,S(72.,106.,38.)*(.35+.65*blade),.6),fr);s.bump*=1.-fr*.75;
 float gg=1.-smoothstep(-w,w,green);s.c*=1.-.30*midF*(1.-smoothstep(.0,.30+w,abs(green-.12)));s.c=mix(s.c,gr,gg);s.bump*=1.-gg*.96;s.green=gg;
 float bk=1.-smoothstep(.4,2.0,crk+(n1.g-.5)*1.6);vec3 mud=mix(S(62.,54.,34.),S(108.,94.,62.),n1.g)*(.5+.5*blade);mud=mix(mud,ro,smoothstep(.45,.75,n2.g)*.55);mud*=mix(.38,1.,smoothstep(-.1,1.0,crk+(n1.g-.5)*.5));s.c=mix(s.c,mud,bk*.88*(1.-gg));s.grass*=1.-bk;
 float reed=smoothstep(2.6,1.2,crk)*smoothstep(-.2,.6,crk)*smoothstep(.52,.70,n2.g);s.c=mix(s.c,S(58.,80.,30.)*blade*.8,reed*.6);
 w=max(fwidth(a.z),.05);float lip=1.-smoothstep(.0,.55,abs(bunk-.30));s.c*=1.-lip*.40*midF;
 float sa=1.-smoothstep(-w,w,bunk);float edge=smoothstep(-.9,.1,bunk);vec3 sd=mix(S(188.,167.,128.),S(212.,193.,154.),n2.g*.7+n3.g*.3)*(.90+.16*texture2D(tNz,p*1.7).a);sd*=mix(1.,.62,edge*edge);sd=mix(sd,sd*vec3(.86,.80,.70),smoothstep(-1.1,-.2,bunk));
 float rake=sin(bunk*15.+n2.g*7.);float rk=1.-smoothstep(12.,48.,dist);sd*=1.+rake*.085*rk;
 s.c=mix(s.c,sd,sa);s.sand=sa;s.grass*=1.-sa;s.bump=mix(s.bump,vec2(rake*.22)*rk+(vec2(n1.g,n2.g)-.5)*.22,sa);
 vec4 r1=texture2D(tNz,p*.021+.2);vec3 rc=mix(S(26.,44.,16.),S(66.,86.,34.),smoothstep(.25,.75,r1.g*.6+n2.g*.4))*(.65+.7*n2.g);
 s.c=mix(s.c,rc,roof);s.bump=mix(s.bump,(vec2(n2.g,r1.g)-.5)*2.2,roof);s.can=mix(can,.1,roof);return s;}
vec4 mark(vec2 p,float px){
 vec4 o=vec4(0.);
 if(uZ.z>0.){vec2 d=p-uZ.xy,f=uZd.xy;float al=dot(d,f),ac=d.x*f.y-d.y*f.x,r=length(vec2(ac/uZ.z,al/uZ.w)),rr=min(uZ.z,uZ.w);
  float ln=clamp((.34+px*1.4)/rr,.02,.5),ring=1.-smoothstep(ln*.5,ln*.5+px/rr*1.2+.01,abs(r-1.+ln*.5)),fill=1.-smoothstep(.98,1.,r);
  o=vec4(vec3(.42,.95,.0),max(ring*.95,fill*.26)*uZd.z);}
 return o;}
// putts only: small arrows that drift downhill, faster on a steeper green
float arrows(vec2 p,float px,float dist){vec2 f=uFall.xy;vec2 q=vec2(dot(p,vec2(f.y,-f.x)),dot(p,f))/2.2;float row=floor(q.x);q.y+=row*.5-uTime*.10*uFall.z;float z=clamp(dist/30.,.13,.95);vec2 g=(fract(q)-.5)/z;px/=2.2*z;if(max(abs(g.x),abs(g.y))>.5)return 0.;
 // one, two or three chevrons: gentle, medium, steep
 float w=.030+px*.6,e=px*.8+.02,n=uFall.z<1.3?1.:uFall.z<2.4?2.:3.,o=0.;for(float i=0.;i<3.;i++){if(i>=n)break;float y=g.y-(i-(n-1.)*.5)*.17;o=max(o,1.-smoothstep(w,w+e,abs(y+abs(g.x)*.8-.08)*.78));}return o*(1.-smoothstep(.17,.19,abs(g.x)));}
`,du=(n,e,t)=>({tMA:{value:e.A},tMM:{value:e.M},tMN:{value:e.N},tDA:{value:e.DA},tDN:{value:e.DN},tNz:{value:t.noise},tTf:{value:t.turf},uB:{value:new lt(n.B.x0,n.B.y0,n.W,n.L)},uDB:{value:new lt(n.detail.x0,n.detail.y0,n.detail.r*2,(n.seed*.618%1+1)%1)},uFall:{value:new lt(n.tilt[0],n.tilt[1],n.tilt[2],0)}});function JS(n,e,t,i,s){const r=new Hn,a=n.B,o=new eu({color:16777215});o.defines={TIER:i},o.onBeforeCompile=h=>{Object.assign(h.uniforms,Wt,En,du(n,e,t)),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
`+rs+np).replace("#include <map_fragment>","vec2 P=vec2(vWP.x,-vWP.z);float dist=length(cameraPosition-vWP);vec3 Vw=normalize(cameraPosition-vWP);Surf sf=surf(P,Vw,dist);vec2 st=maskN(P).xy;float sl=smoothstep(.16,.42,length(st))*smoothstep(30.,80.,dist)*sf.grass*(1.-sf.sand)*(1.-sf.green);sf.c=mix(sf.c,S(56.,78.,25.),sl*.7);sf.bump*=1.-sl*.8;sf.c*=mix(1.,.34,smoothstep(.5,.8,length(st))*(1.-sf.sand));diffuseColor.rgb=sf.c;").replace("#include <normal_fragment_begin>","vec4 nh=maskN(P);vec3 wn=vec3(nh.x,0.,nh.y);wn.xz*=1.+sf.green*4.5+sf.sand*1.1;wn.xz+=sf.bump*(1.-smoothstep(120.,500.,dist));wn.y=sqrt(max(.05,1.-dot(nh.xy,nh.xy)));wn=normalize(wn);vec3 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
      float shade=mix(1.12,1.75,smoothstep(.15,.95,sf.can)*(1.-sf.sand))*mix(mix(nh.w,1.,.25),nh.w*1.02,sf.sand);
      float graz=pow(1.-max(dot(wn,Vw),0.),3.),bk=pow(max(dot(-Vw,uSun),0.),2.);
      vec3 open=sf.c*directionalLights[0].color*max(dot(normal,directionalLights[0].direction),0.)*RECIPROCAL_PI;
      outgoingLight=mix(reflectedLight.directDiffuse,open,sf.green*.5)*mix(1.,.86,sf.can)*(1.+sf.grass*(graz*.20+bk*.35))+reflectedLight.indirectDiffuse*shade+sf.c*sf.grass*graz*uSky*.10;
      outgoingLight+=max(open-reflectedLight.directDiffuse,vec3(0.))*vec3(.14,.17,.30)*(1.-smoothstep(60.,220.,dist)*.6);
      float px=(fwidth(P.x)+fwidth(P.y))*.32;
      if(uArrows>0.)outgoingLight=mix(outgoingLight,vec3(1.15),arrows(P,px,dist)*smoothstep(0.,1.,sf.green)*uArrows*.40);
      vec4 zn=mark(P,px);outgoingLight=mix(outgoingLight,zn.rgb*1.25,zn.a);
      outgoingLight=haze(outgoingLight,vWP);
      #include <opaque_fragment>`)};const l=n.detail,c=34,u=4,d=new Map;for(let h=a.y0;h<a.y1;h+=c)for(let f=a.x0;f<a.x1;f+=c){const g=Math.min(c,a.x1-f),x=Math.min(c,a.y1-h);let m=s;for(let y=0;y<=x;y+=2)for(let C=0;C<=g;C+=2){const w=n.sd(f+C,h+y),R=f+C-l.x0,L=h+y-l.y0;(w.water<7||w.bunk<4||w.green<12||w.tee<5)&&(m=Math.min(m,1)),i>0&&(w.bunk<2||w.green<2)&&R>0&&R<l.r*2&&L>0&&L<l.r*2&&(m=.5)}const p=Math.ceil(g/m),M=Math.ceil(x/m),b=p+3,_=`${Math.floor((f-a.x0)/c/u)},${Math.floor((h-a.y0)/c/u)}`,{p:A,ix:S}=d.get(_)??d.set(_,{p:[],ix:[]}).get(_),v=A.length/3;for(let y=-1;y<=M+1;y++)for(let C=-1;C<=p+1;C++){const w=y<0||C<0||y>M||C>p,R=f+Math.min(g,Ce(C,0,p)*m),L=h+Math.min(x,Ce(y,0,M)*m);A.push(R,n.hAt(R,L)-(w?1.2:0),-L)}for(let y=0;y<M+2;y++)for(let C=0;C<p+2;C++){const w=v+y*b+C;S.push(w,w+1,w+b,w+1,w+b+1,w+b)}}for(const{p:h,ix:f}of d.values()){const g=new Rt;g.setAttribute("position",new je(h,3)),g.setAttribute("normal",new je(new Float32Array(h.length).map((m,p)=>p%3===1?1:0),3)),g.setIndex(f);const x=new ut(g,o);x.receiveShadow=!0,r.add(x)}return r}function jS(n,e,t,i,s,r,a,o,l){const c=Ei(9),u=new uf,d=[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0];u.setAttribute("position",new je([-.5,0,0,.5,0,0,-.3,.55,0,.3,.55,0,0,1,0],3)),u.setAttribute("normal",new je(d,3)),u.setIndex([0,1,2,2,1,3,2,3,4]);const h=[],f=[],g=Math.atan2(r[1],r[0]);for(let p=0;p<a;p++){const M=1.2+o*c()**1.35,b=g+(c()-.5)*l,_=i+Math.cos(b)*M,A=s+Math.sin(b)*M,S=n.sd(_,A),v=c(),y=c(),C=Math.sin(_*2.1+A)*Math.sin(A*1.7-_*.6);if(S.bunk<.4||S.water<.8||S.green<.1||S.can>.5&&v<.7)continue;const w=S.tee<.1||S.fair<0,R=w?M>17?0:.016+v*.018:S.green<3?.022:Qe(.05,.14,v)*(1+.45*C)*Tn(-.1,1.4,Math.min(S.tee,S.fair));R<=.004||(h.push(_,n.hAt(_,A)-.01,-A,R),f.push(c()*6.28,(w?.006:.012)*(1+M*.075),y,c()))}u.setAttribute("aO",new mi(new Float32Array(h),4)),u.setAttribute("aS",new mi(new Float32Array(f),4)),u.instanceCount=h.length/4;const x=new eu({side:Nt});x.defines={TIER:1},x.onBeforeCompile=p=>{Object.assign(p.uniforms,Wt,En,du(n,e,t)),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aO,aS;uniform float uTime,uWind;varying vec3 vWP;varying vec2 vT;`).replace("#include <begin_vertex>",`float cs=cos(aS.x),sn=sin(aS.x);vec2 ln=vec2(cos(aS.z*6.28),sin(aS.z*6.28))*aO.w*.55*position.y*position.y;ln.x+=sin(uTime*1.7+aO.x*.6+aO.z*.4)*aO.w*(.05+uWind*.25)*position.y;
       vec3 transformed=vec3(aO.x+position.x*aS.y*cs+ln.x,aO.y+position.y*aO.w,aO.z+position.x*aS.y*sn+ln.y);vWP=transformed;vT=vec2(position.y,aS.w);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec2 vT;
`+rs+np).replace("#include <map_fragment>","vec2 P=vec2(vWP.x,-vWP.z);vec3 Vw=normalize(cameraPosition-vWP);Surf sf=surf(P,Vw,70.);diffuseColor.rgb=sf.c*mix(.72,1.42,vT.x)*mix(.78,1.18,vT.y)*mix(vec3(1.),vec3(1.22,1.08,.66),step(.93,vT.y));").replace("#include <normal_fragment_begin>","vec3 wn=normalize(vec3(0.,1.,0.)+(vec3(sin(vT.y*40.),0.,cos(vT.y*40.)))*.45);vec3 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight*=1.+.3*vT.x*pow(max(dot(-Vw,uSun),0.),2.);outgoingLight=haze(outgoingLight,vWP);
#include <opaque_fragment>`)};const m=new ut(u,x);return m.frustumCulled=!1,m.receiveShadow=!0,m}function eb(n,e,t,i={}){const s=n.length,r=new Float32Array(s*6),a=new Float32Array(s*6),o=new Float32Array(s*6),l=new Float32Array(s*6),c=[];let u=0;const d=n.map((x,m)=>m?u+=x.distanceTo(n[m-1]):0);n.forEach((x,m)=>{const p=n[Math.max(0,m-1)],M=n[Math.min(s-1,m+1)];for(let b=0;b<2;b++){const _=m*2+b;r.set([x.x,x.y,x.z],_*3),a.set([p.x,p.y,p.z],_*3),o.set([M.x,M.y,M.z],_*3),l.set([b*2-1,d[m]/(u||1),d[m]],_*3)}if(m){const b=m*2;c.push(b-2,b-1,b,b-1,b+1,b)}});const h=new Rt;h.setAttribute("position",new xn(r,3)),h.setAttribute("aA",new xn(a,3)),h.setAttribute("aB",new xn(o,3)),h.setAttribute("aS",new xn(l,3)),h.setIndex(c);const f=new Hn,g=[];for(const[x,m,p]of[[e+1.8,657930,i.edge??.3],[e,t,1]]){const M=new Yt({transparent:!0,depthTest:!1,side:Nt,defines:i.dash?{DASH:1}:{},uniforms:{uR:{value:new ke(1,1)},uW:{value:x},uC:{value:new Fe(m)},uA:{value:p},uHead:{value:1}},vertexShader:`attribute vec3 aA,aB,aS;uniform vec2 uR;uniform float uW;varying vec3 vS;void main(){mat4 m=projectionMatrix*viewMatrix;vec4 c=m*vec4(position,1.),a=m*vec4(aA,1.),b=m*vec4(aB,1.);
       vec2 d=(b.xy/max(b.w,.01)-a.xy/max(a.w,.01))*uR;d=length(d)>1e-5?normalize(d):vec2(0.,1.);vS=aS;c.xy+=vec2(-d.y,d.x)*aS.x*uW/uR*c.w;gl_Position=c;}`,fragmentShader:`uniform vec3 uC;uniform float uA,uHead;varying vec3 vS;void main(){if(vS.y>uHead)discard;
       #ifdef DASH
       if(fract(vS.z/9.)>.62)discard;
       #endif
       gl_FragColor=vec4(uC,uA*(1.-smoothstep(.55,1.,abs(vS.x)))*smoothstep(.0,.15,vS.y));
       #include <colorspace_fragment>
       }`}),b=new ut(h,M);b.frustumCulled=!1,b.renderOrder=5,g.push(M),f.add(b)}return{group:f,fade:x=>g.forEach((m,p)=>{m.uniforms.uA.value=(p?1:i.edge??.3)*x,m.visible=x>.01}),head:x=>g.forEach(m=>{m.uniforms.uHead.value=x}),resize:(x,m)=>g.forEach(p=>p.uniforms.uR.value.set(x,m)),dispose:()=>{h.dispose(),g.forEach(x=>x.dispose())}}}class fu{p=[];n=[];u=[];c=[];i=[];quad(e,t,i,s,r,a,o,l){const c=this.p.length/3;for(const[u,d]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const h=[e[0]+t.x*u+i.x*d,e[1]+t.y*u+i.y*d,e[2]+t.z*u+i.z*d];this.p.push(...h),this.n.push(...s(h)),this.u.push((r[0]+.5+u*.49)/2,(r[1]+.5+d*.49)/2),this.c.push(a(h),o,l)}this.i.push(c,c+1,c+2,c,c+2,c+3)}tube(e,t,i,s){const r=this.p.length/3;let a=0;e.forEach((o,l)=>{const c=e[Math.min(l+1,e.length-1)],u=e[Math.max(l-1,0)],d=new O(c[0]-u[0],c[1]-u[1],c[2]-u[2]).normalize(),h=new O(.31,.1,.94).cross(d).normalize(),f=d.clone().cross(h);l&&(a+=Math.hypot(o[0]-e[l-1][0],o[1]-e[l-1][1],o[2]-e[l-1][2]));for(let g=0;g<=i;g++){const x=g/i*6.283,m=Math.cos(x),p=Math.sin(x),M=h.x*m+f.x*p,b=h.y*m+f.y*p,_=h.z*m+f.z*p,A=t[l];this.p.push(o[0]+M*A,o[1]+b*A,o[2]+_*A),this.n.push(M,b,_);const S=a*.11%1.98;this.u.push(.51+.48*(g/i),.51+.48*(S>1?2-S:S)),this.c.push(s,1,0)}if(l)for(let g=0;g<i;g++){const x=r+(l-1)*(i+1)+g,m=x+i+1;this.i.push(x,m,x+1,x+1,m,m+1)}})}build(){const e=new Rt,t=(i,s)=>new je(i,s);return e.setAttribute("position",t(this.p,3)),e.setAttribute("normal",t(this.n,3)),e.setAttribute("uv",t(this.u,2)),e.setAttribute("aC",t(this.c,3)),e.setIndex(this.i),e}}const os=n=>{const e=n()*2-1,t=n()*6.283,i=Math.sqrt(1-e*e);return new O(i*Math.cos(t),e,i*Math.sin(t))};function bc(n,e,t,i,s,r,a,o,l){const c=e();for(let u=0;u<s;u++){const d=os(e).multiplyScalar(i*1.25*Math.sqrt(e())),h=[t[0]+d.x,t[1]+d.y*.6,t[2]+d.z],f=os(e);f.y=f.y*(1-o)+o,f.normalize();const g=os(e).cross(f).normalize(),x=f.clone().cross(g),m=i*(.6+e()*.45);n.quad(h,g.multiplyScalar(m),x.multiplyScalar(m),p=>{const M=[p[0]-t[0],p[1]-t[1]+i*.3,p[2]-t[2]],b=[p[0]-a.c[0],(p[1]-a.c[1])*.6,p[2]-a.c[2]],_=Math.hypot(...M)||1,A=Math.hypot(...b)||1,S=M.map((y,C)=>y/_*l+b[C]/A*.55+(C===1?.22:0)),v=Math.hypot(...S)||1;return S.map(y=>y/v)},r,p=>{const M=Math.hypot(p[0]-a.c[0],p[2]-a.c[2])/a.r,b=Ce((p[1]-a.y0)/(a.y1-a.y0)),_=Ce((p[1]-t[1])/i*.6+.5);return Ce(.12+.58*Math.min(1,M)**1.3+.3*b)*Qe(.34,1.12,_)},0,Ce(c*.75+e()*.25))}}const tb=[{base:.46,r:5.4,limbs:30,gap:.12,top:.8,cone:0,side:0,fork:!1,bend:1.2},{base:.58,r:4.3,limbs:22,gap:.2,top:.6,cone:0,side:.25,fork:!1,bend:2.6},{base:.52,r:6.6,limbs:26,gap:.16,top:1.35,cone:-.5,side:.15,fork:!1,bend:1.6},{base:.27,r:5.2,limbs:42,gap:.08,top:.25,cone:.9,side:0,fork:!1,bend:.6},{base:.44,r:4.9,limbs:34,gap:.12,top:.85,cone:0,side:.1,fork:!0,bend:1.4},{base:.5,r:5.9,limbs:27,gap:.2,top:.9,cone:.1,side:.55,fork:!1,bend:3.4}];function id(n,e,t,i,s){const r=Ei(n),a=Ei(n+1e3),o=new fu,l=30.4,c=r()*6.283,u=(x,m=0)=>{const p=x/l,M=e.bend*.5*Math.sin(p*2.3),b=m*Math.max(0,p-.52)*7.5;return[Math.cos(c)*M+Math.cos(c+1.7)*b,x,Math.sin(c)*M*.7+Math.sin(c+1.7)*b]},d=(x,m,p,M)=>{const b=[],_=[];for(let A=0;A<=11;A++){const S=Qe(m,p,A/11);b.push(u(S,x)),_.push(Qe(M,.05,(A/11)**.85)*(A===0&&m<1?1.45:1))}m<1&&(b[0][1]=-1),o.tube(b,_,s,.85)};d(e.fork?1:0,0,l,.33),e.fork&&d(-1,l*.5,l*.94,.24);const h=l*e.base,f={c:[...u(l*(.5+e.base*.42))],r:e.r,y0:h,y1:l};let g=r()*6;for(let x=0;x<e.limbs;x++){const m=x/(e.limbs-1),p=Qe(h,l*.975,m**.9),M=e.fork?x%2?1:-1:0,b=u(p,M);g+=2.4+(r()-.5)*1.1;const _=Math.sin(Math.PI*Ce(.2+m*.72))**.75,A=1-m*.93,S=e.cone>=0?Qe(_,A,e.cone):Qe(_,Math.min(1,.45+m*.75)*(m>.93?.7:1),-e.cone),v=1-e.side*(.5+.5*Math.cos(g-c))*1.3,y=Math.max(.8,e.r*S*v*(.45+r()**.8*.66)),C=Qe(-.02,.85,m**1.3)*e.top+(r()-.5)*.25;if(r()<(m<.35?e.gap*2.1:e.gap)){r();continue}const R=[b[0]+Math.cos(g)*y,p+y*C,b[2]+Math.sin(g)*y],L=[Qe(b[0],R[0],.55),Qe(p,R[1],.42)-.12*y*.3,Qe(b[2],R[2],.55)];o.tube([b,L,R],[.05+y*.018,.035+y*.01,.02],4,.4);const D=y>4.2?6:y>2.6?4:y>1.5?2:1;for(let I=0;I<D;I++){const F=1-I/D*.66,z=I%2?1:-1,k=I?y*.3*(.6+r()*.6):0,X=[Qe(b[0],R[0],F),F>.55?Qe(L[1],R[1],(F-.55)/.45):Qe(b[1],L[1],F/.55),Qe(b[2],R[2],F)],V=g+z*(.75+r()*.4),J=[X[0]+Math.cos(V)*k,X[1]+k*.22+.15,X[2]+Math.sin(V)*k];k>.8&&o.tube([X,J],[.045,.02],3,.4),bc(o,a,J,i*(.8+r()*.45)*(I?.92:1.05),t,[0,0],f,.3,.75)}}for(const x of e.fork?[1,-1]:[0])bc(o,a,u(x<0?l*.95:l*.995,x),i,t,[0,0],f,.1,.7);for(let x=0;x<7;x++){const m=Qe(l*.16,h,r()),p=u(m),M=r()*6.28,b=.5+r()*1.5;o.tube([p,[p[0]+Math.cos(M)*b,m-.12,p[2]+Math.sin(M)*b]],[.055,.015],3,.5)}return o.build()}function sd(n,e,t,i,s){const r=Ei(n),a=Ei(n+1e3),o=new fu,l=16.4,c=Qe(7,4.4,e),u=[0,l*.6,0],d=l*.42,h={c:u,r:c+.8,y0:l*.16,y1:l};o.tube([[0,-.8,0],[.12,2,.1],[.3,5,-.12],[.15,9.5,.2]],[.52,.36,.3,.12],s,.75);for(let f=0;f<46;f++){const g=os(r);g.y=g.y*.92+.1;const x=.78+.3*Math.sin(Math.atan2(g.z,g.x)*3+n)+r()*.12,m=f%4?x:x*.6,p=[g.x*c*m,u[1]+g.y*d*m,g.z*c*m];f<13&&o.tube([[.2,3.6+r()*3.5,0],[p[0]*.5,Qe(5.5,p[1],.5),p[2]*.5],p],[.2,.11,.03],4,.35),bc(o,a,p,i*Qe(.85,1.3,r()),t,[1,0],h,.25,.8)}return o.build()}const rd=(n,e)=>{let t=0,i=0;for(const s of[n,e]){const r=s.attributes.position;for(let a=0;a<r.count;a++)t=Math.max(t,r.getY(a)),i=Math.max(i,Math.hypot(r.getX(a),r.getZ(a)))}return{near:n,full:e,h:t+.3,r:i+.2}},nb=()=>[...tb.map((n,e)=>rd(id(31+e*11,n,9,.84,7),id(31+e*11,n,17,.7,8))),...[0,1].map(n=>rd(sd(71+n*9,n,9,1.4,7),sd(71+n*9,n,26,1.12,8)))],ip={blending:Cd,blendSrc:bl,blendDst:Sl,blendSrcAlpha:Sl,blendDstAlpha:bl};function ib(n,e,t){const i=Ei(n),s=new fu;for(let r=0;r<t;r++){const a=r*2.4+i(),o=r/t,l=Math.sqrt(1-(o*.96)**2),c=new O(Math.cos(a)*l*(.95+i()*.35),.12+o*.92+i()*.12,Math.sin(a)*l*(.95+i()*.35)),u=new O(c.x,c.y-.1,c.z).normalize();for(let d=0;d<3;d++){const h=u.clone().addScaledVector(os(i),.75).normalize(),f=os(i).cross(h).normalize(),g=.34+i()*.16,x=h.clone().cross(f),m=c.clone().addScaledVector(os(i),.13);s.quad([m.x,m.y,m.z],f.multiplyScalar(g),x.multiplyScalar(g),p=>{const M=new O(p[0],p[1]-.05,p[2]).normalize().addScaledVector(h,.25).normalize();return[M.x,M.y,M.z]},e&&i()<.85?[0,1]:[1,0],p=>Ce(.25+p[1]*.75),0,i())}}return s.build()}const pu=rs+`
uniform vec4 uClr;
// Leaves close to the camera, or between it and the ball, thin out while a shot is playing.
float clr(vec3 w){if(uClr.w<=0.)return 1.;vec3 v=w-cameraPosition,e=uClr.xyz-cameraPosition;float L=max(length(e),.1),s=dot(v,e)/L,r=length(v-e*s/L);
 float k=smoothstep(6.,17.,length(v));if(s<L+1.)k=min(k,smoothstep(1.8,4.2,r));return mix(1.,k,uClr.w);}
vec3 foliage(vec3 alb,vec3 N,float ao,float ex,vec3 W,float bark){vec3 V=normalize(cameraPosition-W);
 float nl=dot(N,uSun),d=clamp((nl+.30)/1.30,0.,1.);d*=d;d=mix(d,max(nl,0.),bark);
 float back=pow(max(dot(-V,uSun)*.8+.2,0.),3.)*(1.-bark);
 vec3 sun=uSunCol*ex*(d*mix(.12,1.,ao)+back*.50*ao);
 vec3 amb=mix(uGnd,uSky,N.y*.5+.5)*mix(.16,1.,ao)*.74;
 return alb*(sun+amb)*mix(vec3(1.),vec3(1.03,1.,.88),ex);}
// colour and brightness vary from tree to tree; above 1.5 the tree is bare
vec3 leafTint(float t){if(t>1.5)return vec3(1.9,1.2,1.1);return mix(vec3(.60,.86,.70),vec3(1.34,1.10,.62),t)*(.84+.34*fract(t*7.31));}`;function wc(n,e={}){const t=e.bake??0;return new Yt({uniforms:{...Wt,tL:{value:n},uH:{value:e.h??30}},side:Nt,alphaToCoverage:!t,...t?{}:ip,defines:{BAKE:t},vertexShader:`attribute vec3 aC;
    #if BAKE==0
     attribute vec4 aT;attribute vec3 aE;
    #endif
    varying vec2 vUv;varying vec3 vN,vW,vC;varying vec4 vT;varying float vE;uniform float uH,uTime,uWind;void main(){vUv=uv;vC=aC;
    #if BAKE>0
     vT=vec4(.5,0.,0.,1.);vE=1.;vN=normalize(mat3(viewMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);
    #else
     vT=aT;vec3 p=position;float f=clamp(p.y/uH,0.,1.);vE=f<.7?mix(aE.x,aE.y,smoothstep(.3,.7,f)):mix(aE.y,aE.z,smoothstep(.7,1.,f));
     float k=(1.-aC.y)*${(e.sway??1).toFixed(2)}*(.4+uWind*1.6);p.x+=(sin(uTime*1.1+aT.z+p.y*.2)*.10+sin(uTime*2.9+aT.z*3.+p.x)*.035)*f*k;
     vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);vN=normalize(mat3(instanceMatrix)*normal);
    #endif
    vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:pu+`uniform sampler2D tL;varying vec2 vUv;varying vec3 vN,vW,vC;varying vec4 vT;varying float vE;
    void main(){vec4 t=texture2D(tL,vUv);vec2 q=vUv*1024.;float lod=max(0.,.5*log2(max(dot(dFdx(q),dFdx(q)),dot(dFdy(q),dFdy(q)))));
    #if BAKE>0
     if(t.a*(1.+lod*.10)<.42)discard;
    #else
     float a=t.a*(1.+lod*.08);float sh=clamp((a-.40)/max(fwidth(a),.0001)+.5,0.,1.);a=mix(sh,clamp(t.a*1.5-.10,0.,1.),smoothstep(.3,1.8,lod));a*=clr(vW)*vT.w;if(vC.y<.5){a*=smoothstep(8.,13.,length(vW-cameraPosition));if(vT.w<.9||(vT.x>1.5&&vC.z<.72))discard;}if(a<.06)discard;
    #endif
    vec3 alb=t.rgb;
    #if BAKE==1
     gl_FragColor=vec4(sqrt(alb*(vC.y>.5?1.:.60+.80*vC.z)),1.);
    #elif BAKE==2
     gl_FragColor=vec4(normalize(vN).xy*.5+.5,vC.y>.5?vC.x*.45:.02+vC.x*.98,1.);
    #else
     if(vUv.x<.5&&vUv.y>.5&&t.r>.10&&abs(t.r-t.g)<.03){float h=vT.y;vec3 f=h<.38?vec3(.80,.07,.30):h<.60?vec3(.90,.30,.50):h<.74?vec3(.94,.90,.90):vec3(.72,.05,.10);alb=f*(.25+.9*t.r);}
     else if(vC.y<.5)alb*=(.60+.80*vC.z)*leafTint(vT.x);
     else alb*=vec3(.96,.90,.86);
     vec3 c=foliage(alb,normalize(vN),vC.x,vE,vW,vC.y);gl_FragColor=vec4(haze(c,vW),a);${as}
    #endif
    }`})}function sb(n,e,t,i){const r=e.length,a=128,o=(x,m)=>{const p=new Vn(x,m,{generateMipmaps:!0,minFilter:$i,magFilter:Xt,colorSpace:pi,samples:4});return p.texture.anisotropy=4,p},l=[o(i[0]*8,i[1]*r),o(i[0]*8,i[1]*r)],c=[o(a*r,a),o(a*r,a)],u=n.toneMapping,d=n.autoClear,h=new Fe,f=n.getClearAlpha();n.getClearColor(h),n.toneMapping=ti,n.autoClear=!1,n.setClearColor(0,0);const g=new Jd;for(const x of[0,1]){const m=wc(t,{bake:x+1});for(const p of[l[x],c[x]])p.scissorTest=!1,p.viewport.set(0,0,p.width,p.height),n.setRenderTarget(p),n.clear();e.forEach((p,M)=>{const b=new ut(p.full,m);b.frustumCulled=!1,g.add(b);const _=(S,v,y,C,w,R)=>{R.updateMatrixWorld(),S.viewport.set(v,y,C,w),S.scissor.set(v,y,C,w),S.scissorTest=!0,n.setRenderTarget(S),n.render(g,R)};for(let S=0;S<8;S++){const v=S/8*6.28318,y=new kr(-p.r,p.r,p.h,-1,.1,100);y.position.set(Math.sin(v)*40,0,Math.cos(v)*40),y.lookAt(0,0,0),_(l[x],S*i[0],M*i[1],i[0],i[1],y)}const A=new kr(-p.r,p.r,p.r,-p.r,.1,100);A.position.set(0,60,0),A.up.set(0,0,-1),A.lookAt(0,0,0),_(c[x],M*a,0,a,a,A),g.remove(b)}),m.dispose()}return n.setRenderTarget(null),n.setClearColor(h,f),n.toneMapping=u,n.autoClear=d,{alb:l[0].texture,nrm:l[1].texture,top:c[0].texture,topN:c[1].texture,cols:8,rows:r,models:e,dispose:()=>[...l,...c].forEach(x=>x.dispose())}}function rb(n,e,t=!0){return new Yt({uniforms:{...Wt,tA:{value:n.alb},tN:{value:n.nrm}},alphaToCoverage:t,...ip,side:Nt,defines:e?{BLEND:1}:{},vertexShader:`attribute vec4 aP,aD;attribute vec3 aE;attribute vec2 aM;varying vec2 vUv,vUw;varying vec3 vW,vR,vF,vUp;varying float vE,vTi,vB,vM,vO;
    void main(){float mir=sign(aM.y);vO=abs(aM.y);vec3 o=aP.xyz;vec3 d=cameraPosition-o;float az=atan(d.x,d.z);float g=(az-aD.w)*mir/6.28318*${n.cols}.;float k0=floor(g);vB=smoothstep(.30,.70,g-k0);
     float k=mod(k0,${n.cols}.),k1=mod(k0+1.,${n.cols}.);
     vec3 R=normalize(vec3(d.z,0.,-d.x));vec3 cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec3 up=normalize(mix(vec3(0.,1.,0.),cu,.45*smoothstep(.15,.8,normalize(d).y)));
     vec3 w=o+R*position.x*aD.x*aP.w+up*(position.y*(aD.y+1.)-1.)*aP.w;
     float px=position.x*mir;float v=(aD.z+.004+position.y*.992)/${n.rows}.;vUv=vec2((k+px*.496+.5)/${n.cols}.,v);vUw=vec2((k1+px*.496+.5)/${n.cols}.,v);
     float f=position.y;vE=f<.5?mix(aE.x,aE.y,f/.5):mix(aE.y,aE.z,(f-.5)/.5);vTi=aM.x;vM=mir;vR=R;vUp=up;vF=cross(R,up);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:pu+`uniform sampler2D tA,tN;varying vec2 vUv,vUw;varying vec3 vW,vR,vF,vUp;varying float vE,vTi,vB,vM,vO;
    void main(){vec4 t=texture2D(tA,vUv),n=texture2D(tN,vUv);
    #ifdef BLEND
     t=mix(t,texture2D(tA,vUw),vB);n=mix(n,texture2D(tN,vUw),vB);
    #else
     if(vB>.5){t=texture2D(tA,vUw);n=texture2D(tN,vUw);}
    #endif
    #ifdef BLEND
     float a=mix(clamp(t.a*1.5-.12,0.,1.),clamp((t.a-.46)*5.+.5,0.,1.),smoothstep(0.,.12,1.-abs(vB*2.-1.)));
    #else
     float a=clamp(t.a*1.5-.12,0.,1.);
    #endif
     if((vTi>1.5||vO<.9)&&t.r<t.g*1.01)discard;a*=clr(vW)*vO;if(a<.06)discard;t.rgb/=max(t.a,.05);n.xyz/=max(n.a,.05);
     vec2 q=(n.xy*2.-1.)*vec2(vM,1.);vec3 N=normalize(vR*q.x+vUp*q.y+vF*sqrt(max(.02,1.-dot(q,q))));
     vec3 alb=t.rgb*t.rgb;float bark=smoothstep(.98,1.12,alb.r/max(alb.g,.001));alb*=mix(leafTint(vTi),vec3(.96,.90,.86),bark);
     vec3 col=foliage(alb,N,clamp(n.z,0.,1.),vE,vW,bark);gl_FragColor=vec4(haze(col,vW),a);${as}
    }`})}function ab(n){return new Yt({uniforms:{...Wt,tA:{value:n.top},tN:{value:n.topN}},transparent:!1,side:Nt,vertexShader:`attribute vec4 aP,aD;attribute vec3 aE;attribute vec2 aM;varying vec2 vUv;varying vec3 vW;varying float vE,vTi,vC,vS;
    void main(){float c=cos(aD.w),s=sin(aD.w);vec2 q=vec2(position.x,position.y*2.-1.);vec2 r=vec2(c*q.x+s*q.y,-s*q.x+c*q.y)*aD.x*aP.w;vec3 w=aP.xyz+vec3(r.x,aD.y*aP.w*.8,r.y);
     vUv=vec2((aD.z+q.x*.49+.5)/${n.rows}.,-q.y*.49+.5);vE=aE.z;vTi=aM.x;vC=c;vS=s;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:pu+`uniform sampler2D tA,tN;varying vec2 vUv;varying vec3 vW;varying float vE,vTi,vC,vS;
    void main(){vec4 t=texture2D(tA,vUv),n=texture2D(tN,vUv);if(t.a<.35)discard;t.rgb/=t.a;n.xyz/=max(n.a,.05);vec2 q=n.xy*2.-1.;float up=sqrt(max(.02,1.-dot(q,q)));vec2 e=vec2(q.x,-q.y);
     vec3 N=vec3(vC*e.x+vS*e.y,up,-vS*e.x+vC*e.y);vec3 alb=t.rgb*t.rgb*leafTint(vTi);vec3 col=foliage(alb,N,clamp(n.z,0.,1.),vE,vW,0.);gl_FragColor=vec4(col,1.);${as}
    }`})}function ob(n){return new Yt({uniforms:{...Wt,tA:{value:n.alb}},side:Nt,vertexShader:`attribute vec4 aP,aD;attribute vec2 aM;uniform vec3 uSun;varying vec2 vUv;void main(){float az=atan(uSun.x,uSun.z);float g=(az-aD.w)*aM.y/6.28318*${n.cols}.;float k=mod(floor(g+.5),${n.cols}.);vec3 R=normalize(vec3(uSun.z,0.,-uSun.x));
     vec3 w=aP.xyz+R*position.x*aD.x*aP.w+vec3(0.,(position.y*(aD.y+1.)-1.)*aP.w,0.);vUv=vec2((k+position.x*aM.y*.496+.5)/${n.cols}.,(aD.z+.004+position.y*.992)/${n.rows}.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:"uniform sampler2D tA;varying vec2 vUv;void main(){if(texture2D(tA,vUv).a<.40)discard;gl_FragColor=vec4(1.);}"})}function lb(n,e,t){if(!n.bodies.length)return null;const i=[],s=[];for(const l of n.bodies)if(l.creek){const c=l.line,u=i.length/3;c.forEach((d,h)=>{const f=c[Math.max(0,h-1)],g=c[Math.min(c.length-1,h+1)],x=g[0]-f[0],m=g[1]-f[1],p=Math.hypot(x,m)||1,M=l.w+3;for(const b of[-1,1])i.push(d[0]-m/p*M*b,l.level[h],-(d[1]+x/p*M*b));if(h){const b=u+h*2;s.push(b-2,b,b-1,b-1,b,b+1)}})}else{const u=l.level[0];for(let d=l.box.y0;d<l.box.y1;d+=5)for(let h=l.box.x0;h<l.box.x1;h+=5){if(n.sd(h+5/2,d+5/2).water>7&&!US(l.poly,h+5/2,d+5/2))continue;const f=i.length/3;i.push(h,u,-d,h+5,u,-d,h+5,u,-d-5,h,u,-d-5),s.push(f,f+1,f+2,f,f+2,f+3)}}const r=new Rt;r.setAttribute("position",new je(i,3)),r.setIndex(s),r.computeBoundingSphere();const a=new Yt({side:Nt,transparent:!0,uniforms:{...Wt,...du(n,e,t)},vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:rs+`uniform sampler2D tNz,tMN,tMM,tDN,tMA;uniform vec4 uB,uDB;varying vec3 vW;
    void main(){vec2 P=vec2(vW.x,-vW.z),uv=(P-uB.xy)/uB.zw,du=(P-uDB.xy)/uDB.z;vec2 de=min(du,1.-du)*uDB.z;float gh=texture2D(tMN,uv).z;float di=smoothstep(0.,3.,min(de.x,de.y));if(di>0.)gh=mix(gh,texture2D(tDN,du).z,di);
     float dep=vW.y-gh;float L=length(cameraPosition-vW);vec3 V=(cameraPosition-vW)/L;
     float k=1.-smoothstep(50.,380.,L)*.8;vec2 t=vec2(uTime*.02,uTime*.013)*(.5+uWind*1.6);
     vec2 n=texture2D(tNz,P*.05+t).gb+texture2D(tNz,P*.13-t*1.7).gb+texture2D(tNz,P*.37+t.yx*2.3).gb*.6-1.3;float rip=.45+uWind*.9;vec3 N=normalize(vec3(n.x*.075*k*rip,1.,n.y*.075*k*rip));
     vec3 R=reflect(-V,N);R.y=abs(R.y);float F=clamp((.03+.97*pow(1.-max(dot(N,V),0.),5.))*1.05+.05,0.,1.);
     float az=atan(R.x,R.z);vec3 tree=mix(vec3(.022,.040,.015),vec3(.085,.115,.040),texture2D(tNz,vec2(az*2.6,R.y*1.4)).g);
     float line=.40+(texture2D(tNz,vec2(az*.9,.31)).g-.5)*.34+(texture2D(tNz,vec2(az*3.7,.67)).g-.5)*.16;float sf=mix(.30,.07,smoothstep(20.,140.,L));float up=smoothstep(line-sf,line+sf,R.y);
     vec3 refl=mix(tree*2.1,mix(skyCol(R),vec3(dot(skyCol(R),vec3(.3,.5,.2))),.38)*vec3(.74,.80,.78),up);float gl=pow(max(dot(R,uSun),0.),260.)*3.5;
     vec3 body=mix(vec3(.105,.088,.046),vec3(.018,.034,.026),smoothstep(0.,1.0,dep));
     float sh=mix(1.,.5,min(1.,texture2D(tMM,uv).z));vec3 c=mix(body*1.5*sh,refl,F)+gl*uSunCol*.3*sh;
     float wv=(texture2D(tNz,vec2(P.x*.22+P.y*.05,P.y*.62)+t*3.).g-.5)+(texture2D(tNz,vec2(P.x*.5,P.y*1.3-P.x*.1)-t*4.).g-.5)*.6;c*=1.+wv*.42*k*rip*1.6;
     // from straight above: green shallows, a deep middle, patches of wind and the sky's light toward one side
     if(V.y>.93){float ins=max(0.,-texture2D(tMA,uv).a+(texture2D(tNz,P*.05).g-.5)*3.);float q=texture2D(tNz,P*.010).b*.6+texture2D(tNz,P*vec2(.02,.06)).g*.4;
      c=mix(vec3(.080,.105,.052),mix(vec3(.030,.075,.082),vec3(.075,.150,.170),smoothstep(.30,.72,q)),smoothstep(0.,7.,ins))*sh*1.25;c*=mix(.55,1.,smoothstep(.0,1.6,ins));}
     float foam=(1.-smoothstep(.0,.08,dep))*smoothstep(.5,.75,texture2D(tNz,P*.6+t).g);c=mix(c,vec3(.45,.47,.40),foam*.35);
     gl_FragColor=vec4(haze(c,vW),smoothstep(-.01,.32,dep)*.97);${as}
    }`}),o=new ut(r,a);return o.renderOrder=1,o}const cb={med:{n:1,dpr:1.5,near:42,shadow:2048,coarse:2.5,blades:22e3,tile:[192,384],turf:1024},low:{n:0,dpr:1,near:0,shadow:1024,coarse:5,blades:0,tile:[112,256],turf:512}},ad="varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",ub=n=>{const e=t=>t**1.3*(1-t);return e(n)/e(1.3/2.3)};class hb{renderer;scene=new Jd;camera=new An(38,1,.1,5e3);spec;tier;course=null;pin=[0,0];w=1;h=1;ball=new Hn;rivalBall=new Hn;flag;pinGroup=new Hn;flagYaw=0;f0;hole=new Hn;shared;leaf;atlas;sun;ground=null;nearM=[];imp=null;all=null;tops=null;blades=null;lines=new Set;lodAt=new O(1e9,0,0);pxScale=1;bare=new Hn;keep=[];clear=[];constructor(e,t){kS(),this.tier=t;const i=this.spec=cb[t],s=this.renderer=new y_({canvas:e,antialias:!0,powerPreference:"high-performance"});s.toneMapping=kc,s.shadowMap.enabled=!0,s.shadowMap.type=Ar,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1,this.shared={noise:zS(),turf:HS(i.turf)},this.leaf=$S(),this.atlas=sb(s,nb(),this.leaf,i.tile);const r=this.sun=new x0(new Fe(1,.82,.56),13);r.castShadow=!0,r.shadow.mapSize.set(i.shadow,i.shadow),r.shadow.bias=-.0016,r.shadow.normalBias=1.1,r.shadow.radius=2.2,this.scene.add(r,r.target,new m0(new Fe(.42,.6,1),new Fe(.26,.28,.14),2.2),this.hole,this.bare,this.pinGroup,this.ball,this.rivalBall),this.backdrop();const a=d=>new vh({roughness:.45,...d}),o=new Cr(.034,24,18);for(const[d,h,f]of[[this.ball,16316660,!0],[this.rivalBall,13624575,!1]]){const g=new ut(o,a({color:h,roughness:.28})),x=new ut(new ja(.05,20).rotateX(-Math.PI/2),new Os({color:659974,transparent:!0,opacity:.45,depthWrite:!1}));g.position.y=.034,x.position.y=.006,d.add(g,x),d.visible=f}const l=new ut(new Rr(.022,.022,2.5,8),a({color:16184034})),c=new Xs(.95,.6,22,5);l.position.y=1.25,this.flag=new ut(c,new Os({color:14827551,side:Nt,vertexColors:!0,toneMapped:!1,fog:!1})),this.flag.position.set(.48,2.18,0),this.f0=c.attributes.position.array.slice(),c.setAttribute("color",new xn(new Float32Array(this.f0.length).fill(1),3));const u=new ut(new ja(.075,20).rotateX(-Math.PI/2),new Os({color:1052680}));u.position.y=.012,this.pinGroup.add(l,this.flag,u)}backdrop(){const e={value:this.shared.noise},t=(a,o)=>{a.renderOrder=o,a.frustumCulled=!1,this.bare.add(a)},i=new ut(new Xs(6e3,6e3).rotateX(-Math.PI/2),new Yt({uniforms:{...Wt,tNz:e},vertexShader:ad,fragmentShader:rs+`uniform sampler2D tNz;varying vec3 vW;void main(){float n=texture2D(tNz,vW.xz*.012).g*.6+texture2D(tNz,vW.xz*.05).g*.4;gl_FragColor=vec4(haze(vec3(.030,.052,.016)*(.4+1.5*n)*1.6,vW),1.);${as}}`}));i.name="far",t(i,0);const s=new ut(new Rr(1,1,1,160,1,!0),new Yt({side:tn,transparent:!0,depthWrite:!1,uniforms:{...Wt,tNz:e},vertexShader:ad,fragmentShader:rs+`uniform sampler2D tNz;varying vec2 vU;varying vec3 vW;void main(){float r=texture2D(tNz,vec2(vU.x*3.,.21)).b*.42+texture2D(tNz,vec2(vU.x*17.,.6)).g*.10+texture2D(tNz,vec2(vU.x*70.,.8)).g*.05+.30;float a=1.-smoothstep(r-.012,r+.012,vU.y);if(a<.01)discard;vec3 c=vec3(.040,.066,.030)*(.5+1.1*texture2D(tNz,vec2(vU.x*60.,vU.y*6.)).g);gl_FragColor=vec4(haze(c,vW),a);${as}}`}));s.name="hills",s.scale.set(1150,150,1150),t(s,-1);const r=new ut(new Cr(3e3,48,24),new Yt({side:tn,depthWrite:!1,uniforms:{...Wt,tNz:e},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:rs+`uniform sampler2D tNz;varying vec3 vD;float cl(vec2 p){return texture2D(tNz,p).b*.60+texture2D(tNz,p*3.1+.3).g*.26+texture2D(tNz,p*9.7).g*.14;}
      void main(){vec3 v=normalize(vD);vec3 c=skyCol(v);vec2 p=v.xz/(v.y+.13)*.055+vec2(uTime*.0002,.13);float d=cl(p),cov=smoothstep(.475,.60,d);vec2 hp=v.xz/(v.y+.30);float hi=texture2D(tNz,vec2(dot(hp,vec2(.8,.6))*.10,dot(hp,vec2(-.6,.8))*.42)+uTime*.0001).b*.6+texture2D(tNz,hp*vec2(.7,1.9)*.35).g*.4;c=mix(c,vec3(1.12,1.16,1.22),smoothstep(.46,.78,hi)*.42*smoothstep(.02,.22,v.y));float lit=clamp((d-cl(p+uSun.xz*.012))*5.+.62,0.,1.);
       vec3 cc=mix(vec3(.66,.72,.82),vec3(1.26,1.20,1.12)*(1.+.25*pow(max(dot(v,uSun),0.),3.)),lit);float fade=smoothstep(.01,.10,v.y);c=mix(c,cc,cov*fade*.85);c=mix(c,vec3(.74,.86,.96),(1.-smoothstep(.0,.16,v.y))*.5);gl_FragColor=vec4(c,1.);${as}}`}));t(r,-2)}setHole(e,t,i){this.course!==e&&(this.course=e,this.build(e)),this.pin=t,Wt.uWind.value=i?i.mph/15:.3,this.pinGroup.position.copy(this.at(t)),this.flagYaw=i?Math.atan2(i.v[1],i.v[0]):0,this.shade(t),this.lodAt.set(1e9,0,0)}flagIn(e){this.lifted=!e,this.pinGroup.children.forEach((t,i)=>{i<2&&(t.visible=e)}),this.pinShade.visible=e,e||this.pinGroup.scale.setScalar(1)}lifted=!1;pinShade=new ut(new Rt,new Os({color:727557,transparent:!0,opacity:.42,depthWrite:!1,side:Nt}));shade(e){const t=this.course,i=Math.hypot(ts.x,ts.z),s=-ts.x/i,r=ts.z/i,a=Math.min(6,2.5*i/ts.y),o=14,l=[],c=[];for(let d=0;d<=o;d++){const h=d/o,f=e[0]+s*a*h,g=e[1]+r*a*h;for(const x of[-1,1]){const m=x*.032+(h>.74&&x>0?.62:0),p=f-r*m,M=g+s*m;l.push(p,t.hAt(p,M)+.03,-M)}d&&c.push(d*2-2,d*2-1,d*2,d*2-1,d*2+1,d*2)}const u=this.pinShade.geometry;u.setAttribute("position",new je(l,3)),u.setIndex(c),u.computeBoundingSphere(),this.pinShade.parent||this.scene.add(this.pinShade)}disposeHole(){this.hole.traverse(e=>{if(e instanceof ut){this.nearM.includes(e)||e.geometry.dispose();const t=e.material;this.keep.includes(t)||t.dispose(),e instanceof Ma&&e.dispose()}}),this.hole.clear(),this.ground&&Object.values(this.ground).forEach(e=>e.dispose()),this.nearM=[],this.blades=null}build(e){this.disposeHole();const t=this.spec,i=this.renderer,s=this.ground=QS(e),r=this.hole;r.add(JS(e,s,this.shared,t.n,t.coarse));const a=lb(e,s,this.shared);a&&r.add(a);const o=[(e.B.x0+e.B.x1)/2,(e.B.y0+e.B.y1)/2],l=e.HT.reduce((v,y)=>Math.min(v,y),0)-3;this.bare.getObjectByName("far").position.y=l,this.bare.getObjectByName("hills").position.set(o[0],l+62,-o[1]);const c=e.far.filter(v=>v.rim),u=(v,y=v?.length??e.trees.length+c.length)=>{const C=new uf;C.setAttribute("position",new je([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),C.setIndex([0,1,2,0,2,3]);for(const[w,R]of[["aP",4],["aD",4],["aE",3],["aM",2]])C.setAttribute(w,new mi(new Float32Array(y*R),R));return v?.forEach((w,R)=>this.write(C,R,w)),C.instanceCount=v?y:0,C};this.imp=new ut(u(null),rb(this.atlas,t.n>0));const d=u(e.trees);this.all=new ut(d,new Os({colorWrite:!1,depthWrite:!1,side:Nt})),this.all.castShadow=!0,this.all.customDepthMaterial=ob(this.atlas),this.all.visible=!1,this.tops=new ut(u([...e.trees,...e.far]),ab(this.atlas)),this.tops.visible=!1;for(const v of[this.imp,this.all,this.tops])v.frustumCulled=!1,r.add(v);t.near&&(this.nearM=this.atlas.models.map((v,y)=>{const C=Math.max(1,[...e.trees,...c].filter(L=>this.row(L)===y).length),w=v.near.clone();w.setAttribute("aT",new mi(new Float32Array(C*4),4)),w.setAttribute("aE",new mi(new Float32Array(C*3),3));const R=new Ma(w,wc(this.leaf,{h:v.h}),C);return R.frustumCulled=!1,R.visible=!1,r.add(R),R})),this.shrubs(e),this.stones(e),this.teeMarkers(e);const h=this.sun,f=h.shadow.camera,g=Bi(o[0],l,o[1]);h.target.position.copy(g),h.position.copy(g).addScaledVector(ts,600),h.updateMatrixWorld(),h.target.updateMatrixWorld();const x=new rt().lookAt(h.position,g,new O(0,1,0)).setPosition(h.position).invert(),m=new Wi,p=e.pts.map(v=>v[0]),M=e.pts.map(v=>v[1]),b=Math.max(e.B.x0,Math.min(...p)-95),_=Math.min(e.B.x1,Math.max(...p)+95),A=Math.min(e.B.y1,Math.max(...M)+75);for(const v of[b,_])for(const y of[-50,A])for(const C of[l,l+45])m.expandByPoint(Bi(v,C,y).applyMatrix4(x));f.left=m.min.x,f.right=m.max.x,f.bottom=m.min.y,f.top=m.max.y,f.near=10,f.far=1400,f.updateProjectionMatrix(),this.all.visible=!0,i.shadowMap.needsUpdate=!0;const S=new ke;i.getSize(S),this.camera.position.set(0,900,0),this.camera.lookAt(0,0,-1),this.camera.updateMatrixWorld(),i.render(this.scene,this.camera),this.all.visible=!1,i.shadowMap.needsUpdate=!1}row=e=>e.kind?NS+e.v:e.v;write(e,t,i){const s=e.attributes,r=this.atlas.models[this.row(i)];s.aP.setXYZW(t,i.x,i.h,-i.y,i.scale),s.aD.setXYZW(t,r.r*i.wide,r.h,this.row(i),i.rot),s.aE.setXYZ(t,...i.exp),s.aM.setXY(t,i.tint,(i.rot>3.14?-1:1)*(e===this.imp?.geometry?this.see(i):1))}shrubs(e){const t=wc(this.leaf,{h:2,sway:.3}),i=new Ht,s=this.spec.n===0;[!1,!0].forEach((r,a)=>[0,1].forEach(o=>{const l=e.bushes.filter((f,g)=>f.flower===r&&g%2===o);if(!l.length)return;const c=ib(2+a*7+o,r,s?14:30),u=new Ma(c,t,l.length),d=new Float32Array(l.length*4),h=new Float32Array(l.length*3);l.forEach((f,g)=>{i.position.set(f.x,f.h,-f.y),i.rotation.set(0,f.rot,0),i.scale.set(f.scale*1.2,f.scale*(r?1.05:.9),f.scale*1.2),i.updateMatrix(),u.setMatrixAt(g,i.matrix);const x=Qe(1,.4,Math.min(1,e.sd(f.x,f.y).can));d.set([r?.5:.15+f.hue*.5,f.hue,f.rot,1],g*4),h.set([x,x,x],g*3)}),c.setAttribute("aT",new mi(d,4)),c.setAttribute("aE",new mi(h,3)),u.castShadow=!s,u.customDepthMaterial=new of({map:this.leaf,alphaTest:.4,side:Nt}),u.frustumCulled=!1,this.hole.add(u)}))}stones(e){const t=Ei(4),i=new jc(1,2),s=i.attributes.position;for(let l=0;l<s.count;l++){const c=s.getX(l),u=s.getY(l),d=s.getZ(l),h=1+.28*Math.sin(c*3.1+d*2.3)*Math.cos(u*2.7+c)+.1*Math.sin(d*7+u*6);s.setXYZ(l,c*h,u*h*.62,d*h)}i.computeVertexNormals();const r=[];for(const l of e.bodies)l.line.forEach(c=>{for(let u=0;u<(l.creek?5:1);u++){const d=t()*6.28,h=l.w+.2+t()*1.4,f=c[0]+Math.cos(d)*h,g=c[1]+Math.sin(d)*h,x=e.sd(f,g);Math.abs(x.water)<1.3&&x.green>3&&r.push([f,g])}});if(!r.length)return;const a=new Ma(i,new eu({color:10130308,emissive:8223344}),r.length),o=new Ht;r.forEach(([l,c],u)=>{const d=.18+t()**2.4*.62;o.position.set(l,e.hAt(l,c)+d*.05,-c),o.rotation.set(t(),t()*6,t()),o.scale.set(d*(1+t()*.7),d,d),o.updateMatrix(),a.setMatrixAt(u,o.matrix),a.setColorAt(u,new Fe().setScalar(.55+t()*.5))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.hole.add(a)}teeMarkers(e){const t=e.seed%4,i=[16052192,10251071,15779388,3104680][t];for(const s of[-1,1]){const r=new ut(t===1?new Rr(.1,.1,.42,16).rotateX(Math.PI/2):new Cr(.13,20,14),new vh({color:i,roughness:.5}));r.position.copy(this.at([s*1.8,.6])).setY(e.hAt(s*1.8,.6)+.09),r.castShadow=!0,this.hole.add(r)}}at(e,t=0){return Bi(e[0],this.course.hAt(e[0],e[1])+t,e[1])}path(e,t){return Qf(this.course,e,t)}roll(e,t=0){if(e.length<2)return e.map(g=>this.at([g[0],g[1]],.04));const i=e[0],s=e[e.length-1],r=s[0]-i[0],a=s[1]-i[1],o=r*r+a*a||1;let l=0,c=0;for(const g of e){const x=Ce(((g[0]-i[0])*r+(g[1]-i[1])*a)/o,0,1),m=4*x*(1-x);l+=((g[0]-i[0])*a-(g[1]-i[1])*r)/Math.sqrt(o)*m,c+=m*m}const u=c?l/c/Math.sqrt(o):0,d=40,h=g=>{const x=g/d,m=4*x*(1-x)*u+ub(x)*t/Math.sqrt(o);return[i[0]+r*x+a*m,i[1]+a*x-r*m]};let f=Array.from({length:d+1},(g,x)=>this.course.hAt(...h(x)));for(let g=0;g<40;g++)f=f.map((x,m)=>m&&m<d?(f[m-1]+f[m+1])/4+x/2:x);return f.map((g,x)=>{const m=h(x);return Bi(m[0],g+.04,m[1])})}addLine(e,t,i,s){const r=eb(e,t,i,s);return r.resize(this.w,this.h),this.lines.add(r),this.scene.add(r.group),r}removeLine(e){e&&this.lines.delete(e)&&(this.scene.remove(e.group),e.dispose())}clearLines(){for(const e of[...this.lines])this.removeLine(e)}get lineCount(){return this.lines.size}area(e){if(!e){En.uZ.value.set(0,0,0,0);return}const t=e.heading*Math.PI/180;En.uZ.value.set(e.c[0],e.c[1],e.rw,e.rl),En.uZd.value.set(Math.sin(t),Math.cos(t),1,0)}arrows(e){En.uArrows.value=e?1:0,Wt.uMist.value=e?1:0}size(e,t,i=this.pxScale){this.w=e,this.h=t,this.pxScale=i,this.renderer.setPixelRatio(Math.min(this.spec.dpr,window.devicePixelRatio||1)*i),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.lines.forEach(s=>s.resize(e,t))}pose(e){tp(this.camera,e,this.w,this.h),this.lodAt.distanceTo(e.eye)>12&&this.lod(e.eye)}thin(e,t=1){Wt.uClr.value.set(e?.x??0,e?.y??0,e?.z??0,e?t:0)}clearView(e,t=[0,0],i=!1){i||this.gone.clear(),this.clear=[...i?this.clear:[],...e?[{eye:e.clone(),ball:t}]:[]],this.lodAt.set(1e9,0,0)}cleared(e){return this.gone.has(e)||this.clear.some(t=>Zs(e,t.eye,this.at(t.ball,.3)))}without(e){e.forEach(t=>this.gone.add(t)),this.lodAt.set(1e9,0,0)}gone=new Set;ghosts(e,t){this.veil=t.map(i=>[e,i]),this.lodAt.set(1e9,0,0)}veil=[];see(e){let t=1;for(const[i,s]of this.veil){const r=s[0]-i[0],a=s[1]-i[1],o=Math.hypot(r,a)||1,l=((e.x-i[0])*r+(e.y-i[1])*a)/o,c=Math.abs((e.x-i[0])*a-(e.y-i[1])*r)/o;l>-16&&l<o&&(t=Math.min(t,.2+.8*Ce((c-4)/3)))}return t<.9&&Math.hypot(e.x-this.lodAt.x,e.y+this.lodAt.z)<60?0:t}lod(e){const t=this.course,i=this.spec.near,s=this.nearM.map(()=>0),r=this.imp.geometry,a=new Ht,o=this.clear;this.lodAt.copy(e);let l=0;const c=u=>this.gone.has(u)||o.some(d=>{const h=d.eye.x,f=-d.eye.z,g=d.ball[0]-h,x=d.ball[1]-f,m=g*g+x*x||1,p=Ce(((u.x-h)*g+(u.y-f)*x)/m,0,1.05);return Math.hypot(u.x-h-g*p,u.y-f-x*p)<(p<.02?4.5:1.6)||Zs(u,d.eye,this.at(d.ball,.3))});for(const{t:u,d}of[...t.trees,...t.far.filter(h=>h.rim)].map(h=>({t:h,d:Math.hypot(h.x-e.x,h.y+e.z)})).sort((h,f)=>h.d-f.d)){if(c(u))continue;const h=this.row(u);if(d<i){const f=this.nearM[h],g=s[h]++,x=f.geometry.attributes;a.position.set(u.x,u.h,-u.y),a.rotation.set(u.lean[0],u.rot,u.lean[1]),a.scale.set(u.scale*u.wide,u.scale,u.scale*u.wide),a.updateMatrix(),f.setMatrixAt(g,a.matrix),x.aT.setXYZW(g,u.tint,0,u.rot*3,this.see(u)),x.aE.setXYZ(g,...u.exp)}else this.write(r,l++,u)}this.nearM.forEach((u,d)=>{u.count=s[d],u.visible=s[d]>0,u.instanceMatrix.needsUpdate=!0;for(const h of["aT","aE"])u.geometry.attributes[h].needsUpdate=!0}),r.instanceCount=l;for(const u of["aP","aD","aE","aM"])r.attributes[u].needsUpdate=!0}grass(e){if(this.blades&&(this.hole.remove(this.blades),this.blades.geometry.dispose(),this.blades.material.dispose(),this.blades=null),!e||!this.spec.blades||!this.course||!this.ground)return;const t=this.camera,i=new O;t.getWorldDirection(i);const s=2*Math.atan(Math.tan(t.fov*Math.PI/360)*Math.max(.7,t.aspect))+.25;this.blades=jS(this.course,this.ground,this.shared,t.position.x,-t.position.z,[i.x,-i.z],this.spec.blades,32,s),this.hole.add(this.blades)}flagAt(){return this.project(this.pinGroup.position.clone().add(new O(0,2*this.pinGroup.scale.x,0)))}project(e){const t=e.clone().project(this.camera);return{x:(t.x+1)/2*this.w,y:(1-t.y)/2*this.h,front:t.z<1}}map(e,t,i){const s=this.renderer,r=new kr(-i.span/2*(e/t),i.span/2*(e/t),i.span/2,-i.span/2,1,1200),a=document.createElement("canvas"),o=s.getPixelRatio(),l=[this.imp,this.blades,this.ball,this.rivalBall,this.pinGroup,this.pinShade,...this.nearM,...[...this.lines].map(d=>d.group)].filter(d=>d&&d.visible);r.position.copy(Bi(i.cx,600,i.cy)),r.up.set(Math.sin(i.rot),0,-Math.cos(i.rot)),r.lookAt(Bi(i.cx,0,i.cy)),r.updateMatrixWorld();const c=En.uZ.value.z,u=En.uArrows.value;return En.uZ.value.z=0,En.uArrows.value=0,l.forEach(d=>{d.visible=!1}),this.tops.visible=!0,Wt.uHazeOn.value=0,s.setPixelRatio(1),s.setSize(e,t,!1),s.render(this.scene,r),a.width=e,a.height=t,a.getContext("2d").drawImage(s.domElement,0,0),En.uZ.value.z=c,En.uArrows.value=u,l.forEach(d=>{d.visible=!0}),this.tops.visible=!1,Wt.uHazeOn.value=1,s.setPixelRatio(o),s.setSize(this.w,this.h,!1),a}under(){const e=this.course,t=this.camera.position,i=new O;if(!e)return 0;this.camera.getWorldDirection(i);const s=1-Tn(9,24,t.y-e.hAt(t.x,-t.z)),r=t.x+i.x*10,a=-t.z-i.z*10;if(s<=0)return 0;let o=0;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){const u=Math.round(r+c*7-e.B.x0),d=Math.round(a+l*7-e.B.y0);u>=0&&d>=0&&u<e.W&&d<e.L&&(o+=Math.min(1,e.K[(d*e.W+u)*4+2]*1.4))}return s*Tn(.03,.4,o/25)}frame(e){{const o=this.camera.position,l=this.pinGroup.position,c=Math.atan2(o.z-l.z,l.x-o.x);let u=this.flagYaw-c;u-=Math.round(u/(2*Math.PI))*2*Math.PI;const d=u<0?-1:1,h=Math.min(Math.PI-.7,Math.max(.7,Math.abs(u)));this.pinGroup.rotation.y=c+d*h}Wt.uTime.value=e;const t=(o,l)=>this.h*o/(2*Math.tan(this.camera.fov*Math.PI/360)*l),i=this.camera.position.distanceTo(this.pinGroup.position);this.lifted||this.pinGroup.scale.setScalar(Ce(34/t(2.5,i),Math.min(1,Math.max(.5,150/t(2.5,i))),3.4));for(const o of[this.ball,this.rivalBall])o.scale.setScalar(Math.max(1.4,7/t(.068,this.camera.position.distanceTo(o.position))));const s=this.flag.geometry.attributes.position,r=this.flag.geometry.attributes.color,a=.4+Wt.uWind.value*1.2;for(let o=0;o<s.count;o++){const l=this.f0[o*3]+.475,c=l*19.8-e*7*a;s.setZ(o,Math.sin(c)*.032*Math.min(1,l*2.2));const u=.86+.14*Math.cos(c+.6)-(this.f0[o*3+1]<-.27?.1:0);r.setXYZ(o,u,u,u),s.setY(o,this.f0[o*3+1]-l*l*Qe(.42,.08,Math.min(1,a/1.4)))}s.needsUpdate=r.needsUpdate=!0,this.renderer.toneMappingExposure=1+.75*this.under(),this.renderer.info.reset(),this.renderer.render(this.scene,this.camera)}stats(){return{tris:this.renderer.info.render.triangles,calls:this.renderer.info.render.calls}}dispose(){this.disposeHole(),this.lines.forEach(e=>this.removeLine(e)),this.atlas.dispose(),this.leaf.dispose(),this.shared.noise.dispose(),this.shared.turf.dispose(),this.renderer.dispose()}}class db{scale=1;simple;slow=0;times=[];median=0;constructor(e){this.simple=e}tier(){return this.simple||this.slow>=3?"low":"med"}sample(e){e>0&&e<250&&this.times.push(e)}judge(e){const t=this.times.sort((i,s)=>i-s);this.times=[],!(t.length<30)&&(this.median=t[t.length>>1],this.median>21&&(this.slow++,this.scale=Math.max(.6,this.scale*.82),e.size(e.w,e.h,this.scale)))}}const fb=[2,2.6];function pb(n,e,t=!1){const i=n.option.kind==="putt"||n.option.kind==="tapin",s=n.option.carry;if(n.forced)return{flight:0,ground:.7,land:.7,cards:.7,end:1.35};const r=fb[t?1:0];if(e)return{flight:.4,ground:0,land:.4,cards:.45,end:.45+r};const a=i||n.option.kind==="drop"?0:n.option.peak<6&&s>25?Ce(.8+s/130,1,1.7):s>200?2.5:s>120?2.4:s>45?1.7:1.2,o=!i&&n.result.ground.length>1&&GS(n.option),l=i?1.5:o?Ce((n.option.total-n.option.carry)*.035,.7,1.4):n.option.kind==="drop"?.3:n.result.ground.length?Ce(.35+n.result.ground.length*.02,.5,.8):.1,c=Math.min(a,5.85-r-.1-l),u=c+l;return{flight:c,ground:l,land:u,cards:u+.1,end:u+.1+r}}const Da=(n,e)=>{if(n.length<2)return(n[0]??new O).clone();const t=Ce(e,0,1)*(n.length-1),i=Math.min(n.length-2,Math.floor(t));return n[i].clone().lerp(n[i+1],t-i)};class mb{t;at=0;tracks=[];from;to;mine;low;st;reduced;rise=[];constructor(e,t,i,s,r,a,o,l,c,u=!1,d=null){this.st=e,this.reduced=c,this.t=d?.times??pb(i,c,u),this.from=o;const h=s&&Math.hypot(s.result.finish[0]-i.result.finish[0],s.result.finish[1]-i.result.finish[1])<.3,f=(m,p,M)=>{const b=D=>{const I=e.path(D,t.heightAt);return M&&I.forEach(F=>{F.x+=M}),I},_=b(m.result.flight),A=m.result.ground,S=m.option.kind==="putt"&&A.length?WS(Math.hypot(m.result.finish[0]-m.from[0],m.result.finish[1]-m.from[1]),m.option.slope?.right??0):0,v=!!d?.raw&&m.option.kind==="putt",y=v?A.map(D=>e.at([D[0],D[1]],.04)):e.roll(A,S),C=v?y:y.map((D,I)=>{const F=I/Math.max(1,y.length-1)*(A.length-1),z=Math.min(A.length-1,Math.floor(F)),k=Math.min(A.length-1,z+1),X=V=>Math.max(0,V[2]-t.heightAt(V[0],V[1]));return D.clone().setY(D.y+Qe(X(A[z]),X(A[k]),F-z))}),w=e.at(m.result.finish);M&&(w.x+=M),!_.length&&!y.length&&(y.push(e.at(m.from),w.clone()),C.push(...y));const R=_[0]??y[0],L=[..._,...y.slice(_.length?1:0)];return L.length<2&&L.push(R.clone().setY(R.y+.01)),{air:_,run:C,end:w,line:e.addLine(L,p?2.8:2.4,p?16777215:9422079,{dash:!p}),ball:p?e.ball:e.rivalBall,hide:m.result.holed||m.result.end==="water"}};this.mine=f(i,r,0),this.tracks.push(this.mine),s&&this.tracks.push(f(s,!r,h?.4:0));for(const m of this.tracks)m.ball.visible=!0;const g=i.result.splash??i.result.finish,x=i.option.kind==="putt"||i.option.kind==="tapin";this.to=x?o:XS(e,g,i.from,a,l),!x&&s&&!s.result.holed&&Math.hypot(s.result.finish[0]-g[0],s.result.finish[1]-g[1])<45&&(this.to=this.both(this.to,e.at(g),e.at(s.result.finish))),x||(e.clearView(o.eye,i.from),e.clearView(this.to.eye,g,!0)),this.low=e.course.hAt(...g),d?.lift&&!x&&!c&&this.plan(),this.step(0)}step(e){this.at=e;const{flight:t,ground:i}=this.t;for(const p of this.tracks){const M=t?Ce(e/t,0,1):1,b=1-(1-M)**1.55,_=i?Ce((e-t)/i,0,1):e>=t?1:0,A=1-(1-_)**2,S=p.air.length,v=p.run.length,y=S+Math.max(0,v-(S?1:0))-1;S&&M<1?p.ball.position.copy(Da(p.air,b)):_<1&&v>1?p.ball.position.copy(Da(p.run,A)):p.ball.position.copy(p.hide?Da(p.run.length?p.run:p.air,1):p.end),p.line.head(y<=0?1:M<1&&S?b*(S-1)/y:v>1?((S?S-1:0)+A*(v-1))/y:1),p.ball.visible=!(p.hide&&_>=1&&M>=1)}for(const p of this.tracks)p!==this.mine&&p.line.fade(1-Ce((e-t-i)/.4,0,1));if(this.st.thin(this.mine.ball.position,this.reduced?1:Tn(.1,.6,e)),this.reduced)return this.st.pose(e<this.t.flight?this.from:this.to),e>=this.t.end;if(!t)return this.st.pose(this.keep($s(this.from,this.to,Tn(0,1,e/Math.max(.1,i))),this.mine.ball.position,1)),e>=this.t.end;const s=Ce((this.mine.air.length?this.from.eye.distanceTo(this.mine.end)-60:0)/100,0,1)*Math.min(.5,t*.25),r=Ce((e-s)/(t*.95-s*.4),0,1),a=r*r*(3-2*r),o=this.mine.ball.position,l=this.mine.air.at(-1)??this.mine.end,c=new O(l.x-this.from.eye.x,0,l.z-this.from.eye.z).normalize(),u=this.from.eye.distanceTo(l),d=Math.min(24,u*.3),h=Da(this.mine.air,1-(1-Ce((e-.25)/t,0,1))**1.55),f=h.clone().addScaledVector(c,-d);f.y=Math.max(h.y+d*.24,this.low+d*.3,this.st.course.hAt(f.x,-f.z)+2.5);const g=Tn(.12,.4,e/t),x=io(f,o.clone().lerp(l,.35+.65*Math.max(g,.5*a)),42,Qe(.42,.62,g)),m=$s(this.from,x,Tn(0,.35,r));return this.take(this.keep($s(m,this.to,Tn(.5,1,(e-s)/(t+i*.7-s))),o,Tn(0,.14,e))),e>=this.t.end}both(e,t,i){const s=this.st,r=new An,a=h=>(tp(r,h,s.w,s.h),[t,i].every(f=>{const g=f.clone().project(r);return g.z<1&&Math.abs(g.x)<.86&&g.y<.72&&g.y>-.5})),o=t.clone().lerp(i,.5),l=new O(Math.sin(e.yaw),0,-Math.cos(e.yaw)),c=Math.max(8,t.distanceTo(e.eye));if(a(e))return e;let u=null,d=1/0;for(const h of[1,1.3,1.7,2.2,2.8,3.5]){const f=o.clone().addScaledVector(l,-c*h);f.y=Math.max(o.y,s.course.hAt(f.x,-f.z))+(e.eye.y-t.y)*h;const g=io(f,o,42,.5);if(a(g)){const x=Sc(s.course,f,o)+h*.5;x<d&&(d=x,u=g)}}return u??e}keep(e,t,i){const s=Math.tan(e.fov*Math.PI/360),r=Math.sin(e.yaw),a=Math.cos(e.yaw),o=(t.x-e.eye.x)*r+(e.eye.z-t.z)*a,l=!this.t.flight,c=l?1.2:9,u=e.eye.clone();if(o<c){const b=c-o;u.x-=r*b,u.z+=a*b,u.y+=b*.15}const d=t.x-u.x,h=u.z-t.z,f=Math.hypot(d,h),g=Math.atan(s*(this.st.w/this.st.h)*.72),x=Math.atan(s*Math.max(.1,.72-2*e.lift)),m=Math.atan(s*(.55+2*e.lift));l||(u.y+=i*(f<30?1:.75)*Math.max(0,t.y-u.y-f*Math.tan(Math.min(1.2,e.pitch+x))));let p=Math.atan2(d,h)-e.yaw;p-=Math.round(p/(2*Math.PI))*2*Math.PI;const M=Math.atan2(t.y-u.y,f)-e.pitch;return{...e,eye:u,yaw:e.yaw+i*(Math.max(0,p-g)+Math.min(0,p+g)),pitch:e.pitch+i*(Math.max(0,M-x)+(l?0:Math.min(0,M+m)))}}plan(){const t=this.t.land,i=[],s=this.mine.ball.position,r=this.st.course.trees;for(let l=0;l<=32;l++){this.step(t*l/32);const c=this.shot.eye,u=s.clone();u.y+=.3;const d=Math.hypot(u.x-c.x,u.z-c.z),h=r.filter(x=>{const m=u.x-c.x,p=u.z-c.z,M=Ce(((x.x-c.x)*m+(-x.y-c.z)*p)/(d*d||1),0,1);return Math.hypot(x.x-c.x-m*M,-x.y-c.z-p*M)<12&&!this.st.cleared(x)});let f=0,g=1/0;for(const x of[0,2,4,7,11,16,22]){const m=c.clone();m.y+=x;const p=h.filter(M=>Zs(M,m,u)).length;if(p<g&&(g=p,f=x),!p)break}i.push(f)}const a=i.map((l,c)=>Math.max(...i.slice(Math.max(0,c-2),c+3)));this.rise=a.map((l,c)=>{const u=a.slice(Math.max(0,c-2),c+3);return u.reduce((d,h)=>d+h,0)/u.length}),this.rise[0]=0;const o=new Set;for(let l=0;l<=64;l++){this.step(t*l/64);const c=this.eye,u=s.clone();u.y+=.3;for(const d of r)Math.hypot(d.x-u.x,d.y+u.z)>9&&Zs(d,c,u)&&o.add(d)}this.st.without([...o]),this.step(0)}shot=null;eye=new O;take(e){const t=this.rise.length-1;if(this.shot=e,this.eye.copy(e.eye),t<1){this.st.pose(e);return}const i=Ce(this.at/this.t.land,0,1)*t,s=Math.min(t-1,Math.floor(i)),r=Qe(this.rise[s],this.rise[s+1],i-s);if(r<.05){this.st.pose(e);return}const a=this.mine.ball.position,o=Math.max(4,Math.hypot(a.x-e.eye.x,a.z-e.eye.z)),l=e.eye.clone();l.y+=r,this.eye.copy(l),this.st.pose({...e,eye:l,pitch:e.pitch+Math.atan2(a.y-l.y,o)-Math.atan2(a.y-e.eye.y,o)})}yards(){const e=this.mine.ball.position,t=this.mine.air[0]??this.mine.run[0];return Math.hypot(e.x-t.x,e.z-t.z)}time(){return this.at}finish(){this.step(this.t.end+1)}clear(){this.st.thin(null),this.tracks.forEach(e=>this.st.removeLine(e.line)),this.tracks=[]}}const od=new WeakMap,gb=(n,e)=>{if(n.nodeType===3){n.nodeValue!==e.nodeValue&&(n.nodeValue=e.nodeValue);return}const t=n,i=e;for(const s of[...t.attributes])i.hasAttribute(s.name)||t.removeAttribute(s.name);for(const s of i.attributes)t.getAttribute(s.name)!==s.value&&t.setAttribute(s.name,s.value);sp(t,i)},ld=n=>n.classList?.[0]??"",sp=(n,e)=>{const t=[...n.childNodes],i=[...e.childNodes];i.forEach((s,r)=>{const a=t[r];a?a.nodeName!==s.nodeName||ld(a)!==ld(s)||a instanceof HTMLCanvasElement?a.replaceWith(s):gb(a,s):n.append(s)}),t.slice(i.length).forEach(s=>s.remove())},Vt=(n,e)=>{if(od.get(n)===e)return!1;od.set(n,e);const t=document.createElement("template");return t.innerHTML=e,sp(n,t.content),!0},vb=Gi("skip"),xb=yt.skip,cd=.55;class _b{pts=null;net=null;mat=null;st;constructor(e){this.st=e}show(e,t=vb,i=xb){this.hide();const s=i.green,[r,a]=s.tilt,o=a*Math.PI/180,l=[Math.sin(o),Math.cos(o)],c=[],u=[],d=[],h=[],f=Math.ceil(Math.max(s.a,s.b)),g=(M,b,_)=>this.st.at([M,b],_),x=(M,b)=>t.lieAt(M,b)==="green";for(let M=-f;M<=f;M++)for(let b=-f;b<=f;b++){const _=s.c[0]+M,A=s.c[1]+b;if(!x(_,A))continue;const S=g(_,A,.05),v=g(_+l[0]*cd,A+l[1]*cd,.05);c.push(S.x,S.y,S.z),u.push(v.x,v.y,v.z),d.push((M*7+b*11+400)%18/18);for(const[y,C]of[[1,0],[0,1]])if(x(_+y,A+C)){const w=g(_+y,A+C,.04),R=g(_,A,.04);h.push(R.x,R.y,R.z,w.x,w.y,w.z)}}const m=new Rt;m.setAttribute("position",new je(c,3)),m.setAttribute("aTo",new je(u,3)),m.setAttribute("aPh",new je(d,1)),this.mat=new Yt({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uP:{value:r<.2||e?0:r<1.5?2.4:r<2.5?1.8:1.2},uA:{value:.85},uPx:{value:1}},vertexShader:"attribute vec3 aTo;attribute float aPh;uniform float uT,uP,uPx;varying float vA;void main(){float k=uP>0.?fract(uT/uP+aPh):0.;vec4 m=modelViewMatrix*vec4(mix(position,aTo,k),1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(34./-m.z,1.8,5.)*uPx;vA=uP>0.?smoothstep(0.,.15,k)*(1.-smoothstep(.85,1.,k)):1.;}",fragmentShader:"uniform float uA;varying float vA;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(1.,1.,1.,uA*vA*(1.-smoothstep(.38,.5,r)));}"}),this.pts=new a0(m,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=4;const p=new Rt;p.setAttribute("position",new je(h,3)),this.net=new s0(p,new tf({color:16777215,transparent:!0,opacity:.2,depthWrite:!1})),this.net.frustumCulled=!1,this.net.renderOrder=3,this.st.scene.add(this.net,this.pts)}fade(e){this.mat&&(this.mat.uniforms.uA.value=.85*e)}tick(e){this.mat&&(this.mat.uniforms.uT.value=e,this.mat.uniforms.uPx.value=this.st.renderer.getPixelRatio())}hide(){for(const e of[this.pts,this.net])e&&(this.st.scene.remove(e),e.geometry.dispose(),e.material.dispose());this.pts=this.net=null,this.mat=null}}function Mb(n,e,t){const i=Math.min(e.carry,t.at),s=n.heightAt(...e.from),r=n.heightAt(...zi(e,e.carry)),a=[],o=[],l=Math.max(2,Math.min(64,Math.ceil(i/3)));if(e.carry>.5)for(let d=0;d<=l;d++){const h=i*d/l,[f,g]=zi(e,h);a.push([f,g,s+(r-s)*h/e.carry+Xr(e,h)])}const c=a.at(-1),u=Math.ceil((t.at-i)/1.5);c&&o.push(c);for(let d=c?1:0;d<=u;d++){const[h,f]=zi(e,i+(t.at-i)*d/(u||1));o.push([h,f,n.heightAt(h,f)])}return(t.fell||!o.length)&&o.push([t.p[0],t.p[1],n.heightAt(...t.p)]),{air:a,ground:o.length>1?o:[]}}const so={bomber:{col:"#D9541E",tint:"#F7D9C6",curve:-15,run:12},surgeon:{col:"#1F4E8C",tint:"#CFDDF0",curve:0,run:13},shaper:{col:"#0E8074",tint:"#C6E6E0",curve:28,alt:-28,run:15},scrambler:{col:"#8A3FA0",tint:"#E6D3EC",curve:0,run:15},veteran:{col:"#8C6A1B",tint:"#EFE2BF",curve:0,run:30}},Tt=(n,e=1.5,t="#20140d")=>`<path d="${n}" stroke="${t}" stroke-width="${e}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,Ii=(n,e,t=1.7,i=2.2)=>`<ellipse cx="${n}" cy="${e}" rx="${t}" ry="${i}" fill="#20140d"/><circle cx="${n+.6}" cy="${e-.8}" r=".55" fill="#fff"/>`,yb=(n,e,t,i)=>`<path d="M${n-t} ${e}Q${n} ${e+1.4} ${n+t} ${e-.6}Q${n+t*.6} ${e+i} ${n} ${e+i}Q${n-t*.7} ${e+i} ${n-t} ${e}Z" fill="#fff" stroke="#6b2a1c" stroke-width="1.1" stroke-linejoin="round"/>`,Ni=(n,e)=>Tt(`M${n-2.2} ${e+1}Q${n} ${e-2.2} ${n+2.2} ${e+1}`,1.7),xr={bomber:n=>`${n==="pleased"?Ni(112,51)+Ni(121.5,51):Ii(112,51)+Ii(121.5,51)}${Tt("M108.8 47.6Q111.500 45.900 114.500 47.200",1.6,"#8a5a18")}${Tt(n==="beaten"?"M119.500 47.200Q122 46.800 124.500 48":"M119 46.200Q122 43.900 125 46",1.6,"#8a5a18")}${Tt("M118 52.500Q119.800 55 117.300 55.400",1.1,"#C08A62")}${n==="beaten"?Tt("M112 59.700Q117 60.600 121 58.700",1.6,"#6b2a1c"):yb(116.5,57.6,n==="pleased"?6.2:5.4,n==="pleased"?5:4)}<circle cx="108" cy="55.500" r="2" fill="#E59B78" opacity=".55"/>`,surgeon:n=>`${Ii(114,55.5,1.5,1.9)}${Ii(126,55.5,1.5,1.9)}<g fill="#DDE9F5" fill-opacity=".28" stroke="#0d0a08" stroke-width="1.700"><rect x="108.800" y="50" width="10" height="8.600" rx="2.800"/><rect x="121.200" y="50" width="9.600" height="8.600" rx="2.800"/></g>${Tt("M118.800 53.200H121.200M108.800 53L104.500 52",1.7,"#0d0a08")}${Tt("M120.500 58.500Q122.500 61.200 119.800 61.500",1.1,"#4a2a17")}${Tt(n==="pleased"?"M114.500 64.300Q120 68 125.500 63.800":n==="beaten"?"M116 65.400H124":"M116 64.800Q120 66.900 124 64.600",1.6,"#2d150b")}`,shaper:n=>`${n==="pleased"?Ni(108.5,55.5)+Ni(118.5,55.5):`<ellipse cx="108.500" cy="55" rx="3" ry="2.200" fill="#fff"/><ellipse cx="118.500" cy="55" rx="3" ry="2.200" fill="#fff"/><circle cx="110" cy="55" r="1.700" fill="#20140d"/><circle cx="120" cy="55" r="1.700" fill="#20140d"/>${Tt("M105.300 54.200Q108.500 51.600 111.500 54.200M115.400 54.200Q118.500 51.600 121.500 54.200",1.3)}`}${Tt(n==="beaten"?"M106 51H111M116 51H121":"M105.500 51Q108.500 49.200 111.500 50.600M115.500 50Q119 47.600 122 49.800",1.4,"#2A1710")}${Tt("M114 57.500Q115.800 60 113.200 60.300",1.1,"#8f5c38")}${Tt(n==="beaten"?"M109.500 64.300Q113 64.800 117 63.800":n==="pleased"?"M107.500 62.500Q114 68 119.500 61.500":"M108.500 64Q114.500 65.800 119 61.500L120.200 61",1.7,"#7c2f22")}`,scrambler:n=>`${n==="pleased"?Ni(125.5,78)+Ni(136.5,78):`${Ii(125.5,78.3,1.8,1.7)}${Ii(136.5,78.3,1.8,1.7)}${Tt("M122.500 77H128.700M133.500 77H139.700",1.9,"#6b4022")}`}${Tt("M130.500 79Q133 82.500 129.800 82.700",1.2,"#6b4022")}${n==="beaten"?Tt("M127 87.600Q131 87 135 87.300",1.7,"#C08B69"):`<path d="${n==="pleased"?"M124.200 85.200Q131.500 87 138.300 84.200Q136.500 92.300 131 92.200Q125.800 91.800 124.200 85.200Z":"M125.600 86.200Q131.300 87.700 136.800 85.200Q135 90.600 131 90.500Q127 90.200 125.600 86.200Z"}" fill="#5b1713" stroke="#C08B69" stroke-width=".9" stroke-linejoin="round"/>${Tt(n==="pleased"?"M126 86.900Q131.500 88.300 136.800 86":"M127.200 87.300Q131.300 88.300 135.300 86.500",1.7,"#fff")}`}`,veteran:n=>`${n==="pleased"?Ni(94.5,55)+Ni(106,55):Ii(94.5,55,1.5,1.9)+Ii(106,55,1.5,1.9)+Tt("M92.200 53.200Q94.500 51.700 96.800 53M103.700 53Q106 51.700 108.300 53.200",1.1)}${Tt("M91.500 50.700Q94.500 49 97 50.300M103.500 50.300Q106 49 109 50.700",1.3,"#9aa0a3")}${Tt("M89.500 55.800L87.900 54.800M89.600 57.600L88 58M111 55.800L112.600 54.800M110.900 57.600L112.500 58",.9,"#B08660")}${Tt("M100.500 57Q102.300 59.800 99.600 60",1.1,"#B08660")}${Tt(n==="beaten"?"M96 64.300H105":n==="pleased"?"M94 62.500Q100.500 68 107 62.500":"M95 63.300Q100.500 66.700 106 63.300",1.9,"#A8433A")}<circle cx="92.300" cy="60" r="2.100" fill="#DE9A7C" opacity=".5"/><circle cx="109.300" cy="60" r="2.100" fill="#DE9A7C" opacity=".5"/>`},Fi=(n,e,t,i,s)=>{const r=e[0]-n[0],a=e[1]-n[1],o=Math.hypot(r,a)||1,l=-a/o,c=r/o,u=d=>d.toFixed(1);return`<path fill="${s}" d="M${u(n[0]+l*t)} ${u(n[1]+c*t)}A${t} ${t} 0 0 1 ${u(n[0]-l*t)} ${u(n[1]-c*t)}L${u(e[0]-l*i)} ${u(e[1]-c*i)}A${i} ${i} 0 0 1 ${u(e[0]+l*i)} ${u(e[1]+c*i)}Z"/>`},Dt=(n,e,t)=>n.slice(1).map((i,s)=>Fi(n[s],i,e[s],e[s+1],t)).join(""),_r=(n,e,t=1)=>`<path d="M${n}L${e}" stroke="#2b2b2b" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="${e[0]}" cy="${e[1]}" rx="${7*t}" ry="${4.6*t}" fill="#1b1b1b"/>`,Qn=(n,e,t=1,i="#f4f1e8")=>`<path fill="${i}" d="M${n-6*t} ${e-6}h${10*t}q${12*t} 3 ${13*t} 9h${-23*t}z"/>`,rp={bomber(n){const e="#EDC4A0",t="#D2A17A";return`
  ${_r([64,52],[150,34],1.35)}
  ${Dt([[88,152],[74,198],[80,240]],[15,11,7],"#D3CCBB")}${Dt([[108,152],[122,196],[134,232]],[16,12,7],"#F3EEE2")}
  ${Qn(80,250,-1)}<g transform="rotate(38 136 240)">${Qn(134,246,1)}</g>
  ${Dt([[122,88],[98,64],[70,54]],[12,9,7],t)}
  <path fill="#D9541E" d="M72 86Q82 74 104 74Q128 74 134 90Q132 124 124 156Q100 166 76 156Q74 120 72 86Z"/><path fill="#A93E12" d="M112 74Q130 76 134 90Q132 124 124 156Q116 160 108 160Q120 120 112 74Z"/>
  ${Dt([[80,92],[56,76],[64,54]],[13,10,7.5],e)}<circle cx="66" cy="53" r="9.5" fill="#fff"/>
  ${Fi([106,72],[110,58],9,9,t)}<ellipse cx="113" cy="46" rx="15" ry="18" fill="${e}"/><path fill="${t}" d="M103 57q9 11 20 2q-3 9 -11 9q-8 -2 -9 -11z"/>
  <path fill="#C9922E" d="M98 44Q88 60 96 84Q100 90 103 82Q100 64 106 52Z"/><path fill="#E0AE45" d="M97 48Q95 23 114 24Q131 25 129 41Q112 35 105 50Q101 54 97 48Z"/><path fill="#fff" d="M98 38Q112 30 129 38L146 41Q147 45 142 45L128 43Q112 37 99 44Z"/>${xr.bomber(n)}`},surgeon(n){const e="#7A4A2C",t="#5E3820",i="#1F4E8C",s="#163A6B";return`
  ${_r([118,152],[158,246],.9)}<circle cx="170" cy="248" r="3.6" fill="#fff"/>
  ${Dt([[86,150],[78,198],[74,240]],[12,9,6],"#1D232C")}${Dt([[102,150],[106,198],[104,240]],[13,9.5,6],"#2C3440")}${Qn(76,250)}${Qn(106,250)}
  ${Dt([[112,94],[122,124],[118,150]],[9,7,5.5],s)}
  <path fill="${i}" d="M80 88Q92 76 110 82Q122 88 118 104Q112 130 108 156Q94 162 78 154Q74 116 80 88Z"/><path fill="${s}" d="M80 88Q76 116 78 154Q84 158 90 158Q82 124 90 82Z"/>
  ${Dt([[94,94],[106,126],[118,150]],[10,7.5,5.5],i)}<circle cx="118" cy="151" r="7" fill="#fff"/>
  ${Fi([104,82],[113,68],8,7.5,i)}<g transform="rotate(16 120 54)"><path fill="#17120f" d="M103 48Q103 64 109 66L112 52Z"/><ellipse cx="119" cy="55" rx="13" ry="16.5" fill="${e}"/><path fill="${t}" d="M110 64q8 9 18 3q-6 8 -12 5z"/><path fill="#F4F1E8" d="M103 48Q103 30 120 31Q135 32 134 45L150 49Q150 53 144 53L132 49Q116 45 103 50Z"/>${xr.surgeon(n)}</g>`},shaper(n){const e="#C98F62",t="#A8714A",i="#0E8074",s="#0A5F56";return`
  ${_r([140,84],[186,40],1.15)}
  ${Dt([[84,154],[62,196],[50,236]],[14,13,13],"#CBBE9F")}${Dt([[104,152],[116,198],[110,238]],[15,14,14],"#EADFC8")}${Qn(48,250,-1,"#7A4A28")}${Qn(110,250,1,"#7A4A28")}
  ${Dt([[118,92],[134,98],[140,84]],[11,8,6],s)}
  <path fill="${i}" d="M76 92Q90 74 114 80Q130 88 122 108Q114 132 112 158Q96 166 76 158Q70 122 76 92Z"/>
  <g stroke="#F2C14E" stroke-width="4" fill="none" opacity=".95"><path d="M76 108Q98 98 122 106M74 126Q96 118 116 124M75 144Q96 138 113 142"/></g><path fill="${s}" opacity=".55" d="M76 92Q70 122 76 158Q82 162 88 162Q78 124 88 82Z"/>
  ${Dt([[88,94],[112,112],[139,86]],[12,9,6],i)}${Fi([126,98],[139,86],7,6,e)}<circle cx="141" cy="83" r="8" fill="#fff"/>
  <path fill="#2A1710" d="M100 46Q84 60 84 88Q80 104 90 108Q100 100 101 84Q106 70 108 52Z"/>${Fi([102,80],[108,66],8,7.5,t)}<ellipse cx="112" cy="54" rx="13" ry="16.5" fill="${e}"/><path fill="#2A1710" d="M98 42Q97 62 102 68Q106 54 114 44Z"/>
  <path fill="#F4F1E8" d="M98 44Q100 26 113 26Q126 26 127 44Z"/><path fill="#DCD5C3" d="M88 47Q112 35 138 47Q136 53 112 47Q90 53 88 47Z"/><path d="M98 43Q113 37 127 43" stroke="${i}" stroke-width="4" fill="none"/>${xr.shaper(n)}`},scrambler(n){const e="#A86F48",t="#875433",i="#8A3FA0";return`
  <path fill="#F1E6CD" d="M6 252Q60 236 110 246Q160 236 196 252V262H6Z"/>
  ${_r([128,176],[160,240],1.05)}
  ${Dt([[70,170],[92,204],[66,240]],[15,12,7],"#29352C")}${Dt([[84,170],[118,200],[112,242]],[16,12,7],"#3B4A3E")}${Qn(68,250,1,"#B9A98C")}${Qn(114,250,1,"#B9A98C")}
  ${Dt([[118,112],[132,146],[128,174]],[10,8,6],t)}
  <path fill="${i}" d="M66 122Q84 92 116 98Q130 104 122 124Q104 152 94 180Q76 186 60 174Q58 148 66 122Z"/><path fill="#65297A" d="M66 122Q58 148 60 174Q66 179 74 181Q68 146 84 106Z"/>
  ${Fi([102,112],[114,138],12,10,i)}${Dt([[114,138],[127,174]],[8.5,6],e)}<circle cx="128" cy="176" r="8" fill="#fff"/>
  ${Fi([110,100],[124,86],8.5,8,t)}<g transform="rotate(22 132 74)"><path fill="#1E1511" d="M113 70Q111 86 119 90L122 72Z"/><ellipse cx="131" cy="75" rx="14" ry="17" fill="${e}"/><path fill="${t}" d="M122 86q8 7 18 1q-6 8 -12 6z"/><path fill="#1E1511" d="M122 84Q128 95 138 91Q144 87 145 80Q138 86 131 84Z"/><path fill="#E9B949" d="M113 66Q115 48 132 48Q147 49 147 66Z"/><path fill="#C8962B" d="M106 74Q112 62 130 62Q150 62 156 72Q154 77 131 70Q112 72 106 74Z"/>${xr.scrambler(n)}</g>
  <g fill="#F1E6CD"><circle cx="172" cy="214" r="5"/><circle cx="184" cy="196" r="4"/><circle cx="176" cy="180" r="3"/><circle cx="190" cy="218" r="3.4"/><circle cx="166" cy="198" r="3"/><circle cx="192" cy="176" r="2.4"/></g><circle cx="186" cy="160" r="4.4" fill="#fff"/>`},veteran(n){const e="#E8C29B",t="#CBA078",i="#B98A1F",s="#8C6A1B";return`
  ${Dt([[86,152],[82,198],[78,240]],[14,10.5,7],"#443729")}${Dt([[104,152],[114,196],[124,240]],[14,10.5,7],"#5A4A3B")}${Qn(76,250,-1,"#2b211a")}${Qn(126,250,1,"#2b211a")}
  ${_r([146,152],[154,248],1)}
  ${Dt([[78,94],[60,122],[78,146]],[11,9,7],"#B98A1F")}
  <path fill="${i}" d="M70 90Q84 76 98 78Q118 76 126 92Q128 126 120 160Q98 168 74 160Q68 124 70 90Z"/><path fill="${s}" d="M108 78Q120 78 126 92Q128 126 120 160Q112 164 104 164Q118 122 108 78Z"/><path fill="#F6F1E2" d="M88 78Q98 88 109 78L106 70H91Z"/><path d="M99 86V162" stroke="#5E4709" stroke-width="2.4"/><path d="M76 132h16M107 132h14" stroke="#5E4709" stroke-width="2.4" stroke-linecap="round"/>
  ${Dt([[120,94],[140,120],[146,148]],[11,9,7],s)}<circle cx="146" cy="150" r="8" fill="${e}"/><circle cx="80" cy="147" r="7.5" fill="${e}"/>
  <circle cx="79.500" cy="52.500" r="6.800" fill="#CDD1D3"/><path d="M75.500 50.500Q79 48 83 50.500M75 54Q79 52 83.500 54.500" stroke="#AEB4B7" stroke-width="1" fill="none"/>${Fi([98,78],[99,66],7.5,7.5,t)}<path fill="#D9DBDC" d="M83 43Q81.500 53 85.500 60L92 60V43ZM117 43Q118.500 50 115.500 56L110 56V43Z"/><ellipse cx="100.500" cy="54.500" rx="13.600" ry="15.800" fill="${e}"/><path fill="${t}" d="M91 66.500q9 6.500 19 0q-3.500 6.500 -9.500 6.500q-6 0 -9.500 -6.500z" opacity=".55"/><ellipse cx="87.300" cy="56.500" rx="2.500" ry="3.700" fill="${e}"/><path d="M87.800 54.800Q86.200 56.500 87.600 58.300" stroke="#B08660" stroke-width=".9" fill="none"/><circle cx="87.300" cy="61.300" r="1.150" fill="#F2C14E"/><path fill="#E3E5E6" d="M88 45Q88.500 50 91.500 52.500Q95 48 104 46.500L104 43Z"/><path fill="#3E4A57" d="M83 44Q84 26 102 26Q119 27 118 43Z"/><path fill="#2C3641" d="M82 45Q100 36 122 44Q128 48 124 50Q102 43 84 49Z"/>${xr.veteran(n)}`}},Sb=(n,e="normal")=>`<svg viewBox="0 0 200 262" width="100%" height="100%" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${si[n].name}"><ellipse cx="100" cy="252" rx="84" ry="8" fill="#0A0A0A" opacity=".18"/>${rp[n](e)}</svg>`,bb={bomber:[115,46],surgeon:[121,52],shaper:[112,50],scrambler:[128,74],veteran:[100,48]},Pn=(n,e=36,t="normal",i=!0)=>{const[s,r]=bb[n];return`<svg viewBox="${s-25} ${r-24} 50 50" width="${e}" height="${e}" style="border-radius:50%;display:block;flex:none;background:${so[n].tint};${i?`box-shadow:0 0 0 2.5px ${so[n].col}`:""}" role="img" aria-label="${si[n].first}">${rp[n](t)}</svg>`},ro=n=>n===0?"E":n>0?`+${n}`:`${n}`,wb=n=>n.charAt(0).toUpperCase()+n.slice(1),Eb=["first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"],Ab={[-3]:"Albatross",[-2]:"Eagle",[-1]:"Birdie",0:"Par",1:"Bogey",2:"Double bogey"},Pr=(n,e)=>n===1?"Hole in one":Ab[n-e]??`${n} strokes`,Tb=n=>n<20?`${Math.max(1,Math.round(n*3))} ft`:`${Math.round(n)}`,Ks=n=>ap(Math.round(n*36)),ap=n=>n%12?n<12?`${n} in`:`${Math.floor(n/12)} ft ${n%12} in`:`${n/12} ft`,Rb=(n,e,t)=>{const i=n.shots[0].yards[t];return e?ap(Math.max(0,Math.round(n.totals[t]*36)-Math.round(i*36))):Ks(i)},Cb=(n,e,t)=>{const i=e-n,s=t?"ends the run":"loses the match";return`Timeout ${n} of ${e}. ${i>1?`The ${Eb[e-1]} one ${s}.`:`One more ${s}.`}`};function Pb(n){const e=yt[n],t=e.centreline,i=t[1],s=t[t.length-1],r=Math.atan2(i[0]-t[0][0],i[1]-t[0][1]),a=Math.atan2(s[0]-i[0],s[1]-i[1])-r,o=e.elevation.at(-1).z-e.elevation[0].z,l=[t.length>2&&Math.abs(a)>.14?`Bends ${a>0?"right":"left"}`:"Straight"];l.push(o>6?"uphill":o<-6?"downhill":"fairly level");const c=e.water.length?e.water.some(u=>u.w)?"creek in play":"pond in play":e.bunkers.length?`${e.bunkers.length} bunker${e.bunkers.length>1?"s":""}`:"no sand, no water";return`${l.join(", ")}. ${wb(c)}.`}function Lb(n){const e=n.result?.winner===n.seat?n.rival:n.me,t=e===n.me?n.rival:n.me,i=n.course.length,s=e.finished?0:i-e.holeIndex;return{by:e.total+s-t.total,left:s,least:s>0}}function Db(n,e){const t=n.result,i=e?"Rival":"You";switch(t.reason){case"left":return e?"Your rival left the match.":"You left the match.";case"timeouts":return`${i} ran out of time three times.`;case"playoff":{const s=n.playoff?.rounds.at(-1);return s?`Level after ${n.course.length} holes. Swap playoff: ${`you ${Ks(s.totals[n.seat])}, rival ${Ks(s.totals[1-n.seat])}`}.`:"Won in the playoff."}case"countback":return`Level after the playoff. ${e?"You":"Rival"} had the better score on the last hole that differed.`;case"lots":return"Level on everything. Decided by drawing lots.";default:{if(e===null||!n.rival)return"";const s=Lb(n),r=`${s.least?"at least ":""}${s.by} stroke${s.by===1?"":"s"}`;return`${e?`Your rival is ${r} behind`:`You are ${r} behind`}${s.left>1?`, ${s.left} holes not finished`:s.left?", last hole not finished":""}.`}}}function Ib(n,e){if(e===null||!n.rival||n.result.reason!=="score"&&n.result.reason!=="clinched")return"";const t=n.me.scores,i=n.rival.scores;let s=-1,r=0;for(let a=0;a<Math.min(t.length,i.length);a++){const o=r;r+=e?i[a]-t[a]:t[a]-i[a],r>0&&o<=0?s=a:r<=0&&(s=-1)}return s<0?"":`Hole ${s+1}, ${yt[n.course[s].id].name}, put ${e?"you":"your rival"} ahead for good: you ${t[s]}, rival ${i[s]}.`}const Nb=147.6;function Ub(n){if(!n)return'<div class="tm off"></div>';const e=Math.ceil(n.left/1e3),t=!n.extra&&e<=5;return`<div class="tm ${t?"low":""}" role="timer"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23.5" fill="none" stroke="${t?"#444":"#D3C9B0"}" stroke-width="4"/><circle cx="26" cy="26" r="23.5" fill="none" stroke="${t?"#fff":n.extra?"#8C6A1B":"#0F4A32"}" stroke-width="4" stroke-dasharray="${(Nb*Math.min(1,n.left/n.full)).toFixed(1)} 200"/></svg><span>${e}</span>${n.extra?"<small>extra</small>":""}</div>`}const Fb=n=>`<div class="sheet ctr"><h1>${n}</h1><p>It carries on there, with the clock running. You can bring it to this tab.</p><button class="go" data-a="here">Play here</button></div>`,Ob=(n,e)=>`<div class="sheet ctr">${Pn(n,96)}<h1>${e?"Setting up the course":"Finding a rival"}</h1><p>One moment.</p></div>`;function Bb(n,e=!1){const t=(i,s)=>`<div class="vs">${Pn(i,52)}<b>${s}</b><span>${si[i].title}</span></div>`;return`<div class="sheet"><h1>${lS}</h1><div class="nm">${n.course.length} holes, par ${n.par}</div><div class="row vsr">${t(n.me.golfer,"You")}${n.rival?`<em>v</em>${t(n.rival.golfer,"Rival")}`:""}</div><div class="scr"><table class="cr"><tr><th>Hole</th><th></th><th>Par</th><th>Yards</th><th>Wind</th></tr>${n.course.map((i,s)=>`<tr><td>${s+1}</td><td><b>${yt[i.id].name}</b><small>${Pb(i.id)}</small></td><td>${i.par}</td><td>${yt[i.id].yards}</td><td>${i.wind.mph?`<svg width="16" height="16" viewBox="0 0 30 30" style="transform:rotate(${i.wind.toward}deg)"><path d="M15 26V5M8 12l7-8 7 8" stroke="#1F4E8C" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg> ${i.wind.mph}`:"0"}</td></tr>`).join("")}</table></div><button class="go" data-a="tee"${e?" disabled":""}>${e?"Walking to the tee":"Tee off"}</button></div>`}function ud(n,e=null){const t=e?.me??n.me.scores,i=e?e.them:n.rival?.scores??null,s=(o,l)=>o===void 0?"<td>-</td>":`<td><span class="${o<l?"bd":o>l?"bo":""}">${o}</span></td>`,r=o=>o.reduce((l,c)=>l+c,0),a=(o,l,c)=>{const u=c&&!e&&!c.finished&&c.strokesOnHole>0?c.strokesOnHole:0;return`<tr><td>${o}</td>${n.course.map((d,h)=>u&&h===l.length?`<td class="on">${u}+</td>`:s(l[h],d.par)).join("")}<td><b>${r(l)+u}${n.result&&c&&!c.finished&&!e?"+":""}</b></td></tr>`};return`<table class="sc"><tr><th>Hole</th>${n.course.map((o,l)=>`<th>${l+1}</th>`).join("")}<th>All</th></tr><tr><th>Par</th>${n.course.map(o=>`<th>${o.par}</th>`).join("")}<th>${n.par}</th></tr>${a("You",t,n.me)}${i?a("Rival",i,n.rival):""}</table><p class="key"><span class="bd">3</span> under par <span class="bo">5</span> over par</p>`}function kb(n){const e=n.match,t=e.result,i=t.winner===null?null:t.winner===e.seat,s=n.board;if(e.mode==="tournament"){const c=s?.find(u=>u.you);return`<div class="sheet"><h1>${c?`You finished ${c.rank} of ${s.length}`:"Run ended"}</h1><p class="nm">${c?`${c.total} strokes, ${ro(c.toPar)}`:t.reason==="timeouts"?"You ran out of time three times, so this run does not count.":"You left early, so this run does not count."}</p>${ud(e)}${s?zb(s):""}<div class="btns"><button class="go" data-a="again">Play again</button><button class="go alt" data-a="menu">Menu</button></div></div>`}const r=(c,u,d,h,f)=>`<div class="vs">${Pn(c,84,d)}<b>${u}</b><strong class="m">${h}${f?"+":""}</strong>${f?"<span>not finished</span>":""}</div>`,a=r(e.me.golfer,"You",i?"pleased":"beaten",e.me.total,!e.me.finished),o=r(e.rival.golfer,"Rival",i?"beaten":"pleased",e.rival.total,!e.rival.finished),l=Ib(e,i);return`<div class="sheet res ${i?"won":""}"><h1>${i?"You win":"Rival wins"}</h1><p class="nm">${Db(e,i)}</p><div class="row vsr">${i?a+o:o+a}</div>${l?`<p class="dec">${l}</p>`:""}${ud(e)}<div class="btns"><button class="go ${i?"win":""}" data-a="again">Rematch</button><button class="go alt" data-a="menu">Menu</button></div></div>`}const hd=n=>`<tr class="${n.you?"you":""}"><td class="m">${n.rank}</td><td>${Pn(n.golfer,26,"normal",!1)}</td><td>${n.you?"You":n.name}</td><td class="m">${n.total}</td><td class="m">${ro(n.toPar)}</td></tr>`,zb=n=>`<h2>Local practice board</h2><p class="nm">Other entries are bots.</p>${n[0]&&!n[0].you?`<table class="brd lead">${hd(n[0])}</table>`:""}<div class="scr"><table class="brd">${n.slice(n[0]?.you?0:1).map(hd).join("")}</table></div>`,op=(n,e,t)=>`<div class="scrim" data-a="close"><div class="dlg" data-a="stay" role="dialog" aria-label="${n}"><h2>${n}</h2>${e}${t}</div></div>`,Hb='<button class="go alt" data-a="close">Close</button>',pl=(n,e,t,i)=>`<button class="swr" data-a="set" data-v="${n}" role="switch" aria-checked="${t}"><span><b>${e}</b>${i}</span><i class="${t?"on":""}"></i></button>`,$b=(n,e)=>op("Settings",pl("sound","Sound",n.sound,"Clubs, landings and the clock")+pl("reduce","Reduce motion",n.reduce,"Cuts instead of camera moves")+pl("simple","Simple graphics",n.simple,"For slower phones"),`${Hb}`),Gb=n=>op(n?"Leave this run?":"Leave the match?",`<p class="nm">${n?"The run will not count.":"Leaving counts as a loss."}</p>`,'<button class="go" data-a="close">Keep playing</button><button class="go alt" data-a="leave">Leave</button>'),Ln=(n,e)=>Math.hypot(e[0]-n[0],e[1]-n[1]),Vb=(n,e)=>Math.max(-e,Math.min(e,n)),Wb=gS/10,mu=n=>Math.atan2(n.pin[0]-n.pos[0],n.pin[1]-n.pos[1]),lp=n=>n.full?{type:n.type,club:n.club,aim:Math.round(n.deg*10)+0,star:n.star}:{type:n.type,target:[Math.round(n.want[0]),Math.round(n.want[1])],star:n.star},Vi=(n,e)=>{let t=e;if(!e.full){const i=lu(n,e.type,e.want);i.held&&(t={...e,want:i.target})}return{...t,pv:$f(n,lp(t))}};function Xb(n,e){const t=e??Xf(n);return qt(t)?{kind:"putt",cups:t.cups,star:t.star}:xs(t)?Vi(n,{kind:"swing",full:!0,type:t.type,clubs:kf(n,t.type,t.star),club:t.club,deg:t.aim/10,want:n.pin,star:t.star}):Vi(n,{kind:"swing",full:!1,type:t.type,clubs:[],club:0,deg:0,want:t.target,star:t.star})}const Yb=(n,e,t,i)=>e&&t&&e.kind==="putt"===qt(Xf(n))?e:Xb(n,i),Ai=n=>n.kind==="putt"?{cups:n.cups,star:n.star}:lp(n),cp=(n,e)=>JSON.stringify(n)===JSON.stringify(e);function Ec(n,e,t,i){if(!e.full)return Vi(n,{...e,type:t,star:i});const s=e.clubs.findIndex(o=>o.club===e.club),r=kf(n,t,i),a=(e.clubs[s]?.caddie?r.find(o=>o.caddie):r.find(o=>o.club===e.club))??r[Math.max(0,s)]??r[1];return Vi(n,{...e,type:t,star:i,clubs:r,club:a.club})}function qb(n,e,t){return e.kind==="putt"||!ou(n).some(i=>i.on&&i.type===t)?e:Ec(n,e,t,e.star&&Df(n.golfer.id,t))}function gu(n,e,t){return e.kind==="putt"||!e.clubs.some(i=>i.club===t)?e:Vi(n,{...e,club:t})}function Zb(n,e,t){if(e.kind==="putt"||!e.full)return e;const i=e.clubs.findIndex(r=>r.club===e.club),s=e.clubs[Math.max(0,Math.min(e.clubs.length-1,i-t))];return s.club===e.club?e:Vi(n,{...e,club:s.club})}function bo(n,e,t){if(e.kind==="putt")return e;if(e.full)return Vi(n,{...e,deg:Vb(t,Wb)});const i=Ln(n.pos,e.want),s=mu(n)+t*Math.PI/180;return wo(n,e,[n.pos[0]+Math.sin(s)*i,n.pos[1]+Math.cos(s)*i])}const vu=(n,e)=>{if(e.full)return e.deg;let t=(Math.atan2(e.want[0]-n.pos[0],e.want[1]-n.pos[1])-mu(n))*180/Math.PI;return t-=Math.round(t/360)*360,t};function Kb(n,e,t){return e.star?e.kind==="putt"?{...e,star:!1}:Ec(n,e,e.type,!1):t<1||!Lf(n)?e:e.kind==="putt"?{...e,star:!0}:Ec(n,e,Df(n.golfer.id,e.type)?e.type:Mo(n.golfer.id),!0)}function wo(n,e,t){if(e.kind==="putt")return e;if(e.full){let i=(Math.atan2(t[0]-n.pos[0],t[1]-n.pos[1])-mu(n))*180/Math.PI;return i-=Math.round(i/360)*360,bo(n,e,i)}return Vi(n,{...e,want:t})}function up(n,e,t,i){const s=Math.atan2(e[0]-n[0],e[1]-n[1])+t*Math.PI/180,r=Math.max(2,Ln(n,e)+i);return[n[0]+Math.sin(s)*r,n[1]+Math.cos(s)*r]}const hp=(n,e)=>n.kind==="putt"?{...n,cups:Math.max(-60,Math.min(60,Math.round(e*2)/2))+0}:n;function Qb(n){const e=Math.abs(n),t=e%1?e>1?`${Math.floor(e)}½`:"½":`${e}`;return e?`${t} ${e>1?"cups":"cup"} ${n>0?"right":"left"}`:"At the hole"}const Oe=n=>n.toFixed(1);function Jb(n,e,t,i){const s=t?`<path d="${t}" fill="none" stroke="#0a0a0a" stroke-width="8" stroke-linecap="round" stroke-dasharray=".1 10" opacity=".4"/><path d="${t}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 10"/>`:"";return`<path d="${e}" fill="none" stroke="#08220d" stroke-width="5" opacity=".38" stroke-linecap="round"/><path d="${n}" fill="none" stroke="#0a0a0a" stroke-width="8" opacity=".35" stroke-linecap="round"/><path d="${n}" fill="none" stroke="${i??"#fff"}" stroke-width="${i?6:4.5}" stroke-linecap="round"/>${i?`<path d="${n}" fill="none" stroke="#fff" stroke-width="2"/>`:""}${s}`}const ao=n=>`<path d="${n}" fill="none" stroke="#0a0a0a" stroke-width="7" opacity=".4" stroke-linecap="round" stroke-linejoin="round"/><path d="${n}" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;function jb([n,e],t,i,s=!1,r=!1){const a=`${t.map((c,u)=>`${u?"L":"M"}${Oe(c[0])} ${Oe(c[1])}`).join("")}Z`,o=s?' stroke-dasharray="8 6"':"",l=`<path d="M${Oe(n)} ${Oe(e)}v-32" stroke="#0a0a0a" stroke-width="6" opacity=".4"/><path d="M${Oe(n)} ${Oe(e)}v-32" stroke="#fff" stroke-width="3"/><circle cx="${Oe(n)}" cy="${Oe(e-37)}" r="${i?10:8}" fill="#B4FF00" stroke="#0a0a0a" stroke-width="2"/>`;return`${t.length>8?`<path class="ringg" d="${a}" fill="#B4FF00" fill-opacity="${i?.34:.22}" stroke="#0a0a0a" stroke-width="6" stroke-opacity=".4"/><path d="${a}" fill="none" stroke="#B4FF00" stroke-width="3.4"${o}/>`:""}<circle cx="${Oe(n)}" cy="${Oe(e)}" r="3.4" fill="#fff" stroke="#0a0a0a" stroke-width="1.5"/>${l}${r?ao(`M${Oe(n-17)} ${Oe(e-44)}l-7 7 7 7M${Oe(n+17)} ${Oe(e-44)}l7 7 -7 7`):""}`}const e2=(n,e)=>[[34,e-34],[n-34,e-34]],t2=(n,e)=>`${n.map(t=>{const i=t.big?9:5.5;return`<path d="M${Oe(t.at[0])} ${Oe(t.at[1]-i)}v${i*2}" stroke="#0a0a0a" stroke-width="4.6" opacity=".35" stroke-linecap="round"/><path d="M${Oe(t.at[0])} ${Oe(t.at[1]-i)}v${i*2}" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`}).join("")}${e?`<path class="to" d="M${Oe(e[0])} ${Oe(e[1]-11)}l-8 -13h16z" fill="#B4FF00" stroke="#0a0a0a" stroke-width="2" stroke-linejoin="round"/>`:""}`,n2=([n,e])=>`<g transform="translate(${Oe(n)} ${Oe(e)})">${ao("M-8 -8L8 8M8 -8L-8 8")}</g>`,dd=n=>n.length*8.3+22;function i2(n,[e,t],i){const s=(u,d)=>i.map&&u-d/2<i.map.h+76?i.W-i.map.w-16:i.W,r=dd(n)+12>(i.map?i.W-i.map.w-16:i.W)?n.split(", "):[n],a=Math.max(...r.map(dd)),o=10+18*r.length,l=114+o/2;let c=t-i.above-(o-28)/2;return c<l&&(c=i.under+16+o/2),c=Math.max(l,Math.min(i.H-16-o/2,c)),{x:Math.max(a/2+6,Math.min(s(c,o)-a/2-6,e)),y:c,w:a,h:o,lines:r}}const s2=(n,e="#0A3524")=>`<g class="lbl" transform="translate(${Oe(n.x)} ${Oe(n.y)})"><rect x="${Oe(-n.w/2)}" y="${Oe(-n.h/2)}" width="${Oe(n.w)}" height="${n.h}" rx="14" fill="${e}"/>${n.lines.map((t,i)=>`<text y="${Oe((i-(n.lines.length-1)/2)*18+5)}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${t}</text>`).join("")}</g>`,r2=([n,e],t,i)=>{const s=i?[-25,0,25].map(a=>`M${a-9} -15L${a+9} 0L${a-9} 15`).join(""):"M-32 0H28M12 -15L30 0L12 15",r=(a,o,l)=>`<path d="${s}" fill="none" stroke="${a}" stroke-width="${o}" opacity="${l}" stroke-linejoin="round" stroke-linecap="round"/>`;return`<g transform="translate(${Oe(n)} ${Oe(e)}) rotate(${Oe(t)})">${r("#0a0a0a",13,.35)}${r("#FFD84A",8,1)}</g>`};function a2([n,e],t,i,s){const r=Math.max(4.5,t)*(s?2:1),a=Math.max(14,r+5);return`<g class="cup" transform="translate(${Oe(n)} ${Oe(e)})"><ellipse rx="${Oe(a)}" ry="${Oe(a*i)}" fill="none" stroke="#0a0a0a" stroke-width="6" opacity=".4"/><ellipse rx="${Oe(a)}" ry="${Oe(a*i)}" fill="none" stroke="${s?"#FFD84A":"#fff"}" stroke-width="3"/><ellipse rx="${Oe(r)}" ry="${Oe(r*i)}" fill="#0a0a0a"/></g>`}function o2(n,e){const t=n[0],i=n.at(-1),s=n.map((a,o)=>`${o?"L":"M"}${Oe(a[0])} ${Oe(a[1])}`).join(""),r=(a,o,l)=>`<linearGradient id="${a}" gradientUnits="userSpaceOnUse" x1="${Oe(t[0])}" y1="${Oe(t[1])}" x2="${Oe(i[0])}" y2="${Oe(i[1])}"><stop offset=".6" stop-color="${o}" stop-opacity="${l}"/><stop offset="1" stop-color="${o}" stop-opacity="${l*.15}"/></linearGradient>`;return`<defs>${r("pk","#0a0a0a",.4)}${r("pw","#ffffff",1)}</defs><path class="way" d="${s}" stroke="url(#pk)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${s}" stroke="url(#pw)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g transform="translate(${Oe(i[0])} ${Oe(i[1])})"><circle r="11" fill="#B4FF00" stroke="#0a0a0a" stroke-width="2.4"/><g${e?' class="breathe"':""}>${ao("M-20 -7l-9 7 9 7")}${ao("M20 -7l9 7-9 7")}</g></g>`}const l2=400,fd=600;class c2{view=null;before=null;home="start";preparing=!1;connected=!1;ended="";away="";resumed=!1;sheet=null;playing=null;sent=-1;last=-1;liveAt=0;wasLive=!1;greet=!0;offset=0;burst=-1/0;out;constructor(e){this.out=e}hello(){this.greet=!0,this.out({t:"hello"})}receive(e,t){if(this.connected=!0,e.t==="elsewhere"){this.view=null,this.preparing=!1,this.reset(),this.greet=!0,this.away=e.text;return}if(e.t!=="error"&&(this.away=""),e.t==="preparing"){this.view=null,this.reset(),this.preparing=!0;return}if(e.t==="idle"){this.ended=e.ended?.text??"",this.preparing=!1,this.view&&(this.home="start"),this.view=null,this.greet=!1,this.reset();return}if(e.t==="error"){this.sent=-1,this.mark(t);return}const i=e.state,s=this.view,r=!s||s.id!==i.id;if(!r&&i.seq<=s.seq&&!this.greet)return;const a=this.greet&&r;this.greet=!1,this.preparing=!1,r&&this.reset(),a&&i.phase!=="over"&&i.phase!=="intro"&&(this.resumed=!0);const o=i.match.history.at(-1),l=o?.beat??-1;r&&(this.last=a?l:-1),s&&i.match.beat!==s.match.beat&&(this.sent=-1,this.sheet=null),this.view=i,this.offset=t-i.now,o&&l>this.last?(this.last=l,i.phase==="reveal"&&(this.before=r?i:s,this.playing=o,this.sheet=null)):a&&i.phase==="reveal"&&o&&this.out({t:"skip",beat:o.beat});const c=i.match.result;this.playing&&i.phase!=="reveal"&&!(i.phase==="over"&&c&&c.reason!=="left"&&c.reason!=="timeouts")&&(this.playing=null),i.phase==="over"&&(this.sheet=null),this.mark(t)}reset(){this.sheet=null,this.playing=null,this.before=null,this.sent=-1,this.last=-1,this.wasLive=!1}mark(e){const t=this.screen()==="aim";t&&!this.wasLive&&(this.liveAt=e),this.wasLive=t}screen(){const e=this.view;return this.away?"away":e?this.playing?"reveal":e.phase==="over"||e.match.phase==="over"?"over":e.phase==="intro"?"intro":e.match.turn?e.match.turn.kind==="forced"?"auto":e.match.myChoice||this.sent===e.match.beat?"locked":"aim":"watch":this.preparing?"preparing":this.home}clock(e){const t=this.view?.clock;if(!t||this.playing)return null;const i=e-this.offset;return i<t.normalEndsAt?{left:t.normalEndsAt-i,extra:!1,full:Math.max(1,t.normalEndsAt-t.now)}:{left:Math.max(0,t.endsAt-i),extra:!0,full:Math.max(1,t.endsAt-t.normalEndsAt)}}open(e){const t=this.screen();t==="reveal"&&e!=="leave"||e==="map"&&t!=="aim"||(this.sheet=e)}close(){this.sheet=null}setup(e){const t=this.view;t&&this.screen()==="aim"&&this.out({t:"setup",beat:t.match.beat,shot:e})}tap(e,t){(this.screen()!=="aim"||t&&e-this.burst<fd)&&(this.burst=e)}canHit(e){return this.screen()==="aim"&&e-this.liveAt>=l2&&e-this.burst>=fd}hit(e,t){if(!this.canHit(e))return!1;const i=this.view;return qt(t)!==(i.match.turn.kind==="putt")?!1:(this.sent=i.match.beat,this.sheet=null,this.out({t:"lock",beat:i.match.beat,shot:t}),this.mark(e),!0)}done(e){const t=this.playing;t&&(this.playing=null,this.before=null,this.out({t:"skip",beat:t.beat}),this.mark(e))}takeOver(){this.away&&this.out({t:"takeover"})}teeOff(){this.screen()==="intro"&&this.out({t:"ready"})}leave(){this.sheet=null,this.out({t:"leave"})}finish(){this.screen()==="over"&&this.out({t:"close"})}rematch(){this.screen()==="over"&&this.out({t:"rematch"})}}const dp=n=>`${n} ${n===1?"stroke":"strokes"}`,ai=n=>n.double??-1,Ti=(n,e,t)=>xS(n.course[e].par,t,e===ai(n)),Ac=(n,e)=>({counted:e.reduce((t,i,s)=>t+Ti(n,s,i),0),plain:e.reduce((t,i)=>t+i,0)});function oo(n,e){let[t,i]=[Ac(n,e.scores).counted,0];if(i=t,e.finished)return[t,i];for(let s=e.scores.length;s<n.course.length;s++)t+=Ti(n,s,(s===e.scores.length?e.strokesOnHole:0)+1),i+=Ti(n,s,n.course[s].par*2);return[t,i]}function Tc(n){const e=n.me.scores,t=n.rival?.scores??[];let i=0;for(let s=0;s<Math.min(e.length,t.length);s++)i+=Ti(n,s,t[s])-Ti(n,s,e[s]);return i}const u2=n=>n?`You are ${dp(Math.abs(n))} ${n>0?"ahead":"behind"}`:"You are level",h2=n=>u2(Tc(n))+(n.rival?.thru&&n.rival.thru<n.me.thru?` after ${n.rival.thru} ${n.rival.thru===1?"hole":"holes"}`:"");function d2(n,e){if(!n.rival)return"";const t=e?n.rival:n.me,i=e?n.me:n.rival,s=oo(n,t)[0]-oo(n,i)[0],r=t.finished?0:n.course.length-t.scores.length;return`${e?"Your rival is":"You are"} ${r?"at least ":""}${dp(s)} behind${r>1?`, ${r} holes not finished`:r?", last hole not finished":""}.`}function f2(n,e){if(!n.rival)return"";const t=n.me.scores,i=n.rival.scores;let s=-1,r=0;for(let a=0;a<Math.min(t.length,i.length);a++){const o=r,l=Ti(n,a,i[a])-Ti(n,a,t[a]);r+=e?l:-l,r>0&&o<=0?s=a:r<=0&&(s=-1)}return s<0?"":`Hole ${s+1}, ${yt[n.course[s].id].name}, put ${e?"you":"your rival"} ahead for good: you ${t[s]}, rival ${i[s]}${s===ai(n)?", counted double":""}.`}function p2(n){const e=ai(n);if(e<0)return"";const t=(s,r)=>{const a=r?.scores[e];return a===void 0||a===n.course[e].par?"":`${s} ${a} counts as ${Ti(n,e,a)}`},i=[t("your",n.me),t("rival’s",n.rival)].filter(Boolean);return i.length?`Hole ${e+1} counts double: ${i.join(", ")}.`:""}function fp(n){const e=ai(n),t=(r,a)=>r===void 0?"<td>-</td>":`<td><span class="${r<a?"bd":r>a?"bo":""}">${r}</span></td>`,i=(r,a)=>{const o=a.finished?0:a.strokesOnHole,l=a.scores;return`<tr><td>${r}</td>${n.course.map((c,u)=>o&&u===l.length?`<td class="on">${o}+</td>`:t(l[u],c.par)).join("")}<td><b>${o||n.result&&!a.finished?`${Ac(n,l).counted+o}+`:Ac(n,l).counted}</b></td></tr>`},s=p2(n);return`<table class="sc"><tr><th>Hole</th>${n.course.map((r,a)=>`<th>${a+1}${a===e?'<em class="x2">x2</em>':""}</th>`).join("")}<th>All</th></tr><tr><th>Par</th>${n.course.map(r=>`<th>${r.par}</th>`).join("")}<th>${n.par}</th></tr>${i("You",n.me)}${n.rival?i("Rival",n.rival):""}</table>${s?`<p class="why2">${s}</p>`:""}<p class="key"><span class="bd">3</span> under par <span class="bo">5</span> over par</p>`}const qr=["great","good","miss","bad"],zr={great:"Great",good:"Good",miss:"Miss",bad:"Bad"},m2={great:"GREAT!",good:"GOOD",miss:"MISS",bad:"BAD!"},g2=1200,pp=(n,e)=>e>=1?n:n*(1-(1-Math.max(0,e))**3.2),v2=(n,e)=>{let t=0;for(const i of qr)if(t+=n[i],e<t)return i;return"bad"};function x2(n,e,t){const i={};for(const s of qr)i[s]=Math.abs(e[s]-n[s])<.002?e[s]:n[s]+(e[s]-n[s])*t;return i}const _2=(n,e)=>qr.every(t=>n[t]===e[t]);function Rc(n,e,t={}){return`<div class="mt${t.small?" ms":""}${t.hit?` fin ${t.hit}`:""}">${qr.map(i=>`<i class="z ${i}${t.hit===i?" in":""}" style="flex-basis:${(n[i]*100).toFixed(2)}%">${!t.small&&n[i]*e>zr[i].length*7+3?zr[i]:""}</i>`).join("")}${t.needle!=null?`<u style="left:${(t.needle*100).toFixed(2)}%"></u>`:""}</div>`}const M2={normal:["Straight",""],draw:["Draw","Bends left"],high:["High","Over things"],low:["Low","Under trees"],run:["Run it","Mostly rolls"],chip:["Chip","Half and half"],flop:["Flop","Up and stop"]},y2=n=>n<20?`${Math.max(1,Math.round(n*3))} ft`:`${Math.round(n)} yd`;function mp(n){return n.toPin<1.5?"At the flag":n.toPin<20?`${y2(n.toPin)} from the flag`:`${Math.round(n.toPin)} left`}const S2={hook:"Big hook!",slice:"Big slice!",fat:"Fat!",topped:"Topped it!",chunk:"Chunked it!",blade:"Bladed it!"},ml=n=>n.mishit?S2[n.mishit]??"":"";function gp(n){const e=n.meter?.zone,t=e==="great"||e==="good";return n.line?t?"Right line, slid by the edge":"Right line, poor strike":t?"Good strike, wrong line":"Wrong line, poor strike"}function b2(n){const e=Gi(n.hole),t=yt[n.hole].trees;let i="",s="";for(const r of n.result.flight){const a=e.treeTop(r[0],r[1]);if(a&&r[2]>e.heightAt(r[0],r[1])+a){let o=1/0;for(const l of t)for(const c of l.p){const u=Math.hypot(c[0]-r[0],c[1]-r[1]);u<o&&(o=u,s=l.species==="pine"?"pines":"oaks")}}else e.lieAt(r[0],r[1])==="water"&&(i=e.waterNoun(r[0],r[1])||"water")}return s||i}const w2={Bogey:"Bogey","Double bogey":"Double bogey"};function Cc(n){const e=n.result,t=yt[n.hole],i=`${Tb(e.toPin)} left`,s=qt(n.shot);if(n.holeScore!==null){if(n.pickedUp&&!e.holed)return{big:`Picked up: ${n.holeScore}`,small:"Double par is the limit",good:!1};const c=Pr(n.holeScore,t.par),u=n.holeScore<t.par,d=Math.round(n.pinBefore*3);return{big:w2[c]??`${c}${u?"!":""}`,small:n.forced?"":s?`Holed from ${d} ft`:"Holed from off the green",good:n.holeScore<=t.par}}if(e.end==="water")return{big:`${ml(n)?`${ml(n).replace("!",",")} in the`:"In the"} ${e.splash&&Gi(n.hole).waterNoun(e.splash[0],e.splash[1])||"water"}`,small:`Drop, plus one. ${i}`,good:!1};if(s)return{big:i.replace(" left"," to go"),small:gp(n),good:!1};const r=ml(n),a=e.end==="trees"?"into the trees":e.lie==="trees"?"in the trees":e.lie==="sand"?"in the sand":e.lie==="rough"?"in the rough":e.lie==="green"?"on the green":e.lie==="fringe"?"on the fringe":"on the fairway";if(r)return{big:r,small:`${i}, ${a}`,good:!1};if(e.end==="trees")return{big:"Caught the trees",small:i,good:!1};if(e.lie==="trees")return{big:"In the trees",small:i,good:!1};if(e.lie==="sand")return{big:"In the sand",small:i,good:!1};if(e.lie==="rough")return{big:"In the rough",small:i,good:!1};const o=b2(n),l=e.lie==="green"?"on the green":e.lie==="fringe"?"on the fringe":"on the fairway";return o&&n.pinBefore>60?{big:`Over the ${o}!`,small:`${i}, ${l}`,good:!0}:{big:e.lie==="green"?"On the green!":e.lie==="fringe"?"On the fringe":n.pinBefore>60?"Fairway!":"On the fairway",small:i,good:!0}}const E2=n=>n<0?"left":"right";function A2(n){const e=si[n.golfer].first;if(n.forced)return"Close putts drop by themselves.";if(qt(n.shot))return n.result.holed?`${e} read it right.`:`${gp(n)}.${n.broke==="more"?" The green turned it further than your line allowed for.":n.broke==="less"?" The green turned it less than your line allowed for.":""}`;const t=n.split;if(!t)return n.result.text;const i=Math.max(Math.abs(t.wind.along),Math.abs(t.wind.right)),s=[Math.abs(t.golfer.along)>=3?`${Math.abs(t.golfer.along)} ${t.golfer.along>0?"long":"short"}`:"",Math.abs(t.golfer.right)>=3?`${Math.abs(t.golfer.right)} ${E2(t.golfer.right)}`:""].filter(Boolean).join(" and "),r=t.ground.along,a=i<3?"":`Your aim allowed for ${i} yd of wind`,o=s?`${e} hit it ${s}`:`${e} hit it clean`,l=n.result.end==="trees"?"the trees stopped it":n.result.end==="water"?"the water took it":n.result.end==="sand"&&Math.abs(r)>=2?"the sand stopped it":Math.abs(r)>=3?`the ground ${r>0?`added ${r}`:`took ${-r}`}`:"";return`${[a,o].filter(Boolean).join(". ")}${l?`, and ${l}`:""}.`}function T2(n,e,t){const i=e&&e.is&&Math.sign(e.is)!==Math.sign(e.was)?e.is>0?"You take the lead":"Rival takes the lead":"",s=i||t;if(n&&!n.forced){const r=n.result,a=yt[n.hole],o=qt(n.shot);if(r.holed&&n.holeScore!==null&&!o)return{title:n.holeScore===1?"HOLE IN ONE!":"HOLED IT!",sub:s||Pr(n.holeScore,a.par),kind:"gd",ms:2e3,confetti:!0};if(r.holed&&n.holeScore!==null&&n.holeScore<a.par)return{title:`${Pr(n.holeScore,a.par).toUpperCase()}!`,sub:s,kind:"gd",ms:1600,confetti:!0};if(r.holed&&n.pinBefore*3>20)return{title:`${Math.round(n.pinBefore*3)} FEET!`,sub:s,kind:"gd",ms:1200,confetti:!1};if(r.end==="water")return{title:"SPLASH",sub:s,kind:"wet",ms:1200,confetti:!1}}else if(n&&n.holeScore!==null&&n.holeScore<yt[n.hole].par)return{title:`${Pr(n.holeScore,yt[n.hole].par).toUpperCase()}!`,sub:s,kind:"gd",ms:1300,confetti:!0};return s?{title:"",sub:s,kind:"",ms:1e3,confetti:!1}:null}function R2(n,e){const t=r=>{let a=0;for(let o=e.length-1;o>=0&&r(e[o]-n.course[o].par);o--)a++;return a},i=t(r=>r<0),s=t(r=>r<=0);return i>1?e.slice(-i).every((r,a)=>n.course[e.length-i+a].par-r===1)?`${i} birdies in a row!`:`${i} holes under par in a row!`:s>2?`${s} holes without a bogey`:""}const vp=n=>({...n,options:[],forced:!1,myChoice:null,history:[]}),_s='<button class="exit" data-a="exit" aria-label="Exit">Exit</button>',gl=(n,e,t)=>`<div class="seg">${t.map(([i,s])=>`<button data-a="${n}" data-v="${i}" class="${i===e?"on":""}" aria-pressed="${i===e}">${s}</button>`).join("")}</div>`,xp="M12 1.8l3.1 6.6 7.200.9-5.300 5 1.400 7.100L12 17.900 5.600 21.400 7 14.300 1.700 9.300l7.200-.9z",Ms=(n,e,t="none")=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" aria-hidden="true"><path d="${xp}" fill="${e}" stroke="${t}" stroke-width="1.6" stroke-linejoin="round"/></svg>`,C2=(n,e)=>`<div class="start ast" data-versions><div class="ttl"><h1>Course Manager</h1><em>ARCADE</em><p>Pick the club. Take the line. Hit.</p>${e?`<p class="end">${e}</p>`:""}</div><div class="pan"><div class="stk">
 ${gl("mode",n.mode,[["1v1","1v1 match"],["tournament","Tournament"]])}${gl("holes",n.holes,[[6,"6 holes"],[9,"9 holes"]])}${n.mode==="1v1"?gl("level",n.level,[["easy","Easy"],["medium","Medium"],["hard","Hard"]]):'<p class="solo">One round alone, then see the board.</p>'}
 <button class="go big" data-a="home" data-v="pick">Play</button><div class="row lk"><button data-a="open" data-v="how">How to play</button><button data-a="open" data-v="settings">Settings</button></div></div></div></div>`,P2={bomber:{length:5,straight:2,trouble:3,short:2,line:"Reaches greens nobody else can. Wild when it goes wrong.",star:"Further, higher, cleaner"},surgeon:{length:2,straight:5,trouble:1,short:3,line:"Rarely misses from the fairway. Lost in rough and sand.",star:"Almost never misses"},scrambler:{length:4,straight:2,trouble:5,short:5,line:"Bad lies hardly matter. Soft hands for chips and putts.",star:"Out of any trouble"}};function L2(n,e,t){const i=Pf(e,t?"tournament":"1v1"),s=(r,a)=>`<span class="br"><em>${r}</em><i>${"<u></u>".repeat(a)}${'<u class="o"></u>'.repeat(5-a)}</i></span>`;return`<div class="sheet pick apick">${_s}<div class="row hdr"><h1>Pick your golfer</h1></div><div class="gcs">${Cf.map(r=>{const a=P2[r],o=r===n;return`<button class="gc${o?" on":""}" data-a="golfer" data-v="${r}" aria-pressed="${o}" style="--c:${so[r].col};--t:${so[r].tint};${Hr(r)}"><span class="fg">${Sb(r)}</span><span class="tx"><b>${si[r].title}</b>${s("Length",a.length)}${s("Straight",a.straight)}${s("From trouble",a.trouble)}${s("Short game",a.short)}</span><span class="ln">${a.line}</span><span class="st">${Ms(17,"var(--g)")}<b>${fs[r].name}</b> ${a.star}</span></button>`}).join("")}</div>
 <p class="nm">${t?`${i} stars for the round.`:"One star each to start. Lose a hole, get a star."}</p><button class="go big" data-a="play">Play as ${si[n].title}</button></div>`}const D2=(n,e)=>Ob(n,e).replace('ctr">',`ctr">${_s}`),I2=n=>Fb(n).replace('ctr">',`ctr">${_s}`),N2=(n,e)=>{const t=ai(n);return t<0?e:e.replace(new RegExp(`(<tr><td>${t+1}</td><td><b>[^<]*</b>)`),'$1<em class="dbl">Counts double</em>')},U2=(n,e)=>N2(n,Bb(vp(n),e).replace(/<\/b><small>.*?<\/small>/g,"</b>")).replace('<button class="go"',`<p class="uses" style="${Hr(n.me.golfer)}">${Ms(20,"var(--g)")}${n.rival?`One ${fs[n.me.golfer].name} to start. Lose a hole, get another.`:`${n.stars.me} ${fs[n.me.golfer].name}s for the round`}</p><button class="go"`).replace('<div class="sheet">',`<div class="sheet aint">${_s}`).replace('class="go"','class="go big"');function F2(n,e){const t=n.match,i=t.result;if(ai(t)<0)return e;const s=i.winner===t.seat,r=i.reason==="score"||i.reason==="clinched",a=e.replace(/<table class="sc">.*?<\/table><p class="key">.*?<\/p>/s,()=>fp(t)).replace(/<p class="dec">.*?<\/p>/s,"");if(!r)return a;const o=f2(t,s);return a.replace(/(<\/h1><p class="nm">).*?<\/p>/s,(l,c)=>`${c}${d2(t,s)}</p>`).replace(/(?=<table class="sc">)/,()=>o?`<p class="dec">${o}</p>`:"")}const O2=n=>F2(n,kb({...n,match:vp(n.match)})).replace(/<div class="sheet([^"]*)">/,`<div class="sheet$1 ares">${_s}`).replace('<div class="btns">',`<p class="uses" style="${Hr(n.match.me.golfer)}">${Ms(18,"var(--g)")}${n.match.stars.me?`${n.match.stars.me} ${n.match.stars.me>1?"stars":"star"} left over`:"Every star used"}</p><div class="btns">`).replace('data-a="menu">Menu','data-a="change">Change golfer'),pd=n=>`<span class="pips">${Ms(12,"#C98F00").repeat(Math.min(3,n))}</span>`;function B2(n,e,t,i,s){const r=n.rival,a=!!r&&!n.playoff&&r.thru!==n.me.thru,o=l=>a?`<small> thru ${l.thru}</small>`:"";return`${_s}<button class="pl me" data-a="open" data-v="card" aria-label="Open the scorecard">${Pn(s[0],32)}<div><span class="m${t&&t.length>4?" w":""}">${(t??ro(n.me.toPar)).replace(" ft "," ft<br>")}</span>${n.rival&&!n.playoff&&n.stars.me?pd(n.stars.me):""}</div></button>${r?`<button class="pl r" data-a="open" data-v="card" aria-label="Open the scorecard">${Pn(s[1]??r.golfer,32)}<div style="text-align:right"><b>Rival${n.stars.rival&&!n.playoff?pd(n.stars.rival):""}</b>${e?'<span class="st">Ready</span>':`<span class="m${i&&i.length>4?" w":""}">${i??ro(r.toPar)}</span>${o(r)}`}</div></button>`:`<button class="pl r solo" data-a="open" data-v="card" aria-label="Open the scorecard"><div style="text-align:right"><b>Hole</b><span class="m">${Math.min(n.course.length,n.me.thru+1)}/${n.course.length}</span></div></button>`}`}function k2(n,e){const t=e?"#B4FF00":"#0F4A32",i=e?"#ffffff66":"#B9AF95",s=e?"#7FB08F":"#8FB07F",r=e?"#C9B08A":"#8A6B45",a=e?"#fff":"#16241C",o=(g,x=43)=>`<path d="M${g} ${x}v-15l9 4-9 4" fill="#E2401F" stroke="${a}" stroke-width="1.8" stroke-linejoin="round"/>`,l=(g,x=43)=>`<circle cx="${g}" cy="${x-1}" r="3.2" fill="${a}"/>`,c=`<path d="M4 44.5H98" stroke="${i}" stroke-width="2" stroke-linecap="round"/>`,u=g=>`<path d="${g}" fill="none" stroke="${t}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,d=(g,x)=>`<path d="M${g} 42H${x}" stroke="${t}" stroke-width="4.2" stroke-linecap="round" stroke-dasharray=".1 7.4"/>`,h=g=>`<ellipse cx="${g}" cy="25" rx="13" ry="10" fill="${s}"/><path d="M${g} 25v0" stroke="${r}" stroke-width="5" stroke-linecap="round"/>`;return`<svg class="fi" viewBox="0 0 102 50" aria-hidden="true">${{normal:c+o(91)+u("M9 42Q42 0 74 42")+d(80,88)+l(9),draw:h(42)+o(30,17)+u("M52 46C80 34 72 12 36 13")+l(52,47),high:`${c}<path d="M48 44V27" stroke="${r}" stroke-width="3.4"/><ellipse cx="48" cy="21" rx="10" ry="11.500" fill="${s}"/>${o(89)}${u("M9 42C24 -12 78 -12 84 40")}${l(9)}`,low:`${c}<path d="M46 44V24" stroke="${r}" stroke-width="3.6"/><ellipse cx="46" cy="14" rx="19" ry="12" fill="${s}"/>${o(93)}${u("M9 42Q30 28 54 42")}${d(61,90)}${l(9)}`,run:c+o(91)+u("M9 42Q18 34 27 42")+d(34,88)+l(9),chip:c+o(91)+u("M9 42Q30 12 51 42")+d(58,88)+l(9),flop:`${c}<path d="M34 44q12 7 26 0z" fill="#E6D3A0" stroke="${i}"/>${o(91)}${u("M9 42C26 -10 74 -10 84 41")}${l(9)}`}[n]}</svg>`}const Zr={bomber:["#D9541E","#7E2C0B","#B23F10","#FF8A4F"],surgeon:["#1F4E8C","#12315A","#1F4E8C","#7DB4FF"],shaper:["#0E8074","#07463F","#0B665C","#4FE0D0"],scrambler:["#8A3FA0","#4A1F57","#77318B","#DB8CF2"],veteran:["#8C6A1B","#54400F","#7A5B14","#FFD84A"]},Hr=n=>{const e=Zr[n];return`--g:${e[0]};--gd:${e[1]};--gt:${e[2]}`},md={tee:"from the tee",fairway:"on the fairway"},z2={rough:"Rough: bad shots more likely",sand:"Sand: bad shots more likely",trees:"Trees: bad shots more likely"},H2={rough:"Rough hardly bothers you",sand:"Sand hardly bothers you",trees:"Trees hardly bother you"},gd=n=>n.replace("-"," ").replace(/^Pitching wedge$/,"Pitch wedge");function $2(n){const{v:e,s:t,a:i,stars:s}=n,r=e.phase!=="playoff"&&e.me.holeIndex===ai(e)?'<em class="x2" aria-label="This hole counts double">x2</em>':"",a=t.golfer.id,o=fs[a],l=n.specials&&s>0&&Lf(t),c=n.specials&&(l||i.star),u=Math.hypot(t.pin[0]-t.pos[0],t.pin[1]-t.pos[1]),d=i.star?s-1:s,h=e.playoff&&e.phase==="playoff"?e.playoff.setup:e.course[e.me.holeIndex],f=c?`<button class="star${i.star?" on":""}" data-a="star" aria-pressed="${i.star}" aria-label="${o.name}, ${s} left"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="${xp}" fill="currentColor"/></svg><span>${o.name}<i>${Array.from({length:n.total},(S,v)=>`<u class="${v<d?"":"o"}"></u>`).join("")}</i></span></button>`:"",g=i.kind==="putt"?"PUTT":"HIT",x=i.kind==="putt"?void 0:(a==="scrambler"?H2:z2)[t.lie],m=`<button class="go hit${i.star?" st":""}" data-a="hit">${i.star?`${g} ${o.name.toUpperCase()}`:g}</button>`,p=(S,v)=>`<div class="hd3"><div><h3><span>${S}</span>${r}</h3><span class="q${x&&!i.star?a==="scrambler"?" ok":" bad":""}">${v}</span></div>${f}</div>`,M=n.meter;if(i.kind==="putt"){const S=e.me.strokesOnHole+1-h.par,v=S<-2?"albatross":S===-2?"eagle":S===-1?"birdie":S===0?"par":S===1?"bogey":`a ${e.me.strokesOnHole+1}`.replace("a 8","an 8");return`<div class="pan ap" style="${Hr(a)}">${p(n.moved?Qb(i.cups):xc(t),i.star?o.words:`${Math.round(u*3)} ft for ${v}${n.moved?`. ${xc(t)}`:""}`)}${M}${m}</div>`}const b=i.star?o.words:x??`Par ${h.par}${md[t.lie]?`, ${md[t.lie]}`:""}`,_=i.full?`<div class="cl">${i.clubs.map(S=>`<button class="c${S.club===i.club?" on":""}" data-a="club" data-v="${S.club}" aria-pressed="${S.club===i.club}" aria-label="${gd(S.name)}, ${Math.round(S.yards)} yards${S.caddie?", the caddie would hand you this":""}"><b>${gd(S.name)}</b><span>${Math.round(S.yards)} yd</span>${S.caddie?"<em>Caddie</em>":""}</button>`).join("")}</div>`:"",A=`<div class="fl${i.full?"":" tall"}">${ou(t).map(S=>{const v=S.type===i.type;return`<button class="b${v?" on":""}${v&&i.star?" star2":""}" data-a="type" data-v="${S.type}" ${S.on?"":"disabled"} aria-pressed="${v}">${k2(S.type,v)}<b>${M2[S.type][0]}</b></button>`}).join("")}</div>`;return`<div class="pan ap" style="${Hr(a)}">${n.strip}${p(`${Math.round(u)} to the flag`,b)}${M}${_}${A}${m}</div>`}const G2=(n,e)=>[["-1",n,"M14 5l-8 9 8 9","left"],["1",e,"M8 5l8 9-8 9","right"]].map(([t,i,s,r])=>`<button class="ng" data-a="nudge" data-v="${t}" aria-label="A little ${r}" style="left:${Math.round(+i[0])}px;top:${Math.round(+i[1])}px"><svg width="22" height="28" viewBox="0 0 22 28" aria-hidden="true"><path d="${s}" fill="none" stroke="#0A3524" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join(""),V2=(n,e,t)=>`<div class="strip"><p class="${e?.tone??"plain"}">${e?.text??t}</p>${n}</div>`,W2=(n,e,t,i)=>`<div class="mcard"><div class="mh"><b>${i}</b>${t?`<strong class="${t}">${zr[t]}</strong>`:""}</div>${n}${e}</div>`,X2=(n,e,t)=>`<div class="mr">${Pn(n,26)}<span>Rival</span>${e}<strong class="${t??""}">${t?zr[t]:""}</strong></div>`,Y2=n=>`<div class="stx${n?" me":""}">${Ms(22,"#FFC928","#7A5B14")}<span>${n?"You lost the hole: <b>+1 star</b>":"You won the hole. Rival gets a star"}</span></div>`,q2=n=>`<div class="mom last"><b>LAST HOLE</b><b class="two">COUNTS DOUBLE</b><span>${h2(n)}</span></div>`,Z2=(n,e)=>{const t=ai(n),i=n.course[t].par,s=e-i;return`<div class="stx"><em class="x2">x2</em><span>${Math.abs(s)} ${s<0?"under":"over"} counts as <b>${Math.abs(Ti(n,t,e)-i)} ${s<0?"under":"over"}</b></span></div>`},K2=()=>`<div class="lgd">${qr.map(n=>`<span><i class="z ${n}"></i>${zr[n]}</span>`).join("")}</div>`;function Q2(n,e){return`<button class="wd" data-a="wind" ${n.mph?"":"disabled"}>${n.mph?`<svg width="32" height="32" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#EAE2CE"/><g transform="rotate(${(n.toward-e).toFixed(0)} 15 15)"><path d="M15 24V7M9 13l6-7 6 7" stroke="#1F4E8C" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg><span>${n.mph} mph<em>Line shows it</em></span>`:"<span>No wind</span>"}</button>`}const J2=(n,e,t,i)=>`<div class="rc3">${Pn(e.golfer,52,i)}<div class="sp"><h2>${n.big}</h2>${n.small?`<p>${n.small}</p>`:""}${t?`<small>${t}</small>`:""}</div>${t||e.forced?"":'<button class="why" data-a="why">Why?</button>'}</div>`,j2=(n,e)=>{const t=i=>i.charAt(0).toLowerCase()+i.slice(1);return`${t(n.big).replace(/!$/,"")}${n.small&&!e&&!/ to go$/.test(n.big)?`, ${t(n.small.replace(/^Drop, plus one\. /,"plus one, "))}`:""}`},ew=(n,e,t)=>`<div class="rs3">${Pn(n.golfer,32)}<span>Rival${t?`, hole ${n.holeIndex+1}`:""}: ${j2(e,n.result.holed)}</span></div>`,tw=()=>{const n=["#B4FF00","#FFD84A","#fff","#FF8A4F"];let e="";for(let t=0;t<34;t++){const i=t*2.4,s=60+t*37%130;e+=`<i style="--x:${(Math.cos(i)*s).toFixed(0)}px;--y:${(Math.sin(i)*s*.8+40).toFixed(0)}px;--r:${t*47}deg;background:${n[t%4]}"></i>`}return`<div class="burst">${e}</div>`},vd=n=>`<div class="mom ${n.kind}">${n.confetti?tw():""}${n.title?`<b class="${n.title.length>9?"l":""}">${n.title}</b>`:""}${n.sub?`<span>${n.sub}</span>`:""}</div>`,nw=(n,e,t)=>`<div class="rs3">${Pn(n,32)}${t?Ms(16,Zr[n][0]):""}<span>${e}${t?`. ${fs[n].name}!`:""}</span></div>`,iw=n=>`<div class="rs3">${Pn(n,32)}${Ms(16,Zr[n][0])}<span>Rival plays ${fs[n].name}!</span></div>`,sw=(n,e)=>`<div class="band" style="background:${Zr[n][2]}">${Pn(n,74)}<div>${fs[n].name}!${e?"":"<small>Your rival</small>"}</div></div>`,_p=(n,e,t)=>`<div class="scrim" data-a="close"><div class="dlg" data-a="stay" role="dialog" aria-label="${n}"><h2>${n}</h2>${e}${t}</div></div>`,Mp='<button class="go alt" data-a="close">Close</button>',rw=n=>_p("Scorecard",fp(n),`<div class="row lk"><button data-a="open" data-v="how">How to play</button><button data-a="open" data-v="settings">Settings</button></div>${Mp}`),aw=n=>$b(n).replace(/(<button class="go alt" data-a="close">)/,`<button class="swr" data-a="set" data-v="vibrate" role="switch" aria-checked="${n.vibrate}"><span><b>Vibration</b>On phones that allow it</span><i class="${n.vibrate?"on":""}"></i></button>$1`),ow=n=>Gb(n),lw=()=>_p("How to play",`<div class="scr"><ul class="how"><li><b>Club</b> sets how far. <b>Drag</b> sets the direction. The caddie's club suits a calm day on short grass. Wind, a bad lie and trouble are for you to judge.</li><li>The white line is a clean hit, wind and lie included. The strip shows it from the side: trees in front, water ahead.</li><li><b>High</b> goes over things. <b>Low</b> goes under branches and wind, then rolls.</li></ul><h3>The meter</h3>${K2()}<ul class="how"><li>Every shot has these four zones. When you hit, the needle stops on one, and that is the shot you get.</li><li>Rough, sand and trees shrink the good part, and a long club shrinks it more. A shorter club brings some of it back.</li><li>In a match both players get the same needle place. Your zones decide what it is worth.</li></ul><h3>Stars</h3><ul class="how"><li>A star plays your golfer's special shot.</li><li>In a match you each start with one. <b>Lose a hole and you get a star</b>, two at most.</li></ul><h3>Last hole</h3><ul class="how"><li><b>In a match the last hole counts double.</b> One under par there is worth two, and so is one over.</li></ul><h3>Putting</h3><ul class="how"><li>Drag until the line would curve into the hole. The marks beside the hole are one cup apart.</li><li>Putts of 5 feet or less drop by themselves and count one stroke.</li></ul><h3>Good to know</h3><ul class="how"><li>Water costs one extra stroke. A hole stops at double par.</li><li>40 seconds for the first shot on a hole, 20 for others, 15 for putts, plus 30 spare for the match. Your third timeout loses it.</li><li>If you tie, you both play two shots on a par 3. Closest wins. No stars there.</li></ul></div>`,Mp);function cw(n){if(!n.rival)return!1;const[e,t]=oo(n,n.me),[i,s]=oo(n,n.rival);return e<=s&&i<=t}function uw(n,e,t,i){return!e||!t?!1:i?!0:t.holeScore!==null&&t.holeIndex===n.course.length-1&&e.holeIndex===t.holeIndex&&cw(n)}function hw(n,e,t){if(!qt(n.shot))return`Rival, ${Math.round(n.pinBefore)} yd out`;const i=n.before+1;return`Rival, ${Math.max(1,Math.round(n.pinBefore*3))} ft${t?"":` for ${i>e+2?`a ${i}`.replace("a 8","an 8"):Pr(i,e).toLowerCase()}`}`}function dw(n){const e=n.result;if(!e||!n.rival||e.reason==="left"||e.reason==="timeouts"||e.reason==="clinched")return"";const t=n.playoff?.rounds.at(-1);if(t&&t.winner!==null)return`Playoff: ${Ks(t.totals[n.seat])} to ${Ks(t.totals[1-n.seat])}`;const i=Math.abs(e.totals[0]-e.totals[1]);return i?`By ${i} ${i===1?"stroke":"strokes"}`:""}const fw=()=>new Worker(new URL(""+new URL("worker-Cjyag0W7.js",import.meta.url).href,import.meta.url),{type:"module"});function pw(n){const e=fw();return e.onmessage=t=>n(t.data),{send:t=>e.postMessage(t),raw:t=>{}}}const Ui={rough:"#86B95C",fairway:"#C6EA86",green:"#E9FBA9",sand:"#F7E3A4",water:"#2F9DF0",tree:"#1C5A33",treeTop:"#2F7A48"};function mw(n,e){return Math.max(18,e<n*1.45?Math.max(n,e):n)*1.06}function gw(n,e,t,i={top:.12,bottom:.1}){const s=t/(1-i.top-i.bottom),r=s*(.5-i.bottom);return{cx:n[0]+Math.sin(e)*r,cy:n[1]+Math.cos(e)*r,rot:e,span:s}}function yp(n,e){const{hole:t,frame:i,w:s,h:r,dpr:a}=e,o=r*a/i.span,l=Math.cos(i.rot),c=Math.sin(i.rot),u=1/(o/a),d=s*a,h=r*a;n.setTransform(1,0,0,1,0,0),n.fillStyle=Ui.rough,n.fillRect(0,0,d,h),n.setTransform(l*o,-c*o,-c*o,-l*o,d/2-(i.cx*l-i.cy*c)*o,h/2+(i.cx*c+i.cy*l)*o),n.lineJoin=n.lineCap="round";const f=w=>{n.beginPath(),w.forEach((R,L)=>L?n.lineTo(R[0],R[1]):n.moveTo(R[0],R[1]))},g=(w,R,L)=>{n.beginPath(),n.arc(w,R,L,0,7)};n.fillStyle=Ui.fairway,t.fairway.forEach((w,R)=>{g(w[0],w[1],w[2]),n.fill();const L=t.fairway[R+1];if(!L)return;const D=Math.max(1,Math.ceil(Math.hypot(L[0]-w[0],L[1]-w[1])/4));for(let I=1;I<D;I++){const F=I/D;g(w[0]+(L[0]-w[0])*F,w[1]+(L[1]-w[1])*F,w[2]+(L[2]-w[2])*F),n.fill()}}),g(t.tee.p[0],t.tee.p[1],5),n.fill();for(const w of t.water)f(w.p),w.w?(n.strokeStyle="#fff",n.lineWidth=w.w*2+3*u,n.stroke(),n.strokeStyle=Ui.water,n.lineWidth=w.w*2,n.stroke()):(n.closePath(),n.fillStyle=Ui.water,n.fill(),n.strokeStyle="#fff",n.lineWidth=1.5*u,n.stroke());const x=(w,R,L,D,I,F)=>{n.beginPath(),n.ellipse(w,R,L,D,I,0,7),n.fillStyle=F,n.fill(),n.strokeStyle="#0b2a14",n.lineWidth=1*u,n.stroke()};for(const w of t.bunkers)x(w[0],w[1],w[2],w[3],0,Ui.sand);x(t.green.c[0],t.green.c[1],t.green.a,t.green.b,Math.PI/2-t.green.rot*Math.PI/180,Ui.green),n.strokeStyle="#0c3a1d",n.lineWidth=1*u;const m=i.span*(.5+s/r),p=e.trees.filter(w=>Math.abs(w.x-i.cx)<m&&Math.abs(w.y-i.cy)<m),M=w=>Math.max(3*u,So[w.kind]*w.scale*w.wide*.85);for(const w of p)g(w.x,w.y,M(w)),n.fillStyle=Ui.tree,n.fill(),n.stroke();n.fillStyle=Ui.treeTop;for(const w of p){const R=M(w);g(w.x-R*.25,w.y+R*.25,R*.45),n.fill()}n.setTransform(a,0,0,a,0,0);const b=w=>{const R=ZS(i,s/r,w[0],w[1]);return[R[0]*s,R[1]*r]},_=e.big?1.6:1,A=(w,R,L,D=[])=>{w.length<2||(n.beginPath(),w.forEach((I,F)=>{const z=b(I);F?n.lineTo(...z):n.moveTo(...z)}),n.setLineDash(D),n.strokeStyle=R,n.lineWidth=L,n.stroke(),n.setLineDash([]))};if(e.stopped&&(A(e.beyond,"#0a0a0a99",6*_),A(e.beyond,"#FF4A2E",3.4*_,[6*_,6*_])),A(e.line,"#0a0a0a",7*_),A(e.line,"#fff",4*_),e.finish){const w=b(e.finish),R=Math.max(6*_,e.ring/i.span*r);n.beginPath(),n.arc(w[0],w[1],R,0,7),n.strokeStyle="#0a0a0a",n.lineWidth=5*_,n.stroke(),n.fillStyle="#B4FF0055",n.fill(),n.strokeStyle="#B4FF00",n.lineWidth=2.6*_,n.stroke()}if(e.stopped&&e.line.length){const w=b(e.line.at(-1));for(const[R,L]of[["#0a0a0a",7],["#FF4A2E",3.6]])n.strokeStyle=R,n.lineWidth=L*_,n.beginPath(),n.moveTo(w[0]-6*_,w[1]-6*_),n.lineTo(w[0]+6*_,w[1]+6*_),n.moveTo(w[0]+6*_,w[1]-6*_),n.lineTo(w[0]-6*_,w[1]+6*_),n.stroke()}const S=(w,R)=>{n.beginPath(),n.moveTo(w,R),n.lineTo(w,R-18*_),n.strokeStyle="#0a0a0a",n.lineWidth=4*_,n.stroke(),n.strokeStyle="#fff",n.lineWidth=2*_,n.stroke(),n.beginPath(),n.moveTo(w,R-18*_),n.lineTo(w+12*_,R-13.5*_),n.lineTo(w,R-9*_),n.closePath(),n.fillStyle="#E2401F",n.fill(),n.strokeStyle="#0a0a0a",n.lineWidth=1,n.stroke()},v=b(e.pin),y=16;if(!(v[0]<4||v[0]>s-12||v[1]<20||v[1]>r))S(...v);else{const w=b(e.ball),R=Math.min(s-30,Math.max(18,w[0]+(v[0]-w[0])*(w[1]-34)/Math.max(1,w[1]-v[1]))),L=v[1]<w[1]?25*_:r-y;S(R-8,L),n.font=`800 ${12*_}px Figtree,"Avenir Next",system-ui,sans-serif`,n.textAlign=R>s-60?"right":"left";const D=R>s-60?R-14:R+7;n.lineWidth=3.5,n.strokeStyle="#0a0a0a",n.strokeText(`${Math.round(e.toPin)}`,D,L-2),n.fillStyle="#fff",n.fillText(`${Math.round(e.toPin)}`,D,L-2)}for(const[w,R]of[[e.rival,"#8FC4FF"],[e.ball,"#fff"]])if(w){const L=b(w);n.beginPath(),n.arc(L[0],L[1],5*_,0,7),n.fillStyle=R,n.fill(),n.strokeStyle="#0a0a0a",n.lineWidth=2,n.stroke()}}const Bs=Math.PI/180;function vw(n,e,t,i,s,r){const a=t+9*Bs,o=[e[0]+Math.sin(t)*i,e[1]+Math.cos(t)*i],l=n(...e),c=n(...o),u=Math.max(.12,(r.ball-r.y)/s.h),d=2*Math.tan(10*Bs),h=2*Math.tan(34*Bs);let f=null;for(let g=0,x=1;g<9;g++,x*=1.16){const m=Math.max(.34*i,14)*x,p=Math.max(.2*i,8)*Math.sqrt(x),M=e[0]-Math.sin(a)*m,b=e[1]-Math.cos(a)*m,_=new O(M,Math.max(l+p,n(M,b)+3),-b),A=Math.hypot(o[0]-M,o[1]-b),S=Math.atan2(o[0]-M,o[1]-b),v=-(Math.atan2(_.y-l,m)*.4+Math.atan2(_.y-c,A)*.6),y=Math.cos(v),C=Math.sin(v);let w=(d+h)/2,R=S,L=0,D=0;const I=(z,k,X)=>{const V=z*Math.cos(k-R),J=X-_.y,fe=V*y+J*C;return[z*Math.sin(k-R)/fe,(J*y-V*C)/fe]};for(let z=0;z<14;z++){const[k,X]=I(A,S,c);D=X,L=I(m,a,l)[1],R-=Math.atan((r.x-s.w/2)/s.h*w-k)*.95,w=(D-L)/u}const F=Ce(w,d,h);if(f={eye:_,yaw:R,pitch:v,fov:2*Math.atan(F/2)/Bs,lift:Ce(.5-L/F-r.ball/s.h,-.49,.49)},w<=h)break}return f}function Pc(n,e,t,i){const s=(t-.5)*n.span*e,r=(.5-i)*n.span,a=Math.cos(n.rot),o=Math.sin(n.rot);return[n.cx+s*a+r*o,n.cy-s*o+r*a]}function xw(n,e,t,i,s=21,r=40){const a=Math.max(.7,Math.hypot(t[0]-e[0],t[1]-e[1])),o=Math.atan2(t[0]-e[0],t[1]-e[1]),l=2*Math.tan(r*Bs/2),c=s*Bs,u=n(...e),d=n(...t),h=new O((e[0]+t[0])/2,(u+d)/2,-(e[1]+t[1])/2),f=Math.sin(o),g=Math.cos(o),x=Math.max(a,2.1),m=(w,R,L)=>Math.tan(Math.atan2(L-w*Math.sin(c),R+w*Math.cos(c))+c)/l,p=i.bottom-(i.h<700?58:72),M=Math.min(.4*i.h,p-180)/i.h;let b=x*.6+.5,_=200;for(let w=0;w<40;w++){const R=(b+_)/2;m(R,x/2,(d-u)/2)-m(R,-x/2,(u-d)/2)>M?b=R:_=R}const A=_,S=new O(h.x-f*A*Math.cos(c),h.y+A*Math.sin(c),h.z+g*A*Math.cos(c));S.y=Math.max(S.y,n(S.x,-S.z)+1.2);const v=Math.atan2(h.y-S.y,A*Math.cos(c)),y=Math.tan(Math.atan2(u-S.y,A*Math.cos(c)-a/2)-v)/l,C=i.right?Math.atan(i.right/i.h*l/2):0;return{eye:S,yaw:o+C,pitch:v,fov:r,lift:Ce(.5-p/i.h-y,-.45,.45)}}const _w={fairway:"#A9DB67",rough:"#5E9440",sand:"#F3DA92",water:"#2F9DF0",trees:"#3F7A3A",green:"#D6F58A"},mt=n=>n.toFixed(1);function Mw(n){const e=Math.max(n.stop,n.segs.at(-1)?.to??1,12),t=M=>14+M/e*(n.w-28),i=n.h-9,s=Math.max(8,...n.segs.map(M=>M.height)),r=40,a=Math.max(...Array.from({length:r+1},(M,b)=>n.high(n.land*b/r)),s,e*.05),o=(i-5)/a,l=M=>i-Math.max(0,M)*o;let c="",u="";for(const M of n.segs){const b=t(M.from),_=t(M.to);if(c+=`<rect x="${mt(b)}" y="${mt(i)}" width="${mt(_-b+.5)}" height="9" fill="${_w[M.kind]}"/>`,M.kind==="water"&&(c+=`<path d="M${mt(b+1)} ${mt(i+4)}${"q3 -3 6 0t6 0".repeat(Math.max(1,Math.floor((_-b)/12)))}" fill="none" stroke="#fff" stroke-width="1.6"/>`),M.kind==="trees"&&M.height>0){const A=M.height*o,S=Math.max(1,Math.min(9,Math.round((_-b)/15))),v=(_-b)/S,y=n.stopped&&!M.clears&&M.from<n.stop+1,C=M.clears&&n.high((M.from+M.to)/2)<M.height?.3:.38;for(let w=0;w<S;w++){const R=b+v*(w+.5),L=A*(w%2?.9:1),D=Math.max(5,Math.min(13,v*.62));u+=`<path d="M${mt(R)} ${mt(i)}V${mt(i-L*.4)}" stroke="#6B4A2A" stroke-width="3"/><ellipse cx="${mt(R)}" cy="${mt(i-L*(1-C))}" rx="${mt(D)}" ry="${mt(L*C)}" fill="${y?"#8E2F17":"#1C5A33"}" stroke="${y?"#FF6A4A":"#0c3a1d"}" stroke-width="1.5"/>`}}}const d=Math.min(n.land,n.stop),h=(M,b)=>Array.from({length:r+1},(_,A)=>{const S=M+(b-M)*A/r;return`${A?"L":"M"}${mt(t(S))} ${mt(l(n.high(S)))}`}).join(""),f=h(0,d),g=n.stopped&&n.land>d+1?h(d,n.land):"",x=!n.stopped&&n.stop>n.land+.5?`M${mt(t(n.land))} ${mt(i-2)}H${mt(t(n.stop))}`:"",m=t(n.stop),p=n.stop<n.land?l(n.high(n.stop)):i-2;return`<svg class="stp" viewBox="0 0 ${n.w} ${n.h}" aria-hidden="true">${c}${u}${n.flag!==null&&n.flag<=e?`<path d="M${mt(t(n.flag))} ${i}V${i-24}l10 4-10 4" stroke="#16241C" stroke-width="2" fill="#E2401F" stroke-linejoin="round"/>`:""}${g?`<path d="${g}" fill="none" stroke="#D8391B" stroke-width="2.4" stroke-dasharray="4 5"/>`:""}<path d="${f}" fill="none" stroke="#16241C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="${f}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${x?`<path d="${x}" stroke="#16241C" stroke-width="5" stroke-dasharray=".1 8" stroke-linecap="round"/>`:""}${n.stopped?`<path d="M${mt(m-5)} ${mt(p-5)}l10 10m0 -10l-10 10" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M${mt(m-5)} ${mt(p-5)}l10 10m0 -10l-10 10" stroke="#D8391B" stroke-width="3" stroke-linecap="round"/>`:`<circle cx="${mt(m)}" cy="${mt(i-3)}" r="4.5" fill="#B4FF00" stroke="#16241C" stroke-width="1.8"/>`}<circle cx="${mt(t(0))}" cy="${mt(i-3)}" r="4.5" fill="#fff" stroke="#16241C" stroke-width="1.8"/></svg>`}function yw(n,e){const t=n.filter(i=>i.from<e);return t.some(i=>i.kind==="sand")?"Clears the sand":t.some(i=>i.kind==="trees"||i.kind==="water")?"":"Nothing in the way"}const zn=n=>document.getElementById(n),ei=zn("app"),$e={gl:zn("gl"),look:zn("look"),tags:zn("tags"),top:zn("top"),clk:zn("clk"),side:zn("side"),note:zn("note"),mom:zn("mom"),pan:zn("pan"),over:zn("over")},Eo={get:(n,e)=>{try{return{...e,...JSON.parse(localStorage.getItem(n)??"{}")}}catch{return e}},set:(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}}};let dt=Eo.get("arcade-settings",{sound:!0,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches,simple:!1,vibrate:!0}),zt=Eo.get("arcade-setup",{mode:"1v1",holes:6,level:"medium",golfer:"bomber"});Cf.includes(zt.golfer)||(zt={...zt,golfer:"bomber"});const nr=new db(dt.simple),ls=n=>{if(dt.vibrate)try{navigator.vibrate?.(n)}catch{}};let lo=!1;const ne=new c2(n=>co.send(n)),co=pw(n=>{if(lo){if(n.t==="state"){co.send({t:"leave"}),co.send({t:"close"}),lo=!1;return}if(n.t==="preparing")return}ne.receive(n,performance.now())});let se,yi,ps=null,nn=1,st=1,At=!1;const Mr=new Map;function Sp(n){se?.dispose();const e=document.createElement("canvas");$e.gl.replaceChildren(e),se=new hb(e,n),yi=new _b(se),ps=null,bp()}function bp(){At=innerWidth>=900,ei.classList.toggle("wide",At),nn=ei.clientWidth||360,st=ei.clientHeight||640,ei.classList.toggle("sm",!At&&st<700),se?.size(nn,st,nr.scale),jn="",Gr="",rr()}const xu=n=>{const e=Mr.get(n);return e||KS(n).then(t=>{if(Mr.set(n,t),Mr.size>4){for(const i of Mr.keys())if(i!==n&&i!==se.course?.id){Mr.delete(i);break}}}),e??null},uo=n=>n.me.finished&&!!n.rival&&!n.rival.finished&&n.phase!=="playoff";function ir(n){if(n.playoff&&n.phase==="playoff")return n.playoff.setup;const e=uo(n)?n.rival:n.me;return n.course[Math.min(n.course.length-1,Math.max(0,e.holeIndex))]}function wp(n){const e=xu(n.id);if(!e)return!1;const t=`${n.id}|${n.pin}|${n.wind.mph}|${n.wind.toward}`;if(ps===t)return!0;const i=nr.tier();return i!==se.tier&&Sp(i),se.setHole(e,n.pin,n.wind),se.arrows(!1),ps=t,Gr="",!0}let jn="",cs=!1,Te=null,ae=null,ht=null,sr=!1,Ep=!1,Ap=[0,0],un=null,mn=null,$r=0,It=!0;const ys=()=>$e.pan.querySelector(".pan")?.offsetHeight??0,Sw=()=>({w:nn,h:st,bottom:At?st-60:st-ys(),right:At?408:0}),bw=()=>({panel:At?60:ys()||136,h:st}),ww=()=>ae?.star&&Te?Zr[Te.golfer.id][3]:null,Lr=()=>{const n=ne.view,e=n.match,t=ir(e);return`${n.id}|${e.beat}|${t.id}|${e.playoff?.round??0}|${uo(e)?e.rival?.ball:e.me.ball}|${nn}x${st}|${e.turn?.kind??""}`};let Dr="";const Ew=()=>{const n=ne.view,e=n.match;return`${n.id}|${e.beat}|${ir(e).id}|${e.me.ball}|${e.playoff?.round??0}`},_u=(n,e)=>xw(se.course.hAt,n,e,{h:st,bottom:At?st-60:st-136,right:At?408:0});function Aw(){const n=At?st-60:st-ys(),e=Mu();return At?{x:(e.w+32+nn-424)/2,y:.33*st,ball:n-60}:{x:(nn-e.w-12)/2,y:Math.max(162,60+(n-60)*.33),ball:n-(st<700?34:44)}}function Lc(){const n=Te;if(ae.kind==="putt")return _u(n.pos,n.pin);const e=ae.pv.target,t=Math.max(6,Ln(n.pos,e));return vw(se.course.hAt,n.pos,ri(n.pos,e),t,Sw(),Aw())}function Tw(n,e){const t=Te,i=e.pv.target,s=e.pv.path,r=Array.from({length:25},(d,h)=>zi(s,s.len*h/24)),a=n.x,o=-n.z,l=i[0]-a,c=i[1]-o,u=l*l+c*c||1;return se.course.trees.filter(d=>{const h=((d.x-a)*l+(d.y-o)*c)/u,f=So[d.kind]*d.scale*d.wide;return h>0&&h<1.02&&Math.hypot(d.x-a-l*h,d.y-o-c*h)<f+3&&Ln([d.x,d.y],t.pos)>2&&r.every(g=>Ln(g,[d.x,d.y])>f+2.5)})}function Dc(n){const e=Te;$r=0,se.ghosts(e.pos,ae?.kind==="swing"&&e.lie==="trees"?[ae.pv.target]:[]),se.clearView(n.eye,e.pos),ae?.kind==="swing"&&se.without(Tw(n.eye,ae)),se.pose(n),se.grass(!0),It=!0}function Rw(n,e){mn=null,dt.reduce||!ht||!e?(ht=n,un=null,se.pose(n)):un={a:ht,b:n,t:performance.now(),ms:e},It=!0}function Tp(n){const e=ir(n);if(!wp(e))return!1;rr();const t=uo(n)?n.rival:n.me,i=t.ball,s=n.rival,r=s&&t!==s&&!s.finished&&(n.phase==="playoff"||s.holeIndex===t.holeIndex)&&s.strokesOnHole>0;if(se.ball.position.copy(se.at(i)),se.ball.visible=!0,se.rivalBall.visible=!!r,r&&se.rivalBall.position.copy(se.at(Ln(s.ball,i)<.3?[s.ball[0]+.4,s.ball[1]]:s.ball)),se.flagIn(t.lie!=="green"),se.clearLines(),se.area(null),yi.hide(),un=mn=null,cs=!0,is=null,en=null,Gr="",n.turn&&n.turn.kind!=="forced"&&!uo(n)){const o=Ew(),l=o===Dr;if(Dr=o,Te=DS(n),ae=Yb(Te,ae,l&&!n.myChoice,n.myChoice??ne.view.setup),l||(Ic=Ai(ae),ni=ni.filter(c=>!c.html.includes("where the wind takes it"))),l||(sr=!1,Ep=ae.kind==="putt"&&!n.history.some(c=>{const u=c.swings[n.seat];return!!u&&qt(u.shot)&&!u.forced})),Vt($e.pan,Pp(n)),ae.kind==="putt")se.ghosts(i,[]),ht=Lc(),yi.show(dt.reduce,Gi(e.id),yt[e.id]),Dc(ht);else{const c=Lc();ht=yc(se,i,ri(i,ae.pv.target),t.toPin,bw(),t.lie),Dc(c),l?(ht=c,se.pose(c)):(se.pose(ht),Rw(c,600))}}else Te=null,ae=null,Dr="",ht=t.lie==="green"?_u(i,e.pin):yc(se,i,ri(i,e.pin),t.toPin,{panel:140,h:st},t.lie),se.ghosts(i,[]),se.clearView(ht.eye,i),se.pose(ht);const a=n.course[n.me.holeIndex+1];return a&&n.phase==="play"&&xu(a.id),It=!0,!0}let is=null,vl=null;const Rp=n=>(vl?.a!==n&&(vl={a:n,z:ES(Te,Ai(n))}),vl.z),Cp=()=>At?364:nn-(st<700?16:20);let Ia=null;function Cw(n){const e=At?392:nn,t=!At&&st<700?40:46;if(Ia?.a===n&&Ia.w===e)return Ia.html;const i=Te,s=Ai(n),r=n.pv,a=r.path,o=(i.pin[0]-i.pos[0])*(a.to[0]-a.from[0])+(i.pin[1]-i.pos[1])*(a.to[1]-a.from[1]),l=o/(a.len||1),c=Math.abs((i.pin[0]-i.pos[0])*(a.to[1]-a.from[1])-(i.pin[1]-i.pos[1])*(a.to[0]-a.from[0]))/(a.len||1),u=r.hitsTrees||r.stop.end==="water",d=Vf(i,s),h=V2(Mw({w:e-16,h:t,segs:d,high:f=>RS(i,s,f),land:a.carry,stop:u?r.stop.at:a.len,flag:c<Math.max(12,l*.12)&&l>0?l:null,stopped:u}),Wf(i,s),yw(d,r.stop.at)||mp(r));return Ia={a:n,w:e,html:h},h}const Pp=n=>{const e=Rp(ae);return is??=e,$2({v:n,s:Te,a:ae,stars:n.stars.me,specials:n.phase==="play",total:n.rival?2:Pf(n.course.length,"tournament"),moved:sr,meter:Rc(is,Cp()),strip:ae.kind==="swing"?Cw(ae):""})};let Ic=null,xd=0;function Ao(n=!1){if(!ae)return;const e=performance.now();if(!n&&e<xd)return;const t=Ai(ae);cp(t,Ic)||(Ic=t,xd=e+150,ne.setup(t))}let _d=0;function Cn(n,e={}){if(!ae||!Te||n===ae||ne.screen()!=="aim")return;const t=ae,i=performance.now();ae=n,It=!0,!cp(Ai(t),Ai(n))&&i-_d>70&&(_d=i,_n("tick")),n.kind==="swing"&&(un=null,mn=Lc(),$r=i+350),Ao(e.say!==!1),Kr(i)}const ln=n=>{const e=se.project(n);return e.front&&Math.abs(e.x)<4e3&&Math.abs(e.y)<4e3?[e.x,e.y]:null},xl=n=>{let e="",t=!1;for(const i of n){const s=ln(i);if(!s){t=!1;continue}e+=`${t?"L":"M"}${s[0].toFixed(1)} ${s[1].toFixed(1)}`,t=!0}return e};let _l=null;const Lp=n=>(_l?.a!==n&&(_l={a:n,t:Mb(Te.geo,n.pv.path,n.pv.stop)}),_l.t);function Pw(){const n=ae,e=Lp(n);return{air:Qf(se.course,e.air,Te.geo.heightAt),run:n.pv.stop.fell?[]:e.ground.map(t=>se.at([t[0],t[1]],.05))}}function Lw(n){if(!Te||Te.lie==="trees")return!1;const e=se.camera.position,t=se.at(n,.3);return se.course.trees.some(i=>Zs(i,e,t)&&!se.cleared(i))}function Dw(n){const e=Te,t=e.geo.hole.green.tilt[1]*Math.PI/180,i=[e.pos[0]+(e.pin[0]-e.pos[0])*.6,e.pos[1]+(e.pin[1]-e.pos[1])*.6],s=Ln(e.pos,e.pin)*.1,r=ln(se.at(i)),a=ln(se.at([i[0]+Math.sin(t)*s,i[1]+Math.cos(t)*s]));return r&&a?r2([r[0]+118,r[1]],Math.atan2(a[1]-r[1],a[0]-r[0])*180/Math.PI,n):""}function Dp(n,e){const t=ln(se.at(n,.03)),i=se.camera.position,s=se.at(n,.03),r=Math.atan2(s.x-i.x,i.z-s.z),a=ln(se.at([n[0]+Math.cos(r)*.06,n[1]-Math.sin(r)*.06],.03));return t&&a?a2(t,Math.hypot(a[0]-t[0],a[1]-t[1]),Ce((i.y-s.y)/Math.max(.1,i.distanceTo(s)),.3,1),e):""}function Iw(){if(!ae||!Te||!se.course)return"";const n=Te;if(ae.kind==="putt"){const f=ln(se.at(hl(n,1),.03)),g=ln(se.at(n.pin,.03)),x=f&&g?Math.hypot(f[0]-g[0],f[1]-g[1]):0,m=x>=9?1:x>=4.5?2:5,p=Math.max(m*4,Math.ceil(Math.abs(ae.cups)/m+1)*m),M=[];for(let v=-p;v<=p;v+=m){const y=v?ln(se.at(hl(n,v),.03)):null;y&&M.push({at:y,big:v%5===0})}const b=ae.cups?ln(se.at(hl(n,ae.cups),.03)):null,_=vc(n,ae.cups).map(v=>ln(se.at(v,.04))).filter(v=>!!v),A=xc(n);let S=t2(M,b)+Dp(n.pin,ae.star);return A!=="Flat"&&(S+=Dw(A.endsWith("lot"))),S+(_.length>1?o2(_,!sr):"")}const{air:e,run:t}=Pw(),i=se.course,s=ae.pv,r=s.hitsTrees||s.stop.end==="water",a=e.concat(t).at(-1),o=r&&a?ln(a):null,l=ln(se.at(s.target,.05));let c=Jb(xl(e),xl(e.map(f=>new O(f.x,i.hAt(f.x,-f.z)+.05,f.z))),t.length>1&&t[0].distanceTo(t.at(-1))>1?xl(t):"",ww());if(l){const f=[];for(let g=0;g<36;g++){const x=g*Math.PI/18,m=ln(se.at([s.target[0]+Math.sin(x)*s.ring,s.target[1]+Math.cos(x)*s.ring],.06));m&&f.push(m)}c+=jb(l,f,!!tt?.on,Lw(s.target),!Ip)}o&&(c+=n2(o));const u=r?Wf(Te,Ai(ae)):null,d=u?.text??mp(s),h=u?o??l:l;if(h){const f={W:At?nn-424:nn,H:At?st:st-ys()+8,map:At?null:Mu()},g=Math.max(h[1],o?.[1]??0),x=(M,b,_)=>i2(d,M,{...f,above:b,under:_}),m=u&&o?[x(o,28,g),x([o[0],o[1]+58],28,g),...l?[x(l,74,Math.max(g,l[1]+22)),x([l[0],Math.max(g,l[1])+78],28,g)]:[]]:[x(h,66,g+18)],p=M=>!l||Math.abs(M.x-l[0])>M.w/2+40||M.y-M.h/2>l[1]+24||M.y+M.h/2<l[1]-48;c+=s2(m.find(p)??m.at(-1),u?"#8A2B14":"#0A3524")}return c}function Nw(){return ae?.kind!=="swing"||ne.sheet==="map"?"":G2(...e2(At?nn-424:nn,At?st-8:st-ys()))}let Ip=!1,Gr="",yr=null,ho=null,Nc=null,en=null,Ml="";const Mu=()=>At?{w:270,h:472}:st<700?{w:114,h:205}:{w:130,h:247},Us=document.createElement("canvas"),Np=(n,e)=>{const t=n.clubs[0],i=Math.max(Ln(e.pos,n.pv.target)+n.pv.ring,t?t.yards*.9:0);return{head:ri(e.pos,n.pv.target),far:mw(i,Ln(e.pos,e.pin))}},Uw=n=>{if(ae?.kind!=="swing"||!Te||tt?.map)return;const e=Np(ae,Te);if(!en||dt.reduce){en=e;return}const t=1-Math.exp(-n/80);let i=e.head-en.head;if(i-=Math.round(i/(2*Math.PI))*2*Math.PI,Math.abs(i)<5e-4&&Math.abs(e.far-en.far)<.1){(i||e.far!==en.far)&&(It=!0),en=e;return}en={head:en.head+i*t,far:en.far+(e.far-en.far)*t},It=!0};function Up(n,e,t,i,s,r){const a=ae,o=Te,l=Lp(a),c=a.pv.path,u=a.pv.hitsTrees||a.pv.stop.end==="water",d=l.air.concat(a.pv.stop.fell?[]:l.ground).map(g=>[g[0],g[1]]),h=[];if(u)for(let g=0;g<=12;g++)h.push(zi(c,a.pv.stop.at+(c.len-a.pv.stop.at)*g/12));const f=n.rival;return{hole:o.geo.hole,trees:se.course.trees,frame:e,w:t,h:i,dpr:s,big:r,ball:o.pos,pin:o.pin,rival:f&&!f.finished&&f.holeIndex===n.me.holeIndex&&f.strokesOnHole>0&&n.phase==="play"?f.ball:null,line:d,beyond:h,stopped:u,finish:a.pv.target,ring:a.pv.ring,toPin:Ln(o.pos,o.pin)}}function Fw(n){const e=$e.side.querySelector(".mapc");if(!e||ae?.kind!=="swing"||!Te)return;e.contains(Us)||(e.replaceChildren(Us),Ml="");const{w:t,h:i}=Mu(),s=Math.min(3,devicePixelRatio||1);en??=Np(ae,Te);const r=`${t}|${en.head}|${en.far}|${ps}|${n.beat}|${JSON.stringify(Ai(ae))}`;r!==Ml&&(Ml=r,Us.width!==t*s&&(Us.width=t*s,Us.height=i*s),Nc=gw(Te.pos,en.head,en.far),yp(Us.getContext("2d"),Up(n,Nc,t,i,s,!1)))}function Md(n){const e=ne.sheet==="map"&&!!n&&ne.screen()==="aim"&&ae?.kind==="swing";if($e.look.style.display=e?"":"none",!e)return;const t=nn,i=At?st:st-ys()+20,s=Math.min(2,devicePixelRatio||1),r=`${ps}|${n.beat}|${t}|${i}`;if($e.look.style.height=`${i}px`,r!==Gr){Gr=r;const a={top:Math.min(.3,90/i),bottom:.1,side:.07};ho=n.me.toPin<=130?qS(se.course,n.me.ball,ir(n).pin,[],t/i,a):YS(se.course,t/i,a),yr=document.createElement("canvas"),yr.width=Math.round(t*s),yr.height=Math.round(i*s);const o=document.createElement("div");o.innerHTML='<button class="shut" data-a="close">Done</button>',$e.look.replaceChildren(yr,o)}yp(yr.getContext("2d"),Up(n,ho,t,i,s,!0))}let Et=null,Na=0,Fp=0,fo=0;const yu=7700,vi=()=>ne.view?.match.phase==="over",yd=n=>{const e=n.result.finish,t=qt(n.shot)?0:Math.max(n.carry,Math.hypot(e[0]-n.from[0],e[1]-n.from[1]));return{...n,option:{kind:qt(n.shot)?"putt":"swing",carry:n.carry,total:t,peak:n.peak,target:e,preview:[]}}};function Ow(n){const e=qt(n.shot),t=n.carry,i=n.pinBefore*3,s=n.result.ground,r=s.length>1?Math.hypot(s.at(-1)[0]-s[0][0],s.at(-1)[1]-s[0][1]):0,a=e?0:dt.reduce?.4:t>200?1.9:t>120?1.6:t>45?1.3:1,o=n.forced?.55:e?Ce(1.2+i*.022,1.3,2.4):dt.reduce?0:Ce(r*.03,.3,1),l=a+o;return{flight:a,ground:o,land:l,cards:l+.1,end:l+60}}function Bw(n,e){const t=n.shot;if(qt(t))return e;if(!xs(t))return t.target;const i=ri(n.from,e)+t.aim*Math.PI/1800,s=Math.max(30,n.carry);return[n.from[0]+Math.sin(i)*s,n.from[1]+Math.cos(i)*s]}function Op(n,e=!1){const t=ne.view.match,i=ne.playing,s=i.swings[t.seat]??null,r=(t.rival?i.swings[1-t.seat]:null)??null,a=ne.before?.match,o=!e&&!!a&&a!==t&&uw(a,s,r,i.playoffRound!==null)&&(vi()||!r.forced),l=e?null:s,c=o?null:r,u=l??c;if(!u){ne.done(n);return}const d=i.playoffRound!==null?t.playoff?.rounds.find(R=>R.shots.some(L=>L.swings[0].beat===i.beat))??null:null,h=d?.setup??t.course[u.holeIndex],f=!!l&&!!c&&l.hole===c.hole&&l.holeIndex===c.holeIndex;if(!wp(h)){Na||=n,n-Na>2500&&(Na=0,ne.done(n));return}Na=0,e||(fo=n),rr(),un=mn=null,$r=0,se.clearLines(),se.area(null),ni=[],$e.tags.innerHTML="",se.ball.position.copy(se.at(u.from)),se.ball.visible=!!l,se.rivalBall.visible=!1,Ap=h.pin;const g=qt(u.shot),x=g?_u(u.from,h.pin):yc(se,u.from,ri(u.from,Bw(u,h.pin)),u.pinBefore,{panel:120,h:st},u.lieBefore);se.flagIn(!g),g?(yi.show(dt.reduce,Gi(u.hole),yt[u.hole]),yi.fade(.45)):yi.hide();const m=e&&!vi(),p=[u].filter(R=>R.shot.star&&!m),M=d?.shots.find(R=>R.swings[0].beat===i.beat)??null,b=R=>M?Rb(d,d.shots.indexOf(M),R):null,_=!g&&ht&&l&&cs&&!dt.reduce?{a:ht,b:x}:null,A=i.playoffRound===null,S=a&&t.rival&&A&&!o&&!vi()?{was:Tc(a),is:Tc(t)}:null,v=A?T2(l,S,l&&l.holeScore!==null?R2(t,t.me.scores):""):null,y=Ow(u);if(m){const R=Math.min(1,(yu-(n-fo)-650)/1e3/y.land);y.flight*=R,y.ground*=R,y.land*=R,y.cards=y.land+.05}const C=u.meter&&!e?{from:n,ms:dt.reduce?0:l?g?900:g2:700,zone:"great",done:!1}:null,w=C?C.ms+(dt.reduce?250:380):p.length*900;Et={r:new mb(se,Gi(u.hole),yd(u),f?yd(c):null,!!l,h.pin,x,{panel:120,h:st},dt.reduce,!!l&&!!c,{times:y,raw:!0,lift:!0}),beat:i.beat,t0:n+Math.max(w,_?250:0),mine:l,theirs:c,main:u,same:f,landed:!1,carded:!1,cardAt:0,why:"",stars:p,struck:!1,mo:o&&v&&!vi()?{...v,ms:Math.min(v.ms,700)}:v,hold:m?600:e?1500:o?vi()?1e3:600:u.forced?350:1400,next:o,second:e,label:e?hw(u,yt[u.hole].par,!A):"",dist:b(t.seat),theirDist:b(1-t.seat),drop:_,run:C},Fp=n,p.length&&(_n("card"),ls(30)),_&&se.pose(_.a),cs=!1}function kw(n,e){const t=n.run,i=n.main.meter,s=t.ms?Ce((e-t.from)/t.ms,0,1):1,r=v2(i.zones,pp(i.at,s));if(s<1){r!==t.zone&&(t.zone=r,_n("last5"),n.mine&&ls(8));return}t.done=!0,t.zone=i.zone,_n(i.zone==="great"?"cheer":i.zone==="bad"?"ooh":"card"),n.mine&&ls(i.zone==="bad"?[70,40,70]:i.zone==="great"?[20,30,20,30,20]:15)}function zw(n){const e=Et,t=(n-e.t0)/1e3;if(e.run&&!e.run.done&&kw(e,n),t<0){if(e.drop){const i=Ce((n-Fp)/250,0,1);se.pose($s(e.drop.a,e.drop.b,1-(1-i)**2))}return}if(!e.struck){e.struck=!0;const i=e.main,s=qt(i.shot)?"putter":/wood|driver/i.test(i.club)?"wood":/wedge/i.test(i.club)?"wedge":"iron";_n(s),e.mine&&ls(20)}if(e.r.step(t),qt(e.main.shot)&&($e.tags.innerHTML=`<svg viewBox="0 0 ${nn} ${st}">${Dp(yt[e.main.hole]&&Ap,e.main.shot.star)}</svg>`),nr.sample(n-po),!e.landed&&t>=e.r.t.land){e.landed=!0;const i=e.main.result;_n(i.holed?"holed":i.end==="water"?"water":i.end==="trees"||i.lie==="trees"?"trees":i.lie==="sand"?"sand":"turf"),e.mine&&ls(i.end==="water"?40:i.end==="trees"?[15,40,15]:10)}!e.carded&&t>=e.r.t.cards&&(e.carded=!0,e.cardAt=n,e.hold=Math.max(e.hold,e.mo?.ms??0),!e.next&&!vi()&&(ne.playing?.starTo!=null||e.main.result.holed)&&(e.hold=Math.max(e.hold,Math.min(ne.playing?.starTo!=null?2400:1800,yu-(n-fo)))),e.mo?.confetti||e.mo?.title.endsWith("FEET!")?(_n("big"),ls([20,60,40])):e.main.forced||_n("card")),e.carded&&n-e.cardAt>=e.hold&&Bp(n)}function Bp(n){const e=Et;e?.next&&ne.playing&&(vi()||yu-(n-fo)>1900)&&(e.r.clear(),Op(n,!0),Et!==e)||To(n)}function To(n){const e=Et;e&&(e.r.clear(),Et=null,vi()||(se.ball.visible=!0),yi.hide(),nr.judge(se),e.mine?.forced&&ne.view?.phase!=="over"&&ks(`<b>${Cc(e.mine).big}</b>`,1600,!0)),jn="";const t=ne.view;t&&t.match.phase!=="over"&&Tp(t.match)&&(jn=Lr()),ne.done(n)}let ns=0,ni=[],Sd="";const bd=new Set,ks=(n,e,t=!1)=>{ni=[...ni.filter(i=>i.keep),{html:n,until:performance.now()+e,keep:t}].slice(-2)};function Hw(n){const e=ne.view,t=`${e.id}|${n.playoff?.round??0}|${n.playoff?.shot??0}|${n.me.holeIndex}`;t!==Sd&&ne.screen()==="aim"&&(Sd=t,n.playoff&&n.phase==="playoff"?ks(n.playoff.shot===1?n.playoff.rounds.length>1?"<b>Level again</b><em>Closest total wins. Two more shots each.</em>":`<b>Level on ${n.me.total}. Playoff!</b><em>Two shots each, one with each golfer. Closest total wins.</em>`:`<b>Now with ${si[n.golfer].first}</b><em>Same tee, same flag.</em>`,3800):n.me.strokesOnHole===0&&n.me.holeIndex===ai(n)?ns=1/0:n.me.strokesOnHole===0&&ks(`<b>Hole ${n.me.holeIndex+1}. ${yt[ir(n).id].name}</b>`,1600)),ne.resumed&&(ne.resumed=!1,ks(`<b>Your ${n.rival?"match":"run"} is still on</b>${n.rival?"<em>The clock kept running.</em>":""}`,3e3,!0));for(const i of e.notices){const s=`${e.id}|${i.beat}|${i.seat}`;if(!bd.has(s)){bd.add(s);const r=i.seat===n.seat;ks(`<b>${r?"Time’s up. Your shot was played for you":"Your rival ran out of time"}</b>${r?`<em>${Cb(i.count,i.max,!n.rival)}</em>`:""}`,r?4500:2500,r)}}}let yl="",wd=-1,po=0,Ed=0,Ir=!1,Ad="",Td=0;function kp(n){const e=ne.screen(),t=ne.view?.match??null;let i=!1;e!==yl&&(yl==="intro"&&e==="aim"&&(jn=Dr=""),yl=e,It=!0);const s=Math.min(100,n-po);if(e==="aim"&&cs&&(Uw(s),is&&ae&&Te)){const r=Rp(ae);_2(is,r)||(is=dt.reduce?r:x2(is,r,1-Math.exp(-s/70)),It=!0)}if(e==="reveal"?((!Et||Et.beat!==ne.playing.beat)&&(Et?.r.clear(),Et=null,Op(n)),Et&&zw(n),i=!0):Et&&To(n),!t)ne.connected&&e!=="preparing"&&(Gw(n),i=!0);else if(ne.screen()!=="reveal"&&ne.screen()!=="over"){const r=Lr();if(r!==jn&&Tp(t)&&(jn=r),un){const a=Ce((n-un.t)/un.ms,0,1);ht=$s(un.a,un.b,1-(1-a)**3),se.pose(ht),a>=1&&(ht=un.b,un=null),It=!0}else if(mn&&ht){const a=ht.eye.distanceTo(mn.eye)+Math.abs(ht.yaw-mn.yaw)*100+Math.abs(ht.fov-mn.fov)+Math.abs(ht.lift-mn.lift)*100;dt.reduce||a<.05?(ht=mn,mn=null):ht=$s(ht,mn,1-Math.exp(-s/75)),se.pose(ht),It=!0}else $r&&n>$r&&!tt&&ht&&Te&&Dc(ht);i=!!un||!!mn||!!tt||ae?.kind==="putt"&&!dt.reduce}if(e!=="intro"?Ir=!1:Ir&&cs&&jn===Lr()&&(Ir=!1,ne.teeOff()),yi.tick(n/1e3),Kr(n),(i||n-Ed>30)&&(Ed=n,se.course&&se.frame(dt.reduce?3:n/1e3)),It){It=!1;const r=ne.screen()==="aim"&&cs&&jn===Lr()?Iw():"";$e.tags.innerHTML=r?`<svg viewBox="0 0 ${nn} ${st}">${r}</svg>`:""}po=n}let Ua="";const $w=(()=>{let n=null;return()=>{if(n!==null)return n;const e=Gi("mirror"),t=yt.mirror.pins[1],i=ri([0,0],t);let s=-1e9;for(let r=-1.2;r<=1.2;r+=.1){let a=-Math.abs(r)*3;for(let o=0;o<1;o+=.03){const l=e.lieAt(t[0]-Math.sin(i+r)*84*o,t[1]-Math.cos(i+r)*84*o);a+=l==="water"?1:l==="trees"?-3:0}a>s&&(s=a,n=i+r)}return n}})();function Gw(n){cs=!1,Te=null,ae=null,Dr=jn="";const e=xu("mirror");if(!e)return;const t=yt.mirror.pins[1];ps!=="home"&&(se.setHole(e,t,null),se.flagIn(!0),ps="home",Ua="",se.ball.visible=se.rivalBall.visible=!1,se.area(null),se.clearLines(),se.arrows(!1),yi.hide());const i=`${nn}x${st}`;if(Ua===i&&dt.reduce)return;const s=$w(),r=dt.reduce?0:Math.sin(n/9e3)*3,a=t[0]-Math.sin(s)*84+Math.cos(s)*r,o=t[1]-Math.cos(s)*84-Math.sin(s)*r,l=new O(a,e.hAt(...t)+8,-o),c=new O(t[0],e.hAt(...t)+1,-t[1]);Ua!==i&&se.clearView(l,t),Ua=i,se.pose(io(l,c,44,.33))}function Vw(n){const e=ne.playing?.swings,t=1-n.seat;return[e?.[n.seat]?.golfer??n.golfer,n.rival&&(e?.[t]?.golfer??(n.phase==="playoff"&&n.playoff?n.playoff.hitting[t]:n.rival.golfer))]}function Kr(n){const e=ne.screen(),t=ne.view,i=t?.match??null;ei.classList.toggle("calm",dt.reduce),ei.dataset.screen=e;const s=!!i&&(e==="aim"||e==="locked"||e==="reveal"||e==="watch"||e==="auto");let r="";if(e==="over"&&t&&Ad!==t.id){const p=t.match.result;Ad=t.id,Td=n+(p.reason==="left"?0:t.match.rival?2e3:1e3),_n(p.winner===null||p.winner===t.match.seat?"win":"loss")}const a=e==="over"&&n<Td;e==="start"?r=C2(zt,ne.ended):e==="pick"?r=L2(zt.golfer,zt.holes,zt.mode==="tournament"):e==="preparing"?r=D2(zt.golfer,zt.mode==="tournament"):e==="away"?r=I2(ne.away):e==="intro"&&i?r=U2(i,Ir):e==="over"&&t&&!a&&(r=O2(t));const o=ne.sheet;if(o&&o!=="map"&&(r+=o==="card"&&i?rw(i):o==="settings"?aw(dt):o==="how"?lw():o==="leave"?ow(!i?.rival):""),Vt($e.over,r)&&$e.over.querySelector(".brd .you")?.scrollIntoView({block:"center"}),!s||!i){for(const M of[$e.clk,$e.side,$e.pan,$e.note])Vt(M,"");Vt($e.top,a?_s:""),$e.look.style.display="none";const p=i?.result?.winner===i?.seat;Vt($e.mom,a?vd({title:i.rival?p?"YOU WIN":"RIVAL WINS":"ROUND OVER",sub:dw(i),kind:i.rival&&!p?"":"gd",confetti:!!i.rival&&p}):"");return}const l=e==="reveal"&&(!Et?.carded||Et.next)&&ne.before?ne.before.match:i,c=l.playoff?.rounds.find(p=>e==="reveal"&&p.shots.some(M=>M.swings[0].beat===Et?.beat))??l.playoff?.rounds.at(-1),u=p=>c?c.shots.length?Ks(c.totals[p]):"Level":null;Vt($e.top,B2(l,e!=="reveal"&&i.rivalReady,u(i.seat),u(1-i.seat),Vw(i)));const d=ne.clock(n);Vt($e.clk,e==="reveal"?"":Ub(d));const h=d&&!d.extra?Math.ceil(d.left/1e3):-1;if(h!==wd&&(h>0&&h<=5&&e==="aim"&&_n("last5"),wd=h),e==="reveal"){Vt($e.side,""),$e.look.style.display="none",Vt($e.note,"");let p="",M="",b="";const _=Et;if(_){const S=n-_.t0;if(S<0&&_.stars.length){const y=_.stars[0];M=sw(y.golfer,y.seat===i.seat)}if(_.carded){const y=Cc(_.main),C=_.mine?_.dist:_.theirDist;if(C&&(y.big=`${C} away`,y.small="Closest total wins"),_.mine||(y.big=`Rival: ${y.big.charAt(0).toLowerCase()}${y.big.slice(1).replace(/!$/,"")}`,y.small=y.small.replace(/^Drop, plus one\. /,"Plus one, ")),p=J2(y,_.main,_.why,_.main.holeScore!==null&&_.main.holeScore<yt[_.main.hole].par?"pleased":_.main.result.penalty||_.main.meter?.zone==="bad"?"beaten":"normal"),_.mine&&_.theirs){const R=Cc(_.theirs);_.theirDist&&(R.big=`${_.theirDist} away`,R.small=""),b=ew(_.theirs,R,!_.same&&_.theirDist===null)}const w=ne.playing?.starTo;w!=null&&i.rival&&!_.next&&(p=Y2(w===i.seat)+p),_.mine?.holeScore!=null&&_.mine.holeIndex===ai(i)&&_.mine.holeScore!==yt[_.mine.hole].par&&(p=Z2(i,_.mine.holeScore)+p),_.mo&&n-_.cardAt<_.mo.ms&&(M=vd(_.mo))}else S>0&&!qt(_.main.shot)&&(p='<div class="cnt"><b id="yd">0</b><span>yards</span></div>');_.label&&!_.carded&&S>0&&(b+=nw(_.theirs.golfer,_.label,_.main.shot.star)),!_.carded&&S>0&&_.mine&&_.theirs?.shot.star&&(b+=iw(_.theirs.golfer));const v=_.main.meter;if(v){const y=!_.run||_.run.done,C=_.mine?_.theirs?.meter??null:null,w=y?v.zone:null;p+=W2(Rc(v.zones,Cp()-24,{needle:0,hit:w}),C&&_.theirs?X2(_.theirs.golfer,Rc(C.zones,200,{needle:0,hit:y?C.zone:null,small:!0}),y?C.zone:null):"",w,_.mine?"Your strike":"Rival’s strike"),w&&_.run&&n-_.run.from-_.run.ms<750&&(M=`<div class="mom zn ${w}"><b>${m2[w]}</b></div>`)}}Vt($e.mom,M),Vt($e.pan,`${b}<div class="rvl">${p}</div><button class="skipz" data-a="skip" aria-label="Skip"></button>`);const A=document.getElementById("yd");A&&_&&(A.textContent=`${Math.round(_.r.yards())}`),_?.main.meter&&$e.pan.querySelectorAll(".mt").forEach((S,v)=>{const y=(v?_.theirs?.meter:_.main.meter)??_.main.meter,C=S.querySelector("u");C&&(C.style.left=`${(pp(y.at,_.run&&_.run.ms?Ce((n-_.run.from)/_.run.ms,0,1):1)*100).toFixed(2)}%`)});return}const f=jn===Lr();e!=="aim"?ns=0:ns===1/0&&f&&(ns=n+2600,_n("big"),ls([20,60,40])),Vt($e.mom,n<ns&&f&&!i.playoff&&ne.sheet!=="map"?q2(i):""),Vt($e.pan,e==="aim"&&ae&&f?Pp(i):e==="locked"?'<div class="wait">Shot locked. Rival is choosing</div>':e==="watch"?'<div class="wait">Round done. Your rival is finishing</div>':""),e==="aim"&&f&&Te&&ae?(ae.kind==="putt"?Vt($e.side,""):(Vt($e.side,`${Q2(ir(i).wind,(un?.b??ht).yaw*180/Math.PI)}${ne.sheet==="map"?"":'<button class="map" data-a="open" data-v="map" aria-label="Open the hole map"><span class="mapc"></span></button>'}${Nw()}`),Fw(i)),(It||$e.look.style.display==="none"==(ne.sheet==="map"))&&Md(i)):(Vt($e.side,""),Md(null),$e.tags.firstChild&&(It=!0)),Hw(i),ni=ni.filter(p=>p.until>n);const g=f&&ae?.kind==="putt",x=ni.at(-1),m=x?.html??(e==="aim"&&g&&Ep&&!sr?"<b>Drag until it curves into the hole</b>":"");$e.note.style.bottom=g?"auto":`${At?90:ys()+66}px`,$e.note.style.top=g?`${At?80:74}px`:"auto",Vt($e.note,m&&n>=ns?`<div class="bub">${m}</div>`:"")}let tt=null,zp=0;const rr=()=>{tt=null};ei.addEventListener("pointerdown",n=>ne.tap(performance.now(),!!n.target.closest("[data-a=hit]")),!0);let Gs=null;ei.addEventListener("pointerdown",n=>{tt&&n.pointerId!==tt.id&&(Gs=n.target.closest("[data-a=hit]")?n.pointerId:null)});addEventListener("pointerup",n=>{if(!(Gs===null||n.pointerId!==Gs)&&(Gs=null,document.elementFromPoint(n.clientX,n.clientY)?.closest("[data-a=hit]"))){const e=performance.now();Su(e),Kr(e)}});addEventListener("pointercancel",n=>{n.pointerId===Gs&&(Gs=null)});function Ww(){const n=Te,e=vc(n,0).at(-1),t=vc(n,4).at(-1),i=ln(se.at(e)),s=ln(se.at(t));return i&&s?Ce(Math.hypot(s[0]-i[0],s[1]-i[1])/8*2,5,12):12}ei.addEventListener("pointerdown",n=>{ns=0,ni=ni.filter(o=>o.keep);const e=n.target;if(tt||n.button||!ae||!Te||ne.screen()!=="aim"||ne.sheet&&ne.sheet!=="map")return;const t=e.closest(".map"),i=t?"small":$e.look.contains(e)&&!e.closest("button")?"big":null;if(i?ae.kind==="putt":!($e.gl.contains(e)||$e.tags.contains(e)))return;const s=ae,r=s.kind==="swing"?[s.pv.target[0],s.pv.target[1]]:[0,0],a=i?(t??$e.look).getBoundingClientRect():null;tt={id:n.pointerId,x:n.clientX,y:n.clientY,on:!1,from:r,deg:s.kind==="swing"?vu(Te,s):0,slot:s.kind==="swing"?s.clubs.findIndex(o=>o.club===s.club):0,cups:s.kind==="putt"?s.cups:0,per:s.kind==="putt"?Ww():0,map:i,box:a?[a.width,a.height]:[1,1]}});const Rd=.09,Xw=52;function Hp(n){const e=Te,t=wo(e,ae,n);if(t.kind!=="swing"||!t.full)return t;const i=Ln(e.pos,n),s=t.clubs.reduce((r,a)=>Math.abs(a.yards-i)<Math.abs(r.yards-i)?a:r);return s.club===t.club?t:gu(e,t,s.club)}addEventListener("pointermove",n=>{if(!tt||n.pointerId!==tt.id||!ae||!Te)return;const e=n.clientX-tt.x,t=n.clientY-tt.y;if(!tt.on){if(Math.hypot(e,t)<6)return;if(tt.on=!0,ae.kind!=="putt"){Ip=!0,tt.x=n.clientX,tt.y=n.clientY;return}}if(ae.kind==="putt"){sr=!0,Cn(hp(ae,tt.cups+Math.round(e/tt.per)/2),{say:!1});return}if(tt.map){const a=tt.map==="big"?ho:Nc,[o,l]=tt.box,c=Pc(a,o/l,0,0),u=Pc(a,o/l,e/o,t/l);Cn(Hp([tt.from[0]+u[0]-c[0],tt.from[1]+u[1]-c[1]]),{say:!1});return}if(!ae.full){Cn(wo(Te,ae,up(Te.pos,tt.from,e*Rd*1.6,-t*Math.max(20,Ln(Te.pos,Te.pin))/260)),{say:!1});return}let i=bo(Te,ae,tt.deg+e*Rd);const s=Math.trunc(t/Xw),r=Ce(tt.slot+s,0,2);i.kind==="swing"&&Math.abs(t)>Math.abs(e)*.7&&i.clubs[r]&&i.clubs[r].club!==i.club&&(i=gu(Te,i,i.clubs[r].club)),Cn(i,{say:!1})});const $p=n=>{if(!tt||n.pointerId!==tt.id)return;const e=tt;if(tt=null,It=!0,e.on)e.map==="small"&&(zp=performance.now()+400),Ao(!0);else if(e.map==="big"&&n.type==="pointerup"&&ae&&Te){const t=$e.look.getBoundingClientRect();Cn(Hp(Pc(ho,t.width/t.height,(n.clientX-t.x)/t.width,(n.clientY-t.y)/t.height)))}};addEventListener("pointerup",$p);addEventListener("pointercancel",$p);addEventListener("blur",()=>{tt&&(rr(),Ao(!0),It=!0)});addEventListener("contextmenu",n=>n.preventDefault());function Su(n){ae&&ne.hit(n,Ai(ae))&&(rr(),It=!0)}function Gp(){const n=ne.screen();n==="pick"?ne.home="start":n==="preparing"?(ne.preparing=!1,ne.home="start",lo=!0):n==="away"?(ne.away="",ne.home="start"):n==="over"?(ne.home="start",ne.finish()):n==="reveal"&&vi()?To(performance.now()):n!=="start"&&ne.open("leave")}const Vp=n=>{if(!ne.playing)return;const e=Et;e&&!e.carded?(e.t0=n-e.r.t.cards*1e3,e.run&&(e.run.from=n-e.run.ms)):Bp(n)};let Uc=!1;const Fa=n=>{zt={...zt,...n},Eo.set("arcade-setup",zt),_n("tick")},Fc={type:n=>{ae&&Te&&Cn(qb(Te,ae,n))},club:n=>{ae&&Te&&Cn(gu(Te,ae,+n))},nudge:n=>{ae?.kind==="swing"&&Te&&Cn(bo(Te,ae,vu(Te,ae)+ +n*(ae.full?1:2)))},star:()=>{ae&&Te&&ne.view.match.phase==="play"&&(_n("card"),Cn(Kb(Te,ae,ne.view.match.stars.me)))},wind:()=>ks("<b>The line shows where the wind takes it.</b><em>Turn the shot into the wind to hold it. High shots catch more wind, low shots stay under it.</em>",6e3),hit:(n,e)=>Su(e),skip:(n,e)=>Vp(e),why:(n,e)=>{Et?.carded&&(Et.why=A2(Et.main),Et.hold=e-Et.cardAt+3e3)},open:(n,e)=>{e>=zp&&ne.open(n)},close:()=>ne.close(),exit:Gp,leave:()=>ne.leave(),home:n=>{ne.home=n||"start"},"home-pick":()=>{ne.home="pick"},here:()=>ne.takeOver(),tee:()=>{Ir=!0},again:()=>ne.rematch(),menu:()=>ne.finish(),change:()=>{ne.finish(),Uc=!0},mode:n=>Fa({mode:n}),level:n=>Fa({level:n}),golfer:n=>Fa({golfer:n}),holes:n=>Fa({holes:n==="9"?9:6}),play:()=>{lo=!1,ne.preparing=!0,co.send(zt.mode==="1v1"?{t:"new",mode:"1v1",holes:zt.holes,golfer:zt.golfer,level:zt.level}:{t:"new",mode:"tournament",holes:zt.holes,golfer:zt.golfer})},set:n=>{const e=n;dt={...dt,[e]:!dt[e]},Eo.set("arcade-settings",dt),uu(dt.sound),nr.simple=dt.simple}};ei.addEventListener("click",n=>{uu(dt.sound);const e=n.target.closest("[data-a]");if(!e||e.dataset.a==="stay")return;const t=performance.now();Fc[e.dataset.a]?.(e.dataset.v??"",t),It=!0,Kr(t)});addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;const e=n.key,t=performance.now(),i=ne.screen(),s=document.activeElement,r=s?.tagName==="BUTTON"&&s.matches(":focus-visible");if(e==="Escape")ne.sheet?ne.close():Gp(),It=!0;else if((e==="Enter"||e===" ")&&!r){if(n.repeat)return;if(ne.tap(t,!0),i==="reveal"&&!ne.sheet)Vp(t);else if(i==="aim"&&(!ne.sheet||ne.sheet==="map"))Su(t);else return}else if(i==="aim"&&ae&&Te&&(!ne.sheet||ne.sheet==="map")){const a=n.shiftKey?10:2,o=e==="ArrowLeft"?-1:e==="ArrowRight"?1:0,l=e==="ArrowUp"?1:e==="ArrowDown"?-1:0;if(o||l)ae.kind==="putt"?(sr=!0,o&&Cn(hp(ae,ae.cups+o*(n.shiftKey?2:.5)))):Cn(o?bo(Te,ae,vu(Te,ae)+o*a/2):ae.full?Zb(Te,ae,l):wo(Te,ae,up(Te.pos,ae.want,0,l*a*.5)));else if(/^[123]$/.test(e)){const c=ou(Te)[+e-1];if(!c?.on)return;Fc.type(c.type,t)}else if(e==="s"||e==="S")Fc.star("",t);else if(e==="m"||e==="M")ne.sheet?ne.close():ne.open("map"),It=!0;else return}else return;n.preventDefault(),Kr(t)});addEventListener("resize",bp);document.addEventListener("visibilitychange",()=>{document.hidden?(rr(),Ao(!0)):(ne.playing&&To(performance.now()),ne.hello())});setInterval(()=>{const n=performance.now();n-po>400&&kp(n)},500);Sp(nr.tier());uu(dt.sound);ne.hello();const Wp=n=>{requestAnimationFrame(Wp),Uc&&!ne.view&&(Uc=!1,ne.home="pick"),kp(n)};requestAnimationFrame(Wp);
