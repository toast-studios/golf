(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ac="188",Cd=0,jc=1,Pd=2,xr=1,Ld=2,dr=3,ls=0,Je=1,Re=2,Fs=0,_r=1,tu=2,eu=3,nu=4,Fh=5,Cs=100,Dd=101,Id=102,Nd=103,Ud=104,Qo=200,Jo=201,Fd=202,Od=203,Oh=204,Bh=205,Bd=206,kd=207,zd=208,Hd=209,Gd=210,Vd=211,Wd=212,$d=213,Xd=214,jo=0,tl=1,el=2,br=3,nl=4,il=5,sl=6,rl=7,oc=0,qd=1,Yd=2,ei=0,kh=1,zh=2,Hh=3,Gh=4,lc=5,Vh=6,Wh=7,$h=300,Oi=301,cs=302,ba=303,Ea=304,Er=1e3,mi=1001,al=1002,Me=1003,uo=1004,iu=1005,Ve=1006,Zd=1007,Bi=1008,xn=1009,Xh=1010,qh=1011,wr=1012,cc=1013,ni=1014,Pn=1015,$n=1016,uc=1017,hc=1018,Vs=1020,Yh=35902,Zh=35899,Kh=1021,Qh=1022,Gn=1023,_i=1026,ui=1027,fc=1028,dc=1029,us=1030,pc=1031,mc=1033,wa=33776,Aa=33777,Ta=33778,Ra=33779,ol=35840,ll=35841,cl=35842,ul=35843,hl=36196,fl=37492,dl=37496,pl=37488,ml=37489,Ia=37490,gl=37491,vl=37808,xl=37809,_l=37810,Ml=37811,Sl=37812,yl=37813,bl=37814,El=37815,wl=37816,Al=37817,Tl=37818,Rl=37819,Cl=37820,Pl=37821,Ll=36492,Dl=36494,Il=36495,Nl=36283,Ul=36284,Na=36285,Fl=36286,Kd=3200,Ua=0,Qd=1,hi="",mn="srgb",Fa="srgb-linear",Oa="linear",se="srgb",ho=7680,Jd=519,jd=512,tp=513,ep=514,Jh=515,np=516,ip=517,jh=518,tf=519,sp=35044,su="300 es",Vn=2e3,Ar=2001;function rp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){const n=Ba("canvas");return n.style.display="block",n}const ru={};function au(...n){const t="THREE."+n.shift();console.log(t,...n)}function ef(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Nt(...n){n=ef(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=ef(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function gi(...n){const t=n.join(" ");t in ru||(ru[t]=!0,Nt(...n))}function op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const lp={[jo]:jo,[el]:sl,[nl]:nl,[br]:il,[tl]:tl,[sl]:el,[rl]:rl,[il]:br};class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fo=Math.PI/180,Ol=180/Math.PI;function Ir(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Xt(n,t,e){return Math.max(t,Math.min(e,n))}function cp(n,t){return(n%t+t)%t}function po(n,t,e){return(1-e)*n+e*t}function Bl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function up(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function hp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}class Bt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ys{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(f!==x||o!==u||c!==d||h!==g){let m=o*u+c*d+h*g+f*x;m<0&&(u=-u,d=-d,g=-g,x=-x,m=-m);let p=1-l;if(m<.9995){const _=Math.acos(m),b=Math.sin(_);p=Math.sin(p*_)/b,l=Math.sin(l*_)/b,o=o*p+u*l,c=c*p+d*l,h=h*p+g*l,f=f*p+x*l}else{o=o*p+u*l,c=c*p+d*l,h=h*p+g*l,f=f*p+x*l;const _=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=_,c*=_,h*=_,f*=_}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){const l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=l*g+h*f+o*d-c*u,t[e+1]=o*g+h*u+c*f-l*d,t[e+2]=c*g+h*d+l*u-o*f,t[e+3]=h*g-l*f-o*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),f=l(r/2),u=o(i/2),d=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=i+l+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>l&&i>f){const d=2*Math.sqrt(1+i-l-f);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>f){const d=2*Math.sqrt(1+l-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{const d=2*Math.sqrt(1+f-i-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){const c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*i),h=2*(l*e-r*s),f=2*(r*i-a*e);return this.x=e+o*c+a*f-l*h,this.y=i+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mo.copy(this).projectOnVector(t),this.sub(mo)}reflect(t){return this.sub(mo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mo=new F,ou=new Ys;class zt{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c)}set(t,e,i,s,r,a,l,o,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],_=s[1],b=s[4],y=s[7],A=s[2],S=s[5],v=s[8];return r[0]=a*x+l*_+o*A,r[3]=a*m+l*b+o*S,r[6]=a*p+l*y+o*v,r[1]=c*x+h*_+f*A,r[4]=c*m+h*b+f*S,r[7]=c*p+h*y+f*v,r[2]=u*x+d*_+g*A,r[5]=u*m+d*b+g*S,r[8]=u*p+d*y+g*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,d=c*r-a*o,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(l*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*o)*x,t[5]=(s*r-l*e)*x,t[6]=d*x,t[7]=(i*o-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){const o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(go.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(go.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const go=new zt,lu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){const n={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fa]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:i,transfer:se,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}const Qt=fp();function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gs;class dp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gs===void 0&&(gs=Ba("canvas")),gs.width=t.width,gs.height=t.height;const s=gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ba("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xi(e[i]/255)*255):e[i]=xi(e[i]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pp=0;class vc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(vo(s[a].image)):r.push(vo(s[a]))}else r=vo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function vo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}let mp=0;const xo=new F;class an extends ps{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,i=mi,s=mi,r=Ve,a=Bi,l=Gn,o=xn,c=an.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ir(),this.name="",this.source=new vc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xo).x}get height(){return this.source.getSize(xo).y}get depth(){return this.source.getSize(xo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=$h;an.DEFAULT_ANISOTROPY=1;class re{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Xt(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],d=o[5],g=o[9],x=o[2],m=o[6],p=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,y=(d+1)/2,A=(p+1)/2,S=(h+u)/4,v=(f+x)/4,M=(g+m)/4;return b>y&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=v/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=M/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=M/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gp extends ps{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new vc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends gp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class nf extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vp extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ne{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,l,o,c,h,f,u,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c,h,f,u,d,g,x,m)}set(t,e,i,s,r,a,l,o,c,h,f,u,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=o,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,g=l*h,x=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-l*o,e[2]=x-u*c,e[6]=g+d*c,e[10]=a*o}else if(t.order==="YXZ"){const u=o*h,d=o*f,g=c*h,x=c*f;e[0]=u+x*l,e[4]=g*l-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=d*l-g,e[6]=x+u*l,e[10]=a*o}else if(t.order==="ZXY"){const u=o*h,d=o*f,g=c*h,x=c*f;e[0]=u-x*l,e[4]=-a*f,e[8]=g+d*l,e[1]=d+g*l,e[5]=a*h,e[9]=x-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){const u=a*h,d=a*f,g=l*h,x=l*f;e[0]=o*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=o*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){const u=a*o,d=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){const u=a*o,d=a*c,g=l*o,x=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,_p)}lookAt(t,e,i){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ei.crossVectors(i,fn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ei.crossVectors(i,fn)),Ei.normalize(),Hr.crossVectors(fn,Ei),s[0]=Ei.x,s[4]=Hr.x,s[8]=fn.x,s[1]=Ei.y,s[5]=Hr.y,s[9]=fn.y,s[2]=Ei.z,s[6]=Hr.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],b=i[7],y=i[11],A=i[15],S=s[0],v=s[4],M=s[8],R=s[12],T=s[1],C=s[5],D=s[9],L=s[13],I=s[2],O=s[6],z=s[10],k=s[14],X=s[3],$=s[7],J=s[11],pt=s[15];return r[0]=a*S+l*T+o*I+c*X,r[4]=a*v+l*C+o*O+c*$,r[8]=a*M+l*D+o*z+c*J,r[12]=a*R+l*L+o*k+c*pt,r[1]=h*S+f*T+u*I+d*X,r[5]=h*v+f*C+u*O+d*$,r[9]=h*M+f*D+u*z+d*J,r[13]=h*R+f*L+u*k+d*pt,r[2]=g*S+x*T+m*I+p*X,r[6]=g*v+x*C+m*O+p*$,r[10]=g*M+x*D+m*z+p*J,r[14]=g*R+x*L+m*k+p*pt,r[3]=_*S+b*T+y*I+A*X,r[7]=_*v+b*C+y*O+A*$,r[11]=_*M+b*D+y*z+A*J,r[15]=_*R+b*L+y*k+A*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15],_=o*d-c*u,b=l*d-c*f,y=l*u-o*f,A=a*d-c*h,S=a*u-o*h,v=a*f-l*h;return e*(x*_-m*b+p*y)-i*(g*_-m*A+p*S)+s*(g*b-x*A+p*v)-r*(g*y-x*S+m*v)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=e*l-i*a,b=e*o-s*a,y=e*c-r*a,A=i*o-s*l,S=i*c-r*l,v=s*c-r*o,M=h*x-f*g,R=h*m-u*g,T=h*p-d*g,C=f*m-u*x,D=f*p-d*x,L=u*p-d*m,I=_*L-b*D+y*C+A*T-S*R+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/I;return t[0]=(l*L-o*D+c*C)*O,t[1]=(s*D-i*L-r*C)*O,t[2]=(x*v-m*S+p*A)*O,t[3]=(u*S-f*v-d*A)*O,t[4]=(o*T-a*L-c*R)*O,t[5]=(e*L-s*T+r*R)*O,t[6]=(m*y-g*v-p*b)*O,t[7]=(h*v-u*y+d*b)*O,t[8]=(a*D-l*T+c*M)*O,t[9]=(i*T-e*D-r*M)*O,t[10]=(g*S-x*y+p*_)*O,t[11]=(f*y-h*S-d*_)*O,t[12]=(l*R-a*C-o*M)*O,t[13]=(e*C-i*R+s*M)*O,t[14]=(x*b-g*A-m*_)*O,t[15]=(h*A-f*b+u*_)*O,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,d=r*h,g=r*f,x=a*h,m=a*f,p=l*f,_=o*c,b=o*h,y=o*f,A=i.x,S=i.y,v=i.z;return s[0]=(1-(x+p))*A,s[1]=(d+y)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+b)*v,s[9]=(m-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=vs.set(s[0],s[1],s[2]).length();const l=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);const c=1/a,h=1/l,f=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,e.setFromRotationMatrix(Nn),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=Vn,o=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let g,x;if(o)g=r/(a-r),x=a*r/(a-r);else if(l===Vn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===Ar)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=Vn,o=!1){const c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,x;if(o)g=1/(a-r),x=a/(a-r);else if(l===Vn)g=-2/(a-r),x=-(a+r)/(a-r);else if(l===Ar)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const vs=new F,Nn=new ne,xp=new F(0,0,0),_p=new F(1,1,1),Ei=new F,Hr=new F,fn=new F,uu=new ne,hu=new Ys;class Mi{constructor(t=0,e=0,i=0,s=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class sf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mp=0;const fu=new F,xs=new Ys,ri=new ne,Gr=new F,js=new F,Sp=new F,yp=new Ys,du=new F(1,0,0),pu=new F(0,1,0),mu=new F(0,0,1),gu={type:"added"},bp={type:"removed"},_s={type:"childadded",child:null},_o={type:"childremoved",child:null};let Mo=!0,So=!0;class Be extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new F,e=new Mi,i=new Ys,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new zt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Mo,this.matrixWorldAutoUpdate=So,this.matrixWorldNeedsUpdate=!1,this.layers=new sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gr.copy(t):Gr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(js,Gr,this.up):ri.lookAt(Gr,js,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ri),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),_s.child=t,this.dispatchEvent(_s),_s.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){const f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){const l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(l){const o=[];for(const c in l){const h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So=t}}Be.DEFAULT_UP=new F(0,1,0);class zn extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ep={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function bo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=cp(t,1),e=Xt(e,0,1),i=Xt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bo(a,r,t+1/3),this.g=bo(a,r,t),this.b=bo(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function i(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const i=rf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Qt.workingToColorSpace(Ke.copy(this),t),Math.round(Xt(Ke.r*255,0,255))*65536+Math.round(Xt(Ke.g*255,0,255))*256+Math.round(Xt(Ke.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ke.copy(this),e);const i=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(i,s,r),l=Math.min(i,s,r);let o,c;const h=(l+a)/2;if(l===a)o=0,c=0;else{const f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=mn){Qt.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,s=Ke.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Xi),Un.s===0&&(Un.h=Xi.h),Xi.s===0&&(Xi.h=Un.h);const i=po(Un.h,Xi.h,e),s=po(Un.s,Xi.s,e),r=po(Un.l,Xi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Ft;Ft.NAMES=rf;class af extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Fn=new F,ai=new F,Eo=new F,oi=new F,Ms=new F,Ss=new F,vu=new F,wo=new F,Ao=new F,To=new F,Ro=new re,Co=new re,Po=new re;class Ni{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),ai.subVectors(i,e),Eo.subVectors(t,e);const a=Fn.dot(Fn),l=Fn.dot(ai),o=Fn.dot(Eo),c=ai.dot(ai),h=ai.dot(Eo),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*o-l*h)*u,g=(a*h-l*o)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,oi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,oi.x),o.addScaledVector(a,oi.y),o.addScaledVector(l,oi.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ro.setScalar(0),Co.setScalar(0),Po.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,i),Po.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ro,r.x),a.addScaledVector(Co,r.y),a.addScaledVector(Po,r.z),a}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),ai.subVectors(t,e),Fn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Ni.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,l;Ms.subVectors(s,i),Ss.subVectors(r,i),wo.subVectors(t,i);const o=Ms.dot(wo),c=Ss.dot(wo);if(o<=0&&c<=0)return e.copy(i);Ao.subVectors(t,s);const h=Ms.dot(Ao),f=Ss.dot(Ao);if(h>=0&&f<=h)return e.copy(s);const u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(i).addScaledVector(Ms,a);To.subVectors(t,r);const d=Ms.dot(To),g=Ss.dot(To);if(g>=0&&d<=g)return e.copy(r);const x=d*c-o*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(i).addScaledVector(Ss,l);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return vu.subVectors(r,s),l=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(vu,l);const p=1/(m+x+u);return a=x*p,l=u*p,e.copy(i).addScaledVector(Ms,a).addScaledVector(Ss,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Hi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vr.copy(i.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tr),Wr.subVectors(this.max,tr),ys.subVectors(t.a,tr),bs.subVectors(t.b,tr),Es.subVectors(t.c,tr),!Lo(wp,ys,bs,Es,Wr)))return!1;wi.subVectors(bs,ys),Ai.subVectors(Es,bs),qi.subVectors(ys,Es);let e=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-qi.z,qi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,qi.z,0,-qi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-qi.y,qi.x,0];return Lo(e,ys,bs,Es,Wr)?($r.crossVectors(wi,Ai),e=[$r.x,$r.y,$r.z],Lo(e,ys,bs,Es,Wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const li=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,Vr=new Hi,ys=new F,bs=new F,Es=new F,wi=new F,Ai=new F,qi=new F,tr=new F,Wr=new F,$r=new F,Yi=new F,wp=[1,0,0,0,1,0,0,0,1];function Lo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yi.fromArray(n,r);const l=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),o=t.dot(Yi),c=e.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}const Ae=new F,Xr=new Bt;let Ap=0;class Mn extends ps{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sp,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):up(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.array)}}class of extends Mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class lf extends Mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends Mn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Tp=new Hi,er=new F,Do=new F;class ms{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Tp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);const e=er.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Do)),this.expandByPoint(er.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Rp=0;const An=new ne,Io=new Be,ws=new F,dn=new Hi,nr=new Hi,qn=new F,qr=new F,Yr=new F;class be extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?lf:of)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(qr.addVectors(this.boundingBox.min,dn.min),Yr.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(qr),this.boundingBox.expandByPoint(Yr)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const l=e[r];nr.setFromBufferAttribute(l),this.morphTargetsRelative?(qr.addVectors(dn.min,nr.min),Yr.addVectors(dn.max,nr.max),dn.expandByPoint(qr),dn.expandByPoint(Yr)):(dn.expandByPoint(nr.min),dn.expandByPoint(nr.max))}dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){const l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)qn.fromBufferAttribute(l,c),o&&(ws.fromBufferAttribute(t,c),qn.add(ws)),s=Math.max(s,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],o=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)l[R]=new F,o[R]=new F;const h=new F,f=new F,u=new F,d=new Bt,g=new Bt,x=new Bt,m=new F,p=new F;function _(R,T,C){c[R]=c[T]=c[C]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,C),d.fromBufferAttribute(r,R),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),f.sub(h),u.sub(h),g.sub(d),x.sub(d);const D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(D),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(D),l[R].add(m),l[T].add(m),l[C].add(m),o[R].add(p),o[T].add(p),o[C].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,T=b.length;R<T;++R){const C=b[R],D=C.start,L=C.count;for(let I=D,O=Math.min(t.count,D+L);I<O;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new F,A=new F,S=new F,v=new F;function M(R){S.fromBufferAttribute(s,R),v.copy(S);const T=l[R];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),A.crossVectors(v,T);const D=A.dot(o[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,T=i.count;R<T;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const s=new F,r=new F,a=new F,l=new F,o=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(i,g),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),l.add(h),o.add(h),c.add(h),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(l,o){const c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h);let d=0,g=0;for(let x=0,m=o.length;x<m;x++){l.isInterleavedBufferAttribute?d=o[x]*l.data.stride+l.offset:d=o[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new Mn(u,h,f)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,i=this.index.array,s=this.attributes;for(const l in s){const o=s[l],c=t(o,i);e.setAttribute(l,c)}const r=this.morphAttributes;for(const l in r){const o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,i);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,o=a.length;l<o;l++){const c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const o=this.parameters;for(const c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const o in i){const c=i[o];t.data.attributes[o]=c.toJSON(t.data)}const s={};let r=!1;for(const o in this.morphAttributes){const c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const No=new F,Cp=new F,Pp=new zt;class Di{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=No.subVectors(i,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(No),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Pp.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Lp=0;class Gi extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=_r,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Bh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const l in r){const o=r[l];delete o.metadata,a.push(o)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ci=new F,Uo=new F,Zr=new F,Kr=new F;class xc{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Uo.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Uo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Zr),l=Kr.dot(this.direction),o=-Kr.dot(Zr),c=Kr.lengthSq(),h=Math.abs(1-a*a);let f,u,d,g;if(h>0)if(f=a*o-l,u=a*l-o,g=r*h,f>=0)if(u>=-g)if(u<=g){const x=1/h;f*=x,u*=x,d=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u<=-g?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uo).addScaledVector(Zr,u),d}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);const i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=i.x-a.x,_=i.y-a.y,b=i.z-a.z,y=Math.abs(o),A=Math.abs(c),S=Math.abs(h);let v,M,R,T,C,D,L,I,O,z,k,X;if(y>=A&&y>=S?(R=o,D=f,O=g,X=p,o>=0?(v=c,M=h,T=u,C=d,L=x,I=m,z=_,k=b):(v=h,M=c,T=d,C=u,L=m,I=x,z=b,k=_)):A>=S?(R=c,D=u,O=x,X=_,c>=0?(v=h,M=o,T=d,C=f,L=m,I=g,z=b,k=p):(v=o,M=h,T=f,C=d,L=g,I=m,z=p,k=b)):(R=h,D=d,O=m,X=b,h>=0?(v=o,M=c,T=f,C=u,L=g,I=x,z=p,k=_):(v=c,M=o,T=u,C=f,L=x,I=g,z=_,k=p)),R===0)return null;const $=v/R,J=M/R,pt=1/R,Mt=T-$*D,Wt=C-J*D,K=L-$*O,gt=I-J*O,yt=z-$*X,Pt=k-J*X,vt=yt*gt-Pt*K,kt=Mt*Pt-Wt*yt,Ee=K*Wt-gt*Mt;if(s){if(vt<0||kt<0||Ee<0)return null}else if((vt<0||kt<0||Ee<0)&&(vt>0||kt>0||Ee>0))return null;const Lt=vt+kt+Ee;if(Lt===0)return null;const ie=pt*(vt*D+kt*O+Ee*X);return(Lt>0?ie<0:ie>0)?null:this.at(ie/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ps extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xu=new ne,Zi=new xc,Qr=new ms,_u=new F,Jr=new F,jr=new F,ta=new F,Mu=new F,Su=new F,yu=new F,ea=new Bt,na=new Bt,ia=new Bt,Fo=new re,sa=new re,bu=new F,ra=new F;class ae extends Be{constructor(t=new be,e=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){sa.setScalar(0);for(let c=0,h=a.length;c<h;c++){const f=o[c];f!==0&&(Fo.fromBufferAttribute(a[c],e),l?sa.addScaledVector(Fo,f):sa.addScaledVector(Fo.sub(i),f))}i.add(sa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(Qr.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Qr,_u)===null||Zi.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(xu.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(xu),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,A=b;y<A;y+=3){const S=l.getX(y),v=l.getX(y+1),M=l.getX(y+2);s=aa(this,p,t,i,c,h,f,S,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const _=l.getX(m),b=l.getX(m+1),y=l.getX(m+2);s=aa(this,a,t,i,c,h,f,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,A=b;y<A;y+=3){const S=y,v=y+1,M=y+2;s=aa(this,p,t,i,c,h,f,S,v,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const _=m,b=m+1,y=m+2;s=aa(this,a,t,i,c,h,f,_,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Dp(n,t,e,i,s,r,a,l){let o;if(t.side===Je?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===ls,l),o===null)return null;ra.copy(l),ra.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:n}}function aa(n,t,e,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,Jr),n.getVertexAttribute("position",o,jr),n.getVertexAttribute("position",c,ta);const h=Dp(n,t,e,i,Jr,jr,ta,bu);if(h){const f=new F;Ni.getBarycoord(bu,Jr,jr,ta,f),s&&(n.getVertexAttribute("uv",l,ea),n.getVertexAttribute("uv",o,na),n.getVertexAttribute("uv",c,ia),h.uv=new Bt().addScaledVector(ea,f.x).addScaledVector(na,f.y).addScaledVector(ia,f.z)),r&&(n.getVertexAttribute("uv1",l,ea),n.getVertexAttribute("uv1",o,na),n.getVertexAttribute("uv1",c,ia),h.uv1=new Bt().addScaledVector(ea,f.x).addScaledVector(na,f.y).addScaledVector(ia,f.z)),a&&(n.getVertexAttribute("normal",l,Mu),n.getVertexAttribute("normal",o,Su),n.getVertexAttribute("normal",c,yu),h.normal=new F().addScaledVector(Mu,f.x).addScaledVector(Su,f.y).addScaledVector(yu,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:l,b:o,c,normal:new F,materialIndex:0};Ni.getNormal(Jr,jr,ta,u.normal),h.face=u,h.barycoord=f}return h}class Zs extends an{constructor(t=null,e=1,i=1,s,r,a,l,o,c=Me,h=Me,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi extends Mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const As=new ne,Eu=new ne,oa=[],wu=new Hi,Ip=new ne,ir=new ae,sr=new ms;class la extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ip)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),wu.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(wu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),sr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(i),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Eu.multiplyMatrices(i,As),ir.matrixWorld=Eu,ir.raycast(t,oa);for(let a=0,l=oa.length;a<l;a++){const o=oa[a];o.instanceId=r,o.object=this,e.push(o)}oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(s*this.count),s,this.count,fc,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ki=new ms,Np=new Bt(.5,.5),ca=new F;class Tr{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vn,i=!1){const s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],_=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,p-g,A-_).normalize(),s[1].setComponents(c+a,d+h,p+g,A+_).normalize(),s[2].setComponents(c+l,d+f,p+x,A+b).normalize(),s[3].setComponents(c-l,d-f,p-x,A-b).normalize(),i)s[4].setComponents(o,u,m,y).normalize(),s[5].setComponents(c-o,d-u,p-m,A-y).normalize();else if(s[4].setComponents(c-o,d-u,p-m,A-y).normalize(),e===Vn)s[5].setComponents(c+o,d+u,p+m,A+y).normalize();else if(e===Ar)s[5].setComponents(o,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);const e=Np.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Au=new ne;class _c{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Tr),i[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Tr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new _c().copy(this)}}class cf extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ka=new F,za=new F,Tu=new ne,rr=new xc,ua=new ms,Oo=new F,Ru=new F;class Up extends Be{constructor(t=new be,e=new cf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ka.fromBufferAttribute(e,s-1),za.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ka.distanceTo(za);t.setAttribute("lineDistance",new Jt(i,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;Tu.copy(s).invert(),rr.copy(t.ray).applyMatrix4(Tu);const l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){const p=h.getX(x),_=h.getX(x+1),b=ha(this,t,rr,o,p,_,x);b&&e.push(b)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=ha(this,t,rr,o,x,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){const p=ha(this,t,rr,o,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=ha(this,t,rr,o,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function ha(n,t,e,i,s,r,a){const l=n.geometry.attributes.position;if(ka.fromBufferAttribute(l,s),za.fromBufferAttribute(l,r),e.distanceSqToSegment(ka,za,Oo,Ru)>i)return;Oo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Oo);if(!(c<t.near||c>t.far))return{distance:c,point:Ru.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Cu=new F,Pu=new F;class Fp extends Up{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cu.fromBufferAttribute(e,s),Pu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cu.distanceTo(Pu);t.setAttribute("lineDistance",new Jt(i,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Op extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lu=new ne,kl=new xc,fa=new ms,da=new F;class Bp extends Be{constructor(t=new be,e=new Op){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;Lu.copy(s).invert(),kl.copy(t.ray).applyMatrix4(Lu);const l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,x=d;g<x;g++){const m=c.getX(g);da.fromBufferAttribute(f,m),Du(da,m,o,s,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,x=d;g<x;g++)da.fromBufferAttribute(f,g),Du(da,g,o,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function Du(n,t,e,i,s,r,a){const l=kl.distanceSqToPoint(n);if(l<e){const o=new F;kl.closestPointToPoint(n,o),o.applyMatrix4(i);const c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class uf extends an{constructor(t=[],e=Oi,i,s,r,a,l,o,c,h){super(t,e,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ws extends an{constructor(t,e,i=ni,s,r,a,l=Me,o=Me,c,h=_i,f=1){if(h!==_i&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class hf extends Ws{constructor(t,e=ni,i=Oi,s,r,a=Me,l=Me,o,c=_i){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ff extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Nr extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const o=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function g(x,m,p,_,b,y,A,S,v,M,R){const T=y/v,C=A/M,D=y/2,L=A/2,I=S/2,O=v+1,z=M+1;let k=0,X=0;const $=new F;for(let J=0;J<z;J++){const pt=J*C-L;for(let Mt=0;Mt<O;Mt++){const Wt=Mt*T-D;$[x]=Wt*_,$[m]=pt*b,$[p]=I,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=S>0?1:-1,h.push($.x,$.y,$.z),f.push(Mt/v),f.push(1-J/M),k+=1}}for(let J=0;J<M;J++)for(let pt=0;pt<v;pt++){const Mt=u+pt+O*J,Wt=u+pt+O*(J+1),K=u+(pt+1)+O*(J+1),gt=u+(pt+1)+O*J;o.push(Mt,Wt,gt),o.push(Wt,K,gt),X+=6}l.addGroup(d,X,R),d+=X,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ha extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],a=[],l=[],o=[],c=new F,h=new Bt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Mr extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const x=[],m=i/2;let p=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function _(){const y=new F,A=new F;let S=0;const v=(e-t)/i;for(let M=0;M<=r;M++){const R=[],T=M/r,C=T*(e-t)+t;for(let D=0;D<=s;D++){const L=D/s,I=L*o+l,O=Math.sin(I),z=Math.cos(I);A.x=C*O,A.y=-T*i+m,A.z=C*z,f.push(A.x,A.y,A.z),y.set(O,v,z).normalize(),u.push(y.x,y.y,y.z),d.push(L,1-T),R.push(g++)}x.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){const T=x[R][M],C=x[R+1][M],D=x[R+1][M+1],L=x[R][M+1];(t>0||R!==0)&&(h.push(T,C,L),S+=3),(e>0||R!==r-1)&&(h.push(C,D,L),S+=3)}c.addGroup(p,S,0),p+=S}function b(y){const A=g,S=new Bt,v=new F;let M=0;const R=y===!0?t:e,T=y===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const I=D/s*o+l,O=Math.cos(I),z=Math.sin(I);v.x=R*z,v.y=m*T,v.z=R*O,f.push(v.x,v.y,v.z),u.push(0,T,0),S.x=O*.5+.5,S.y=z*.5*T+.5,d.push(S.x,S.y),g++}for(let D=0;D<s;D++){const L=A+D,I=C+D;y===!0?h.push(I,I+1,L):h.push(I+1,I,L),M+=3}c.addGroup(p,M,y===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mc extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];l(s),c(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){const b=new F,y=new F,A=new F;for(let S=0;S<e.length;S+=3)d(e[S+0],b),d(e[S+1],y),d(e[S+2],A),o(b,y,A,_)}function o(_,b,y,A){const S=A+1,v=[];for(let M=0;M<=S;M++){v[M]=[];const R=_.clone().lerp(y,M/S),T=b.clone().lerp(y,M/S),C=S-M;for(let D=0;D<=C;D++)D===0&&M===S?v[M][D]=R:v[M][D]=R.clone().lerp(T,D/C)}for(let M=0;M<S;M++)for(let R=0;R<2*(S-M)-1;R++){const T=Math.floor(R/2);R%2===0?(u(v[M][T+1]),u(v[M+1][T]),u(v[M][T])):(u(v[M][T+1]),u(v[M+1][T+1]),u(v[M+1][T]))}}function c(_){const b=new F;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){const _=new F;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];const y=m(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;a.push(y,1-A)}g(),f()}function f(){for(let _=0;_<a.length;_+=6){const b=a[_+0],y=a[_+2],A=a[_+4],S=Math.max(b,y,A),v=Math.min(b,y,A);S>.9&&v<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,b){const y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){const _=new F,b=new F,y=new F,A=new F,S=new Bt,v=new Bt,M=new Bt;for(let R=0,T=0;R<r.length;R+=9,T+=6){_.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),S.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),A.copy(_).add(b).add(y).divideScalar(3);const C=m(A);x(S,T+0,_,C),x(v,T+2,b,C),x(M,T+4,y,C)}}function x(_,b,y,A){A<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mc(t.vertices,t.indices,t.radius,t.detail)}}class kp{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);const h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new Bt:new F);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new F,s=[],r=[],a=[],l=new F,o=new ne;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();const g=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(o.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function Sc(){let n=0,t=0,e=0,i=0;function s(r,a,l,o){n=r,t=l,e=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+f)+(o-l)/f;u*=h,d*=h,s(a,l,u,d)},calc:function(r){const a=r*r,l=a*r;return n+t*r+e*a+i*l}}}const Iu=new F,Nu=new F,Bo=new Sc,ko=new Sc,zo=new Sc;class zp extends kp{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),c=Nu);const f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Bo.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,m),ko.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,m),zo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ko.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),zo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Bo.calc(o),ko.calc(o),zo.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class yc extends Mc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yc(t.radius,t.detail)}}class $s extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,f=t/l,u=e/o,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const _=p*u-a;for(let b=0;b<c;b++){const y=b*f-r;g.push(y,-_,0),x.push(0,0,1),m.push(b/l),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let _=0;_<l;_++){const b=_+c*p,y=_+c*(p+1),A=_+1+c*(p+1),S=_+1+c*p;d.push(b,y,S),d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.width,t.height,t.widthSegments,t.heightSegments)}}class Sr extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const o=Math.min(a+l,Math.PI);let c=0;const h=[],f=new F,u=new F,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const _=[],b=p/i,y=a+b*l,A=t*Math.cos(y),S=Math.sqrt(t*t-A*A);let v=0;p===0&&a===0?v=.5/e:p===i&&o===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){const R=M/e,T=s+R*r;f.x=-S*Math.cos(T),f.y=A,f.z=S*Math.sin(T),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(R+v,1-b),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const b=h[p][_+1],y=h[p][_],A=h[p+1][_],S=h[p+1][_+1];(p!==0||a>0)&&d.push(b,y,S),(p!==i-1||o<Math.PI)&&d.push(y,A,S)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Xs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(Uu(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function nn(n){const t={};for(let e=0;e<n.length;e++){const i=Xs(n[e]);for(const s in i)t[s]=i[s]}return t}function Uu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function df(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Gp={clone:Xs,merge:nn};var Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class $p extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fu extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bc extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pf extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xp extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mf extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class qp extends mf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ho=new ne,Ou=new F,Bu=new F;class Yp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ho,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pa=new F,ma=new Ys,Yn=new F;class gf extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pa,ma,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(pa,ma,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Ti=new F,ku=new Bt,zu=new Bt;class vn extends gf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,ku,zu),e.subVectors(zu,ku)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Rr extends gf{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zp extends Yp{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kp extends mf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Zp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class vf extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Ts=-90,Rs=1;class Ec extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(Ts,Rs,t,e);s.layers=this.layers,this.add(s);const r=new vn(Ts,Rs,t,e);r.layers=this.layers,this.add(r);const a=new vn(Ts,Rs,t,e);a.layers=this.layers,this.add(a);const l=new vn(Ts,Rs,t,e);l.layers=this.layers,this.add(l);const o=new vn(Ts,Rs,t,e);o.layers=this.layers,this.add(o);const c=new vn(Ts,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(const c of e)this.remove(c);if(t===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Qp extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const di=Jp();function Jp(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){const c=o-127;c<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(i[o]=1024>>-c-14,i[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(i[o]=c+15<<10,i[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function jp(n){Math.abs(n)>65504&&Nt("DataUtils.toHalfFloat(): Value out of range."),n=Xt(n,-65504,65504),di.floatView[0]=n;const t=di.uint32View[0],e=t>>23&511;return di.baseTable[e]+((t&8388607)>>di.shiftTable[e])}function tm(n){const t=n>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[t]+(n&1023)]+di.exponentTable[t],di.floatView[0]}class em{static toHalfFloat(t){return jp(t)}static fromHalfFloat(t){return tm(t)}}function Hu(n,t,e,i){const s=nm(i);switch(e){case Kh:return n*t;case fc:return n*t/s.components*s.byteLength;case dc:return n*t/s.components*s.byteLength;case us:return n*t*2/s.components*s.byteLength;case pc:return n*t*2/s.components*s.byteLength;case Qh:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case mc:return n*t*4/s.components*s.byteLength;case wa:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ll:case ul:return Math.max(n,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(n,8)*Math.max(t,8)/2;case hl:case fl:case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dl:case Ia:case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nl:case Ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Na:case Fl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(n){switch(n){case xn:case Xh:return{byteLength:1,components:1};case wr:case qh:case $n:return{byteLength:2,components:1};case uc:case hc:return{byteLength:2,components:4};case ni:case cc:case Pn:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac);function xf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function im(n){const t=new WeakMap;function e(o,c){const h=o.array,f=o.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),o.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){const f=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){const x=u[d],m=u[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let g=0,x=u.length;g<x;g++){const m=u[g];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zm=`#ifdef USE_ANISOTROPY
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`uniform sampler2D dfgLUT;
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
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
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:om,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:um,aomap_pars_fragment:hm,batching_pars_vertex:fm,batching_vertex:dm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:vm,bumpmap_pars_fragment:xm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:ym,color_fragment:bm,color_pars_fragment:Em,color_pars_vertex:wm,color_vertex:Am,common:Tm,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Dm,colorspace_fragment:Im,colorspace_pars_fragment:Nm,envmap_fragment:Um,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Zm,envmap_vertex:km,fog_vertex:zm,fog_pars_vertex:Hm,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:$m,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Km,lights_toon_pars_fragment:Qm,lights_phong_fragment:Jm,lights_phong_pars_fragment:jm,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:u0,map_pars_fragment:h0,map_particle_fragment:f0,map_particle_pars_fragment:d0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:v0,morphnormal_vertex:x0,morphtarget_pars_vertex:_0,morphtarget_vertex:M0,normal_fragment_begin:S0,normal_fragment_maps:y0,normal_pars_fragment:b0,normal_pars_vertex:E0,normal_vertex:w0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:P0,opaque_fragment:L0,packing:D0,premultiplied_alpha_fragment:I0,project_vertex:N0,dithering_fragment:U0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:B0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:z0,shadowmap_vertex:H0,shadowmask_pars_fragment:G0,skinbase_vertex:V0,skinning_pars_vertex:W0,skinning_vertex:$0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:K0,transmission_fragment:Q0,transmission_pars_fragment:J0,uv_pars_fragment:j0,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ng,background_vert:ig,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:ag,cube_vert:og,cube_frag:lg,depth_vert:cg,depth_frag:ug,distance_vert:hg,distance_frag:fg,equirect_vert:dg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:vg,meshbasic_frag:xg,meshlambert_vert:_g,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:yg,meshnormal_vert:bg,meshnormal_frag:Eg,meshphong_vert:wg,meshphong_frag:Ag,meshphysical_vert:Tg,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ig,shadow_frag:Ng,sprite_vert:Ug,sprite_frag:Fg};class wc extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new uf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nr(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Fs});r.uniforms.tEquirect.value=e;const a=new ae(s,r),l=e.minFilter;return e.minFilter===Bi&&(e.minFilter=Ve),new Ec(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class _f{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ec(1,10,null),this._boxMesh=new ae(new Nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Oi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ga(n,t,e){return new wc(n,{minFilter:Bi,generateMipmaps:t,type:$n,colorSpace:Fa,depthBuffer:e})}function Ks(n,t,e){return new $e({name:n,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Je,blending:Fs,depthTest:!1,depthWrite:!1})}function Gu(n){return Ks(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(n){return Ks(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Og=256,Wu=256,Bg=512;class kg{constructor(t){this._cubeMapGenerator=new _f(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bl(6/r),16),Og),l=Math.min(2*a,Wu),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ga(a,!1,!1),i.texture.minFilter=Ve);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zg());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Oi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(s),Wu),Bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ga(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function zg(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},jn={basic:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:nn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:nn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:nn([mt.points,mt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:nn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:nn([mt.common,mt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:nn([mt.sprite,mt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:nn([mt.common,mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:nn([mt.lights,mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};jn.physical={uniforms:nn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const ga={r:0,b:0,g:0},Hg=new ne,Mf=new zt;Mf.set(-1,0,0,0,1,0,0,0,1);function Gg(n,t,e,i,s,r){const a=new Ft(0);let l=s===!0?0:1,o,c,h=null,f=0,u=null,d=new WeakMap,g=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){const v=S.mapping;(v===Oi||v===cs||v===ba||v===Ea)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){const S=A.background;let v=d.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(A,v));const M=A.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==M){const R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new kg(n)),v.renderTarget=g.fromTexture(S,M,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function p(A){let S=!1;const v=x(A);v===null?b(a,l):v&&v.isColor&&(b(v,1),S=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,S){const v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new ae(new Nr(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Xs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==se,(h!==v||f!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new ae(new $s(2,2),new $e({name:"BackgroundMaterial",uniforms:Xs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=Qt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=v,f=v.version,u=n.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null))}function b(A,S){A.getRGB(ga,df(n)),e.buffers.color.setClear(ga.r,ga.g,ga.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),l=S,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,b(a,l)},render:p,addToRenderList:_,dispose:y}}function Vg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function l(C,D,L,I,O){let z=!1;const k=f(C,I,L,D);r!==k&&(r=k,c(r.object)),z=d(C,I,L,O),z&&g(C,I,L,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,y(C,D,L,I),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function o(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,D,L,I){const O=I.wireframe===!0;let z=i[D.id];z===void 0&&(z={},i[D.id]=z);const k=C.isInstancedMesh===!0?C.id:0;let X=z[k];X===void 0&&(X={},z[k]=X);let $=X[L.id];$===void 0&&($={},X[L.id]=$);let J=$[O];return J===void 0&&(J=u(o()),$[O]=J),J}function u(C){const D=[],L=[],I=[];for(let O=0;O<e;O++)D[O]=0,L[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,D,L,I){const O=r.attributes,z=D.attributes;let k=0;const X=L.getAttributes();for(const $ in X)if(X[$].location>=0){const pt=O[$];let Mt=z[$];if(Mt===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),pt===void 0||pt.attribute!==Mt||Mt&&pt.data!==Mt.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function g(C,D,L,I){const O={},z=D.attributes;let k=0;const X=L.getAttributes();for(const $ in X)if(X[$].location>=0){let pt=z[$];pt===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(pt=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(pt=C.instanceColor));const Mt={};Mt.attribute=pt,pt&&pt.data&&(Mt.data=pt.data),O[$]=Mt,k++}r.attributes=O,r.attributesNum=k,r.index=I}function x(){const C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function m(C){p(C,0)}function p(C,D){const L=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;L[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),O[C]!==D&&(n.vertexAttribDivisor(C,D),O[C]=D)}function _(){const C=r.newAttributes,D=r.enabledAttributes;for(let L=0,I=D.length;L<I;L++)D[L]!==C[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function b(C,D,L,I,O,z,k){k===!0?n.vertexAttribIPointer(C,D,L,O,z):n.vertexAttribPointer(C,D,L,I,O,z)}function y(C,D,L,I){x();const O=I.attributes,z=L.getAttributes(),k=D.defaultAttributeValues;for(const X in z){const $=z[X];if($.location>=0){let J=O[X];if(J===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){const pt=J.normalized,Mt=J.itemSize,Wt=t.get(J);if(Wt===void 0)continue;const K=Wt.buffer,gt=Wt.type,yt=Wt.bytesPerElement,Pt=gt===n.INT||gt===n.UNSIGNED_INT||J.gpuType===cc;if(J.isInterleavedBufferAttribute){const vt=J.data,kt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ee=J.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Lt=0;Lt<$.locationSize;Lt++)p($.location+Lt,vt.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Lt=0;Lt<$.locationSize;Lt++)m($.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Lt=0;Lt<$.locationSize;Lt++)b($.location+Lt,Mt/$.locationSize,gt,pt,kt*yt,(Ee+Mt/$.locationSize*Lt)*yt,Pt)}else{if(J.isInstancedBufferAttribute){for(let vt=0;vt<$.locationSize;vt++)p($.location+vt,J.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let vt=0;vt<$.locationSize;vt++)m($.location+vt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let vt=0;vt<$.locationSize;vt++)b($.location+vt,Mt/$.locationSize,gt,pt,Mt*yt,Mt/$.locationSize*vt*yt,Pt)}}else if(k!==void 0){const pt=k[X];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv($.location,pt);break;case 3:n.vertexAttrib3fv($.location,pt);break;case 4:n.vertexAttrib4fv($.location,pt);break;default:n.vertexAttrib1fv($.location,pt)}}}}_()}function A(){R();for(const C in i){const D=i[C];for(const L in D){const I=D[L];for(const O in I){const z=I[O];for(const k in z)h(z[k].object),delete z[k];delete I[O]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const L in D){const I=D[L];for(const O in I){const z=I[O];for(const k in z)h(z[k].object),delete z[k];delete I[O]}}delete i[C.id]}function v(C){for(const D in i){const L=i[D];for(const I in L){const O=L[I];if(O[C.id]===void 0)continue;const z=O[C.id];for(const k in z)h(z[k].object),delete z[k];delete O[C.id]}}}function M(C){for(const D in i){const L=i[D],I=C.isInstancedMesh===!0?C.id:0,O=L[I];if(O!==void 0){for(const z in O){const k=O[z];for(const X in k)h(k[X].object),delete k[X];delete O[z]}delete L[I],Object.keys(L).length===0&&delete i[D]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Wg(n,t,e){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),e.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),e.update(c,i,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function $g(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Gn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){const M=v===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==xn&&v!==Pn&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=o(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:A,samples:S}}function Xg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Di,l=new zt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:i,b=_*4;let y=p.clippingState||null;o.value=y,y=h(g,u,b,d);for(let A=0;A!==b;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=o.value,g!==!0||m===null){const p=d+x*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==x;++b,y+=4)a.copy(f[b]).applyMatrix4(_,l),a.normal.toArray(m,y),m[y+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const $u=256,qg=3,Yg=20,Sf=256,yf=16,Zg=3,Kg=new F,Qg=new Ft;class Va{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _f(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:l=Kg}=r,o=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,g=o.autoClearStencil,x=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null&&(t.background=o.getClearColor(Qg));const m=new Ec(i,s,h);return m.position.copy(l),m.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($u,Bl(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===cs?this._setSize(t.image.length===0?$u:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Ga(t,!1,!1),i=Math.log2(t)-qg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ga(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jg(),this._integrationMaterial=jg());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yf);for(let a=0;a<=i;a++){const l=Va.lodToRoughness(a,i);if(a>i-Zg)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const o=l>0?Math.log2(e)+.5*Math.log2(6/(Sf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t1());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}}function Jg(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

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
	`)}function jg(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yf}},`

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
	`)}function t1(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yg}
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
	`)}function e1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===ba||d===Ea)if(t.has(u)){const g=t.get(u).texture;return l(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new wc(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,g=d===ba||d===Ea,x=d===Oi||d===cs;if(g||x){let m=e.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Va(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return g&&_&&_.height>0||x&&_&&o(_)?(i===null&&(i=new Va(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,d){return d===ba?u.mapping=Oi:d===Ea&&(u.mapping=cs),u}function o(u){let d=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&d++;return d===g}function c(u){const d=u.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function n1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&gi("WebGLRenderer: "+i+" extension not supported."),s}}}function i1(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);const x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){const x=g.attributes;for(const m in x)t.update(x[m],n.ARRAY_BUFFER)}function f(g){const x=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const _=x!==null?x.count:m.count-1,b=m.count>=65535?lf:of,y=new b(Math.ceil(_/3)*6,1),A=y.array;if(x!==null){const v=x.array;p=x.version;for(let M=0,R=0;M<_;M+=3){const T=v[M+0],C=v[M+1],D=v[M+2];A[R++]=T,A[R++]=C,A[R++]=C,A[R++]=D,A[R++]=D,A[R++]=T}}else{p=m.version;for(let v=0,M=0;v<_;v+=3){const R=v+0,T=v+1,C=v+2;A[M++]=R,A[M++]=T,A[M++]=T,A[M++]=C,A[M++]=C,A[M++]=R}}y.version=p;const S=r.get(g);S&&t.remove(S),r.set(g,y)}function u(g){const x=r.get(g);if(x){const m=g.index;m!==null&&x.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(const g in s){const x=s[g].deref();x!==void 0&&o(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function s1(n,t,e){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function r1(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a1(n,t,e){const i=new WeakMap,s=new re;function r(a,l,o){const c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(l);if(u===void 0||u.count!==f){let R=function(){v.dispose(),i.delete(l),l.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();const d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],_=l.morphAttributes.color||[];let b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=l.attributes.position.count*b,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*A*4*f),v=new nf(S,y,A,f);v.type=Pn,v.needsUpdate=!0;const M=b*4;for(let T=0;T<f;T++){const C=m[T],D=p[T],L=_[T],I=y*A*4*T;for(let O=0;O<C.count;O++){const z=O*M;d===!0&&(s.fromBufferAttribute(C,O),S[I+z+0]=s.x,S[I+z+1]=s.y,S[I+z+2]=s.z,S[I+z+3]=0),g===!0&&(s.fromBufferAttribute(D,O),S[I+z+4]=s.x,S[I+z+5]=s.y,S[I+z+6]=s.z,S[I+z+7]=0),x===!0&&(s.fromBufferAttribute(L,O),S[I+z+8]=s.x,S[I+z+9]=s.y,S[I+z+10]=s.z,S[I+z+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Bt(y,A)},i.set(l,u),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const g=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",g),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function o1(n,t,e,i,s){let r=new WeakMap;function a(c){const h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}const l1={[kh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function c1(n,t,e,i,s,r){const a=new Wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,o=null,c=null;const h=new be;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));const f=new $p({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,f),d=new Rr(-1,1,1,-1,0,1);let g=null,x=null,m=!1,p,_=null,b=[],y=!1,A=performance.now();this.setSize=function(S,v){a.setSize(S,v),l!==null&&l.setSize(S,v),o!==null&&o.setSize(S,v);for(let M=0;M<b.length;M++){const R=b[M];R.setSize&&R.setSize(S,v)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;const v=a.width,M=a.height;b.length>0&&l===null&&(l=new Wn(v,M,{type:$n,depthBuffer:!1,stencilBuffer:!1}),o=new Wn(v,M,{type:$n,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&b.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ws(v,M),r===!0&&(c.format=ui,c.type=Vs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<b.length;T++){const C=b[T];C.setSize&&C.setSize(v,M),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,v){if(m||S.toneMapping===ei&&b.length===0)return!1;if(_=v,v!==null){const M=v.width,R=v.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return y===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=p,m=!0;const v=performance.now(),M=(v-A)/1e3;A=v;let R=a,T=l;for(let C=0;C<b.length;C++){const D=b[C];D.enabled!==!1&&(D.render(S,T,R,M),D.needsSwap!==!1&&(R=T,T=T===l?o:l))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,f.defines={},Qt.getTransfer(g)===se&&(f.defines.SRGB_TRANSFER="");const C=l1[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const bf=new an,Ef=new Ws(1,1),wf=new hf(1),Af=new nf,Tf=new vp,Rf=new uf,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ku=new Float32Array(4);function Qs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eo(n,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function u1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function h1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function f1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function d1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function p1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Ku.set(i),n.uniformMatrix2fv(this.addr,!1,Ku),Ue(e,i)}}function m1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Zu.set(i),n.uniformMatrix3fv(this.addr,!1,Zu),Ue(e,i)}}function g1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Yu.set(i),n.uniformMatrix4fv(this.addr,!1,Yu),Ue(e,i)}}function v1(n,t){const e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function x1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function _1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function M1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function S1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function b1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function E1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function no(n){return n.version===0&&(n.compareFunction=tf,n.needsUpdate=!0),n}function w1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=no(Ef):r=bf,e.setTexture2D(t||r,s)}function A1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Tf,s)}function T1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=no(wf):r=Rf,e.setTextureCube(t||r,s)}function R1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Af,s)}function C1(n){switch(n){case 5126:return u1;case 35664:return h1;case 35665:return f1;case 35666:return d1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return v1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return M1;case 5125:return S1;case 36294:return y1;case 36295:return b1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return R1}}function P1(n,t){n.uniform1fv(this.addr,t)}function L1(n,t){const e=Qs(t,this.size,2);n.uniform2fv(this.addr,e)}function D1(n,t){const e=Qs(t,this.size,3);n.uniform3fv(this.addr,e)}function I1(n,t){const e=Qs(t,this.size,4);n.uniform4fv(this.addr,e)}function N1(n,t){const e=Qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U1(n,t){const e=Qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F1(n,t){const e=Qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function O1(n,t){n.uniform1iv(this.addr,t)}function B1(n,t){n.uniform2iv(this.addr,t)}function k1(n,t){n.uniform3iv(this.addr,t)}function z1(n,t){n.uniform4iv(this.addr,t)}function H1(n,t){n.uniform1uiv(this.addr,t)}function G1(n,t){n.uniform2uiv(this.addr,t)}function V1(n,t){n.uniform3uiv(this.addr,t)}function W1(n,t){n.uniform4uiv(this.addr,t)}function $1(n,t,e){const i=this.cache,s=t.length,r=eo(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=no(Ef):a=bf;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function X1(n,t,e){const i=this.cache,s=t.length,r=eo(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tf,r[a])}function q1(n,t,e){const i=this.cache,s=t.length,r=eo(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=no(wf):a=Rf;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Y1(n,t,e){const i=this.cache,s=t.length,r=eo(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Af,r[a])}function Z1(n){switch(n){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return I1;case 35674:return N1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return k1;case 35669:case 35673:return z1;case 5125:return H1;case 36294:return G1;case 36295:return V1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}class K1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=C1(e.type)}}class Q1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z1(e.type)}}class J1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(t,e[l.id],i)}}}const Go=/(\w+)(\])?(\[|\.)?/g;function Qu(n,t){n.seq.push(t),n.map[t.id]=t}function j1(n,t,e){const i=n.name,s=i.length;for(Go.lastIndex=0;;){const r=Go.exec(i),a=Go.lastIndex;let l=r[1];const o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Qu(e,c===void 0?new K1(l,n,t):new Q1(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new J1(l),Qu(e,f)),e=f}}}class Ca{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);j1(l,o,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Ju(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const tv=37297;let ev=0;function nv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}const ju=new zt;function iv(n){Qt._getMatrix(ju,Qt.workingColorSpace,n);const t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case Oa:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function th(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+nv(n.getShaderSource(t),l)}else return r}function sv(n,t){const e=iv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const rv={[kh]:"Linear",[zh]:"Reinhard",[Hh]:"Cineon",[Gh]:"ACESFilmic",[Vh]:"AgX",[Wh]:"Neutral",[lc]:"Custom"};function av(n,t){const e=rv[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const va=new F;function ov(){Qt.getLuminanceCoefficients(va);const n=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function cv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function uv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function pr(n){return n!==""}function eh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(n){return n.replace(hv,fv)}function fv(n,t){const e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zl(e)}const dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(n){return n.replace(dv,pv)}function pv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sh(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const mv={[xr]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function gv(n){return mv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vv={[cs]:"ENVMAP_MODE_REFRACTION"};function xv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _v={[oc]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function Mv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_v[n.combine]||"ENVMAP_BLENDING_NONE"}function Sv(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,l=e.fragmentShader;const o=gv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xv(e),f=Mv(e),u=lv(e),d=cv(r),g=s.createProgram();let x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(pr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(pr).join(`
`),m.length>0&&(m+=`
`)):(x=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Gt.tonemapping_pars_fragment:"",e.toneMapping!==ei?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,sv("linearToOutputTexel",e.outputColorSpace),ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=zl(a),a=eh(a,e),a=nh(a,e),l=zl(l),l=eh(l,e),l=nh(l,e),a=ih(a),l=ih(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=p+x+a,b=p+m+l,y=Ju(s,s.VERTEX_SHADER,_),A=Ju(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(A)||"",I=C.trim(),O=D.trim(),z=L.trim();let k=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,A);else{const $=th(s,y,"vertex"),J=th(s,A,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+$+`
`+J)}else I!==""?Nt("WebGLProgram: Program Info Log:",I):(O===""||z==="")&&(X=!1);X&&(T.diagnostics={runnable:k,programLog:I,vertexShader:{log:O,prefix:x},fragmentShader:{log:z,prefix:m}})}s.deleteShader(y),s.deleteShader(A),v=new Ca(s,g),M=uv(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,tv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}let yv=0;class bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ev(t),e.set(t,i)),i}}class Ev{constructor(t){this.id=yv++,this.code=t,this.usedTimes=0}}function wv(n){return n===us||n===Ia||n===Na}function Av(n,t,e,i,s,r){const a=new sf,l=new bv,o=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return o.add(v),v===0?"uv":`uv${v}`}function g(v,M,R,T,C,D){const L=T.fog,I=C.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||O,z),X=u[v.type];let $=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));const J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,pt=J!==void 0?J.length:0;let Mt=0;I.morphAttributes.position!==void 0&&(Mt=1),I.morphAttributes.normal!==void 0&&(Mt=2),I.morphAttributes.color!==void 0&&(Mt=3);let Wt,K,gt,yt;if(X){const dt=jn[X];Wt=dt.vertexShader,K=dt.fragmentShader}else{Wt=v.vertexShader,K=v.fragmentShader;const dt=l.getVertexShaderStage(v),$t=l.getFragmentShaderStage(v);l.update(v,dt,$t),gt=dt.id,yt=$t.id}const Pt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),kt=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,Lt=!!v.map,ie=!!v.matcap,he=!!k,Yt=he&&k.isPMREMTexture===!0,ke=!!v.aoMap,xe=!!v.lightMap,yn=!!v.bumpMap&&v.wireframe===!1,fe=!!v.normalMap,Ln=!!v.displacementMap,ze=!!v.emissiveMap,hn=!!v.metalnessMap,bn=!!v.roughnessMap,En=v.anisotropy>0,B=v.clearcoat>0,wn=v.diffuseRoughness>0,de=v.dispersion>0,pe=v.retroreflectivity>0,at=v.iridescence>0,Ce=v.sheen>0,Dt=v.transmission>0,Ot=En&&!!v.anisotropyMap,P=B&&!!v.clearcoatMap,E=B&&!!v.clearcoatNormalMap,H=B&&!!v.clearcoatRoughnessMap,j=wn&&!!v.diffuseRoughnessMap,Q=at&&!!v.iridescenceMap,st=at&&!!v.iridescenceThicknessMap,ot=Ce&&!!v.sheenColorMap,Y=Ce&&!!v.sheenRoughnessMap,Z=!!v.specularMap,rt=!!v.specularColorMap,St=!!v.specularIntensityMap,N=Dt&&!!v.transmissionMap,q=Dt&&!!v.thicknessMap,tt=!!v.gradientMap,it=!!v.alphaMap,ut=v.alphaTest>0,ft=!!v.alphaHash,It=!!v.extensions;let et=ei;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(et=n.toneMapping);const Ht=Yt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,At={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:Wt,fragmentShader:K,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:kt,instancingColor:kt&&C.instanceColor!==null,instancingMorph:kt&&C.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:ie,envMap:he,envMapMode:he&&k.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Ht.length-1:null,envMapSize:Yt?Ht[0].width:null,aoMap:ke,lightMap:xe,bumpMap:yn,normalMap:fe,displacementMap:Ln,emissiveMap:ze,normalMapObjectSpace:fe&&v.normalMapType===Qd,normalMapTangentSpace:fe&&v.normalMapType===Ua,packedNormalMap:fe&&v.normalMapType===Ua&&wv(v.normalMap.format),metalnessMap:hn,roughnessMap:bn,anisotropy:En,anisotropyMap:Ot,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:wn,diffuseRoughnessMap:j,dispersion:de,retroreflection:pe,iridescence:at,iridescenceMap:Q,iridescenceThicknessMap:st,sheen:Ce,sheenColorMap:ot,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:rt,specularIntensityMap:St,transmission:Dt,transmissionMap:N,thicknessMap:q,gradientMap:tt,opaque:v.transparent===!1&&v.blending===_r&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:ft,combine:v.combine,mapUv:Lt&&d(v.map.channel),aoMapUv:ke&&d(v.aoMap.channel),lightMapUv:xe&&d(v.lightMap.channel),bumpMapUv:yn&&d(v.bumpMap.channel),normalMapUv:fe&&d(v.normalMap.channel),displacementMapUv:Ln&&d(v.displacementMap.channel),emissiveMapUv:ze&&d(v.emissiveMap.channel),metalnessMapUv:hn&&d(v.metalnessMap.channel),roughnessMapUv:bn&&d(v.roughnessMap.channel),anisotropyMapUv:Ot&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(v.sheenRoughnessMap.channel),specularMapUv:Z&&d(v.specularMap.channel),specularColorMapUv:rt&&d(v.specularColorMap.channel),specularIntensityMapUv:St&&d(v.specularIntensityMap.channel),transmissionMapUv:N&&d(v.transmissionMap.channel),thicknessMapUv:q&&d(v.thicknessMap.channel),alphaMapUv:it&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(fe||En),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Lt||it),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&Qt.getTransfer(v.map.colorSpace)===se,decodeVideoTextureEmissive:ze&&v.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(v.emissiveMap.colorSpace)===se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Re,flipSided:v.side===Je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:It&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&v.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return At.vertexUv1s=o.has(1),At.vertexUv2s=o.has(2),At.vertexUv3s=o.has(3),o.clear(),At}function x(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(M,v),p(M,v)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const M=u[v.type];let R;if(M){const T=jn[M];R=Gp.clone(T.uniforms)}else R=v.uniforms;return R}function b(v,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new Sv(n,M,v,s),c.push(R),h.set(M,R)),R}function y(v){if(--v.usedTimes===0){const M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){l.remove(v)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:S}}function Tv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Rv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function rh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ah(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,g,x,m,p){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=p),t++,_}function o(u,d,g,x,m,p,_){_.reversedDepth===!0&&(m=-m);const b=l(u,d,g,x,m,p);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,d,g,x,m,p){const _=l(u,d,g,x,m,p);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Rv),i.length>1&&i.sort(d||rh),s.length>1&&s.sort(d||rh)}function f(){for(let u=t,d=n.length;u<d;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Cv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new ah,n.set(i,[a])):s>=r.length?(a=new ah,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Pv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Lv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Dv=0;function Iv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Nv(n){const t=new Pv,e=Lv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ne,a=new ne;function l(c){let h=0,f=0,u=0,d=0,g=0,x=0,m=0,p=0,_=0,b=0,y=0,A=0,S=0,v=0,M=0,R=0;c.sort(Iv);for(let C=0,D=c.length;C<D;C++){const L=c[C],I=L.color,O=L.intensity,z=L.distance;let k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===us?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=I.r*O,f+=I.g*O,u+=I.b*O;else if(L.isSunLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,J=e.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=k;const pt=$.getViewportCount();for(let Mt=0;Mt<pt;Mt++)i.sunShadowMatrix[x+Mt]=$.getMatrix(Mt),i.sunShadowCascade[x+Mt]=$._cascadeData[Mt];x+=pt,g++}i.sun[d]=X,d++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,J=e.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=X,m++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(I).multiplyScalar(O),X.distance=z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[_]=X;const $=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,$.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[_]=$.matrix,L.castShadow){const J=e.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=k,v++}_++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(I).multiplyScalar(O),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=X,b++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const $=L.shadow,J=e.get(L);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,J.shadowCameraNear=$.camera.near,J.shadowCameraFar=$.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=L.shadow.matrix,S++}i.point[p]=X,p++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(O),X.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[y]=X,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const T=i.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==b||T.hemiLength!==y||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==S||T.numSpotShadows!==v||T.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=b,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,T.sunLength=d,T.directionalLength=m,T.pointLength=p,T.spotLength=_,T.rectAreaLength=b,T.hemiLength=y,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=S,T.numSpotShadows=v,T.numSpotMaps=M,i.version=Dv++)}function o(c,h){let f=0,u=0,d=0,g=0,x=0,m=0;const p=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){const y=c[_];if(y.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),f++}else if(y.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(y.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:l,setupView:o,state:i}}function oh(n){const t=new Nv(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){i.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Uv(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let l;return a===void 0?(l=new oh(n),t.set(s,[l])):r>=a.length?(l=new oh(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}const Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`,Bv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],kv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],lh=new ne,ar=new F,Vo=new F;function zv(n,t,e){let i=new Tr;const s=new Bt,r=new Bt,a=new re,l=new pf,o=new Xp,c={},h=e.maxTextureSize,f={[ls]:Je,[Je]:ls,[Re]:Re},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Fv,fragmentShader:Ov}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ae(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let p=this.type;this.render=function(S,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ld&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);const R=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Fs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=p!==this.type;L&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){const z=S[I],k=z.shadow;if(k===void 0){Nt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));const $=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=$,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===dr){if(z.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Wn(s.x,s.y,{format:us,type:$n,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Ws(s.x,s.y,Pn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=_i,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Me,k.map.depthTexture.magFilter=Me}else z.isPointLight?(k.map=new wc(s.x),k.map.depthTexture=new hf(s.x,ni)):(k.map=new Wn(s.x,s.y),k.map.depthTexture=new Ws(s.x,s.y,ni)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=_i,this.type===xr?(k.map.depthTexture.compareFunction=$?jh:Jh,k.map.depthTexture.minFilter=Ve,k.map.depthTexture.magFilter=Ve):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Me,k.map.depthTexture.magFilter=Me);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,M);const pt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Mt=0;Mt<J;Mt++){const Wt=k.getCamera(Mt);if(z.isPointLight){const K=k.camera,gt=k.matrix,yt=z.distance||K.far;yt!==K.far&&(K.far=yt,K.updateProjectionMatrix()),ar.setFromMatrixPosition(z.matrixWorld),K.position.copy(ar),Vo.copy(K.position),Vo.add(Bv[Mt]),K.up.copy(kv[Mt]),K.lookAt(Vo),K.updateMatrixWorld(),gt.makeTranslation(-ar.x,-ar.y,-ar.z),lh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(lh,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Mt),n.clear();else{Mt===0&&(n.setRenderTarget(k.map),n.clear());const K=k.getViewport(Mt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}i=k.getFrustum(Mt),y(v,M,Wt,z,pt,this.type)}k.isPointLightShadow!==!0&&this.type===dr&&_(k,M),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(R,T,C)};function _(S,v){const M=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Wn(s.x,s.y,{format:us,type:$n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,M,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,M,d,x,null)}function b(S,v,M,R){let T=null;const C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)T=C;else if(T=M.isPointLight===!0?o:l,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=T.uuid,L=v.uuid;let I=c[D];I===void 0&&(I={},c[D]=I);let O=I[L];O===void 0&&(O=T.clone(),I[L]=O,v.addEventListener("dispose",A)),T=O}if(T.visible=v.visible,T.wireframe=v.wireframe,R===dr?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const D=n.properties.get(T);D.light=M}return T}function y(S,v,M,R,T,C){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===dr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);const I=t.update(S),O=S.material;if(Array.isArray(O)){const z=I.groups;for(let k=0,X=z.length;k<X;k++){const $=z[k],J=O[$.materialIndex];if(J&&J.visible){const pt=b(S,J,R,C);S.onBeforeShadow(n,S,v,M,I,pt,$),n.renderBufferDirect(M,null,I,pt,S,$),S.onAfterShadow(n,S,v,M,I,pt,$)}}}else if(O.visible){const z=b(S,O,R,C);S.onBeforeShadow(n,S,v,M,I,z,null),n.renderBufferDirect(M,null,I,z,S,null),S.onAfterShadow(n,S,v,M,I,z,null)}}const L=S.children;for(let I=0,O=L.length;I<O;I++)y(L[I],v,M,R,T,C)}function A(S){S.target.removeEventListener("dispose",A);for(const M in c){const R=c[M],T=S.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Hv(n,t){function e(){let N=!1;const q=new re;let tt=null;const it=new re(0,0,0,0);return{setMask:function(ut){tt!==ut&&!N&&(n.colorMask(ut,ut,ut,ut),tt=ut)},setLocked:function(ut){N=ut},setClear:function(ut,ft,It,et,Ht){Ht===!0&&(ut*=et,ft*=et,It*=et),q.set(ut,ft,It,et),it.equals(q)===!1&&(n.clearColor(ut,ft,It,et),it.copy(q))},reset:function(){N=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let N=!1,q=!1,tt=null,it=null,ut=null;return{setReversed:function(ft){if(q!==ft){const It=t.get("EXT_clip_control");ft?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),q=ft;const et=ut;ut=null,this.setClear(et)}},getReversed:function(){return q},setTest:function(ft){ft?vt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(ft){tt!==ft&&!N&&(n.depthMask(ft),tt=ft)},setFunc:function(ft){if(q&&(ft=lp[ft]),it!==ft){switch(ft){case jo:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case br:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case sl:n.depthFunc(n.GREATER);break;case rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=ft}},setLocked:function(ft){N=ft},setClear:function(ft){ut!==ft&&(ut=ft,q&&(ft=1-ft),n.clearDepth(ft))},reset:function(){N=!1,tt=null,it=null,ut=null,q=!1}}}function s(){let N=!1,q=null,tt=null,it=null,ut=null,ft=null,It=null,et=null,Ht=null;return{setTest:function(At){N||(At?vt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(At){q!==At&&!N&&(n.stencilMask(At),q=At)},setFunc:function(At,dt,$t){(tt!==At||it!==dt||ut!==$t)&&(n.stencilFunc(At,dt,$t),tt=At,it=dt,ut=$t)},setOp:function(At,dt,$t){(ft!==At||It!==dt||et!==$t)&&(n.stencilOp(At,dt,$t),ft=At,It=dt,et=$t)},setLocked:function(At){N=At},setClear:function(At){Ht!==At&&(n.clearStencil(At),Ht=At)},reset:function(){N=!1,q=null,tt=null,it=null,ut=null,ft=null,It=null,et=null,Ht=null}}}const r=new e,a=new i,l=new s;let o={};const c=new WeakMap;let h={},f={},u={},d=new WeakMap,g=[],x=null,m=!1,p=null,_=null,b=null,y=null,A=null,S=null,v=null,M=new Ft(0,0,0),R=0,T=!1,C=null,D=null,L=null,I=null,O=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,X=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec($)[1]),k=X>=1):$.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),k=X>=2);let J=null,pt={};const Mt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),K=new re().fromArray(Mt),gt=new re().fromArray(Wt);function yt(N,q,tt,it){const ut=new Uint8Array(4),ft=n.createTexture();n.bindTexture(N,ft),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<tt;It++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(q+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ft}const Pt={};Pt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),vt(n.DEPTH_TEST),a.setFunc(br),fe(!1),Ln(jc),vt(n.CULL_FACE),xe(Fs);function vt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function kt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ee(N,q){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===q&&u[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),u[n.DRAW_FRAMEBUFFER]=q,u[n.READ_FRAMEBUFFER]=q,!0):u[N]===q?!1:(n.bindFramebuffer(N,q),u[N]=q,!0)}function Lt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function ie(N,q){let tt=g,it=!1;if(N){tt=d.get(q),tt===void 0&&(tt=[],d.set(q,tt));const ut=N.textures;if(tt.length!==ut.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,It=ut.length;ft<It;ft++)tt[ft]=n.COLOR_ATTACHMENT0+ft;tt.length=ut.length,it=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,it=!0);it&&n.drawBuffers(tt)}function he(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Yt={[Cs]:n.FUNC_ADD,[Dd]:n.FUNC_SUBTRACT,[Id]:n.FUNC_REVERSE_SUBTRACT};Yt[Nd]=n.MIN,Yt[Ud]=n.MAX;const ke={[Qo]:n.ZERO,[Jo]:n.ONE,[Fd]:n.SRC_COLOR,[Oh]:n.SRC_ALPHA,[Gd]:n.SRC_ALPHA_SATURATE,[zd]:n.DST_COLOR,[Bd]:n.DST_ALPHA,[Od]:n.ONE_MINUS_SRC_COLOR,[Bh]:n.ONE_MINUS_SRC_ALPHA,[Hd]:n.ONE_MINUS_DST_COLOR,[kd]:n.ONE_MINUS_DST_ALPHA,[Vd]:n.CONSTANT_COLOR,[Wd]:n.ONE_MINUS_CONSTANT_COLOR,[$d]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(N,q,tt,it,ut,ft,It,et,Ht,At){if(N===Fs){m===!0&&(kt(n.BLEND),m=!1);return}if(m===!1&&(vt(n.BLEND),m=!0),N!==Fh){if(N!==p||At!==T){if((_!==Cs||A!==Cs)&&(n.blendEquation(n.FUNC_ADD),_=Cs,A=Cs),At)switch(N){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tu:n.blendFunc(n.ONE,n.ONE);break;case eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",N);break}else switch(N){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case eu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",N);break}b=null,y=null,S=null,v=null,M.set(0,0,0),R=0,p=N,T=At}return}ut=ut||q,ft=ft||tt,It=It||it,(q!==_||ut!==A)&&(n.blendEquationSeparate(Yt[q],Yt[ut]),_=q,A=ut),(tt!==b||it!==y||ft!==S||It!==v)&&(n.blendFuncSeparate(ke[tt],ke[it],ke[ft],ke[It]),b=tt,y=it,S=ft,v=It),(et.equals(M)===!1||Ht!==R)&&(n.blendColor(et.r,et.g,et.b,Ht),M.copy(et),R=Ht),p=N,T=!1}function yn(N,q){N.side===Re?kt(n.CULL_FACE):vt(n.CULL_FACE);let tt=N.side===Je;q&&(tt=!tt),fe(tt),N.blending===_r&&N.transparent===!1?xe(Fs):xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const it=N.stencilWrite;l.setTest(it),it&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),hn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function Ln(N){N!==Cd?(vt(n.CULL_FACE),N!==D&&(N===jc?n.cullFace(n.BACK):N===Pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),D=N}function ze(N){N!==L&&(k&&n.lineWidth(N),L=N)}function hn(N,q,tt){N?(vt(n.POLYGON_OFFSET_FILL),(I!==q||O!==tt)&&(I=q,O=tt,a.getReversed()&&(q=-q,tt=-tt),n.polygonOffset(q,tt))):kt(n.POLYGON_OFFSET_FILL)}function bn(N){N?vt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function En(N){N===void 0&&(N=n.TEXTURE0+z-1),J!==N&&(n.activeTexture(N),J=N)}function B(N,q,tt){tt===void 0&&(J===null?tt=n.TEXTURE0+z-1:tt=J);let it=pt[tt];it===void 0&&(it={type:void 0,texture:void 0},pt[tt]=it),(it.type!==N||it.texture!==q)&&(J!==tt&&(n.activeTexture(tt),J=tt),n.bindTexture(N,q||Pt[N]),it.type=N,it.texture=q)}function wn(){const N=pt[J];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function pe(){try{n.compressedTexImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function at(){try{n.texSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function Dt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function E(){try{n.texStorage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function H(){try{n.texImage2D(...arguments)}catch(N){ee("WebGLState:",N)}}function j(){try{n.texImage3D(...arguments)}catch(N){ee("WebGLState:",N)}}function Q(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function st(N,q){f[N]!==q&&(n.pixelStorei(N,q),f[N]=q)}function ot(N){K.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function Y(N){gt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),gt.copy(N))}function Z(N,q){let tt=c.get(q);tt===void 0&&(tt=new WeakMap,c.set(q,tt));let it=tt.get(N);it===void 0&&(it=n.getUniformBlockIndex(q,N.name),n.uniformBlockBinding(q,it,it),tt.set(N,it))}function rt(N,q,tt){const ut=c.get(q).get(N);o[ut]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,tt),o[ut]=tt)}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},J=null,pt={},u={},o={},d=new WeakMap,g=[],x=null,m=!1,p=null,_=null,b=null,y=null,A=null,S=null,v=null,M=new Ft(0,0,0),R=0,T=!1,C=null,D=null,L=null,I=null,O=null,K.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:vt,disable:kt,bindFramebuffer:Ee,getBoundFramebuffer:Lt,drawBuffers:ie,useProgram:he,setBlending:xe,setMaterial:yn,setFlipSided:fe,setCullFace:Ln,setLineWidth:ze,setPolygonOffset:hn,setScissorTest:bn,activeTexture:En,bindTexture:B,unbindTexture:wn,compressedTexImage2D:de,compressedTexImage3D:pe,texImage2D:H,texImage3D:j,pixelStorei:st,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:rt,texStorage2D:P,texStorage3D:E,texSubImage2D:at,texSubImage3D:Ce,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Ot,scissor:ot,viewport:Y,reset:St}}function Gv(n,t,e,i,s,r,a){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,f=new Set;let u;const d=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return m?new OffscreenCanvas(P,E):Ba("canvas")}function _(P,E,H){let j=1;const Q=Ot(P);if((Q.width>H||Q.height>H)&&(j=H/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const st=Math.floor(j*Q.width),ot=Math.floor(j*Q.height);u===void 0&&(u=p(st,ot));const Y=E?p(st,ot):u;return Y.width=st,Y.height=ot,Y.getContext("2d").drawImage(P,0,0,st,ot),Nt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+st+"x"+ot+")."),Y}else return"data"in P&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function b(P){return P.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){n.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,E,H,j,Q,st=!1){if(P!==null){if(n[P]!==void 0)return n[P];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ot;j&&(ot=t.get("EXT_texture_norm16"),ot||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===n.RED&&(H===n.FLOAT&&(Y=n.R32F),H===n.HALF_FLOAT&&(Y=n.R16F),H===n.UNSIGNED_BYTE&&(Y=n.R8),H===n.UNSIGNED_SHORT&&ot&&(Y=ot.R16_EXT),H===n.SHORT&&ot&&(Y=ot.R16_SNORM_EXT)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.R8UI),H===n.UNSIGNED_SHORT&&(Y=n.R16UI),H===n.UNSIGNED_INT&&(Y=n.R32UI),H===n.BYTE&&(Y=n.R8I),H===n.SHORT&&(Y=n.R16I),H===n.INT&&(Y=n.R32I)),E===n.RG&&(H===n.FLOAT&&(Y=n.RG32F),H===n.HALF_FLOAT&&(Y=n.RG16F),H===n.UNSIGNED_BYTE&&(Y=n.RG8),H===n.UNSIGNED_SHORT&&ot&&(Y=ot.RG16_EXT),H===n.SHORT&&ot&&(Y=ot.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RG8UI),H===n.UNSIGNED_SHORT&&(Y=n.RG16UI),H===n.UNSIGNED_INT&&(Y=n.RG32UI),H===n.BYTE&&(Y=n.RG8I),H===n.SHORT&&(Y=n.RG16I),H===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),H===n.UNSIGNED_INT&&(Y=n.RGB32UI),H===n.BYTE&&(Y=n.RGB8I),H===n.SHORT&&(Y=n.RGB16I),H===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),H===n.UNSIGNED_INT&&(Y=n.RGBA32UI),H===n.BYTE&&(Y=n.RGBA8I),H===n.SHORT&&(Y=n.RGBA16I),H===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_SHORT&&ot&&(Y=ot.RGB16_EXT),H===n.SHORT&&ot&&(Y=ot.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){const Z=st?Oa:Qt.getTransfer(Q);H===n.FLOAT&&(Y=n.RGBA32F),H===n.HALF_FLOAT&&(Y=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Y=Z===se?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ot&&(Y=ot.RGBA16_EXT),H===n.SHORT&&ot&&(Y=ot.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(P,E){let H;return P?E===null||E===ni||E===Vs?H=n.DEPTH24_STENCIL8:E===Pn?H=n.DEPTH32F_STENCIL8:E===wr&&(H=n.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ni||E===Vs?H=n.DEPTH_COMPONENT24:E===Pn?H=n.DEPTH_COMPONENT32F:E===wr&&(H=n.DEPTH_COMPONENT16),H}function M(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Me&&P.minFilter!==Ve?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){const E=new WeakRef(P);i.get(P).__ref=E,g.add(E),x.register(P,E,E)}function T(P){const E=i.get(P).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function C(P){L(P.target)}function D(P){I(P.target)}function L(P){P.removeEventListener("dispose",C),T(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function I(P){P.removeEventListener("dispose",D),T(P),X(P)}function O(){for(const P of g){const E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):L(E))}g.clear(),f.clear()}function z(P){const E=i.get(P);if(E.__webglInit===void 0)return;const H=P.source,j=d.get(H);if(j){const Q=j[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(P),Object.keys(j).length===0&&d.delete(H)}i.remove(P)}function k(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const H=P.source,j=d.get(H);delete j[E.__cacheKey],a.memory.textures--}function X(P){const E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=P.depthTexture;if(H&&H.renderTarget===P&&L(H),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let st=0;st<E.__webglFramebuffer[Q].length;st++)n.deleteFramebuffer(E.__webglFramebuffer[Q][st]);else n.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const j=P.textures;for(let Q=0,st=j.length;Q<st;Q++){const ot=i.get(j[Q]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(j[Q])}i.remove(P)}let $=0;function J(){$=0}function pt(){return $}function Mt(P){$=P}function Wt(){const P=$;return P>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,P}function K(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function gt(P,E){const H=i.get(P);if(P.isVideoTexture&&Ce(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){const j=P.image;if(j===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(H,P,E);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function yt(P,E){const H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){xe(H,P,E);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Pt(P,E){const H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){xe(H,P,E);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function vt(P,E){const H=i.get(P);if(P.version>0&&H.__version!==P.version){yn(H,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}const kt={[Er]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},Ee={[Me]:n.NEAREST,[uo]:n.NEAREST_MIPMAP_NEAREST,[iu]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[Zd]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},Lt={[jd]:n.NEVER,[tf]:n.ALWAYS,[tp]:n.LESS,[Jh]:n.LEQUAL,[ep]:n.EQUAL,[jh]:n.GEQUAL,[np]:n.GREATER,[ip]:n.NOTEQUAL};function ie(P,E){let H=E.magFilter,j=E.minFilter;if(E.type===Pn&&E.format!==_i&&E.format!==ui&&t.has("OES_texture_float_linear")===!1&&((H!==Me||j!==Me&&j!==uo)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Me,j=j!==Me&&j!==Ve&&E.mipmaps.length>0?uo:Me),n.texParameteri(P,n.TEXTURE_WRAP_S,kt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,kt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,kt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ee[H]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ee[j]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Me||E.minFilter!==iu&&E.minFilter!==Bi||E.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function he(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),R(E));const j=E.source;let Q=d.get(j);Q===void 0&&(Q={},d.set(j,Q));const st=K(E);if(st!==P.__cacheKey){Q[st]===void 0&&(Q[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[st].usedTimes++;const ot=Q[P.__cacheKey];ot!==void 0&&(Q[P.__cacheKey].usedTimes--,ot.usedTimes===0&&k(E)),P.__cacheKey=st,P.__webglTexture=Q[st].texture}return H}function Yt(P,E,H){return Math.floor(Math.floor(P/H)/E)}function ke(P,E,H,j){const st=P.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,j,E.data);else{st.sort((St,N)=>St.start-N.start);let ot=0;for(let St=1;St<st.length;St++){const N=st[ot],q=st[St],tt=N.start+N.count,it=Yt(q.start,E.width,4),ut=Yt(N.start,E.width,4);q.start<=tt+1&&it===ut&&Yt(q.start+q.count-1,E.width,4)===it?N.count=Math.max(N.count,q.start+q.count-N.start):(++ot,st[ot]=q)}st.length=ot+1;const Y=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let St=0,N=st.length;St<N;St++){const q=st[St],tt=Math.floor(q.start/4),it=Math.ceil(q.count/4),ut=tt%E.width,ft=Math.floor(tt/E.width),It=it,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,ut,ft,It,et,H,j,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Y),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt)}}function xe(P,E,H){let j=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=n.TEXTURE_3D);const Q=he(P,E),st=E.source;e.bindTexture(j,P.__webglTexture,n.TEXTURE0+H);const ot=i.get(st);if(st.version!==ot.__version||Q===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const et=Qt.getPrimaries(Qt.workingColorSpace),Ht=E.colorSpace===hi?null:Qt.getPrimaries(E.colorSpace),At=E.colorSpace===hi||et===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=_(E.image,!1,s.maxTextureSize);Z=Dt(E,Z);const rt=r.convert(E.format,E.colorSpace),St=r.convert(E.type);let N=S(E.internalFormat,rt,St,E.normalized,E.colorSpace,E.isVideoTexture);ie(j,E);let q;const tt=E.mipmaps,it=E.isVideoTexture!==!0,ut=ot.__version===void 0||Q===!0,ft=st.dataReady,It=M(E,Z);if(E.isDepthTexture)N=v(E.format===ui,E.type),ut&&(it?e.texStorage2D(n.TEXTURE_2D,1,N,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,N,Z.width,Z.height,0,rt,St,null));else if(E.isDataTexture)if(tt.length>0){it&&ut&&e.texStorage2D(n.TEXTURE_2D,It,N,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],it?ft&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,q.width,q.height,rt,St,q.data):e.texImage2D(n.TEXTURE_2D,et,N,q.width,q.height,0,rt,St,q.data);E.generateMipmaps=!1}else it?(ut&&e.texStorage2D(n.TEXTURE_2D,It,N,Z.width,Z.height),ft&&ke(E,Z,rt,St)):e.texImage2D(n.TEXTURE_2D,0,N,Z.width,Z.height,0,rt,St,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,N,tt[0].width,tt[0].height,Z.depth);for(let et=0,Ht=tt.length;et<Ht;et++)if(q=tt[et],E.format!==Gn)if(rt!==null)if(it){if(ft)if(E.layerUpdates.size>0){const At=Hu(q.width,q.height,E.format,E.type);for(const dt of E.layerUpdates){const $t=q.data.subarray(dt*At/q.data.BYTES_PER_ELEMENT,(dt+1)*At/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,dt,q.width,q.height,1,rt,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,Z.depth,rt,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,N,q.width,q.height,Z.depth,0,q.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,Z.depth,rt,St,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,N,q.width,q.height,Z.depth,0,rt,St,q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{it&&ut&&e.texStorage2D(n.TEXTURE_2D,It,N,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],E.format!==Gn?rt!==null?it?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(n.TEXTURE_2D,et,N,q.width,q.height,0,q.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ft&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,q.width,q.height,rt,St,q.data):e.texImage2D(n.TEXTURE_2D,et,N,q.width,q.height,0,rt,St,q.data)}else if(E.isDataArrayTexture)if(it){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,N,Z.width,Z.height,Z.depth),ft)if(E.layerUpdates.size>0){const et=Hu(Z.width,Z.height,E.format,E.type);for(const Ht of E.layerUpdates){const At=Z.data.subarray(Ht*et/Z.data.BYTES_PER_ELEMENT,(Ht+1)*et/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,Z.width,Z.height,1,rt,St,At)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,rt,St,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Z.width,Z.height,Z.depth,0,rt,St,Z.data);else if(E.isData3DTexture)it?(ut&&e.texStorage3D(n.TEXTURE_3D,It,N,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,rt,St,Z.data)):e.texImage3D(n.TEXTURE_3D,0,N,Z.width,Z.height,Z.depth,0,rt,St,Z.data);else if(E.isFramebufferTexture){if(ut)if(it)e.texStorage2D(n.TEXTURE_2D,It,N,Z.width,Z.height);else{let et=Z.width,Ht=Z.height;for(let At=0;At<It;At++)e.texImage2D(n.TEXTURE_2D,At,N,et,Ht,0,rt,St,null),et>>=1,Ht>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const et=n.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==et){et.appendChild(Z),f.add(E),et.onpaint=$t=>{const we=$t.changedElements;for(const Dn of f)we.includes(Dn.image)&&(Dn.needsUpdate=!0)},et.requestPaint();return}let Ht;try{Ht=et.getElementImageDefaultSize(Z)}catch($t){if($t.name!=="InvalidStateError")throw $t;et.requestPaint();return}const At=Math.ceil(Ht.width),dt=Math.ceil(Ht.height);if(At===0||dt===0)return;(ut||P.__width!==At||P.__height!==dt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,At,dt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=At,P.__height=dt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:At,height:dt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ut){const et=Ot(tt[0]);e.texStorage2D(n.TEXTURE_2D,It,N,et.width,et.height)}for(let et=0,Ht=tt.length;et<Ht;et++)q=tt[et],it?ft&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,rt,St,q):e.texImage2D(n.TEXTURE_2D,et,N,rt,St,q);E.generateMipmaps=!1}else if(it){if(ut){const et=Ot(Z);e.texStorage2D(n.TEXTURE_2D,It,N,et.width,et.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt,St,Z)}else e.texImage2D(n.TEXTURE_2D,0,N,rt,St,Z);b(E)&&E.mipmapsAutoUpdate===!0&&y(j),ot.__version=st.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function yn(P,E,H){if(E.image.length!==6)return;const j=he(P,E),Q=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+H);const st=i.get(Q);if(Q.version!==st.__version||j===!0){e.activeTexture(n.TEXTURE0+H);const ot=Qt.getPrimaries(Qt.workingColorSpace),Y=E.colorSpace===hi?null:Qt.getPrimaries(E.colorSpace),Z=E.colorSpace===hi||ot===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const rt=E.isCompressedTexture||E.image[0].isCompressedTexture,St=E.image[0]&&E.image[0].isDataTexture,N=[];for(let dt=0;dt<6;dt++)!rt&&!St?N[dt]=_(E.image[dt],!0,s.maxCubemapSize):N[dt]=St?E.image[dt].image:E.image[dt],N[dt]=Dt(E,N[dt]);const q=N[0],tt=r.convert(E.format,E.colorSpace),it=r.convert(E.type);let ut=S(E.internalFormat,tt,it,E.normalized,E.colorSpace);const ft=E.isVideoTexture!==!0,It=st.__version===void 0||j===!0,et=Q.dataReady;let Ht=M(E,q);ie(n.TEXTURE_CUBE_MAP,E);let At;if(E.isDepthTexture){if(ut=v(E.format===ui,E.type),It)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let dt=0;dt<6;dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,q.width,q.height,0,tt,it,null)}else if(rt){ft&&It&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,ut,q.width,q.height);for(let dt=0;dt<6;dt++){At=N[dt].mipmaps;for(let $t=0;$t<At.length;$t++){const we=At[$t];E.format!==Gn?tt!==null?ft?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,0,0,we.width,we.height,tt,we.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,ut,we.width,we.height,0,we.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,0,0,we.width,we.height,tt,it,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,ut,we.width,we.height,0,tt,it,we.data)}}}else{if(At=E.mipmaps,ft&&It){At.length>0&&Ht++;const dt=Ot(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,ut,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(St){ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,N[dt].width,N[dt].height,tt,it,N[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,N[dt].width,N[dt].height,0,tt,it,N[dt].data);for(let $t=0;$t<At.length;$t++){const Dn=At[$t].image[dt].image;ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,0,0,Dn.width,Dn.height,tt,it,Dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,ut,Dn.width,Dn.height,0,tt,it,Dn.data)}}else{ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,tt,it,N[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ut,tt,it,N[dt]);for(let $t=0;$t<At.length;$t++){const we=At[$t];ft?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,0,0,tt,it,we.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,ut,tt,it,we.image[dt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),st.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function fe(P,E,H,j,Q,st){const ot=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),Z=S(H.internalFormat,ot,Y,H.normalized,H.colorSpace),rt=i.get(E),St=i.get(H);if(St.__renderTarget=E,!rt.__hasExternalTextures){const N=Math.max(1,E.width>>st),q=Math.max(1,E.height>>st);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,st,Z,N,q,E.depth,0,ot,Y,null):e.texImage2D(Q,st,Z,N,q,0,ot,Y,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),at(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,Q,St.__webglTexture,0,pe(E)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,Q,St.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ln(P,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const j=E.depthTexture,Q=j&&j.isDepthTexture?j.type:null,st=v(E.stencilBuffer,Q),ot=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(E),st,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(E),st,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,st,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,P)}else{const j=E.textures;for(let Q=0;Q<j.length;Q++){const st=j[Q],ot=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),Z=S(st.internalFormat,ot,Y,st.normalized,st.colorSpace);at(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(E),Z,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(E),Z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Z,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(P,E,H){const j=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(E.depthTexture);Q.__renderTarget=E;const st=j?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||st.width!==E.width||st.height!==E.height)&&(st.width=E.width,st.height=E.height,E.depthTexture.needsUpdate=!0),j?vt(E.depthTexture,0):gt(E.depthTexture,0);const ot=Q.__webglTexture,Y=pe(E),Z=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,rt=E.depthTexture.format===ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===_i)at(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,Z,ot,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,rt,Z,ot,0);else if(E.depthTexture.format===ui)at(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,Z,ot,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,rt,Z,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(P){const E=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=j}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let j=0;j<6;j++)ze(E.__webglFramebuffer[j],P,j);else P.texture.mipmaps.length>0?ze(E.__webglFramebuffer[0],P,0):ze(E.__webglFramebuffer,P,0);else if(H){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=n.createRenderbuffer(),Ln(E.__webglDepthbuffer[j],P,!1);else{const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,st)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ln(E.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(P,E,H){const j=i.get(P);E!==void 0&&fe(j.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&hn(P)}function En(P){const E=P.texture,H=i.get(P),j=i.get(E);P.addEventListener("dispose",D),R(P);const Q=P.textures,st=P.isWebGLCubeRenderTarget===!0,ot=Q.length>1;if(ot||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=E.version,a.memory.textures++),st){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Z=0;Z<E.mipmaps.length;Z++)H.__webglFramebuffer[Y][Z]=n.createFramebuffer()}else H.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)H.__webglFramebuffer[Y]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ot)for(let Y=0,Z=Q.length;Y<Z;Y++){const rt=i.get(Q[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&at(P)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){const Z=Q[Y];H.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);const rt=r.convert(Z.format,Z.colorSpace),St=r.convert(Z.type),N=S(Z.internalFormat,rt,St,Z.normalized,Z.colorSpace,P.isXRRenderTarget===!0),q=pe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ln(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ie(n.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)fe(H.__webglFramebuffer[Y][Z],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else fe(H.__webglFramebuffer[Y],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let Y=0,Z=Q.length;Y<Z;Y++){const rt=Q[Y],St=i.get(rt);let N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,St.__webglTexture),ie(N,rt),fe(H.__webglFramebuffer,P,rt,n.COLOR_ATTACHMENT0+Y,N,0),b(rt)&&y(N)}e.unbindTexture()}else{let Y=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,j.__webglTexture),ie(Y,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)fe(H.__webglFramebuffer[Z],P,E,n.COLOR_ATTACHMENT0,Y,Z);else fe(H.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,Y,0);b(E)?y(Y):E.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&hn(P)}function B(P){const E=P.textures;for(let H=0,j=E.length;H<j;H++){const Q=E[H];if(b(Q)&&Q.mipmapsAutoUpdate===!0){const st=A(P),ot=i.get(Q).__webglTexture;e.bindTexture(st,ot),y(st),e.unbindTexture()}}}const wn=[];function de(P){if(P.samples>0){if(at(P)===!1){const E=P.textures,H=P.width,j=P.height;let Q=n.COLOR_BUFFER_BIT;const st=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=i.get(P),Y=E.length>1;if(Y)for(let rt=0;rt<E.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<E.length;rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);const St=i.get(E[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,Q,n.NEAREST),o===!0&&(wn.length=0,wn.push(n.COLOR_ATTACHMENT0+rt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&wn.push(st),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<E.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);const St=i.get(E[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,St,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function pe(P){return Math.min(s.maxSamples,P.samples)}function at(P){const E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Dt(P,E){const H=P.colorSpace,j=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Fa&&H!==hi&&(Qt.getTransfer(H)===se?(j!==Gn||Q!==xn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",H)),E}function Ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=J,this.getTextureUnits=pt,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=yt,this.setTexture3D=Pt,this.setTextureCube=vt,this.rebindTextures=bn,this.setupRenderTarget=En,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=at,this.dispose=O}function Vv(n,t){function e(i,s=hi){let r;const a=Qt.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return n.BYTE;if(i===qh)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===cc)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===$n)return n.HALF_FLOAT;if(i===Kh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===Gn)return n.RGBA;if(i===_i)return n.DEPTH_COMPONENT;if(i===ui)return n.DEPTH_STENCIL;if(i===fc)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===us)return n.RG;if(i===pc)return n.RG_INTEGER;if(i===mc)return n.RGBA_INTEGER;if(i===wa||i===Aa||i===Ta||i===Ra)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===ll||i===cl||i===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===fl||i===dl||i===pl||i===ml||i===Ia||i===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===fl)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pl)return r.COMPRESSED_R11_EAC;if(i===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ia)return r.COMPRESSED_RG11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vl||i===xl||i===_l||i===Ml||i===Sl||i===yl||i===bl||i===El||i===wl||i===Al||i===Tl||i===Rl||i===Cl||i===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pl)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Dl||i===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===Ul||i===Na||i===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`;class Xv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ff(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new $e({vertexShader:Wv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new $s(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qv extends ps{constructor(t,e){super();const i=this;let s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Xv,p={},_=e.getContextAttributes();let b=null,y=null;const A=[],S=[],v=new Bt;let M=null,R=null;const T=new vn;T.viewport=new re;const C=new vn;C.viewport=new re;const D=[T,C],L=new Qp;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=A[K];return gt===void 0&&(gt=new yo,A[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=A[K];return gt===void 0&&(gt=new yo,A[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=A[K];return gt===void 0&&(gt=new yo,A[K]=gt),gt.getHandSpace()};function z(K){const gt=S.indexOf(K.inputSource);if(gt===-1)return;const yt=A[gt];yt!==void 0&&(yt.update(K.inputSource,K.frame,c||a),yt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let K=0;K<A.length;K++){const gt=S[K];gt!==null&&(S[K]=null,A[K].disconnect(gt))}I=null,O=null,m.reset();for(const K in p)delete p[K];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,y=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),R!==null){const K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,i.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Pt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?ui:_i,Pt=_.stencil?Vs:ni);const kt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Wn(u.textureWidth,u.textureHeight,{format:Gn,type:xn,depthTexture:new Ws(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Wn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Wt.setContext(s),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(K){for(let gt=0;gt<K.removed.length;gt++){const yt=K.removed[gt],Pt=S.indexOf(yt);Pt>=0&&(S[Pt]=null,A[Pt].disconnect(yt))}for(let gt=0;gt<K.added.length;gt++){const yt=K.added[gt];let Pt=S.indexOf(yt);if(Pt===-1){for(let kt=0;kt<A.length;kt++)if(kt>=S.length){S.push(yt),Pt=kt;break}else if(S[kt]===null){S[kt]=yt,Pt=kt;break}if(Pt===-1)break}const vt=A[Pt];vt&&vt.connect(yt)}}function $(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let gt=K.near,yt=K.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),L.near=C.near=T.near=gt,L.far=C.far=T.far=yt,(I!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,O=L.far),L.layers.mask=K.layers.mask|6,T.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;const Pt=K.parent,vt=L.cameras;$(L,Pt);for(let kt=0;kt<vt.length;kt++)$(vt[kt],Pt);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),J(K,L,Pt)};function J(K,gt,yt){yt===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(yt.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ol*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(K){o=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return p[K]};let pt=null;function Mt(K,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Pt=!1;yt.length!==L.cameras.length&&(L.cameras.length=0,Pt=!0);for(let Lt=0;Lt<yt.length;Lt++){const ie=yt[Lt];let he=null;if(d!==null)he=d.getViewport(ie);else{const ke=f.getViewSubImage(u,ie);he=ke.viewport,Lt===0&&(t.setRenderTargetTextures(y,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(y))}let Yt=D[Lt];Yt===void 0&&(Yt=new vn,Yt.layers.enable(Lt),Yt.viewport=new re,D[Lt]=Yt),Yt.matrix.fromArray(ie.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ie.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(he.x,he.y,he.width,he.height),Lt===0&&(L.matrix.copy(Yt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pt===!0&&L.cameras.push(Yt)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const Lt=f.getDepthInformation(yt[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Lt=0;Lt<yt.length;Lt++){const ie=yt[Lt].camera;if(ie){let he=p[ie];he||(he=new ff,p[ie]=he);const Yt=f.getCameraImage(ie);he.sourceTexture=Yt}}}}for(let yt=0;yt<A.length;yt++){const Pt=S[yt],vt=A[yt];Pt!==null&&vt!==void 0&&vt.update(Pt,gt,c||a)}pt&&pt(K,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}const Wt=new xf;Wt.setAnimationLoop(Mt),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}}const Yv=new ne,Cf=new zt;Cf.set(-1,0,0,0,1,0,0,0,1);function Zv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,df(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?o(m,p,_,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,_,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kv(n,t,e,i){let s={},r={};function a(_,b){const y=b.program;i.uniformBlockBinding(_,y,s[_.id])}function l(_,b){let y=s[_.id];y===void 0&&(g(_),y=o(_),s[_.id]=y,_.addEventListener("dispose",m));const A=b.program;i.updateUBOMapping(_,A);const S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function o(_){const b=n.createBuffer(),y=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){const b=s[_.id],y=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,v=y.length;S<v;S++){const M=y[S];if(Array.isArray(M))for(let R=0,T=M.length;R<T;R++)h(M[R],S,R,A);else h(M,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,y,A){if(u(_,b,y,A)===!0){const S=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){const T=v[R],C=x(T,!0);f(T,_.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function f(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function u(_,b,y,A){const S=_.value,v=b+"_"+y;if(Array.isArray(S)){A[v]===void 0&&(A[v]=[]);const M=A[v];let R=!1;for(let T=0;T<S.length;T++)d(S[T],M,T)===!0&&(R=!0);return R}return d(S,A,v)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{const A=b[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){const b=_.uniforms;let y=0;const A=16;for(let v=0,M=b.length;v<M;v++){const R=Array.isArray(b[v])?b[v]:[b[v]];for(let T=0,C=R.length;T<C;T++){const D=R[T],L=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(b[v])||Array.isArray(D.value);let O=y;for(let k=0,X=L.length;k<X;k++){const $=L[k],J=x($,I),pt=y%A,Mt=pt%J.boundary,Wt=pt+Mt;y+=Mt,Wt!==0&&A-Wt<J.storage&&(y+=A-Wt),k===0&&(O=y),y+=J.storage}const z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((y-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}const S=y%A;return S>0&&(y+=A-S),_.__size=y,_.__cache={},this}function x(_,b){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){const b=_.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:p}}const Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zn=null;function Jv(){return Zn===null&&(Zn=new Zs(Qv,16,16,us,$n),Zn.name="DFG_LUT",Zn.minFilter=Ve,Zn.magFilter=Ve,Zn.wrapS=mi,Zn.wrapT=mi,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}class jv{constructor(t={}){const{canvas:e=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=xn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=d,m=new Set([mc,pc,dc]),p=new Set([xn,ni,wr,Vs,uc,hc]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,S=null;const v=[],M=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,D=null,L=null,I=null,O=null;this._outputColorSpace=mn;let z=0,k=0,X=null,$=-1,J=null;const pt=new re,Mt=new re;let Wt=null;const K=new Ft(0);let gt=0,yt=e.width,Pt=e.height,vt=1,kt=null,Ee=null;const Lt=new re(0,0,yt,Pt),ie=new re(0,0,yt,Pt);let he=!1;const Yt=new Tr,ke=new _c;let xe=!1,yn=!1;const fe=new ne,Ln=new F,ze=new re,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bn=!1;function En(){return X===null?vt:1}let B=i;function wn(w,U){return e.getContext(w,U)}let de,pe,at,Ce,Dt,Ot,P,E,H,j,Q,st,ot,Y,Z,rt,St,N,q,tt,it,ut,ft;try{const w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ac}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){const U="webgl2";if(B=wn(U,w),B===null)throw wn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(w){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),ee("WebGLRenderer: "+w.message),w}function It(){de=new n1(B),de.init(),it=new Vv(B,de),pe=new $g(B,de,t,it),at=new Hv(B,de),pe.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),L=B.createFramebuffer(),I=B.createFramebuffer(),O=B.createFramebuffer(),Ce=new r1(B),Dt=new Tv,Ot=new Gv(B,de,at,Dt,pe,it,Ce),P=new e1(T),E=new im(B),ut=new Vg(B,E),H=new i1(B,E,Ce,ut),j=new o1(B,H,E,ut,Ce),N=new a1(B,pe,Ot),Z=new Xg(Dt),Q=new Av(T,P,de,pe,ut,Z),st=new Zv(T,Dt),ot=new Cv,Y=new Uv(de),St=new Gg(T,P,at,j,g,o),rt=new zv(T,j,pe),ft=new Kv(B,Ce,pe,at),q=new Wg(B,de,Ce),tt=new s1(B,de,Ce),Ce.programs=Q.programs,T.capabilities=pe,T.extensions=de,T.properties=Dt,T.renderLists=ot,T.shadowMap=rt,T.state=at,T.info=Ce}x!==xn&&(R=new c1(x,e.width,e.height,l,s,r));const et=new qv(T,B);this.xr=et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=de.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=de.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(w){w===void 0||w===vt||(vt=w,this.setSize(yt,Pt,!1))},this.getSize=function(w){return w.set(yt,Pt)},this.setSize=function(w,U,W=!0){if(et.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=w,Pt=U,e.width=Math.floor(w*vt),e.height=Math.floor(U*vt),W===!0&&(e.style.width=w+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(yt*vt,Pt*vt).floor()},this.setDrawingBufferSize=function(w,U,W){yt=w,Pt=U,vt=W,e.width=Math.floor(w*W),e.height=Math.floor(U*W),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(x===xn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(pt)},this.getViewport=function(w){return w.copy(Lt)},this.setViewport=function(w,U,W,G){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,U,W,G),at.viewport(pt.copy(Lt).multiplyScalar(En()).round())},this.getScissor=function(w){return w.copy(ie)},this.setScissor=function(w,U,W,G){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,U,W,G),at.scissor(Mt.copy(ie).multiplyScalar(En()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){at.setScissorTest(he=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){Ee=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,W=!0){let G=0;if(w){let V=!1;if(X!==null){const lt=X.texture.format;V=m.has(lt)}if(V){const lt=X.texture.type,bt=p.has(lt),ct=St.getClearColor(),xt=St.getClearAlpha(),Rt=ct.r,Ut=ct.g,Zt=ct.b;bt?(_[0]=Rt,_[1]=Ut,_[2]=Zt,_[3]=xt,B.clearBufferuiv(B.COLOR,0,_)):(b[0]=Rt,b[1]=Ut,b[2]=Zt,b[3]=xt,B.clearBufferiv(B.COLOR,0,b))}else G|=B.COLOR_BUFFER_BIT}U&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),R!==null&&R.dispose(),St.dispose(),ot.dispose(),Y.dispose(),Ot.dispose(),Dt.dispose(),P.dispose(),j.dispose(),H.dispose(),ut.dispose(),ft.dispose(),Q.dispose(),et.dispose(),et.removeEventListener("sessionstart",Vc),et.removeEventListener("sessionend",Wc),Vi.stop()};function Ht(w){w.preventDefault(),au("WebGLRenderer: Context Lost."),C=!0}function At(){au("WebGLRenderer: Context Restored."),C=!1;const w=Ce.autoReset,U=rt.enabled,W=rt.autoUpdate,G=rt.needsUpdate,V=rt.type;It(),Ce.autoReset=w,rt.enabled=U,rt.autoUpdate=W,rt.needsUpdate=G,rt.type=V}function dt(w){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){const U=w.target;U.removeEventListener("dispose",$t),we(U)}function we(w){Dn(w),Dt.remove(w)}function Dn(w){const U=Dt.get(w).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,W,G,V,lt){U===null&&(U=hn);const bt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ct=Ad(w,U,W,G,V);at.setMaterial(G,bt);let xt=W.index,Rt=1;if(G.wireframe===!0){if(xt=H.getWireframeAttribute(W),xt===void 0)return;Rt=2}const Ut=W.drawRange,Zt=W.attributes.position;let wt=Ut.start*Rt,qt=(Ut.start+Ut.count)*Rt;lt!==null&&(wt=Math.max(wt,lt.start*Rt),qt=Math.min(qt,(lt.start+lt.count)*Rt)),xt!==null?(wt=Math.max(wt,0),qt=Math.min(qt,xt.count)):Zt!=null&&(wt=Math.max(wt,0),qt=Math.min(qt,Zt.count));const _e=qt-wt;if(_e<0||_e===1/0)return;ut.setup(V,G,ct,W,xt);let le,oe=q;if(xt!==null&&(le=E.get(xt),oe=tt,oe.setIndex(le)),V.isMesh)G.wireframe===!0?(at.setLineWidth(G.wireframeLinewidth*En()),oe.setMode(B.LINES)):oe.setMode(B.TRIANGLES);else if(V.isLine){let qe=G.linewidth;qe===void 0&&(qe=1),at.setLineWidth(qe*En()),V.isLineSegments?oe.setMode(B.LINES):V.isLineLoop?oe.setMode(B.LINE_LOOP):oe.setMode(B.LINE_STRIP)}else V.isPoints?oe.setMode(B.POINTS):V.isSprite&&oe.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(de.get("WEBGL_multi_draw"))oe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qe=V._multiDrawStarts,Et=V._multiDrawCounts,je=V._multiDrawCount,te=xt?E.get(xt).bytesPerElement:1,Wi=Dt.get(G).currentProgram.getUniforms();for(let Ye=0;Ye<je;Ye++)Wi.setValue(B,"_gl_DrawID",Ye),oe.render(qe[Ye]/te,Et[Ye])}else if(V.isInstancedMesh)oe.renderInstances(wt,_e,V.count);else if(W.isInstancedBufferGeometry){const qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,qe);oe.renderInstances(wt,_e,Et)}else oe.render(wt,_e)};function Gc(w,U,W,G){D!==null&&w.isNodeMaterial&&D.setObject(G,w),xe===!0&&Z.setState(w,W,!1),w.transparent===!0&&w.side===Re&&w.forceSinglePass===!1?(w.side=Je,w.needsUpdate=!0,Js(w,U,G),w.side=ls,w.needsUpdate=!0,Js(w,U,G),w.side=Re):Js(w,U,G)}this.compile=function(w,U,W=null){W===null&&(W=w),D!==null&&D.renderStart(w,U,W),S=Y.get(W),S.init(U),M.push(S),W.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),w!==W&&w.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),yn=this.localClippingEnabled,xe=Z.init(this.clippingPlanes,yn),xe===!0&&Z.setGlobalState(this.clippingPlanes,U),D!==null&&rt.render(S.state.shadowsArray,W,U);const G=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const lt=V.material;if(lt)if(Array.isArray(lt))for(let bt=0;bt<lt.length;bt++){const ct=lt[bt];Gc(ct,W,U,V),G.add(ct)}else Gc(lt,W,U,V),G.add(lt)}),S=M.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(w,U,W=null){const G=this.compile(w,U,W);return new Promise(V=>{function lt(){if(G.forEach(function(bt){const xt=Dt.get(bt).currentProgram;(xt===void 0||xt.isReady())&&G.delete(bt)}),G.size===0){V(w);return}setTimeout(lt,10)}de.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let lo=null;function Ed(w){lo&&lo(w)}function Vc(){Vi.stop()}function Wc(){Vi.start()}const Vi=new xf;Vi.setAnimationLoop(Ed),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(w){lo=w,et.setAnimationLoop(w),w===null?Vi.stop():Vi.start()},et.addEventListener("sessionstart",Vc),et.addEventListener("sessionend",Wc),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(w,U);const W=et.enabled===!0&&et.isPresenting===!0,G=R!==null&&(X===null||W)&&R.begin(T,X);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(U),U=et.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,U,X),S=Y.get(w,M.length),S.init(U),S.state.textureUnits=Ot.getTextureUnits(),M.push(S),fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ke.setFromArrayCamera(U):Yt.setFromProjectionMatrix(fe,Vn,U.reversedDepth),yn=this.localClippingEnabled,xe=Z.init(this.clippingPlanes,yn),A=ot.get(w,v.length),A.init(),v.push(A),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){const bt=T.xr.getDepthSensingMesh();bt!==null&&co(bt,U,-1/0,T.sortObjects)}co(w,U,0,T.sortObjects),A.finish(),D!==null&&D.updateLights(S.state.lightsArray),T.sortObjects===!0&&A.sort(kt,Ee),bn=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,bn&&St.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Z.beginShadows();const V=S.state.shadowsArray;if(rt.render(V,w,U),xe===!0&&Z.endShadows(),(G&&R.hasRenderPass())===!1){const bt=A.opaque,ct=A.transmissive;if(S.setupLights(),U.isArrayCamera){const xt=U.cameras;if(ct.length>0)for(let Rt=0,Ut=xt.length;Rt<Ut;Rt++){const Zt=xt[Rt];Xc(bt,ct,w,Zt)}bn&&St.render(w);for(let Rt=0,Ut=xt.length;Rt<Ut;Rt++){const Zt=xt[Rt];$c(A,w,Zt,Zt.viewport)}}else ct.length>0&&Xc(bt,ct,w,U),bn&&St.render(w),$c(A,w,U)}X!==null&&k===0&&(Ot.updateMultisampleRenderTarget(X),Ot.updateRenderTargetMipmap(X)),G&&R.end(T),w.isScene===!0&&w.onAfterRender(T,w,U),ut.resetDefaultState(),$=-1,J=null,M.pop(),M.length>0?(S=M[M.length-1],Ot.setTextureUnits(S.state.textureUnits),xe===!0&&Z.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,D!==null&&D.renderEnd()};function co(w,U,W,G){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){const bt=U.isArrayCamera?ke:Yt;if(!w.frustumCulled||w.intersectsFrustum(bt)){G&&ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(fe);const ct=j.update(w),xt=w.material;xt.visible&&A.push(w,ct,xt,W,ze.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const bt=U.isArrayCamera?ke:Yt;if(!w.frustumCulled||w.intersectsFrustum(bt)){const ct=j.update(w),xt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ze.copy(w.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),ze.copy(ct.boundingSphere.center)),ze.applyMatrix4(w.matrixWorld).applyMatrix4(fe)),Array.isArray(xt)){const Rt=ct.groups;for(let Ut=0,Zt=Rt.length;Ut<Zt;Ut++){const wt=Rt[Ut],qt=xt[wt.materialIndex];qt&&qt.visible&&A.push(w,ct,qt,W,ze.z,wt,U)}}else xt.visible&&A.push(w,ct,xt,W,ze.z,null,U)}}}const lt=w.children;for(let bt=0,ct=lt.length;bt<ct;bt++)co(lt[bt],U,W,G)}function $c(w,U,W,G){const{opaque:V,transmissive:lt,transparent:bt}=w;S.setupLightsView(W),xe===!0&&Z.setGlobalState(T.clippingPlanes,W),G&&at.viewport(pt.copy(G)),V.length>0&&kr(V,U,W),lt.length>0&&kr(lt,U,W),bt.length>0&&kr(bt,U,W),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Xc(w,U,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){const wt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Wn(1,1,{generateMipmaps:!0,type:wt?$n:xn,minFilter:Bi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}const lt=S.state.transmissionRenderTarget[G.id],bt=G.viewport||pt;lt.setSize(bt.z*T.transmissionResolutionScale,bt.w*T.transmissionResolutionScale);const ct=T.getRenderTarget(),xt=T.getActiveCubeFace(),Rt=T.getActiveMipmapLevel();T.setRenderTarget(lt),T.getClearColor(K),gt=T.getClearAlpha(),gt<1&&T.setClearColor(16777215,.5),T.clear(),bn&&St.render(W);const Ut=T.toneMapping;T.toneMapping=ei;const Zt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),xe===!0&&Z.setGlobalState(T.clippingPlanes,G),kr(w,W,G),Ot.updateMultisampleRenderTarget(lt),Ot.updateRenderTargetMipmap(lt),de.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let qt=0,_e=U.length;qt<_e;qt++){const le=U[qt],{object:oe,geometry:qe,material:Et,group:je}=le;if(Et.side===Re&&oe.layers.test(G.layers)){const te=Et.side;Et.side=Je,Et.needsUpdate=!0,qc(oe,W,G,qe,Et,je),Et.side=te,Et.needsUpdate=!0,wt=!0}}wt===!0&&(Ot.updateMultisampleRenderTarget(lt),Ot.updateRenderTargetMipmap(lt))}T.setRenderTarget(ct,xt,Rt),T.setClearColor(K,gt),Zt!==void 0&&(G.viewport=Zt),T.toneMapping=Ut}function kr(w,U,W){const G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,lt=w.length;V<lt;V++){const bt=w[V],{object:ct,geometry:xt,group:Rt}=bt;let Ut=bt.material;Ut.allowOverride===!0&&G!==null&&(Ut=G),ct.layers.test(W.layers)&&qc(ct,U,W,xt,Ut,Rt)}}function qc(w,U,W,G,V,lt){D!==null&&V.isNodeMaterial&&D.setObject(w,V),w.onBeforeRender(T,U,W,G,V,lt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(T,U,W,G,w,lt),V.transparent===!0&&V.side===Re&&V.forceSinglePass===!1?(V.side=Je,V.needsUpdate=!0,T.renderBufferDirect(W,U,G,V,w,lt),V.side=ls,V.needsUpdate=!0,T.renderBufferDirect(W,U,G,V,w,lt),V.side=Re):T.renderBufferDirect(W,U,G,V,w,lt),w.onAfterRender(T,U,W,G,V,lt)}function Yc(w){let U=0;for(const W of w)W.texture!==null&&U++;return U}function Js(w,U,W){U.isScene!==!0&&(U=hn);const G=Dt.get(w),V=S.state.lights,lt=S.state.shadowsArray,bt=V.state.version,ct=Q.getParameters(w,V.state,lt,U,W,S.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ct);let Rt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;const Ut=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=P.get(w.envMap||G.environment,Ut),G.envMapRotation=G.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",$t),Rt=new Map,G.programs=Rt,G.programVariants=new Map);let Zt=Rt.get(xt);if(Zt!==void 0){if(G.currentProgram===Zt&&G.lightsStateVersion===bt)return Kc(w,ct),Zt}else ct.uniforms=Q.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,W,ct),w.onBeforeCompile(ct,T),Zt=Q.acquireProgram(ct,xt),Rt.set(xt,Zt),G.uniforms=ct.uniforms;const wt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=Z.uniform),Kc(w,ct),G.needsLights=Rd(w),G.lightsStateVersion=bt,G.needsLights&&(wt.ambientLightColor.value=V.state.ambient,wt.sunLights.value=V.state.sun,wt.sunLightShadows.value=V.state.sunShadow,wt.directionalLights.value=V.state.directional,wt.directionalLightShadows.value=V.state.directionalShadow,wt.spotLights.value=V.state.spot,wt.spotLightShadows.value=V.state.spotShadow,wt.rectAreaLights.value=V.state.rectArea,wt.ltc_1.value=V.state.rectAreaLTC1,wt.ltc_2.value=V.state.rectAreaLTC2,wt.pointLights.value=V.state.point,wt.pointLightShadows.value=V.state.pointShadow,wt.hemisphereLights.value=V.state.hemi,wt.sunShadowMatrix.value=V.state.sunShadowMatrix,wt.sunShadowCascade.value=V.state.sunShadowCascade,wt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,wt.spotLightMatrix.value=V.state.spotLightMatrix,wt.spotLightMap.value=V.state.spotLightMap,wt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Yc(S.state.lightProbeGridArray),G.currentProgram=Zt,G.uniformsList=null,Zt}function wd(w,U,W,G,V){const lt=Dt.get(w),bt=lt.currentProgram.id+","+G+","+V;let ct=lt.programVariants.get(bt);return ct===void 0?(ct=Js(w,U,W),lt.programVariants.set(bt,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=G,lt.toneMapping=V),ct}function Zc(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=Ca.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Kc(w,U){const W=Dt.get(w);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Ad(w,U,W,G,V){U.isScene!==!0&&(U=hn),Ot.resetTextureUnits();const lt=U.fog,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,ct=X===null?T.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Qt.workingColorSpace,xt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Rt=P.get(G.envMap||bt,xt),Ut=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Zt=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),wt=!!W.morphAttributes.position,qt=!!W.morphAttributes.normal,_e=!!W.morphAttributes.color;let le=ei;G.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(le=T.toneMapping);const oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,qe=oe!==void 0?oe.length:0,Et=Dt.get(G),je=S.state.lights;if(xe===!0&&(yn===!0||w!==J)){const ue=w===J&&G.id===$;Z.setState(G,w,ue)}let te=!1,Wi=!1;G.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==je.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==Rt||G.fog===!0&&Et.fog!==lt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Z.numPlanes||Et.numIntersection!==Z.numIntersection)||Et.vertexAlphas!==Ut||Et.vertexTangents!==Zt||Et.morphTargets!==wt||Et.morphNormals!==qt||Et.morphColors!==_e||Et.morphTargetsCount!==qe||Et.numLightProbeGrids!==Yc(S.state.lightProbeGridArray)?te=!0:(Et.outputColorSpace!==ct||Et.toneMapping!==le)&&(Wi=!0):(te=!0,Et.__version=G.version);let Ye=Et.currentProgram;(te===!0||Wi===!0)&&(Ye=Wi===!0?wd(G,U,V,ct,le):Js(G,U,V),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Ye,Et));let zr=!1,bi=!1,$i=!1;const jt=Ye.getUniforms(),Oe=Et.uniforms;if(at.useProgram(Ye.program)&&(zr=!0,bi=!0,$i=!0),G.id!==$&&($=G.id,bi=!0),zr||J!==w){at.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),jt.setValue(B,"projectionMatrix",w.projectionMatrix),jt.setValue(B,"viewMatrix",w.matrixWorldInverse);const Pe=jt.map.cameraPosition;Pe!==void 0&&Pe.setValue(B,Ln.setFromMatrixPosition(w.matrixWorld)),pe.logarithmicDepthBuffer&&jt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&jt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,bi=!0,$i=!0)}if(Et.needsLights&&(je.state.sunShadowMap.length>0&&jt.setValue(B,"sunShadowMap",je.state.sunShadowMap,Ot),je.state.directionalShadowMap.length>0&&jt.setValue(B,"directionalShadowMap",je.state.directionalShadowMap,Ot),je.state.spotShadowMap.length>0&&jt.setValue(B,"spotShadowMap",je.state.spotShadowMap,Ot),je.state.pointShadowMap.length>0&&jt.setValue(B,"pointShadowMap",je.state.pointShadowMap,Ot)),V.isSkinnedMesh){jt.setOptional(B,V,"bindMatrix"),jt.setOptional(B,V,"bindMatrixInverse");const ue=V.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),jt.setValue(B,"boneTexture",ue.boneTexture,Ot))}V.isBatchedMesh&&(jt.setOptional(B,V,"batchingTexture"),jt.setValue(B,"batchingTexture",V._matricesTexture,Ot),jt.setOptional(B,V,"batchingIdTexture"),jt.setValue(B,"batchingIdTexture",V._indirectTexture,Ot),jt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&jt.setValue(B,"batchingColorTexture",V._colorsTexture,Ot));const In=W.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&N.update(V,W,Ye),(bi||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,jt.setValue(B,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Oe.envMapIntensity.value=U.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Jv()),bi){if(jt.setValue(B,"toneMappingExposure",T.toneMappingExposure),Et.needsLights&&Td(Oe,$i),lt&&G.fog===!0&&st.refreshFogUniforms(Oe,lt),st.refreshMaterialUniforms(Oe,G,vt,Pt,S.state.transmissionRenderTarget[w.id]),Et.needsLights&&Et.numLightProbeGrids>0){const ue=y;let Pe=0;for(const Xn of S.state.lightProbeGridArray)Xn.texture!==null&&(ue.textures[Pe]=Xn.texture,ue.min[Pe]=Xn.boundingBox.min,ue.max[Pe]=Xn.boundingBox.max,ue.resolution[Pe]=Xn.resolution,ue.intensity[Pe]=Xn.intensity,Pe++);for(const Xn in ue)ue[Xn].length=Pe;Oe.probesSH.value=ue.textures,Oe.probesMin.value=ue.min,Oe.probesMax.value=ue.max,Oe.probesResolution.value=ue.resolution,Oe.probesIntensity.value=ue.intensity}Ca.upload(B,Zc(Et),Oe,Ot)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ca.upload(B,Zc(Et),Oe,Ot),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&jt.setValue(B,"center",V.center),jt.setValue(B,"modelViewMatrix",V.modelViewMatrix),jt.setValue(B,"normalMatrix",V.normalMatrix),jt.setValue(B,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const ue=G.uniformsGroups;for(let Pe=0,Xn=ue.length;Pe<Xn;Pe++){const Jc=ue[Pe];ft.update(Jc,Ye),ft.bind(Jc,Ye)}}return Ye}function Td(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Rd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(w,U,W){const G=Dt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Dt.get(w.texture).__webglTexture=U,Dt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const W=Dt.get(w);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,W=0){X=w,z=U,k=W;let G=null,V=!1,lt=!1;if(w){const ct=Dt.get(w);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(B.FRAMEBUFFER,ct.__webglFramebuffer),pt.copy(w.viewport),Mt.copy(w.scissor),Wt=w.scissorTest,at.viewport(pt),at.scissor(Mt),at.setScissorTest(Wt),$=-1;return}else if(ct.__webglFramebuffer===void 0)Ot.setupRenderTarget(w);else if(ct.__hasExternalTextures)Ot.rebindTextures(w,Dt.get(w.texture).__webglTexture,Dt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ut=w.depthTexture;if(ct.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(w.width!==Ut.image.width||w.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(w)}}const xt=w.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(lt=!0);const Rt=Dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Rt[U])?G=Rt[U][W]:G=Rt[U],V=!0):w.samples>0&&Ot.useMultisampledRTT(w)===!1?G=Dt.get(w).__webglMultisampledFramebuffer:Array.isArray(Rt)?G=Rt[W]:G=Rt,pt.copy(w.viewport),Mt.copy(w.scissor),Wt=w.scissorTest}else pt.copy(Lt).multiplyScalar(vt).round(),Mt.copy(ie).multiplyScalar(vt).round(),Wt=he;if(W!==0&&(G=L),at.bindFramebuffer(B.FRAMEBUFFER,G)&&at.drawBuffers(w,G),at.viewport(pt),at.scissor(Mt),at.setScissorTest(Wt),V){const ct=Dt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,ct.__webglTexture,W)}else if(lt){const ct=U;for(let xt=0;xt<w.textures.length;xt++){const Rt=Dt.get(w.textures[xt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+xt,Rt.__webglTexture,W,ct)}}else if(w!==null&&W!==0){const ct=Dt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ct.__webglTexture,W)}$=-1};function Qc(w){const U=Dt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=pe.textureFormatReadable(w.format),U.__typeReadable=pe.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,W,G,V,lt,bt,ct=0){if(!(w&&w.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt){const Rt=at.getBoundFramebuffer(B.READ_FRAMEBUFFER);at.bindFramebuffer(B.READ_FRAMEBUFFER,xt);try{const Ut=w.textures[ct],Zt=Ut.format,wt=Ut.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ct);const qt=Qc(Ut);if(qt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-G&&W>=0&&W<=w.height-V&&B.readPixels(U,W,G,V,it.convert(Zt),it.convert(wt),lt)}finally{at.bindFramebuffer(B.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,U,W,G,V,lt,bt,ct=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(U>=0&&U<=w.width-G&&W>=0&&W<=w.height-V){const Rt=at.getBoundFramebuffer(B.READ_FRAMEBUFFER);at.bindFramebuffer(B.READ_FRAMEBUFFER,xt);const Ut=w.textures[ct],Zt=Ut.format,wt=Ut.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ct);const qt=Qc(Ut);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.bufferData(B.PIXEL_PACK_BUFFER,lt.byteLength,B.STREAM_READ),B.readPixels(U,W,G,V,it.convert(Zt),it.convert(wt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(B.READ_FRAMEBUFFER,Rt);const le=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await op(B,le,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,_e),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,lt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(_e),B.deleteSync(le),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,W=0){const G=Math.pow(2,-W),V=Math.floor(w.image.width*G),lt=Math.floor(w.image.height*G),bt=U!==null?U.x:0,ct=U!==null?U.y:0;Ot.setTexture2D(w,0),at.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,bt,ct,V,lt),at.unbindTexture()},this.copyTextureToTexture=function(w,U,W=null,G=null,V=0,lt=0){let bt,ct,xt,Rt,Ut,Zt,wt,qt,_e;const le=w.isCompressedTexture?w.mipmaps[lt]:w.image;if(W!==null)bt=W.max.x-W.min.x,ct=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Rt=W.min.x,Ut=W.min.y,Zt=W.isBox3?W.min.z:0;else{const jt=Math.pow(2,-V);bt=Math.floor(w.width*jt),ct=Math.floor(w.height*jt),w.isDataArrayTexture?xt=le.depth:w.isData3DTexture?xt=Math.floor(le.depth*jt):xt=1,Rt=0,Ut=0,Zt=0}G!==null?(wt=G.x,qt=G.y,_e=G.z):(wt=0,qt=0,_e=0);const oe=it.convert(U.format),qe=it.convert(U.type);let Et;U.isData3DTexture?(Ot.setTexture3D(U,0),Et=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ot.setTexture2DArray(U,0),Et=B.TEXTURE_2D_ARRAY):(Ot.setTexture2D(U,0),Et=B.TEXTURE_2D),at.activeTexture(B.TEXTURE0),at.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),at.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),at.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);const je=at.getParameter(B.UNPACK_ROW_LENGTH),te=at.getParameter(B.UNPACK_IMAGE_HEIGHT),Wi=at.getParameter(B.UNPACK_SKIP_PIXELS),Ye=at.getParameter(B.UNPACK_SKIP_ROWS),zr=at.getParameter(B.UNPACK_SKIP_IMAGES);at.pixelStorei(B.UNPACK_ROW_LENGTH,le.width),at.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le.height),at.pixelStorei(B.UNPACK_SKIP_PIXELS,Rt),at.pixelStorei(B.UNPACK_SKIP_ROWS,Ut),at.pixelStorei(B.UNPACK_SKIP_IMAGES,Zt);const bi=w.isDataArrayTexture||w.isData3DTexture,$i=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const jt=Dt.get(w),Oe=Dt.get(U),In=Dt.get(jt.__renderTarget),ue=Dt.get(Oe.__renderTarget);at.bindFramebuffer(B.READ_FRAMEBUFFER,In.__webglFramebuffer),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Pe=0;Pe<xt;Pe++)bi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(w).__webglTexture,V,Zt+Pe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.get(U).__webglTexture,lt,_e+Pe)),B.blitFramebuffer(Rt,Ut,Rt+bt,Ut+ct,wt,qt,wt+bt,qt+ct,B.DEPTH_BUFFER_BIT,B.NEAREST);at.bindFramebuffer(B.READ_FRAMEBUFFER,null),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Dt.has(w)){const jt=Dt.get(w),Oe=Dt.get(U);at.bindFramebuffer(B.READ_FRAMEBUFFER,I),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let In=0;In<xt;In++)bi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,jt.__webglTexture,V,Zt+In):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,jt.__webglTexture,V),$i?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Oe.__webglTexture,lt,_e+In):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Oe.__webglTexture,lt),V!==0?B.blitFramebuffer(Rt,Ut,Rt+bt,Ut+ct,wt,qt,wt+bt,qt+ct,B.COLOR_BUFFER_BIT,B.NEAREST):$i?B.copyTexSubImage3D(Et,lt,wt,qt,_e+In,Rt,Ut,bt,ct):B.copyTexSubImage2D(Et,lt,wt,qt,Rt,Ut,bt,ct);at.bindFramebuffer(B.READ_FRAMEBUFFER,null),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else $i?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Et,lt,wt,qt,_e,bt,ct,xt,oe,qe,le.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,lt,wt,qt,_e,le.width,le.height,xt,oe,le.data):B.texSubImage3D(Et,lt,wt,qt,_e,bt,ct,xt,oe,qe,le):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,lt,wt,qt,bt,ct,oe,qe,le.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,lt,wt,qt,le.width,le.height,oe,le.data):B.texSubImage2D(B.TEXTURE_2D,lt,wt,qt,bt,ct,oe,qe,le);at.pixelStorei(B.UNPACK_ROW_LENGTH,je),at.pixelStorei(B.UNPACK_IMAGE_HEIGHT,te),at.pixelStorei(B.UNPACK_SKIP_PIXELS,Wi),at.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),at.pixelStorei(B.UNPACK_SKIP_IMAGES,zr),lt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),at.unbindTexture()},this.initRenderTarget=function(w){Dt.get(w).__webglFramebuffer===void 0&&Ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ot.setTextureCube(w,0):w.isData3DTexture?Ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ot.setTexture2DArray(w,0):Ot.setTexture2D(w,0),at.unbindTexture()},this.resetState=function(){z=0,k=0,X=null,at.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}const Ur=n=>n<3?"woods":n<9?"irons":"wedges",tn=(n,t,e,i)=>({long:n,short:t,left:e,right:i}),en=(n,t,e)=>({woods:n,irons:t,wedges:e}),Pf=["bomber","surgeon","shaper","scrambler","veteran"],Hn={bomber:{id:"bomber",name:"Ingrid Halloran",first:"Ingrid",age:29,title:"Bomber",facts:["Driver carries 310","Big high draw, clears tall trees","Misses go long or wide, almost never short"],quote:"The trees are only in the way if you're under them.",background:"Former javelin thrower who took up golf at 22. Impatient, cheerful after disasters.",look:"Tall, sleeveless top, bright visor.",strength:"Over the top: her full shots clear trees nobody else can.",weakness:"Wedges and delicate shots. Her woods always draw.",carry:[310,278,255,232,218,205,191,176,161,146,130,113,95],run:en(.04,.02,.01),peak:en(42,40,34),flight:"Woods always draw, high. Irons and wedges fly straight.",miss:en({text:"Ingrid's woods miss long or wide",arrows:tn(3,0,2,2)},{text:"Ingrid's irons miss long, sometimes wide",arrows:tn(3,0,1,1)},{text:"Ingrid's wedges miss long",arrows:tn(3,1,1,1)})},surgeon:{id:"surgeon",name:"Desmond Clarke-Achebe",first:"Desmond",age:41,title:"Surgeon",facts:["Driver carries 260, dead straight","Deadly with irons","Misses are small and a little short"],quote:"I don't need the shortest way. I need my number.",background:"Piano tuner who still works mornings. Quiet and exact.",look:"Neat knitwear, glasses, one glove folded in a pocket.",strength:"Dead aim: irons finish closer to the target than anyone else's.",weakness:"Shortest hitter, and bad lies cost him more.",carry:[260,236,218,202,190,179,167,155,142,129,115,100,82],run:en(.05,.03,.015),peak:en(30,30,28),flight:"Always straight, medium height.",miss:en({text:"Desmond's woods miss a little short",arrows:tn(1,3,1,1)},{text:"Desmond's irons miss a little short",arrows:tn(0,3,1,1)},{text:"Desmond's wedges miss a little short",arrows:tn(1,3,1,1)})},shaper:{id:"shaper",name:"Lucia Varga",first:"Lucia",age:33,title:"Shaper",facts:["Driver carries 280","Bends it left or right, always","Misses curve too far"],quote:"Straight is just a curve with no imagination.",background:"Builds and flies competition kites, so she reads wind for fun. Playful, a show-off.",look:"Patterned shirt, wide trousers.",strength:"Both ways: choose the curve. Bend it into a crosswind and the wind stops mattering.",weakness:"A curve needs room. Riding the wind makes her wild.",carry:[280,252,232,212,200,188,176,163,149,135,120,104,86],run:en(.055,.03,.02),peak:en(30,30,27),flight:"Every full shot curves, either way by choice. Only punches fly straight.",miss:en({text:"Lucia's woods curve too far",arrows:tn(1,1,2,2)},{text:"Lucia's irons curve too far",arrows:tn(1,1,2,2)},{text:"Lucia's wedges miss any side",arrows:tn(1,1,1,1)})},scrambler:{id:"scrambler",name:"Arjun Kowalski",first:"Arjun",age:26,title:"Scrambler",facts:["Driver carries 275","Sand, rough and trees barely bother him","Misses go wide, either side"],quote:"Find it, hit it, sort it out from there.",background:"Learned on an overgrown nine-hole course where nobody mowed. Never worried.",look:"Scuffed shoes, bucket hat, odd clubs.",strength:"Great escape: bad lies cost him far less, and nobody is better around the green.",weakness:"Wild with woods, on either side.",carry:[275,246,226,207,195,183,171,158,145,131,117,101,84],run:en(.055,.04,.02),peak:en(29,29,27),flight:"Straight on average, wide spread.",miss:en({text:"Arjun's woods miss wide, either side",arrows:tn(1,1,3,3)},{text:"Arjun's irons miss wide, either side",arrows:tn(1,1,2,2)},{text:"Arjun's wedges miss any side",arrows:tn(1,1,1,1)})},veteran:{id:"veteran",name:"Mei-Lin Foster",first:"Mei-Lin",age:58,title:"Veteran",facts:["Driver carries 265, low, and runs 30 more","Wind barely touches it","Cannot stop the ball quickly"],quote:"The ground never lied to me. The wind has.",background:"Retired ferry captain who has played in sea wind for forty years. Calm, dry humour.",look:"Windproof jacket, silver hair, flat cap.",strength:"Under the wind: only a third of it reaches her ball. Calm long putter.",weakness:"Low ball cannot clear trees, and cannot stop short of trouble.",carry:[265,240,222,203,191,179,167,154,141,127,113,97,80],run:en(.115,.09,.05),peak:en(17,16,16),flight:"Always straight, low, with a long run.",miss:en({text:"Mei-Lin's woods come up short or run through",arrows:tn(2,2,1,1)},{text:"Mei-Lin's irons come up short or run through",arrows:tn(3,3,1,1)},{text:"Mei-Lin's wedges run through or come up short",arrows:tn(3,2,1,1)})}},me={x0:-280,x1:120,y0:-40,y1:610},Hl=Math.PI/180,Pa=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){const a=n[s],l=n[r];a[1]>e!=l[1]>e&&t<(l[0]-a[0])*(e-a[1])/(l[1]-a[1])+a[0]&&(i=!i)}return i},Gl=(n,t,e,i,s,r)=>{const a=s-e,l=r-i,o=((n-e)*a+(t-i)*l)/(a*a+l*l);return o<0?0:o>1?1:o},Ac=(n,t,e,i,s,r)=>{const a=Gl(n,t,e,i,s,r);return Math.hypot(n-e-a*(s-e),t-i-a*(r-i))},Lf=(n,t,e)=>{let i=1/0;for(let s=0,r=n.length-1;s<n.length;r=s++)i=Math.min(i,Ac(t,e,n[s][0],n[s][1],n[r][0],n[r][1]));return i},Wo=(n,t,e)=>(Pa(n,t,e)?-1:1)*Lf(n,t,e),$o=(n,t,e)=>{let i=1/0;for(let s=1;s<n.length;s++)i=Math.min(i,Ac(t,e,n[s-1][0],n[s-1][1],n[s][0],n[s][1]));return i},ch=(n,t,e,i)=>(Math.hypot(n/e,t/i)-1)*Math.min(e,i),tx=["water","green","sand","fringe","trees","fairway","rough"],Kn=1,uh=.7072;function Df(n){const t=n.green,e=Math.cos(t.rot*Hl),i=Math.sin(t.rot*Hl),s=(C,D,L)=>{const I=C-t.c[0],O=D-t.c[1];return ch(O*e+I*i,I*e-O*i,t.a+L,t.b+L)},r=(C,D)=>{let L=1/0;for(const I of n.water)L=Math.min(L,I.w?$o(I.p,C,D)-I.w:Wo(I.p,C,D));return L},a=(C,D)=>{let L=1/0;for(const I of n.bunkers)L=Math.min(L,ch(C-I[0],D-I[1],I[2],I[3]));return L},l=(C,D)=>{let L=1/0;for(const I of n.trees)L=Math.min(L,Wo(I.p,C,D));return L},o=n.fairway,c=(C,D)=>{let L=1/0;for(let I=1;I<o.length;I++){const O=o[I-1],z=o[I],k=Gl(C,D,O[0],O[1],z[0],z[1]),X=Math.hypot(z[0]-O[0],z[1]-O[1]),$=Math.hypot(C-O[0]-k*(z[0]-O[0]),D-O[1]-k*(z[1]-O[1]))-(O[2]+k*(z[2]-O[2]));L=Math.min(L,$/(1+Math.abs(z[2]-O[2])/X))}return L},h=[r,(C,D)=>s(C,D,0),a,(C,D)=>s(C,D,3),l,c],f=(C,D,L)=>{if(L<1){for(const I of n.water)if(I.w?$o(I.p,C,D)<=I.w:Pa(I.p,C,D))return 0}if(L<2&&s(C,D,0)<=0)return 1;if(L<3&&a(C,D)<=0)return 2;if(L<4&&s(C,D,3)<=0)return 3;if(L<5){for(const I of n.trees)if(Pa(I.p,C,D))return 4}return c(C,D)<=0?5:6},u=(me.x1-me.x0)/Kn,d=(me.y1-me.y0)/Kn,g=new Uint8Array(u*d),x=(C,D)=>{const L=me.x0+(C+.5)*Kn,I=me.y0+(D+.5)*Kn;let O=7;for(let z=0;z<6;z++){const k=h[z](L,I);if(Math.abs(k)<uh){O=9+z;break}if(k<0){O=z+1;break}}return g[D*u+C]=O},m=(C,D)=>{if(!(C>=me.x0&&C<me.x1&&D>=me.y0&&D<me.y1))return"trees";const L=Math.floor((C-me.x0)/Kn),I=Math.floor((D-me.y0)/Kn),O=g[I*u+L]||x(L,I);return tx[O>=9?f(C,D,O-9):O-1]},p=(C,D)=>{let L=0;for(const I of n.trees)I.h>L&&Pa(I.p,C,D)&&(L=I.h);return L},_=new Int16Array(u*d).fill(-1),b=[0,...new Set(n.trees.map(C=>C.h))],y=(C,D)=>{if(!(C>=me.x0&&C<me.x1&&D>=me.y0&&D<me.y1))return 0;const L=Math.floor((C-me.x0)/Kn),I=Math.floor((D-me.y0)/Kn),O=I*u+L;if(_[O]===-1){const z=me.x0+(L+.5)*Kn,k=me.y0+(I+.5)*Kn;_[O]=n.trees.some(X=>Lf(X.p,z,k)<uh)?-2:b.indexOf(p(z,k))}return _[O]===-2?p(C,D):b[_[O]]},A=n.centreline,S=[0];for(let C=1;C<A.length;C++)S.push(S[C-1]+Math.hypot(A[C][0]-A[C-1][0],A[C][1]-A[C-1][1]));const v=(C,D,L)=>{if(L<=C[0].s)return D(0);for(let I=1;I<C.length;I++)if(L<=C[I].s)return D(I-1)+(L-C[I-1].s)/(C[I].s-C[I-1].s)*(D(I)-D(I-1));return D(C.length-1)},M=(C,D)=>{let L=1/0,I=0,O=0;for(let z=1;z<A.length;z++){const k=A[z-1],X=A[z],$=S[z]-S[z-1],J=Gl(C,D,k[0],k[1],X[0],X[1]),pt=C-k[0]-J*(X[0]-k[0]),Mt=D-k[1]-J*(X[1]-k[1]),Wt=Math.hypot(pt,Mt);Wt<L&&(L=Wt,I=S[z-1]+J*$,O=(pt*(X[1]-k[1])-Mt*(X[0]-k[0]))/$)}return v(n.elevation,z=>n.elevation[z].z,I)+v(n.crossfall,z=>n.crossfall[z].pct,I)/100*O},R=(C,D)=>{let L=1/0,I=0,O=0;for(let z=1;z<A.length;z++){const k=A[z-1],X=A[z],$=Ac(C,D,k[0],k[1],X[0],X[1]);$<L-1e-9&&(L=$,I=nx(k,X),O=((C-k[0])*(X[1]-k[1])-(D-k[1])*(X[0]-k[0]))/Math.hypot(X[0]-k[0],X[1]-k[1]))}return{heading:I,off:O}},T=(C,D)=>{let L=1/0,I="water";for(const O of n.water){const z=O.w?$o(O.p,C,D)-O.w:Wo(O.p,C,D);z<L&&(L=z,I=O.w?"creek":"pond")}return I};return{hole:n,lieAt:m,treeTop:y,tallest:n.trees.reduce((C,D)=>Math.max(C,D.h),0),heightAt:M,lineAt:R,waterNoun:T}}const ex=(n,t)=>Math.hypot(n[0]-t[0],n[1]-t[1]),nx=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1])/Hl,hh=n=>n.centreline.reduce((t,e,i,s)=>i?t+ex(s[i-1],e):0,0),mr=n=>typeof n=="number"&&Number.isFinite(n),Bn=(n,t=2)=>Array.isArray(n)&&n.length===t&&n.every(mr);function ix(n){const t=[],e=(a,l)=>(a||t.push(l),a);e(typeof n.id=="string"&&!!n.id,"id"),e(typeof n.name=="string"&&!!n.name,"name"),e([3,4,5].includes(n.par),"par must be 3, 4 or 5"),e(mr(n.yards)&&n.yards>0,"yards"),e(Bn(n.tee?.p)&&n.tee.p[0]===0&&n.tee.p[1]===0,"tee must be at 0,0");const i=[e(Array.isArray(n.centreline)&&n.centreline.length>1&&n.centreline.every(a=>Bn(a)),"centreline"),e(Array.isArray(n.fairway)&&n.fairway.length>1&&n.fairway.every(a=>Bn(a,3)&&a[2]>0),"fairway"),e(Bn(n.green?.c)&&n.green.a>0&&n.green.b>0&&mr(n.green.rot)&&Bn(n.green.tilt),"green"),e(Array.isArray(n.pins)&&n.pins.length===4&&n.pins.every(a=>Bn(a)),"four pins needed"),e(Bn(n.bail),"bail"),e(Array.isArray(n.bunkers)&&n.bunkers.every(a=>Bn(a,4)&&a[2]>0&&a[3]>0),"bunkers"),e(Array.isArray(n.water)&&n.water.every(a=>Array.isArray(a.p)&&a.p.length>=(a.w?2:3)&&a.p.every(l=>Bn(l))&&(a.w===void 0||a.w>0)),"water"),e(Array.isArray(n.trees)&&n.trees.every(a=>mr(a.h)&&a.h>0&&Array.isArray(a.p)&&a.p.length>=3&&a.p.every(l=>Bn(l))&&["pine","broadleaf"].includes(a.species)&&mr(a.density)),"trees")];for(const[a,l]of[["elevation",n.elevation?.map(o=>[o.s,o.z])],["crossfall",n.crossfall?.map(o=>[o.s,o.pct])]])i.push(e(!!l&&l.length>0&&l.every(o=>Bn(o))&&l.every((o,c)=>!c||o[0]>l[c-1][0]),`${a} must rise in s`));if(i.includes(!1))return t;e(n.centreline[0][0]===0&&n.centreline[0][1]===0,"centreline must start at the tee"),e(Math.abs(hh(n)-n.yards)<=2,`centreline is ${hh(n).toFixed(1)}, yards says ${n.yards}`);const s=Df(n);n.pins.forEach((a,l)=>{e(s.lieAt(a[0],a[1])==="green",`pin ${l} is not on the green`);for(let o=0;o<36;o++){const c=a[0]+2.5*Math.sin(o*Math.PI/18),h=a[1]+2.5*Math.cos(o*Math.PI/18);if(s.lieAt(c,h)!=="green"){t.push(`pin ${l} is within 2.5 yd of the green edge`);break}}}),e(["green","fringe","fairway","rough"].includes(s.lieAt(n.bail[0],n.bail[1])),"bail must be dry and clear"),e(s.lieAt(0,0)!=="water"&&s.lieAt(0,0)!=="trees","tee is in trouble");const r=a=>a[0]>=me.x0&&a[0]<me.x1&&a[1]>=me.y0&&a[1]<me.y1;return e([...n.centreline,...n.pins,n.bail,...n.trees.flatMap(a=>a.p),...n.water.flatMap(a=>a.p)].every(r),"points outside the data box"),t}const sx="slide",rx="The Slide",ax=5,ox=575,lx={p:[0,0],heading:0},cx=[[0,0],[0,250],[-30,330],[-75,440],[-107,556]],ux=[[0,120,18],[0,205,17],[0,230,21],[0,250,18],[-11,278,20],[-19,301,13],[-30,330,13],[-75,440,20],[-101,530,16]],hx={c:[-107,556],a:12,b:18,rot:15,tilt:[2,30]},fx=[[-118,556],[-107,557],[-97,561],[-107,549]],dx=[-107,530],px=[[22,305,6,9],[-124,540,8,5],[-88,541,8,5],[-11,286,6,8],[10,210,4,6],[-9,322,4,6]],mx=[],gx=[{h:26,p:[[-200,40],[-36,40],[-34,250],[-62,320],[-110,420],[-146,520],[-150,584],[-200,584]],species:"pine",density:.6},{h:26,p:[[36,40],[115,40],[115,584],[-64,584],[-62,530],[-40,480],[30,320]],species:"pine",density:.6},{h:26,p:[[-200,584],[115,584],[115,608],[-200,608]],species:"pine",density:.6}],vx=[{s:0,z:0},{s:120,z:-10},{s:240,z:-17},{s:340,z:-17},{s:480,z:-22},{s:575,z:-24}],xx=[{s:0,pct:0},{s:230,pct:0},{s:290,pct:-2},{s:400,pct:-2},{s:460,pct:0}],_x={id:sx,name:rx,par:ax,yards:ox,tee:lx,centreline:cx,fairway:ux,green:hx,pins:fx,bail:dx,bunkers:px,water:mx,trees:gx,elevation:vx,crossfall:xx},Mx="fuse",Sx="Short Fuse",yx=4,bx=350,Ex={p:[0,0],heading:0},wx=[[0,0],[0,180],[4,260],[14,350]],Ax=[[0,110,17],[0,180,18],[1,205,19],[2,230,21],[4,260,15],[6,280,12],[11,325,12]],Tx={c:[14,350],a:13,b:10,rot:0,tilt:[3,-84]},Rx=[[8,349],[14,342],[19,354],[14,358]],Cx=[22,332],Px=[[-19,232,4,6],[-23,246,4,6],[-17,257,4,5],[-24,264,4,5],[2,336,5,4],[22,244,4,8],[27,296,6,4],[1,305,6,8]],Lx=[],Dx=[{h:26,p:[[-115,10],[-34,10],[-40,384],[-115,384]],species:"pine",density:.6},{h:26,p:[[34,10],[115,10],[115,384],[46,384]],species:"pine",density:.6},{h:26,p:[[-115,384],[115,384],[115,424],[-115,424]],species:"pine",density:.6}],Ix=[{s:0,z:0},{s:100,z:-7},{s:220,z:-12},{s:300,z:-10},{s:350,z:-7}],Nx=[{s:0,pct:0}],Ux={id:Mx,name:Sx,par:yx,yards:bx,tee:Ex,centreline:wx,fairway:Ax,green:Tx,pins:Rx,bail:Cx,bunkers:Px,water:Lx,trees:Dx,elevation:Ix,crossfall:Nx},Fx="drop",Ox="The Drop",Bx=3,kx=180,zx={p:[0,0],heading:0},Hx=[[0,0],[0,180]],Gx=[[0,145,10],[2,160,12]],Vx={c:[0,180],a:14,b:14,rot:0,tilt:[2.5,-180]},Wx=[[-7,175],[6,174],[6,187],[-6,187]],$x=[7,166],Xx=[[-9,163,8,4],[16,189,6,4]],qx=[],Yx=[{h:26,p:[[-115,10],[-30,10],[-32,214],[-115,214]],species:"pine",density:.6},{h:26,p:[[30,10],[115,10],[115,214],[32,214]],species:"pine",density:.6},{h:26,p:[[-115,214],[115,214],[115,250],[-115,250]],species:"pine",density:.6}],Zx=[{s:0,z:0},{s:60,z:-8},{s:180,z:-14}],Kx=[{s:0,pct:0}],Qx={id:Fx,name:Ox,par:Bx,yards:kx,tee:zx,centreline:Hx,fairway:Gx,green:Vx,pins:Wx,bail:$x,bunkers:Xx,water:qx,trees:Yx,elevation:Zx,crossfall:Kx},Jx="elbow",jx="The Elbow",t_=5,e_=510,n_={p:[0,0],heading:0},i_=[[0,0],[0,210],[-25,275],[-95,340],[-205,417]],s_=[[0,120,15],[0,210,16],[-7,229,22],[-16,252,22],[-25,275,11],[-44,292,19],[-62,309,14],[-95,340,17],[-172,394,12]],r_={c:[-205,417],a:15,b:14,rot:-55,tilt:[2,125]},a_=[[-200,413],[-211,413],[-206,424],[-198,423]],o_=[-222,440],l_=[[-222,404,5,4],[-226,424,4,6],[-210,438,6,4],[-190,436,4,4]],c_=[{w:3.5,p:[[-100,-40],[-92,30],[-80,95],[-72,150],[-92,250],[-109,301],[-152,343],[-200,381],[-187,404],[-174,424],[-160,448],[-148,480],[-140,540],[-136,609]]}],u_=[{h:26,p:[[-66,110],[-24,110],[-24,225],[-50,262],[-88,262]],species:"pine",density:.6},{h:28,p:[[-78,0],[-104,252],[-126,306],[-160,352],[-205,388],[-238,398],[-244,456],[-278,456],[-278,0]],species:"pine",density:.6},{h:28,p:[[-278,456],[-150,456],[-100,445],[-60,470],[-60,520],[-278,520]],species:"pine",density:.6},{h:28,p:[[30,10],[115,10],[115,470],[-60,470],[-100,440],[-90,359],[25,280]],species:"pine",density:.6}],h_=[{s:0,z:0},{s:90,z:-8},{s:200,z:-14},{s:320,z:-14},{s:420,z:-12},{s:510,z:-8}],f_=[{s:0,pct:0},{s:180,pct:0},{s:230,pct:4},{s:345,pct:4},{s:400,pct:0}],d_={id:Jx,name:jx,par:t_,yards:e_,tee:n_,centreline:i_,fairway:s_,green:r_,pins:a_,bail:o_,bunkers:l_,water:c_,trees:u_,elevation:h_,crossfall:f_},p_="knoll",m_="Bald Knoll",g_=4,v_=440,x_={p:[0,0],heading:0},__=[[0,0],[0,240],[-10,340],[-14,440]],M_=[[0,120,16],[0,205,20],[0,230,11],[0,240,15],[-1,255,21],[-4,280,11],[-6,305,16],[-9,330,11],[-13,415,14]],S_={c:[-14,440],a:14,b:16,rot:0,tilt:[3,88]},y_=[[-23,441],[-14,434],[-5,442],[-14,448]],b_=[-22,424],E_=[],w_=[],A_=[{h:27,p:[[-115,10],[-29,10],[-21,200],[-34,340],[-50,474],[-115,474]],species:"pine",density:.6},{h:27,p:[[28,10],[115,10],[115,474],[24,474],[26,340],[30,320]],species:"pine",density:.6},{h:27,p:[[-115,474],[115,474],[115,512],[-115,512]],species:"pine",density:.6}],T_=[{s:0,z:0},{s:120,z:-8},{s:240,z:-9},{s:340,z:-4},{s:440,z:5}],R_=[{s:0,pct:-2}],C_={id:p_,name:m_,par:g_,yards:v_,tee:x_,centreline:__,fairway:M_,green:S_,pins:y_,bail:b_,bunkers:E_,water:w_,trees:A_,elevation:T_,crossfall:R_},P_="chime",L_="Wind Chime",D_=3,I_=155,N_={p:[0,0],heading:0},U_=[[0,0],[0,155]],F_=[[0,122,10],[0,129,12]],O_={c:[0,155],a:9,b:17,rot:12,tilt:[1.5,-180]},B_=[[-10,154],[0,155],[9,158],[3,151]],k_=[-10,152],z_=[[1,143.5,6,2.2],[-8,169,6,3],[10,172,6,3]],H_=[{w:4.5,p:[[-280,110],[-200,118],[-130,121],[-70,128],[-20,133],[10,137],[40,141],[80,150],[119,155]]}],G_=[{h:24,p:[[-115,0],[-34,0],[-40,178],[-115,178]],species:"pine",density:.6},{h:24,p:[[34,0],[115,0],[115,186],[42,186]],species:"pine",density:.6},{h:24,p:[[-115,178],[-40,178],[42,186],[115,186],[115,230],[-115,230]],species:"pine",density:.6}],V_=[{s:0,z:0},{s:30,z:-2},{s:137,z:-10},{s:155,z:-8}],W_=[{s:0,pct:0}],$_={id:P_,name:L_,par:D_,yards:I_,tee:N_,centreline:U_,fairway:F_,green:O_,pins:B_,bail:k_,bunkers:z_,water:H_,trees:G_,elevation:V_,crossfall:W_},X_="skip",q_="Skipping Stone",Y_=5,Z_=530,K_={p:[0,0],heading:0},Q_=[[0,0],[0,300],[-8,400],[-10,530]],J_=[[0,120,18],[0,205,18],[0,230,11],[0,255,21],[0,280,14],[0,300,18],[-2,330,11],[-8,400,18],[-9,476,15]],j_={c:[-10,530],a:12,b:15,rot:0,tilt:[2,179]},tM=[[-18,529],[-10,524],[-3,532],[-10,536]],eM=[17,532],nM=[[12,526,4,7],[-14,311,6,5]],iM=[{p:[[-58,491],[-46,485],[-30,483],[-14,485],[2,484],[18,483],[32,485],[42,491],[45,500],[40,508],[26,512],[8,512],[-10,513],[-28,512],[-46,511],[-58,503]]},{p:[[-48,562],[-38,557],[-22,556],[-8,557],[6,556],[20,558],[30,564],[32,572],[24,579],[8,581],[-10,580],[-28,581],[-44,577],[-51,570]]}],sM=[{h:26,p:[[-16,297],[-8,297],[-8,341],[-16,341]],species:"pine",density:.6},{h:26,p:[[-115,20],[-36,20],[-36,470],[-115,470]],species:"pine",density:.6},{h:26,p:[[36,20],[115,20],[115,470],[36,470]],species:"pine",density:.6},{h:26,p:[[-115,516],[-46,516],[-46,552],[-115,552]],species:"pine",density:.6},{h:26,p:[[46,516],[115,516],[115,552],[46,552]],species:"pine",density:.6},{h:26,p:[[-115,584],[115,584],[115,608],[-115,608]],species:"pine",density:.6}],rM=[{s:0,z:0},{s:120,z:-8},{s:240,z:-13},{s:330,z:-12},{s:420,z:-14},{s:480,z:-19},{s:530,z:-20}],aM=[{s:0,pct:0}],oM={id:X_,name:q_,par:Y_,yards:Z_,tee:K_,centreline:Q_,fairway:J_,green:j_,pins:tM,bail:eM,bunkers:nM,water:iM,trees:sM,elevation:rM,crossfall:aM},lM="mirror",cM="The Mirror",uM=3,hM=170,fM={p:[0,0],heading:0},dM=[[0,0],[3,170]],pM=[[2,135,9],[3,148,10]],mM={c:[3,170],a:16,b:13,rot:-15,tilt:[3,-90]},gM=[[-4,176],[-3,164],[10,176],[8,162]],vM=[3,155],xM=[[20,164,4,6],[18,180,5,4],[-9,184,4,4]],_M=[{p:[[-60,45],[-36,43],[-20,45],[-12,56],[-12,78],[-15,102],[-14,126],[-12,148],[-13,170],[-14,184],[-24,193],[-42,196],[-60,190],[-70,170],[-73,120],[-70,66]]}],MM=[{h:26,p:[[34,10],[115,10],[115,208],[42,208]],species:"pine",density:.6},{h:26,p:[[-115,10],[-74,10],[-74,208],[-115,208]],species:"pine",density:.6},{h:26,p:[[-115,208],[115,208],[115,244],[-115,244]],species:"pine",density:.6}],SM=[{s:0,z:0},{s:120,z:-11},{s:170,z:-9}],yM=[{s:0,pct:0}],bM={id:lM,name:cM,par:uM,yards:hM,tee:fM,centreline:dM,fairway:pM,green:mM,pins:gM,bail:vM,bunkers:xM,water:_M,trees:MM,elevation:SM,crossfall:yM},EM="chute",wM="The Chute",AM=4,TM=465,RM={p:[0,0],heading:0},CM=[[0,0],[0,250],[22,330],[62,455]],PM=[[0,150,15],[0,250,13],[22,330,10],[53,427,22]],LM={c:[62,455],a:16,b:11,rot:18,tilt:[3,-162]},DM=[[58,444],[63,455],[68,464],[59,460]],IM=[58,434],NM=[[-12,285,6,7],[-8,340,6,7],[50,443,5,5],[78,452,4,7]],UM=[],FM=[{h:28,p:[[-115,10],[-17,10],[-19,215],[-52,300],[-42,350],[-3,486],[-115,486]],species:"pine",density:.6},{h:28,p:[[17,10],[115,10],[115,486],[104,486],[114,430],[84,316],[63,310],[22,235]],species:"pine",density:.6},{h:28,p:[[-115,486],[115,486],[115,524],[-115,524]],species:"pine",density:.6}],OM=[{s:0,z:0},{s:120,z:-4},{s:465,z:20}],BM=[{s:0,pct:1}],kM={id:EM,name:wM,par:AM,yards:TM,tee:RM,centreline:CM,fairway:PM,green:LM,pins:DM,bail:IM,bunkers:NM,water:UM,trees:FM,elevation:OM,crossfall:BM},If=n=>(n&&typeof n=="object"&&!Object.isFrozen(n)&&(Object.freeze(n),Object.values(n).forEach(If)),n),Wa=If({slide:_x,fuse:Ux,drop:Qx,elbow:d_,knoll:C_,chime:$_,skip:oM,mirror:bM,chute:kM}),fh=new Map,zM=n=>{let t=fh.get(n);if(!t){const e=ix(Wa[n]);if(e.length)throw new Error(`Hole ${n} is invalid: ${e.join("; ")}`);fh.set(n,t=Df(Wa[n]))}return t},HM=.002;function Fi(n,t){const e=n.len?t/n.len:0,i=n.bulge*4*e*(1-e),s=(n.to[0]-n.from[0])/(n.len||1),r=(n.to[1]-n.from[1])/(n.len||1);return[n.from[0]+s*t+r*i,n.from[1]+r*t-s*i]}const Tc=(n,t)=>t>=n.carry?0:4*n.peak*t*(n.carry-t)/(n.carry*n.carry);function GM(n,t,e,i){const s=y=>Fi(t,y),r=t.len||1,a=(t.to[0]-t.from[0])/r,l=(t.to[1]-t.from[1])/r,o=t.from[0],c=t.from[1],h=4*t.bulge,f=y=>{const A=y/r,S=h*A*(1-A);return n.lieAt(o+a*y+l*S,c+l*y-a*S)},u=(y,A,S)=>{for(;A-y>HM;){const v=(y+A)/2;S(v)?A=v:y=v}return A};let d=!1;const g=(y,A,S,v=!1)=>({p:s(y),lie:A,end:S,at:y,fell:v,brushed:d,dry:null});if(t.trees&&t.peak>=e.passUnder&&t.carry>e.treeFrom){const y=M=>{const R=Tc(t,M);if(R<e.passUnder||R>=n.tallest)return!1;const T=M/r,C=h*T*(1-T),D=o+a*M+l*C,L=c+l*M-a*C;return n.lieAt(D,L)==="trees"&&R<n.treeTop(D,L)},A=t.peak>n.tallest?Math.sqrt(1-n.tallest/t.peak)/2:0,S=t.carry*(.5-A),v=t.carry*(.5+A);for(let M=e.treeFrom,R=M;;){if(y(M))return g(M===R?M:u(R,M,y),"trees","trees",!0);if(M>=t.carry)break;R=M,M=Math.min(t.carry,M>=S&&M<v?v:M+1)}}const x=y=>{let A=y;for(;A>0&&f(A)==="water";)A=Math.max(0,A-1);const S=f(A)==="water"?0:u(-Math.min(y,A+1),-A,v=>f(-v)!=="water")*-1;return{...g(y,"water","water"),dry:s(Math.max(0,S))}},m=(y,A)=>A==="water"?x(y):A==="sand"?g(y,A,"sand"):A==="trees"&&t.trees?g(y,A,"trees"):null;let p=t.carry,_=t.len-t.carry,b=f(p);for(;;){const y=m(p,b);if(y)return y;if(_<=1e-9)return g(p,b,"rest");const A=b==="rough"?e.roughRoll:1,S=Math.min(t.len,p+Math.min(1,_/A));if(f(S)===b){_-=(S-p)*A,p=S,S>=t.len&&(_=0);continue}const M=b,R=u(p,S,T=>f(T)!==M);_-=(R-p)*A,p=R,b=f(R)}}const Vl=["die","normal","firm"],or=(n,t={})=>({dist:n,peak:1,fixedPeak:0,roll:1,fixedRoll:0,wind:1,side:0,...t}),Qe={types:{normal:or(1),draw:or(1,{side:1}),fade:or(1,{side:-1}),high:or(.94,{peak:1.35,roll:0,wind:1.3}),low:or(.84,{fixedPeak:3,fixedRoll:.35,wind:.5})},short:{run:{roll:.75,peak:1.5},chip:{roll:.4,peak:5},flop:{roll:.08,peak:12}},lieDist:{tee:1,fairway:1,fringe:1,green:1,rough:.93,sand:.85,trees:.78},golfers:{bomber:{bulge:.05,lieFactor:1,windFactor:1},surgeon:{bulge:0,lieFactor:1.15,windFactor:1},shaper:{bulge:.1,lieFactor:1,windFactor:1},scrambler:{bulge:.05,lieFactor:.3,windFactor:1},veteran:{bulge:.04,lieFactor:1,windFactor:.35}},part:{min:.4,peak:.5,roll:.2},headwind:.01,tailwind:.005,cross:.012,shortGameYd:45,shortMinYd:2,tapInFt:3,maxCups:60,roughRoll:3,treeFrom:12,passUnder:3.5,putt:{past:{die:.75,normal:2,firm:4},break:.035}},$a=Math.PI/180,on=n=>Math.hypot(n.pin[0]-n.pos[0],n.pin[1]-n.pos[1]),VM={bomber:[["draw","high","low"],["normal","draw","high","low"]],surgeon:[["normal","high","low"],["normal","high","low"]],shaper:[["fade","draw","high","low"],["fade","draw","high","low"]],scrambler:[["normal","draw","fade","high","low"],["normal","draw","fade","high","low"]],veteran:[["normal","draw","low"],["normal","draw","low"]]},io=(n,t)=>VM[n][Ur(t)==="woods"?0:1],Wl=n=>n.lie==="tee"?0:(n.lie==="sand"||n.lie==="trees")&&n.golfer.id!=="scrambler"?3:1,Rc=n=>n.lie==="sand"?["chip","flop"]:["run","chip","flop"],so=n=>n.lie==="tee"&&n.geo.hole.par>3?n.geo.hole.tee.heading:Math.atan2(n.pin[0]-n.pos[0],n.pin[1]-n.pos[1])/$a,WM=n=>n.lie==="trees"?180:90,$M=(n,t=Qe)=>n.lie!=="green"&&on(n)<=t.shortGameYd;function Cc(n,t,e,i=Qe){const s=Hn[n.golfer.id];return s.carry[t]*(1+s.run[Ur(t)])*(1-(1-i.lieDist[n.lie])*i.golfers[n.golfer.id].lieFactor)*i.types[e].dist}function XM(n,t,e,i=Qe){if(Ur(t)!=="wedges")return null;const s=Cc(n,t,e,i);return[Math.ceil(s*i.part.min),Math.floor(s)]}function Nf(n,t,e=Qe){const i=(so(n)+t.aim)*$a,s=Math.sin(i),r=Math.cos(i),a=n.golfer.id,l=Hn[a],o=g=>Math.max(1,g-(n.geo.heightAt(n.pos[0]+s*g,n.pos[1]+r*g)-n.geo.heightAt(n.pos[0],n.pos[1])));if(t.kind==="short"){const g=e.short[t.type];return{ux:s,uy:r,full:t.length,part:0,length:o(t.length),share:g.roll,peak:g.peak,side:0,bulge:0,windPart:0,clubType:"wedges"}}const c=e.types[t.type],h=Ur(t.club),f=Cc(n,t.club,t.type,e),u=t.length??f,d=1-u/f;return{ux:s,uy:r,full:f,part:d,length:o(u),side:c.side,bulge:c.side*e.golfers[a].bulge,windPart:c.wind,clubType:h,share:(c.fixedRoll||c.roll*l.run[h]/(1+l.run[h]))+e.part.roll*d,peak:(c.fixedPeak||l.peak[h]*c.peak)*(1-e.part.peak*d)}}function qM(n,t,e,i,s){const r=Math.hypot(e[0]-n.pos[0],e[1]-n.pos[1]);return{from:n.pos,to:e,len:r,carry:Math.max(0,r-i),bulge:t.bulge*r,peak:t.peak,trees:!s}}function YM(n,t,e=Qe){const i=Nf(n,t,e),s=[n.pos[0]+i.ux*i.length,n.pos[1]+i.uy*i.length],r=qM(n,i,s,i.length*i.share,t.kind==="short"),a=GM(n.geo,r,e),l=Math.min(r.carry,a.at)/r.len,o=r.bulge*4*l*(1-l);return{path:r,stop:a,landing:[n.pos[0]+i.ux*l*r.len+i.uy*o,n.pos[1]+i.uy*l*r.len-i.ux*o],toPin:Math.hypot(a.p[0]-n.pin[0],a.p[1]-n.pin[1])}}function ZM(n){const t=on(n),e=(n.pin[0]-n.pos[0])/t,i=(n.pin[1]-n.pos[1])/t,[s,r]=n.geo.hole.green.tilt,a=Math.sin(r*$a),l=Math.cos(r*$a);return{feet:t*3,ux:e,uy:i,down:s*(a*e+l*i),right:s*(a*i-l*e)}}let $l=null,Xl=!1;const KM=new URLSearchParams(location.search).get("mute")==="1",QM=n=>{Xl=!KM,Xl?$l?.resume():$l?.suspend()};function Qi(n,t,e,i,s,r,a=i){const l=Math.ceil(n.sampleRate*e),o=n.createBuffer(1,l,n.sampleRate),c=o.getChannelData(0);for(let d=0;d<l;d++)c[d]=Math.random()*2-1;const h=n.createBufferSource(),f=n.createBiquadFilter(),u=n.createGain();h.buffer=o,f.type="bandpass",f.frequency.setValueAtTime(i,t),f.frequency.exponentialRampToValueAtTime(a,t+e),f.Q.value=s,u.gain.setValueAtTime(r,t),u.gain.exponentialRampToValueAtTime(8e-4,t+e),h.connect(f).connect(u).connect(n.destination),h.start(t)}function pn(n,t,e,i,s,r=e){const a=n.createOscillator(),l=n.createGain();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(r,t+i),l.gain.setValueAtTime(s,t),l.gain.exponentialRampToValueAtTime(8e-4,t+i),a.connect(l).connect(n.destination),a.start(t),a.stop(t+i)}function ti(n){if(!Xl)return;const t=$l??=new AudioContext,e=t.currentTime+.005;switch(t.state==="suspended"&&t.resume(),n){case"tick":pn(t,e,900,.04,.05);break;case"last5":pn(t,e,660,.07,.07);break;case"card":pn(t,e,420,.06,.04);break;case"wood":Qi(t,e,.09,2400,1.2,.5,900),pn(t,e,210,.09,.3,120);break;case"iron":Qi(t,e,.07,3400,1.6,.45,1500),pn(t,e,320,.06,.18,200);break;case"wedge":Qi(t,e,.1,1900,1,.35,700);break;case"putter":pn(t,e,1250,.05,.12,900);break;case"turf":pn(t,e,120,.12,.35,60),Qi(t,e,.08,500,.8,.15);break;case"sand":Qi(t,e,.28,1500,.6,.3,600);break;case"trees":Qi(t,e,.4,3200,.6,.22,1800),pn(t,e,260,.07,.25,180);break;case"water":pn(t,e,240,.22,.3,720),Qi(t,e+.03,.45,900,.6,.25,400);break;case"holed":[0,.07,.13,.18].forEach((i,s)=>pn(t,e+i,520-s*40,.05,.16));break;case"big":[523,659,784].forEach((i,s)=>pn(t,e+s*.09,i,.35,.12));break;case"win":[523,659,784,1046].forEach((i,s)=>pn(t,e+s*.12,i,.5,.13));break;case"loss":[440,392].forEach((i,s)=>pn(t,e+s*.18,i,.4,.1));break}}function Si(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const xa=(n,t,e)=>{let i=Math.imul(n,374761393)^Math.imul(t,668265263)^Math.imul(e,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},dh=n=>n*n*n*(n*(n*6-15)+10);function gr(n,t,e=1,i=0){const s=Math.floor(n),r=Math.floor(t),a=dh(n-s),l=dh(t-r),o=i?d=>(d%i+i)%i:d=>d,c=xa(o(s),o(r),e),h=xa(o(s+1),o(r),e),f=xa(o(s),o(r+1),e),u=xa(o(s+1),o(r+1),e);return c+(h-c)*a+(f-c)*l+(c-h-f+u)*a*l}function ph(n,t,e=4,i=1,s=0){let r=.5,a=0,l=0;for(let o=0;o<e;o++)a+=r*gr(n,t,i+o*17,s),l+=r,r*=.5,n*=2,t*=2,s*=2;return a/l}const Vt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Cn=(n,t,e)=>{const i=Vt((e-n)/(t-n));return i*i*(3-2*i)},Kt=(n,t,e)=>n+(t-n)*e,Uf=[31,17],Ff=[6,7],Of=[.4,.18],JM=6,Xo=[-.58,-.5,.46],jM=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){const[a,l]=n[s],[o,c]=n[r];l>e!=c>e&&t<(o-a)*(e-l)/(c-l)+a&&(i=!i)}return i},mh=(n,t,e,i,s)=>{i=Vt(i,0,t-1.001),s=Vt(s,0,e-1.001);const r=i|0,a=s|0,l=i-r,o=s-a,c=a*t+r;return Kt(Kt(n[c],n[c+1],l),Kt(n[c+t],n[c+t+1],l),o)},tS=n=>(t,e)=>{const i=n.detail,s=(t-i.x0)*i.k-.5,r=(e-i.y0)*i.k-.5,a=Math.min(s,r,i.n-1-s,i.n-1-r)/i.k,l=mh(n.HT,n.W,n.L,t-n.B.x0-.5,e-n.B.y0-.5);return a<=0?l:Kt(l,mh(i.DH,i.n,i.n,s,r),Cn(0,3,a))},eS=(n,t,e)=>{let i=1;for(;i<n.length-1&&t[i]<e;)i++;const s=(e-t[i-1])/(t[i]-t[i-1]);return[Kt(n[i-1][0],n[i][0],s),Kt(n[i-1][1],n[i][1],s)]};function nS(n,t){const e=(i,s)=>Vt(Math.floor(s-n.B.y0),0,n.L-1)*n.W+Vt(Math.floor(i-n.B.x0),0,n.W-1);return{...n,H:t,hAt:tS(n),at:i=>eS(n.ext,n.len,i),sd:(i,s)=>{const r=e(i,s)*4;return{fair:n.A[r],green:n.A[r+1],bunk:n.A[r+2],water:n.A[r+3],s:n.K[r],lat:n.K[r+1],can:n.K[r+2],tee:n.K[r+3]}},level:(i,s)=>n.LV[e(i,s)]}}const gh=n=>new Ft(n),Ii=(n,t,e)=>new F(n,t,-e),Ji=Ii(Xo[0],Xo[2],Xo[1]).normalize(),He={uSun:{value:Ji},uSunCol:{value:new Ft(1,.83,.57).multiplyScalar(4.5)},uSky:{value:new Ft(.42,.6,1).multiplyScalar(.78)},uGnd:{value:new Ft(.23,.27,.12).multiplyScalar(.9)},uHazeCool:{value:gh("#b4cbdb")},uHazeWarm:{value:gh("#f1dcb6")},uHazeD:{value:8e-4},uHazeOn:{value:1},uMist:{value:0},uTime:{value:0},uClr:{value:new re(0,0,0,0)},uWind:{value:.3}},ss=`
uniform vec3 uSun,uSunCol,uSky,uGnd,uHazeCool,uHazeWarm;uniform float uHazeD,uHazeOn,uTime,uWind,uMist;
vec3 haze(vec3 c,vec3 w){vec3 d=w-cameraPosition;float L=length(d);vec3 v=d/L;
 float f=1.-exp(-pow(L*uHazeD,1.4));float s=pow(max(dot(v,uSun)*.5+.5,0.),5.);
 c=mix(c,mix(uHazeCool,uHazeWarm,s*.7)*.80,f*uHazeOn);
 if(uMist>0.)c=mix(c,vec3(.62,.75,.74)*(1.+.5*s),uMist*uHazeOn*(1.-exp(-pow(L*.0082,2.6)))*mix(.50,.04,smoothstep(-2.,21.,w.y-cameraPosition.y)));
 return c;}
vec3 skyCol(vec3 v){float y=max(v.y,0.);
 vec3 c=mix(vec3(.50,.74,1.02),vec3(.07,.25,.80),pow(smoothstep(0.,.62,y),.55))*1.18;
 float s=max(dot(v,uSun),0.);c+=vec3(1.,.86,.62)*(pow(s,8.)*.16+pow(s,220.)*2.);return c;}
`,rs=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function iS(){const n=Gt,t=n.shadowmap_pars_fragment,e=t.indexOf("float phi = interleavedGradientNoise"),i=t.indexOf(") * 0.2;",e);e>0&&i>e&&(n.shadowmap_pars_fragment=`${t.slice(0,e)}shadow = 0.0; for (int sy = -1; sy <= 1; sy ++) for (int sx = -1; sx <= 1; sx ++) { vec2 so = vec2(float(sx), float(sy)); shadow += texture(shadowMap, vec3(shadowCoord.xy + so * radius * 0.62, shadowCoord.z)) * (2.0 - abs(so.x)) * (2.0 - abs(so.y)) / 16.0; }${t.slice(i+8)}`);const s="vec3 CustomToneMapping( vec3 color ) { return color; }";n.tonemapping_pars_fragment=n.tonemapping_pars_fragment.replace(s,"vec3 CustomToneMapping( vec3 color ) { color=AgXToneMapping(color);color=pow(max(color,vec3(0.)),vec3(1.20))*1.22;float l=dot(color,vec3(.2126,.7152,.0722));return clamp(mix(vec3(l),color,1.10),0.,1.); }")}const Pc=(n,t)=>(n.minFilter=Bi,n.magFilter=Ve,n.generateMipmaps=!0,n.anisotropy=t,n.needsUpdate=!0,n);function sS(){const t=new Uint8Array(1048576);for(let i=0;i<512;i++)for(let s=0;s<512;s++){const r=s/512,a=i/512,l=(i*512+s)*4,o=gr(r*32,a*32,40,32);t[l]=255*Vt(.5+(.65*gr(r*128+o*2,a*64,41,64)+.35*gr(r*256,a*128,42,128)-.5)*1.25),t[l+1]=255*Vt(.5+(ph(r*16,a*16,4,43,16)-.5)*1.7),t[l+2]=255*Vt(.5+(ph(r*5,a*5,4,44,5)-.5)*1.9),t[l+3]=255*gr(r*256,a*256,45,256)}const e=new Zs(t,512,512);return e.wrapS=e.wrapT=Er,Pc(e,8)}const Bf=n=>{const t=document.createElement("canvas");return t.width=t.height=n,[t,t.getContext("2d",{willReadFrequently:!0})]};function rS(n){const[,t]=Bf(n),e=Si(12),i=n/1024;t.fillStyle="rgb(52,128,20)",t.fillRect(0,0,n,n),t.lineCap="round";const s=15e3;for(let o=0;o<s;o++){const c=o/s,h=e()*n,f=e()*n,u=(e()-.5)*2.5-1.57+(e()<.12?2:0),d=(13+e()*25)*i,g=(e()-.5)*.9,x=60+c*105+(e()-.5)*80;t.lineWidth=(1.5+e()*1.7)*i,t.strokeStyle=`rgb(${x|0},${e()*255|0},${c*255|0})`;for(const m of[0,h<45*i?n:h>n-45*i?-n:NaN])for(const p of[0,f<45*i?n:f>n-45*i?-n:NaN]){if(Number.isNaN(m)||Number.isNaN(p))continue;const _=h+m,b=f+p;t.beginPath(),t.moveTo(_,b),t.quadraticCurveTo(_+Math.cos(u)*d*.55,b+Math.sin(u)*d*.55,_+Math.cos(u+g)*d,b+Math.sin(u+g)*d),t.stroke()}}const r=new Uint8Array(t.getImageData(0,0,n,n).data.buffer.slice(0));let a=0;for(let o=0;o<r.length;o+=4)a+=r[o];a/=r.length/4;for(let o=0;o<r.length;o+=4)r[o]=Vt(r[o]/a*127.5,0,255);const l=new Zs(r,n,n);return l.wrapS=l.wrapT=Er,Pc(l,16)}function aS(){const[,e]=Bf(1024),i=Si(5),s=(h,f,u)=>{e.save(),e.beginPath(),e.rect(h*512,f*512,512,512),e.clip(),e.translate(h*512+512/2,f*512+512/2),u(),e.restore()};s(0,0,()=>{const h=[];e.strokeStyle="#4b3a28",e.lineCap="round";for(let f=0;f<9;f++){const u=f/9*6.283+i()*.5,d=110+i()*100,g=Math.cos(u)*d*.5,x=Math.sin(u)*d*.5;e.lineWidth=4,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(g+8,x-8,Math.cos(u)*d,Math.sin(u)*d),e.stroke(),h.push([Math.cos(u)*d,Math.sin(u)*d,u],[g,x,u+.6])}for(let f=0;f<6;f++)h.push([(i()-.5)*70,(i()-.5)*70,i()*6]);h.forEach(([f,u,d],g)=>{for(let x=0;x<46;x++){const m=d+(i()+i()+i()-1.5)*2.5,p=34+i()*34,_=x/46,b=11+_*15+i()*12,y=74+i()*26+g%3*4;e.strokeStyle=`hsl(${y} ${34+i()*18}% ${b}%)`,e.lineWidth=1.1+i()*1.1,e.beginPath(),e.moveTo(f,u),e.quadraticCurveTo(f+Math.cos(m)*p*.6,u+Math.sin(m)*p*.6,f+Math.cos(m+.14)*p,u+Math.sin(m+.14)*p+3),e.stroke()}})});const r=(h,f,u,d)=>{for(let g=0;g<f;g++){const x=i()*6.283,m=Math.sqrt(i())*d*(.8+.2*Math.sin(x*5+1)),p=u*(.6+i()*.8);e.save(),e.translate(Math.cos(x)*m,Math.sin(x)*m),e.rotate(i()*6.283),e.fillStyle=h(g/f),e.beginPath(),e.ellipse(0,0,p,p*.46,0,0,6.283),e.fill(),e.restore()}};s(1,0,()=>r(h=>`hsl(${78+i()*28} ${32+i()*16}% ${9+h*17+i()*8}%)`,1500,8.5,232)),s(0,1,()=>{r(()=>`hsl(${88+i()*20} 36% ${10+i()*13}%)`,950,9,215);for(let h=0;h<330;h++){const f=i()*6.283,u=Math.sqrt(i())*212,d=Math.cos(f)*u,g=Math.sin(f)*u,x=52+i()*44,m=.7+i()*.6;for(let p=0;p<5;p++)e.fillStyle=`hsl(0 0% ${x-p*3}%)`,e.beginPath(),e.ellipse(d+Math.cos(p*1.257)*5.4*m,g+Math.sin(p*1.257)*5.4*m,6.4*m,4.6*m,p*1.257,0,6.283),e.fill();e.fillStyle="hsl(0 0% 34%)",e.beginPath(),e.arc(d,g,1.8,0,7),e.fill()}}),s(1,1,()=>{e.fillStyle="#6b5644",e.fillRect(-512/2,-512/2,512,512);for(let h=0;h<1700;h++){const f=(i()-.5)*512,u=(i()-.5)*512,d=12+i()*34;e.fillStyle=`hsl(${16+i()*14} ${16+i()*18}% ${13+i()*36}%)`,e.beginPath(),e.ellipse(f,u,2.5+i()*6,d*.5,0,0,6.283),e.fill()}});const a=e.getImageData(0,0,1024,1024),l=a.data,o=[[46,60,24],[58,80,32],[140,140,140],[107,86,68]];for(let h=0;h<1024;h++)for(let f=0;f<1024;f++){const u=(h*1024+f)*4,d=(f>=512?1:0)+(h>=512?2:0);l[u+3]<24&&(l[u]=o[d][0],l[u+1]=o[d][1],l[u+2]=o[d][2],l[u+3]=0)}const c=new Zs(new Uint8Array(l.buffer.slice(0)),1024,1024);return c.colorSpace=mn,Pc(c,4)}const oS=84,lS=n=>n<25?13:n<125?36:43,Xa=(n,t)=>n[0].y+(n[n.length-1].y-n[0].y)*t/Math.max(1,n.length-1),cS=n=>n.total>0&&n.carry>0&&n.total-n.carry>n.total*.25;function uS(n,t,e,i,s,r){const a=new F;let l=0,o=60;for(let c=0;c<18;c++){const h=(l+o)/2;a.set(t,e+h,i).project(n),(1-a.y)/2*s>r?l=h:o=h}return l}function hS(n,t,e,i,s,r=oS){let a=1,l=0;for(const o of t){const c=o.pts.length;if(c<3)continue;const h=o.pts.map((u,d)=>u.y-Xa(o.pts,d)),f=Math.max(1,...h);for(let u=1;u<16;u++){const d=Math.round((c-1)*u/16),g=o.pts[d];h[d]>f*.05&&(a=Math.min(a,uS(n,g.x,Xa(o.pts,d),g.z,e,r)/(lS(o.carry)*h[d]/f)))}l=Math.max(l,fS(o.pts,i,s))}return Math.min(1,Math.max(.08,a,l))}function fS(n,t,e){let i=0;return n.forEach((s,r)=>{const a=e(s.x,-s.z),l=Xa(n,r),o=t(s.x,-s.z)+a+1;a&&s.y>o&&s.y-l>2&&(i=Math.max(i,(o-l)/(s.y-l)))}),i}function dS(n,t,e){return n.map((i,s)=>{const r=Xa(n,s),a=r+(i.y-r)*t;return i.clone().setY(s&&s<n.length-1?Math.max(a,Math.min(i.y,e(i.x,-i.z)+.15)):i.y)})}function kf(n,t,e){if(!t.length)return[];const i=n.hAt,s=t[0],r=t[t.length-1],a=i(s[0],s[1])-e(s[0],s[1]),l=i(r[0],r[1])-e(r[0],r[1]),o=t.map((f,u)=>Ii(f[0],Math.max(f[2]+Kt(a,l,u/Math.max(1,t.length-1)),Math.min(i(f[0],f[1]),f[2]+3))+.04,f[1]));if(o.length>60)return o;const c=[o[0]],h=f=>f>0&&f<o.length-1&&o[f].y<=o[f-1].y&&o[f].y<=o[f+1].y;for(let f=1;f<o.length;f++){const u=o[f-1],d=o[f],g=f<2||h(f-1)?u.clone().multiplyScalar(2).sub(d):o[f-2],x=f>o.length-2||h(f)?d.clone().multiplyScalar(2).sub(u):o[f+1],m=new zp([g,u,d,x]);for(let p=1;p<=4;p++)c.push(m.getPoint((1+p/4)/3))}return c}const Lc=Math.PI/180,hs=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),zf=n=>Math.atan2(Math.sin(n),Math.cos(n)),Hf=(n,t,e)=>.5-.5*(Math.tan(n)/Math.tan(t*Lc/2))-e;function qa(n,t,e,i,s,r,a=0){const l=r==="tee",o=Math.max(0,a-8),c=r==="trees",h=(l?13:c?15:i>60?12.5:Kt(8,11,Cn(12,60,i)))+o,f=1-Cn(640,800,s.h),u=(l?2.9:c?5.6:i>60?2.7:2.5)*(1-.18*f)+o*.16,d=(l?46:i>60?37:41)+(l?2:5)*f+Math.min(8,a)+Vt((a-55)/3,0,9),g=n.course.hAt(...t),x=t[0]-Math.sin(e)*h+Math.cos(e)*(l?.45:.9),m=t[1]-Math.cos(e)*h-Math.sin(e)*(l?.45:.9),p=new F(x,Math.max(g+u,n.course.hAt(x,m)+1.5),-m),_=Math.atan2(g-p.y,h),b=-3.5*Lc,y=(s.h-s.panel-30)/s.h;return{eye:p,yaw:e,pitch:b,fov:d,lift:Vt(Hf(_-b,d,y),-.35,.35)}}const pS=.34,mS=(n,t)=>n*3<4||Math.abs(t)<=.4?0:-Math.sign(t)*n*Math.min(.06,.01*Math.abs(t));function ql(n,t,e,i){const s=Math.hypot(e[0]-t[0],e[1]-t[1]),r=hs(t,e),a=5.2+s*.3,l=52,o=(i.h-i.panel-34)/i.h,c=a*2*Math.tan(l*Lc/2)*(o-pS)*.97,h=n.course.hAt(...t),f=t[0]-Math.sin(r)*a,u=t[1]-Math.cos(r)*a,d=new F(f,Math.max(h+c,n.course.hAt(f,u)+1.6),-u),g=Math.atan2(h-d.y,a),x=g*.55;return{eye:d,yaw:r,pitch:x,fov:l,lift:Vt(Hf(g-x,l,o),-.35,.35)}}function Ya(n,t,e,i=.5){const s=t.x-n.x,r=-(t.z-n.z),a=Math.hypot(s,r)||.01;return{eye:n,yaw:Math.atan2(s,r),pitch:Math.atan2(t.y-n.y,a),fov:e,lift:.5-i}}function La(n,t,e){return{eye:n.eye.clone().lerp(t.eye,e),yaw:n.yaw+zf(t.yaw-n.yaw)*e,pitch:Kt(n.pitch,t.pitch,e),fov:Kt(n.fov,t.fov,e),lift:Kt(n.lift,t.lift,e)}}function Gf(n,t,e){const i=Ff[n.kind]*n.scale*n.wide,s=Uf[n.kind]*n.scale,r=n.h+s*Of[n.kind],a=n.h+s,l=t.x,o=-t.z,c=e.x-l,h=-e.z-o,f=c*c+h*h||1;if(Math.hypot(n.x-l,n.y-o)<i+1&&t.y>r-1&&t.y<a+1)return!0;for(let u=0,d=((n.x-l)*c+(n.y-o)*h)/f;u<5;u++){const g=Vt(d+(u-2)*i*.4/Math.sqrt(f),0,1),x=Kt(t.y,e.y,g);if(Math.hypot(n.x-l-c*g,n.y-o-h*g)<i*.9&&x>r&&x<a)return!0}return!1}function Yl(n,t,e){let i=0;const s=Math.atan2(e.x-t.x,t.z-e.z);for(const r of n.trees){const a=r.x-t.x,l=r.y+t.z,o=Math.hypot(a,l);if(o>45)continue;const c=Ff[r.kind]*r.scale*r.wide,h=r.h+Uf[r.kind]*r.scale*Of[r.kind];Gf(r,t,e)?i+=o<c+1?4:2:o<c+14&&Math.abs(zf(Math.atan2(a,l)-s))<.5&&t.y>h-4&&(i+=1.2*(1-(o-c)/14))}return i}function gS(n,t,e,i,s){const r=Math.hypot(t[0]-e[0],t[1]-e[1]),a=Math.hypot(i[0]-t[0],i[1]-t[1]),l=a>3&&a<r*1.4?hs(t,i):hs(e,t),o=Vt(r*.16,7,24),c=Vt(r*.055,3,11),h=n.course.hAt(...t),f=new F(t[0],h,-t[1]);let u=f,d=1/0;for(const g of[1,.72,.5])for(const x of[1,.6,1.5])for(const m of[0,.3,-.3,.6,-.6,1,-1]){const p=t[0]-Math.sin(l+m)*o*g,_=t[1]-Math.cos(l+m)*o*g,b=new F(p,Math.max(h,n.course.hAt(p,_))+Math.max(2.4,c*x),-_),y=Math.abs(m)*.9+(1-g)*1.2+Math.abs(x-1)*.8;if(y>=d)continue;const A=y+Yl(n.course,b,f);A<d&&(d=A,u=b)}if(d>=2)for(const g of[.35,.5,.8,1.2])for(const x of[.4,.8,2,3])for(let m=0;m<16;m++){const p=((m>>1)+.5)*.39*(m%2?-1:1),_=t[0]-Math.sin(l+p)*o*g,b=t[1]-Math.cos(l+p)*o*g,y=new F(_,Math.max(h,n.course.hAt(_,b))+Math.max(2.2,c*x),-b),A=Math.abs(p)*.5+Math.abs(1-g)+Math.abs(x-1)*.4;if(A>=d)continue;const S=A+Yl(n.course,y,f);S<d&&(d=S,u=y)}return Ya(u,f,42,Vt((s.h-s.panel)/s.h-.16,.3,.62))}function vS(n,t,e){const i=n.H.green.c,s=[...n.pts.map(r=>[r[0],r[1],20]),[i[0],i[1],24],...n.H.fairway.map(r=>[r[0],r[1],r[2]+6]),...n.H.bunkers.map(r=>[r[0],r[1],Math.max(r[2],r[3])+3]),[0,0,14]];return Wf(s,Math.atan2(i[0],i[1]),t,e)}const Vf=(n,t,e,i,s,r)=>Wf([[t[0],t[1],8],[n.H.green.c[0],n.H.green.c[1],Math.max(n.H.green.a,n.H.green.b)+5],...i.map(a=>[a[0],a[1],6])],hs(t,e),s,r);function Wf(n,t,e,i){const s=Math.cos(t),r=Math.sin(t),a=[],l=[];for(const[x,m,p]of n){const _=x*s-m*r,b=x*r+m*s;a.push(_-p,_+p),l.push(b-p,b+p)}const o=Math.min(...a),c=Math.max(...a),h=Math.min(...l),f=Math.max(...l),u=Math.max((f-h)/(1-i.top-i.bottom),(c-o)/(1-2*i.side)/e),d=(o+c)/2,g=h+u*(.5-i.bottom)+(u*(1-i.top-i.bottom)-(f-h))*-.5;return{cx:d*s+g*r,cy:-d*r+g*s,rot:t,span:u}}const Dc=(n,t,e,i)=>{const s=e-n.cx,r=i-n.cy,a=Math.cos(n.rot),l=Math.sin(n.rot);return[.5+(s*a-r*l)/(n.span*t),.5-(s*l+r*a)/n.span]};function Ic(n,t,e,i){n.position.copy(t.eye),n.rotation.order="YXZ",n.rotation.set(t.pitch,-t.yaw,0),n.fov=t.fov,n.aspect=e/i,n.clearViewOffset(),t.lift&&n.setViewOffset(e,i,0,t.lift*i,e,i),n.updateProjectionMatrix(),n.updateMatrixWorld()}const lr=new Map,qo=new Map;let _a=null;function xS(n){let t=lr.get(n);return t||(_a||(_a=new Worker(new URL(""+new URL("build-worker-DcETafjP.js",import.meta.url).href,import.meta.url),{type:"module"}),_a.onmessage=e=>{qo.get(e.data.id)?.(nS(e.data,Wa[e.data.id])),qo.delete(e.data.id)}),t=new Promise(e=>qo.set(n,e)),lr.set(n,t),_a.postMessage(n),lr.size>4&&lr.delete(lr.keys().next().value),t)}const cr=(n,t,e)=>{const i=new Uint16Array(n.length);for(let r=0;r<n.length;r++)i[r]=em.toHalfFloat(n[r]);const s=new Zs(i,t,e,Gn,$n);return s.minFilter=s.magFilter=Ve,s.needsUpdate=!0,s};function vh(n,t,e,i,s){const r=new Float32Array(t*e*4),a=s/2;for(let l=0;l<e;l++)for(let o=0;o<t;o++){const c=l*t+o,h=n[l*t+Math.max(0,o-1)],f=n[l*t+Math.min(t-1,o+1)],u=n[Math.max(0,l-1)*t+o],d=n[Math.min(e-1,l+1)*t+o],g=(h-f)/2*i,x=(d-u)/2*i,m=1/Math.hypot(g,1,x);let p=0;for(const[_,b]of[[-s,0],[s,0],[0,-s],[0,s],[-a,-a],[a,a],[a,-a],[-a,a]])p+=n[Vt(l+b,0,e-1)*t+Vt(o+_,0,t-1)];r[c*4]=g*m,r[c*4+1]=x*m,r[c*4+2]=n[c],r[c*4+3]=Vt(1-(p/8-n[c])*.5,.42,1)}return r}const _S=n=>({A:cr(n.A,n.W,n.L),M:cr(n.K,n.W,n.L),N:cr(vh(n.HT,n.W,n.L,1,6),n.W,n.L),DA:cr(n.detail.D,n.detail.n,n.detail.n),DN:cr(vh(n.detail.DH,n.detail.n,n.detail.n,n.detail.k,14),n.detail.n,n.detail.n)}),Tn={uZ:{value:new re},uZd:{value:new re(1,0,0,0)},uArrows:{value:0}},$f=`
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
 float farN=smoothstep(26.,58.,dist);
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
 float nearF=1.-smoothstep(14.,60.,dist),midF=1.-smoothstep(60.,240.,dist);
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
`,Nc=(n,t,e)=>({tMA:{value:t.A},tMM:{value:t.M},tMN:{value:t.N},tDA:{value:t.DA},tDN:{value:t.DN},tNz:{value:e.noise},tTf:{value:e.turf},uB:{value:new re(n.B.x0,n.B.y0,n.W,n.L)},uDB:{value:new re(n.detail.x0,n.detail.y0,n.detail.r*2,(n.seed*.618%1+1)%1)},uFall:{value:new re(n.tilt[0],n.tilt[1],n.tilt[2],0)}});function MS(n,t,e,i,s){const r=new zn,a=n.B,l=new bc({color:16777215});l.defines={TIER:i},l.onBeforeCompile=u=>{Object.assign(u.uniforms,He,Tn,Nc(n,t,e)),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
`+ss+$f).replace("#include <map_fragment>","vec2 P=vec2(vWP.x,-vWP.z);float dist=length(cameraPosition-vWP);vec3 Vw=normalize(cameraPosition-vWP);Surf sf=surf(P,Vw,dist);vec2 st=maskN(P).xy;float sl=smoothstep(.16,.42,length(st))*smoothstep(30.,80.,dist)*sf.grass*(1.-sf.sand)*(1.-sf.green);sf.c=mix(sf.c,S(56.,78.,25.),sl*.7);sf.bump*=1.-sl*.8;sf.c*=mix(1.,.34,smoothstep(.5,.8,length(st))*(1.-sf.sand));diffuseColor.rgb=sf.c;").replace("#include <normal_fragment_begin>","vec4 nh=maskN(P);vec3 wn=vec3(nh.x,0.,nh.y);wn.xz*=1.+sf.green*4.5+sf.sand*1.1;wn.xz+=sf.bump*(1.-smoothstep(120.,500.,dist));wn.y=sqrt(max(.05,1.-dot(nh.xy,nh.xy)));wn=normalize(wn);vec3 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
      float shade=mix(1.12,1.75,smoothstep(.15,.95,sf.can)*(1.-sf.sand))*mix(mix(nh.w,1.,.25),nh.w*1.02,sf.sand);
      float graz=pow(1.-max(dot(wn,Vw),0.),3.),bk=pow(max(dot(-Vw,uSun),0.),2.);
      vec3 open=sf.c*directionalLights[0].color*max(dot(normal,directionalLights[0].direction),0.)*RECIPROCAL_PI;
      outgoingLight=mix(reflectedLight.directDiffuse,open,sf.green*.5)*mix(1.,.86,sf.can)*(1.+sf.grass*(graz*.20+bk*.35))+reflectedLight.indirectDiffuse*shade+sf.c*sf.grass*graz*uSky*.10;
      outgoingLight+=max(open-reflectedLight.directDiffuse,vec3(0.))*vec3(.14,.17,.30)*(1.-smoothstep(60.,220.,dist)*.6);
      float px=(fwidth(P.x)+fwidth(P.y))*.32;
      if(uArrows>0.)outgoingLight=mix(outgoingLight,vec3(1.15),arrows(P,px,dist)*smoothstep(0.,1.,sf.green)*uArrows*.40);
      vec4 zn=mark(P,px);outgoingLight=mix(outgoingLight,zn.rgb*1.25,zn.a);
      outgoingLight=haze(outgoingLight,vWP);
      #include <opaque_fragment>`)};const o=n.detail,c=34,h=4,f=new Map;for(let u=a.y0;u<a.y1;u+=c)for(let d=a.x0;d<a.x1;d+=c){const g=Math.min(c,a.x1-d),x=Math.min(c,a.y1-u);let m=s;for(let M=0;M<=x;M+=2)for(let R=0;R<=g;R+=2){const T=n.sd(d+R,u+M),C=d+R-o.x0,D=u+M-o.y0;(T.water<7||T.bunk<4||T.green<12||T.tee<5)&&(m=Math.min(m,1)),i>0&&(T.bunk<2||T.green<2)&&C>0&&C<o.r*2&&D>0&&D<o.r*2&&(m=.5)}const p=Math.ceil(g/m),_=Math.ceil(x/m),b=p+3,y=`${Math.floor((d-a.x0)/c/h)},${Math.floor((u-a.y0)/c/h)}`,{p:A,ix:S}=f.get(y)??f.set(y,{p:[],ix:[]}).get(y),v=A.length/3;for(let M=-1;M<=_+1;M++)for(let R=-1;R<=p+1;R++){const T=M<0||R<0||M>_||R>p,C=d+Math.min(g,Vt(R,0,p)*m),D=u+Math.min(x,Vt(M,0,_)*m);A.push(C,n.hAt(C,D)-(T?1.2:0),-D)}for(let M=0;M<_+2;M++)for(let R=0;R<p+2;R++){const T=v+M*b+R;S.push(T,T+1,T+b,T+1,T+b+1,T+b)}}for(const{p:u,ix:d}of f.values()){const g=new be;g.setAttribute("position",new Jt(u,3)),g.setAttribute("normal",new Jt(new Float32Array(u.length).map((m,p)=>p%3===1?1:0),3)),g.setIndex(d);const x=new ae(g,l);x.receiveShadow=!0,r.add(x)}return r}function SS(n,t,e,i,s,r,a,l,o){const c=Si(9),h=new vf,f=[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0];h.setAttribute("position",new Jt([-.5,0,0,.5,0,0,-.3,.55,0,.3,.55,0,0,1,0],3)),h.setAttribute("normal",new Jt(f,3)),h.setIndex([0,1,2,2,1,3,2,3,4]);const u=[],d=[],g=Math.atan2(r[1],r[0]);for(let p=0;p<a;p++){const _=1.2+l*c()**1.35,b=g+(c()-.5)*o,y=i+Math.cos(b)*_,A=s+Math.sin(b)*_,S=n.sd(y,A),v=c(),M=c(),R=Math.sin(y*2.1+A)*Math.sin(A*1.7-y*.6);if(S.bunk<.4||S.water<.8||S.green<.1||S.can>.5&&v<.7)continue;const T=S.tee<.1||S.fair<0,C=T?_>17?0:.016+v*.018:S.green<3?.022:Kt(.05,.14,v)*(1+.45*R)*Cn(-.1,1.4,Math.min(S.tee,S.fair));C<=.004||(u.push(y,n.hAt(y,A)-.01,-A,C),d.push(c()*6.28,(T?.006:.012)*(1+_*.075),M,c()))}h.setAttribute("aO",new fi(new Float32Array(u),4)),h.setAttribute("aS",new fi(new Float32Array(d),4)),h.instanceCount=u.length/4;const x=new bc({side:Re});x.defines={TIER:1},x.onBeforeCompile=p=>{Object.assign(p.uniforms,He,Tn,Nc(n,t,e)),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aO,aS;uniform float uTime,uWind;varying vec3 vWP;varying vec2 vT;`).replace("#include <begin_vertex>",`float cs=cos(aS.x),sn=sin(aS.x);vec2 ln=vec2(cos(aS.z*6.28),sin(aS.z*6.28))*aO.w*.55*position.y*position.y;ln.x+=sin(uTime*1.7+aO.x*.6+aO.z*.4)*aO.w*(.05+uWind*.25)*position.y;
       vec3 transformed=vec3(aO.x+position.x*aS.y*cs+ln.x,aO.y+position.y*aO.w,aO.z+position.x*aS.y*sn+ln.y);vWP=transformed;vT=vec2(position.y,aS.w);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec2 vT;
`+ss+$f).replace("#include <map_fragment>","vec2 P=vec2(vWP.x,-vWP.z);vec3 Vw=normalize(cameraPosition-vWP);Surf sf=surf(P,Vw,70.);diffuseColor.rgb=sf.c*mix(.72,1.42,vT.x)*mix(.78,1.18,vT.y)*mix(vec3(1.),vec3(1.22,1.08,.66),step(.93,vT.y));").replace("#include <normal_fragment_begin>","vec3 wn=normalize(vec3(0.,1.,0.)+(vec3(sin(vT.y*40.),0.,cos(vT.y*40.)))*.45);vec3 normal=normalize((viewMatrix*vec4(wn,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`outgoingLight*=1.+.3*vT.x*pow(max(dot(-Vw,uSun),0.),2.);outgoingLight=haze(outgoingLight,vWP);
#include <opaque_fragment>`)};const m=new ae(h,x);return m.frustumCulled=!1,m.receiveShadow=!0,m}function yS(n,t,e,i={}){const s=n.length,r=new Float32Array(s*6),a=new Float32Array(s*6),l=new Float32Array(s*6),o=new Float32Array(s*6),c=[];let h=0;const f=n.map((x,m)=>m?h+=x.distanceTo(n[m-1]):0);n.forEach((x,m)=>{const p=n[Math.max(0,m-1)],_=n[Math.min(s-1,m+1)];for(let b=0;b<2;b++){const y=m*2+b;r.set([x.x,x.y,x.z],y*3),a.set([p.x,p.y,p.z],y*3),l.set([_.x,_.y,_.z],y*3),o.set([b*2-1,f[m]/(h||1),f[m]],y*3)}if(m){const b=m*2;c.push(b-2,b-1,b,b-1,b+1,b)}});const u=new be;u.setAttribute("position",new Mn(r,3)),u.setAttribute("aA",new Mn(a,3)),u.setAttribute("aB",new Mn(l,3)),u.setAttribute("aS",new Mn(o,3)),u.setIndex(c);const d=new zn,g=[];for(const[x,m,p]of[[t+1.8,657930,i.edge??.3],[t,e,1]]){const _=new $e({transparent:!0,depthTest:!1,side:Re,defines:i.dash?{DASH:1}:{},uniforms:{uR:{value:new Bt(1,1)},uW:{value:x},uC:{value:new Ft(m)},uA:{value:p},uHead:{value:1}},vertexShader:`attribute vec3 aA,aB,aS;uniform vec2 uR;uniform float uW;varying vec3 vS;void main(){mat4 m=projectionMatrix*viewMatrix;vec4 c=m*vec4(position,1.),a=m*vec4(aA,1.),b=m*vec4(aB,1.);
       vec2 d=(b.xy/max(b.w,.01)-a.xy/max(a.w,.01))*uR;d=length(d)>1e-5?normalize(d):vec2(0.,1.);vS=aS;c.xy+=vec2(-d.y,d.x)*aS.x*uW/uR*c.w;gl_Position=c;}`,fragmentShader:`uniform vec3 uC;uniform float uA,uHead;varying vec3 vS;void main(){if(vS.y>uHead)discard;
       #ifdef DASH
       if(fract(vS.z/9.)>.62)discard;
       #endif
       gl_FragColor=vec4(uC,uA*(1.-smoothstep(.55,1.,abs(vS.x)))*smoothstep(.0,.15,vS.y));
       #include <colorspace_fragment>
       }`}),b=new ae(u,_);b.frustumCulled=!1,b.renderOrder=5,g.push(_),d.add(b)}return{group:d,fade:x=>g.forEach((m,p)=>{m.uniforms.uA.value=(p?1:i.edge??.3)*x,m.visible=x>.01}),head:x=>g.forEach(m=>{m.uniforms.uHead.value=x}),resize:(x,m)=>g.forEach(p=>p.uniforms.uR.value.set(x,m)),dispose:()=>{u.dispose(),g.forEach(x=>x.dispose())}}}class Uc{p=[];n=[];u=[];c=[];i=[];quad(t,e,i,s,r,a,l,o){const c=this.p.length/3;for(const[h,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const u=[t[0]+e.x*h+i.x*f,t[1]+e.y*h+i.y*f,t[2]+e.z*h+i.z*f];this.p.push(...u),this.n.push(...s(u)),this.u.push((r[0]+.5+h*.49)/2,(r[1]+.5+f*.49)/2),this.c.push(a(u),l,o)}this.i.push(c,c+1,c+2,c,c+2,c+3)}tube(t,e,i,s){const r=this.p.length/3;let a=0;t.forEach((l,o)=>{const c=t[Math.min(o+1,t.length-1)],h=t[Math.max(o-1,0)],f=new F(c[0]-h[0],c[1]-h[1],c[2]-h[2]).normalize(),u=new F(.31,.1,.94).cross(f).normalize(),d=f.clone().cross(u);o&&(a+=Math.hypot(l[0]-t[o-1][0],l[1]-t[o-1][1],l[2]-t[o-1][2]));for(let g=0;g<=i;g++){const x=g/i*6.283,m=Math.cos(x),p=Math.sin(x),_=u.x*m+d.x*p,b=u.y*m+d.y*p,y=u.z*m+d.z*p,A=e[o];this.p.push(l[0]+_*A,l[1]+b*A,l[2]+y*A),this.n.push(_,b,y);const S=a*.11%1.98;this.u.push(.51+.48*(g/i),.51+.48*(S>1?2-S:S)),this.c.push(s,1,0)}if(o)for(let g=0;g<i;g++){const x=r+(o-1)*(i+1)+g,m=x+i+1;this.i.push(x,m,x+1,x+1,m,m+1)}})}build(){const t=new be,e=(i,s)=>new Jt(i,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("uv",e(this.u,2)),t.setAttribute("aC",e(this.c,3)),t.setIndex(this.i),t}}const as=n=>{const t=n()*2-1,e=n()*6.283,i=Math.sqrt(1-t*t);return new F(i*Math.cos(e),t,i*Math.sin(e))};function Zl(n,t,e,i,s,r,a,l,o){const c=t();for(let h=0;h<s;h++){const f=as(t).multiplyScalar(i*1.25*Math.sqrt(t())),u=[e[0]+f.x,e[1]+f.y*.6,e[2]+f.z],d=as(t);d.y=d.y*(1-l)+l,d.normalize();const g=as(t).cross(d).normalize(),x=d.clone().cross(g),m=i*(.6+t()*.45);n.quad(u,g.multiplyScalar(m),x.multiplyScalar(m),p=>{const _=[p[0]-e[0],p[1]-e[1]+i*.3,p[2]-e[2]],b=[p[0]-a.c[0],(p[1]-a.c[1])*.6,p[2]-a.c[2]],y=Math.hypot(..._)||1,A=Math.hypot(...b)||1,S=_.map((M,R)=>M/y*o+b[R]/A*.55+(R===1?.22:0)),v=Math.hypot(...S)||1;return S.map(M=>M/v)},r,p=>{const _=Math.hypot(p[0]-a.c[0],p[2]-a.c[2])/a.r,b=Vt((p[1]-a.y0)/(a.y1-a.y0)),y=Vt((p[1]-e[1])/i*.6+.5);return Vt(.12+.58*Math.min(1,_)**1.3+.3*b)*Kt(.34,1.12,y)},0,Vt(c*.75+t()*.25))}}const bS=[{base:.46,r:5.4,limbs:30,gap:.12,top:.8,cone:0,side:0,fork:!1,bend:1.2},{base:.58,r:4.3,limbs:22,gap:.2,top:.6,cone:0,side:.25,fork:!1,bend:2.6},{base:.52,r:6.6,limbs:26,gap:.16,top:1.35,cone:-.5,side:.15,fork:!1,bend:1.6},{base:.27,r:5.2,limbs:42,gap:.08,top:.25,cone:.9,side:0,fork:!1,bend:.6},{base:.44,r:4.9,limbs:34,gap:.12,top:.85,cone:0,side:.1,fork:!0,bend:1.4},{base:.5,r:5.9,limbs:27,gap:.2,top:.9,cone:.1,side:.55,fork:!1,bend:3.4}];function xh(n,t,e,i,s){const r=Si(n),a=Si(n+1e3),l=new Uc,o=30.4,c=r()*6.283,h=(x,m=0)=>{const p=x/o,_=t.bend*.5*Math.sin(p*2.3),b=m*Math.max(0,p-.52)*7.5;return[Math.cos(c)*_+Math.cos(c+1.7)*b,x,Math.sin(c)*_*.7+Math.sin(c+1.7)*b]},f=(x,m,p,_)=>{const b=[],y=[];for(let A=0;A<=11;A++){const S=Kt(m,p,A/11);b.push(h(S,x)),y.push(Kt(_,.05,(A/11)**.85)*(A===0&&m<1?1.45:1))}m<1&&(b[0][1]=-1),l.tube(b,y,s,.85)};f(t.fork?1:0,0,o,.33),t.fork&&f(-1,o*.5,o*.94,.24);const u=o*t.base,d={c:[...h(o*(.5+t.base*.42))],r:t.r,y0:u,y1:o};let g=r()*6;for(let x=0;x<t.limbs;x++){const m=x/(t.limbs-1),p=Kt(u,o*.975,m**.9),_=t.fork?x%2?1:-1:0,b=h(p,_);g+=2.4+(r()-.5)*1.1;const y=Math.sin(Math.PI*Vt(.2+m*.72))**.75,A=1-m*.93,S=t.cone>=0?Kt(y,A,t.cone):Kt(y,Math.min(1,.45+m*.75)*(m>.93?.7:1),-t.cone),v=1-t.side*(.5+.5*Math.cos(g-c))*1.3,M=Math.max(.8,t.r*S*v*(.45+r()**.8*.66)),R=Kt(-.02,.85,m**1.3)*t.top+(r()-.5)*.25;if(r()<(m<.35?t.gap*2.1:t.gap)){r();continue}const C=[b[0]+Math.cos(g)*M,p+M*R,b[2]+Math.sin(g)*M],D=[Kt(b[0],C[0],.55),Kt(p,C[1],.42)-.12*M*.3,Kt(b[2],C[2],.55)];l.tube([b,D,C],[.05+M*.018,.035+M*.01,.02],4,.4);const L=M>4.2?6:M>2.6?4:M>1.5?2:1;for(let I=0;I<L;I++){const O=1-I/L*.66,z=I%2?1:-1,k=I?M*.3*(.6+r()*.6):0,X=[Kt(b[0],C[0],O),O>.55?Kt(D[1],C[1],(O-.55)/.45):Kt(b[1],D[1],O/.55),Kt(b[2],C[2],O)],$=g+z*(.75+r()*.4),J=[X[0]+Math.cos($)*k,X[1]+k*.22+.15,X[2]+Math.sin($)*k];k>.8&&l.tube([X,J],[.045,.02],3,.4),Zl(l,a,J,i*(.8+r()*.45)*(I?.92:1.05),e,[0,0],d,.3,.75)}}for(const x of t.fork?[1,-1]:[0])Zl(l,a,h(x<0?o*.95:o*.995,x),i,e,[0,0],d,.1,.7);for(let x=0;x<7;x++){const m=Kt(o*.16,u,r()),p=h(m),_=r()*6.28,b=.5+r()*1.5;l.tube([p,[p[0]+Math.cos(_)*b,m-.12,p[2]+Math.sin(_)*b]],[.055,.015],3,.5)}return l.build()}function _h(n,t,e,i,s){const r=Si(n),a=Si(n+1e3),l=new Uc,o=16.4,c=Kt(7,4.4,t),h=[0,o*.6,0],f=o*.42,u={c:h,r:c+.8,y0:o*.16,y1:o};l.tube([[0,-.8,0],[.12,2,.1],[.3,5,-.12],[.15,9.5,.2]],[.52,.36,.3,.12],s,.75);for(let d=0;d<46;d++){const g=as(r);g.y=g.y*.92+.1;const x=.78+.3*Math.sin(Math.atan2(g.z,g.x)*3+n)+r()*.12,m=d%4?x:x*.6,p=[g.x*c*m,h[1]+g.y*f*m,g.z*c*m];d<13&&l.tube([[.2,3.6+r()*3.5,0],[p[0]*.5,Kt(5.5,p[1],.5),p[2]*.5],p],[.2,.11,.03],4,.35),Zl(l,a,p,i*Kt(.85,1.3,r()),e,[1,0],u,.25,.8)}return l.build()}const Mh=(n,t)=>{let e=0,i=0;for(const s of[n,t]){const r=s.attributes.position;for(let a=0;a<r.count;a++)e=Math.max(e,r.getY(a)),i=Math.max(i,Math.hypot(r.getX(a),r.getZ(a)))}return{near:n,full:t,h:e+.3,r:i+.2}},ES=()=>[...bS.map((n,t)=>Mh(xh(31+t*11,n,9,.84,7),xh(31+t*11,n,17,.7,8))),...[0,1].map(n=>Mh(_h(71+n*9,n,9,1.4,7),_h(71+n*9,n,26,1.12,8)))],Xf={blending:Fh,blendSrc:Jo,blendDst:Qo,blendSrcAlpha:Qo,blendDstAlpha:Jo};function wS(n,t,e){const i=Si(n),s=new Uc;for(let r=0;r<e;r++){const a=r*2.4+i(),l=r/e,o=Math.sqrt(1-(l*.96)**2),c=new F(Math.cos(a)*o*(.95+i()*.35),.12+l*.92+i()*.12,Math.sin(a)*o*(.95+i()*.35)),h=new F(c.x,c.y-.1,c.z).normalize();for(let f=0;f<3;f++){const u=h.clone().addScaledVector(as(i),.75).normalize(),d=as(i).cross(u).normalize(),g=.34+i()*.16,x=u.clone().cross(d),m=c.clone().addScaledVector(as(i),.13);s.quad([m.x,m.y,m.z],d.multiplyScalar(g),x.multiplyScalar(g),p=>{const _=new F(p[0],p[1]-.05,p[2]).normalize().addScaledVector(u,.25).normalize();return[_.x,_.y,_.z]},t&&i()<.85?[0,1]:[1,0],p=>Vt(.25+p[1]*.75),0,i())}}return s.build()}const Fc=ss+`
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
vec3 leafTint(float t){if(t>1.5)return vec3(1.9,1.2,1.1);return mix(vec3(.60,.86,.70),vec3(1.34,1.10,.62),t)*(.84+.34*fract(t*7.31));}`;function Kl(n,t={}){const e=t.bake??0;return new $e({uniforms:{...He,tL:{value:n},uH:{value:t.h??30}},side:Re,alphaToCoverage:!e,...e?{}:Xf,defines:{BAKE:e},vertexShader:`attribute vec3 aC;
    #if BAKE==0
     attribute vec4 aT;attribute vec3 aE;
    #endif
    varying vec2 vUv;varying vec3 vN,vW,vC;varying vec4 vT;varying float vE;uniform float uH,uTime,uWind;void main(){vUv=uv;vC=aC;
    #if BAKE>0
     vT=vec4(.5,0.,0.,1.);vE=1.;vN=normalize(mat3(viewMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);
    #else
     vT=aT;vec3 p=position;float f=clamp(p.y/uH,0.,1.);vE=f<.7?mix(aE.x,aE.y,smoothstep(.3,.7,f)):mix(aE.y,aE.z,smoothstep(.7,1.,f));
     float k=(1.-aC.y)*${(t.sway??1).toFixed(2)}*(.4+uWind*1.6);p.x+=(sin(uTime*1.1+aT.z+p.y*.2)*.10+sin(uTime*2.9+aT.z*3.+p.x)*.035)*f*k;
     vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);vN=normalize(mat3(instanceMatrix)*normal);
    #endif
    vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:Fc+`uniform sampler2D tL;varying vec2 vUv;varying vec3 vN,vW,vC;varying vec4 vT;varying float vE;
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
     vec3 c=foliage(alb,normalize(vN),vC.x,vE,vW,vC.y);gl_FragColor=vec4(haze(c,vW),a);${rs}
    #endif
    }`})}function AS(n,t,e,i){const r=t.length,a=128,l=(x,m)=>{const p=new Wn(x,m,{generateMipmaps:!0,minFilter:Bi,magFilter:Ve,colorSpace:hi,samples:4});return p.texture.anisotropy=4,p},o=[l(i[0]*8,i[1]*r),l(i[0]*8,i[1]*r)],c=[l(a*r,a),l(a*r,a)],h=n.toneMapping,f=n.autoClear,u=new Ft,d=n.getClearAlpha();n.getClearColor(u),n.toneMapping=ei,n.autoClear=!1,n.setClearColor(0,0);const g=new af;for(const x of[0,1]){const m=Kl(e,{bake:x+1});for(const p of[o[x],c[x]])p.scissorTest=!1,p.viewport.set(0,0,p.width,p.height),n.setRenderTarget(p),n.clear();t.forEach((p,_)=>{const b=new ae(p.full,m);b.frustumCulled=!1,g.add(b);const y=(S,v,M,R,T,C)=>{C.updateMatrixWorld(),S.viewport.set(v,M,R,T),S.scissor.set(v,M,R,T),S.scissorTest=!0,n.setRenderTarget(S),n.render(g,C)};for(let S=0;S<8;S++){const v=S/8*6.28318,M=new Rr(-p.r,p.r,p.h,-1,.1,100);M.position.set(Math.sin(v)*40,0,Math.cos(v)*40),M.lookAt(0,0,0),y(o[x],S*i[0],_*i[1],i[0],i[1],M)}const A=new Rr(-p.r,p.r,p.r,-p.r,.1,100);A.position.set(0,60,0),A.up.set(0,0,-1),A.lookAt(0,0,0),y(c[x],_*a,0,a,a,A),g.remove(b)}),m.dispose()}return n.setRenderTarget(null),n.setClearColor(u,d),n.toneMapping=h,n.autoClear=f,{alb:o[0].texture,nrm:o[1].texture,top:c[0].texture,topN:c[1].texture,cols:8,rows:r,models:t,dispose:()=>[...o,...c].forEach(x=>x.dispose())}}function TS(n,t,e=!0){return new $e({uniforms:{...He,tA:{value:n.alb},tN:{value:n.nrm}},alphaToCoverage:e,...Xf,side:Re,defines:t?{BLEND:1}:{},vertexShader:`attribute vec4 aP,aD;attribute vec3 aE;attribute vec2 aM;varying vec2 vUv,vUw;varying vec3 vW,vR,vF,vUp;varying float vE,vTi,vB,vM,vO;
    void main(){float mir=sign(aM.y);vO=abs(aM.y);vec3 o=aP.xyz;vec3 d=cameraPosition-o;float az=atan(d.x,d.z);float g=(az-aD.w)*mir/6.28318*${n.cols}.;float k0=floor(g);vB=smoothstep(.30,.70,g-k0);
     float k=mod(k0,${n.cols}.),k1=mod(k0+1.,${n.cols}.);
     vec3 R=normalize(vec3(d.z,0.,-d.x));vec3 cu=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec3 up=normalize(mix(vec3(0.,1.,0.),cu,.45*smoothstep(.15,.8,normalize(d).y)));
     vec3 w=o+R*position.x*aD.x*aP.w+up*(position.y*(aD.y+1.)-1.)*aP.w;
     float px=position.x*mir;float v=(aD.z+.004+position.y*.992)/${n.rows}.;vUv=vec2((k+px*.496+.5)/${n.cols}.,v);vUw=vec2((k1+px*.496+.5)/${n.cols}.,v);
     float f=position.y;vE=f<.5?mix(aE.x,aE.y,f/.5):mix(aE.y,aE.z,(f-.5)/.5);vTi=aM.x;vM=mir;vR=R;vUp=up;vF=cross(R,up);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:Fc+`uniform sampler2D tA,tN;varying vec2 vUv,vUw;varying vec3 vW,vR,vF,vUp;varying float vE,vTi,vB,vM,vO;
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
     vec3 col=foliage(alb,N,clamp(n.z,0.,1.),vE,vW,bark);gl_FragColor=vec4(haze(col,vW),a);${rs}
    }`})}function RS(n){return new $e({uniforms:{...He,tA:{value:n.top},tN:{value:n.topN}},transparent:!1,side:Re,vertexShader:`attribute vec4 aP,aD;attribute vec3 aE;attribute vec2 aM;varying vec2 vUv;varying vec3 vW;varying float vE,vTi,vC,vS;
    void main(){float c=cos(aD.w),s=sin(aD.w);vec2 q=vec2(position.x,position.y*2.-1.);vec2 r=vec2(c*q.x+s*q.y,-s*q.x+c*q.y)*aD.x*aP.w;vec3 w=aP.xyz+vec3(r.x,aD.y*aP.w*.8,r.y);
     vUv=vec2((aD.z+q.x*.49+.5)/${n.rows}.,-q.y*.49+.5);vE=aE.z;vTi=aM.x;vC=c;vS=s;vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:Fc+`uniform sampler2D tA,tN;varying vec2 vUv;varying vec3 vW;varying float vE,vTi,vC,vS;
    void main(){vec4 t=texture2D(tA,vUv),n=texture2D(tN,vUv);if(t.a<.35)discard;t.rgb/=t.a;n.xyz/=max(n.a,.05);vec2 q=n.xy*2.-1.;float up=sqrt(max(.02,1.-dot(q,q)));vec2 e=vec2(q.x,-q.y);
     vec3 N=vec3(vC*e.x+vS*e.y,up,-vS*e.x+vC*e.y);vec3 alb=t.rgb*t.rgb*leafTint(vTi);vec3 col=foliage(alb,N,clamp(n.z,0.,1.),vE,vW,0.);gl_FragColor=vec4(col,1.);${rs}
    }`})}function CS(n){return new $e({uniforms:{...He,tA:{value:n.alb}},side:Re,vertexShader:`attribute vec4 aP,aD;attribute vec2 aM;uniform vec3 uSun;varying vec2 vUv;void main(){float az=atan(uSun.x,uSun.z);float g=(az-aD.w)*aM.y/6.28318*${n.cols}.;float k=mod(floor(g+.5),${n.cols}.);vec3 R=normalize(vec3(uSun.z,0.,-uSun.x));
     vec3 w=aP.xyz+R*position.x*aD.x*aP.w+vec3(0.,(position.y*(aD.y+1.)-1.)*aP.w,0.);vUv=vec2((k+position.x*aM.y*.496+.5)/${n.cols}.,(aD.z+.004+position.y*.992)/${n.rows}.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:"uniform sampler2D tA;varying vec2 vUv;void main(){if(texture2D(tA,vUv).a<.40)discard;gl_FragColor=vec4(1.);}"})}function PS(n,t,e){if(!n.bodies.length)return null;const i=[],s=[];for(const o of n.bodies)if(o.creek){const c=o.line,h=i.length/3;c.forEach((f,u)=>{const d=c[Math.max(0,u-1)],g=c[Math.min(c.length-1,u+1)],x=g[0]-d[0],m=g[1]-d[1],p=Math.hypot(x,m)||1,_=o.w+3;for(const b of[-1,1])i.push(f[0]-m/p*_*b,o.level[u],-(f[1]+x/p*_*b));if(u){const b=h+u*2;s.push(b-2,b,b-1,b-1,b,b+1)}})}else{const h=o.level[0];for(let f=o.box.y0;f<o.box.y1;f+=5)for(let u=o.box.x0;u<o.box.x1;u+=5){if(n.sd(u+5/2,f+5/2).water>7&&!jM(o.poly,u+5/2,f+5/2))continue;const d=i.length/3;i.push(u,h,-f,u+5,h,-f,u+5,h,-f-5,u,h,-f-5),s.push(d,d+1,d+2,d,d+2,d+3)}}const r=new be;r.setAttribute("position",new Jt(i,3)),r.setIndex(s),r.computeBoundingSphere();const a=new $e({side:Re,transparent:!0,uniforms:{...He,...Nc(n,t,e)},vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:ss+`uniform sampler2D tNz,tMN,tMM,tDN,tMA;uniform vec4 uB,uDB;varying vec3 vW;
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
     gl_FragColor=vec4(haze(c,vW),smoothstep(-.01,.32,dep)*.97);${rs}
    }`}),l=new ae(r,a);return l.renderOrder=1,l}const LS={med:{n:1,dpr:1.5,near:42,shadow:2048,coarse:2.5,blades:22e3,tile:[192,384],turf:1024},low:{n:0,dpr:1,near:0,shadow:1024,coarse:5,blades:0,tile:[112,256],turf:512}},Sh="varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",DS=n=>{const t=e=>e**1.3*(1-e);return t(n)/t(1.3/2.3)};class IS{renderer;scene=new af;camera=new vn(38,1,.1,5e3);spec;tier;course=null;pin=[0,0];w=1;h=1;ball=new zn;rivalBall=new zn;flag;pinGroup=new zn;flagYaw=0;f0;hole=new zn;shared;leaf;atlas;sun;ground=null;nearM=[];imp=null;all=null;tops=null;blades=null;lines=new Set;lodAt=new F(1e9,0,0);pxScale=1;bare=new zn;keep=[];clear=[];constructor(t,e){iS(),this.tier=e;const i=this.spec=LS[e],s=this.renderer=new jv({canvas:t,antialias:!0,powerPreference:"high-performance"});s.toneMapping=lc,s.shadowMap.enabled=!0,s.shadowMap.type=xr,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1,this.shared={noise:sS(),turf:rS(i.turf)},this.leaf=aS(),this.atlas=AS(s,ES(),this.leaf,i.tile);const r=this.sun=new Kp(new Ft(1,.82,.56),13);r.castShadow=!0,r.shadow.mapSize.set(i.shadow,i.shadow),r.shadow.bias=-.0016,r.shadow.normalBias=1.1,r.shadow.radius=2.2,this.scene.add(r,r.target,new qp(new Ft(.42,.6,1),new Ft(.26,.28,.14),2.2),this.hole,this.bare,this.pinGroup,this.ball,this.rivalBall),this.backdrop();const a=f=>new Fu({roughness:.45,...f}),l=new Sr(.034,24,18);for(const[f,u,d]of[[this.ball,16316660,!0],[this.rivalBall,13624575,!1]]){const g=new ae(l,a({color:u,roughness:.28})),x=new ae(new Ha(.05,20).rotateX(-Math.PI/2),new Ps({color:659974,transparent:!0,opacity:.45,depthWrite:!1}));g.position.y=.034,x.position.y=.006,f.add(g,x),f.visible=d}const o=new ae(new Mr(.022,.022,2.5,8),a({color:16184034})),c=new $s(.95,.6,22,5);o.position.y=1.25,this.flag=new ae(c,new Ps({color:14827551,side:Re,vertexColors:!0,toneMapped:!1,fog:!1})),this.flag.position.set(.48,2.18,0),this.f0=c.attributes.position.array.slice(),c.setAttribute("color",new Mn(new Float32Array(this.f0.length).fill(1),3));const h=new ae(new Ha(.075,20).rotateX(-Math.PI/2),new Ps({color:1052680}));h.position.y=.012,this.pinGroup.add(o,this.flag,h)}backdrop(){const t={value:this.shared.noise},e=(a,l)=>{a.renderOrder=l,a.frustumCulled=!1,this.bare.add(a)},i=new ae(new $s(6e3,6e3).rotateX(-Math.PI/2),new $e({uniforms:{...He,tNz:t},vertexShader:Sh,fragmentShader:ss+`uniform sampler2D tNz;varying vec3 vW;void main(){float n=texture2D(tNz,vW.xz*.012).g*.6+texture2D(tNz,vW.xz*.05).g*.4;gl_FragColor=vec4(haze(vec3(.030,.052,.016)*(.4+1.5*n)*1.6,vW),1.);${rs}}`}));i.name="far",e(i,0);const s=new ae(new Mr(1,1,1,160,1,!0),new $e({side:Je,transparent:!0,depthWrite:!1,uniforms:{...He,tNz:t},vertexShader:Sh,fragmentShader:ss+`uniform sampler2D tNz;varying vec2 vU;varying vec3 vW;void main(){float r=texture2D(tNz,vec2(vU.x*3.,.21)).b*.42+texture2D(tNz,vec2(vU.x*17.,.6)).g*.10+texture2D(tNz,vec2(vU.x*70.,.8)).g*.05+.30;float a=1.-smoothstep(r-.012,r+.012,vU.y);if(a<.01)discard;vec3 c=vec3(.040,.066,.030)*(.5+1.1*texture2D(tNz,vec2(vU.x*60.,vU.y*6.)).g);gl_FragColor=vec4(haze(c,vW),a);${rs}}`}));s.name="hills",s.scale.set(1150,150,1150),e(s,-1);const r=new ae(new Sr(3e3,48,24),new $e({side:Je,depthWrite:!1,uniforms:{...He,tNz:t},vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:ss+`uniform sampler2D tNz;varying vec3 vD;float cl(vec2 p){return texture2D(tNz,p).b*.60+texture2D(tNz,p*3.1+.3).g*.26+texture2D(tNz,p*9.7).g*.14;}
      void main(){vec3 v=normalize(vD);vec3 c=skyCol(v);vec2 p=v.xz/(v.y+.13)*.055+vec2(uTime*.0002,.13);float d=cl(p),cov=smoothstep(.475,.60,d);vec2 hp=v.xz/(v.y+.30);float hi=texture2D(tNz,vec2(dot(hp,vec2(.8,.6))*.10,dot(hp,vec2(-.6,.8))*.42)+uTime*.0001).b*.6+texture2D(tNz,hp*vec2(.7,1.9)*.35).g*.4;c=mix(c,vec3(1.12,1.16,1.22),smoothstep(.46,.78,hi)*.42*smoothstep(.02,.22,v.y));float lit=clamp((d-cl(p+uSun.xz*.012))*5.+.62,0.,1.);
       vec3 cc=mix(vec3(.66,.72,.82),vec3(1.26,1.20,1.12)*(1.+.25*pow(max(dot(v,uSun),0.),3.)),lit);float fade=smoothstep(.01,.10,v.y);c=mix(c,cc,cov*fade*.85);c=mix(c,vec3(.74,.86,.96),(1.-smoothstep(.0,.16,v.y))*.5);gl_FragColor=vec4(c,1.);${rs}}`}));e(r,-2)}setHole(t,e,i){this.course!==t&&(this.course=t,this.build(t)),this.pin=e,He.uWind.value=i?i.mph/15:.3,this.pinGroup.position.copy(this.at(e)),this.flagYaw=i?Math.atan2(i.v[1],i.v[0]):0,this.shade(e),this.lodAt.set(1e9,0,0)}pinShade=new ae(new be,new Ps({color:727557,transparent:!0,opacity:.42,depthWrite:!1,side:Re}));shade(t){const e=this.course,i=Math.hypot(Ji.x,Ji.z),s=-Ji.x/i,r=Ji.z/i,a=Math.min(6,2.5*i/Ji.y),l=14,o=[],c=[];for(let f=0;f<=l;f++){const u=f/l,d=t[0]+s*a*u,g=t[1]+r*a*u;for(const x of[-1,1]){const m=x*.032+(u>.74&&x>0?.62:0),p=d-r*m,_=g+s*m;o.push(p,e.hAt(p,_)+.03,-_)}f&&c.push(f*2-2,f*2-1,f*2,f*2-1,f*2+1,f*2)}const h=this.pinShade.geometry;h.setAttribute("position",new Jt(o,3)),h.setIndex(c),h.computeBoundingSphere(),this.pinShade.parent||this.scene.add(this.pinShade)}disposeHole(){this.hole.traverse(t=>{if(t instanceof ae){this.nearM.includes(t)||t.geometry.dispose();const e=t.material;this.keep.includes(e)||e.dispose(),t instanceof la&&t.dispose()}}),this.hole.clear(),this.ground&&Object.values(this.ground).forEach(t=>t.dispose()),this.nearM=[],this.blades=null}build(t){this.disposeHole();const e=this.spec,i=this.renderer,s=this.ground=_S(t),r=this.hole;r.add(MS(t,s,this.shared,e.n,e.coarse));const a=PS(t,s,this.shared);a&&r.add(a);const l=[(t.B.x0+t.B.x1)/2,(t.B.y0+t.B.y1)/2],o=t.HT.reduce((v,M)=>Math.min(v,M),0)-3;this.bare.getObjectByName("far").position.y=o,this.bare.getObjectByName("hills").position.set(l[0],o+62,-l[1]);const c=t.far.filter(v=>v.rim),h=(v,M=v?.length??t.trees.length+c.length)=>{const R=new vf;R.setAttribute("position",new Jt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),R.setIndex([0,1,2,0,2,3]);for(const[T,C]of[["aP",4],["aD",4],["aE",3],["aM",2]])R.setAttribute(T,new fi(new Float32Array(M*C),C));return v?.forEach((T,C)=>this.write(R,C,T)),R.instanceCount=v?M:0,R};this.imp=new ae(h(null),TS(this.atlas,e.n>0));const f=h(t.trees);this.all=new ae(f,new Ps({colorWrite:!1,depthWrite:!1,side:Re})),this.all.castShadow=!0,this.all.customDepthMaterial=CS(this.atlas),this.all.visible=!1,this.tops=new ae(h([...t.trees,...t.far]),RS(this.atlas)),this.tops.visible=!1;for(const v of[this.imp,this.all,this.tops])v.frustumCulled=!1,r.add(v);e.near&&(this.nearM=this.atlas.models.map((v,M)=>{const R=Math.max(1,[...t.trees,...c].filter(D=>this.row(D)===M).length),T=v.near.clone();T.setAttribute("aT",new fi(new Float32Array(R*4),4)),T.setAttribute("aE",new fi(new Float32Array(R*3),3));const C=new la(T,Kl(this.leaf,{h:v.h}),R);return C.frustumCulled=!1,C.visible=!1,r.add(C),C})),this.shrubs(t),this.stones(t),this.teeMarkers(t);const u=this.sun,d=u.shadow.camera,g=Ii(l[0],o,l[1]);u.target.position.copy(g),u.position.copy(g).addScaledVector(Ji,600),u.updateMatrixWorld(),u.target.updateMatrixWorld();const x=new ne().lookAt(u.position,g,new F(0,1,0)).setPosition(u.position).invert(),m=new Hi,p=t.pts.map(v=>v[0]),_=t.pts.map(v=>v[1]),b=Math.max(t.B.x0,Math.min(...p)-95),y=Math.min(t.B.x1,Math.max(...p)+95),A=Math.min(t.B.y1,Math.max(..._)+75);for(const v of[b,y])for(const M of[-50,A])for(const R of[o,o+45])m.expandByPoint(Ii(v,R,M).applyMatrix4(x));d.left=m.min.x,d.right=m.max.x,d.bottom=m.min.y,d.top=m.max.y,d.near=10,d.far=1400,d.updateProjectionMatrix(),this.all.visible=!0,i.shadowMap.needsUpdate=!0;const S=new Bt;i.getSize(S),this.camera.position.set(0,900,0),this.camera.lookAt(0,0,-1),this.camera.updateMatrixWorld(),i.render(this.scene,this.camera),this.all.visible=!1,i.shadowMap.needsUpdate=!1}row=t=>t.kind?JM+t.v:t.v;write(t,e,i){const s=t.attributes,r=this.atlas.models[this.row(i)];s.aP.setXYZW(e,i.x,i.h,-i.y,i.scale),s.aD.setXYZW(e,r.r*i.wide,r.h,this.row(i),i.rot),s.aE.setXYZ(e,...i.exp),s.aM.setXY(e,i.tint,(i.rot>3.14?-1:1)*(t===this.imp?.geometry?this.see(i):1))}shrubs(t){const e=Kl(this.leaf,{h:2,sway:.3}),i=new Be,s=this.spec.n===0;[!1,!0].forEach((r,a)=>[0,1].forEach(l=>{const o=t.bushes.filter((d,g)=>d.flower===r&&g%2===l);if(!o.length)return;const c=wS(2+a*7+l,r,s?14:30),h=new la(c,e,o.length),f=new Float32Array(o.length*4),u=new Float32Array(o.length*3);o.forEach((d,g)=>{i.position.set(d.x,d.h,-d.y),i.rotation.set(0,d.rot,0),i.scale.set(d.scale*1.2,d.scale*(r?1.05:.9),d.scale*1.2),i.updateMatrix(),h.setMatrixAt(g,i.matrix);const x=Kt(1,.4,Math.min(1,t.sd(d.x,d.y).can));f.set([r?.5:.15+d.hue*.5,d.hue,d.rot,1],g*4),u.set([x,x,x],g*3)}),c.setAttribute("aT",new fi(f,4)),c.setAttribute("aE",new fi(u,3)),h.castShadow=!s,h.customDepthMaterial=new pf({map:this.leaf,alphaTest:.4,side:Re}),h.frustumCulled=!1,this.hole.add(h)}))}stones(t){const e=Si(4),i=new yc(1,2),s=i.attributes.position;for(let o=0;o<s.count;o++){const c=s.getX(o),h=s.getY(o),f=s.getZ(o),u=1+.28*Math.sin(c*3.1+f*2.3)*Math.cos(h*2.7+c)+.1*Math.sin(f*7+h*6);s.setXYZ(o,c*u,h*u*.62,f*u)}i.computeVertexNormals();const r=[];for(const o of t.bodies)o.line.forEach(c=>{for(let h=0;h<(o.creek?5:1);h++){const f=e()*6.28,u=o.w+.2+e()*1.4,d=c[0]+Math.cos(f)*u,g=c[1]+Math.sin(f)*u,x=t.sd(d,g);Math.abs(x.water)<1.3&&x.green>3&&r.push([d,g])}});if(!r.length)return;const a=new la(i,new bc({color:10130308,emissive:8223344}),r.length),l=new Be;r.forEach(([o,c],h)=>{const f=.18+e()**2.4*.62;l.position.set(o,t.hAt(o,c)+f*.05,-c),l.rotation.set(e(),e()*6,e()),l.scale.set(f*(1+e()*.7),f,f),l.updateMatrix(),a.setMatrixAt(h,l.matrix),a.setColorAt(h,new Ft().setScalar(.55+e()*.5))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,this.hole.add(a)}teeMarkers(t){const e=t.seed%4,i=[16052192,10251071,15779388,3104680][e];for(const s of[-1,1]){const r=new ae(e===1?new Mr(.1,.1,.42,16).rotateX(Math.PI/2):new Sr(.13,20,14),new Fu({color:i,roughness:.5}));r.position.copy(this.at([s*1.8,.6])).setY(t.hAt(s*1.8,.6)+.09),r.castShadow=!0,this.hole.add(r)}}at(t,e=0){return Ii(t[0],this.course.hAt(t[0],t[1])+e,t[1])}path(t,e){return kf(this.course,t,e)}roll(t,e=0){if(t.length<2)return t.map(g=>this.at([g[0],g[1]],.04));const i=t[0],s=t[t.length-1],r=s[0]-i[0],a=s[1]-i[1],l=r*r+a*a||1;let o=0,c=0;for(const g of t){const x=Vt(((g[0]-i[0])*r+(g[1]-i[1])*a)/l,0,1),m=4*x*(1-x);o+=((g[0]-i[0])*a-(g[1]-i[1])*r)/Math.sqrt(l)*m,c+=m*m}const h=c?o/c/Math.sqrt(l):0,f=40,u=g=>{const x=g/f,m=4*x*(1-x)*h+DS(x)*e/Math.sqrt(l);return[i[0]+r*x+a*m,i[1]+a*x-r*m]};let d=Array.from({length:f+1},(g,x)=>this.course.hAt(...u(x)));for(let g=0;g<40;g++)d=d.map((x,m)=>m&&m<f?(d[m-1]+d[m+1])/4+x/2:x);return d.map((g,x)=>{const m=u(x);return Ii(m[0],g+.04,m[1])})}addLine(t,e,i,s){const r=yS(t,e,i,s);return r.resize(this.w,this.h),this.lines.add(r),this.scene.add(r.group),r}removeLine(t){t&&this.lines.delete(t)&&(this.scene.remove(t.group),t.dispose())}clearLines(){for(const t of[...this.lines])this.removeLine(t)}get lineCount(){return this.lines.size}area(t){if(!t){Tn.uZ.value.set(0,0,0,0);return}const e=t.heading*Math.PI/180;Tn.uZ.value.set(t.c[0],t.c[1],t.rw,t.rl),Tn.uZd.value.set(Math.sin(e),Math.cos(e),1,0)}arrows(t){Tn.uArrows.value=t?1:0,He.uMist.value=t?1:0}size(t,e,i=this.pxScale){this.w=t,this.h=e,this.pxScale=i,this.renderer.setPixelRatio(Math.min(this.spec.dpr,window.devicePixelRatio||1)*i),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.lines.forEach(s=>s.resize(t,e))}pose(t){Ic(this.camera,t,this.w,this.h),this.lodAt.distanceTo(t.eye)>12&&this.lod(t.eye)}thin(t,e=1){He.uClr.value.set(t?.x??0,t?.y??0,t?.z??0,t?e:0)}clearView(t,e=[0,0],i=!1){this.clear=[...i?this.clear:[],...t?[{eye:t.clone(),ball:e}]:[]],this.lodAt.set(1e9,0,0)}ghosts(t,e){this.veil=e.map(i=>[t,i]),this.lodAt.set(1e9,0,0)}veil=[];see(t){let e=1;for(const[i,s]of this.veil){const r=s[0]-i[0],a=s[1]-i[1],l=Math.hypot(r,a)||1,o=((t.x-i[0])*r+(t.y-i[1])*a)/l,c=Math.abs((t.x-i[0])*a-(t.y-i[1])*r)/l;o>-16&&o<l&&(e=Math.min(e,.2+.8*Vt((c-4)/3)))}return e<.9&&Math.hypot(t.x-this.lodAt.x,t.y+this.lodAt.z)<60?0:e}lod(t){const e=this.course,i=this.spec.near,s=this.nearM.map(()=>0),r=this.imp.geometry,a=new Be,l=this.clear;this.lodAt.copy(t);let o=0;const c=h=>l.some(f=>{const u=f.eye.x,d=-f.eye.z,g=f.ball[0]-u,x=f.ball[1]-d,m=g*g+x*x||1,p=Vt(((h.x-u)*g+(h.y-d)*x)/m,0,1.05);return Math.hypot(h.x-u-g*p,h.y-d-x*p)<(p<.02?4.5:1.6)||Gf(h,f.eye,this.at(f.ball,.3))});for(const{t:h,d:f}of[...e.trees,...e.far.filter(u=>u.rim)].map(u=>({t:u,d:Math.hypot(u.x-t.x,u.y+t.z)})).sort((u,d)=>u.d-d.d)){if(c(h))continue;const u=this.row(h);if(f<i){const d=this.nearM[u],g=s[u]++,x=d.geometry.attributes;a.position.set(h.x,h.h,-h.y),a.rotation.set(h.lean[0],h.rot,h.lean[1]),a.scale.set(h.scale*h.wide,h.scale,h.scale*h.wide),a.updateMatrix(),d.setMatrixAt(g,a.matrix),x.aT.setXYZW(g,h.tint,0,h.rot*3,this.see(h)),x.aE.setXYZ(g,...h.exp)}else this.write(r,o++,h)}this.nearM.forEach((h,f)=>{h.count=s[f],h.visible=s[f]>0,h.instanceMatrix.needsUpdate=!0;for(const u of["aT","aE"])h.geometry.attributes[u].needsUpdate=!0}),r.instanceCount=o;for(const h of["aP","aD","aE","aM"])r.attributes[h].needsUpdate=!0}grass(t){if(this.blades&&(this.hole.remove(this.blades),this.blades.geometry.dispose(),this.blades.material.dispose(),this.blades=null),!t||!this.spec.blades||!this.course||!this.ground)return;const e=this.camera,i=new F;e.getWorldDirection(i);const s=2*Math.atan(Math.tan(e.fov*Math.PI/360)*Math.max(.7,e.aspect))+.25;this.blades=SS(this.course,this.ground,this.shared,e.position.x,-e.position.z,[i.x,-i.z],this.spec.blades,32,s),this.hole.add(this.blades)}flagAt(){return this.project(this.pinGroup.position.clone().add(new F(0,2*this.pinGroup.scale.x,0)))}project(t){const e=t.clone().project(this.camera);return{x:(e.x+1)/2*this.w,y:(1-e.y)/2*this.h,front:e.z<1}}map(t,e,i){const s=this.renderer,r=new Rr(-i.span/2*(t/e),i.span/2*(t/e),i.span/2,-i.span/2,1,1200),a=document.createElement("canvas"),l=s.getPixelRatio(),o=[this.imp,this.blades,this.ball,this.rivalBall,this.pinGroup,this.pinShade,...this.nearM,...[...this.lines].map(f=>f.group)].filter(f=>f&&f.visible);r.position.copy(Ii(i.cx,600,i.cy)),r.up.set(Math.sin(i.rot),0,-Math.cos(i.rot)),r.lookAt(Ii(i.cx,0,i.cy)),r.updateMatrixWorld();const c=Tn.uZ.value.z,h=Tn.uArrows.value;return Tn.uZ.value.z=0,Tn.uArrows.value=0,o.forEach(f=>{f.visible=!1}),this.tops.visible=!0,He.uHazeOn.value=0,s.setPixelRatio(1),s.setSize(t,e,!1),s.render(this.scene,r),a.width=t,a.height=e,a.getContext("2d").drawImage(s.domElement,0,0),Tn.uZ.value.z=c,Tn.uArrows.value=h,o.forEach(f=>{f.visible=!0}),this.tops.visible=!1,He.uHazeOn.value=1,s.setPixelRatio(l),s.setSize(this.w,this.h,!1),a}under(){const t=this.course,e=this.camera.position,i=new F;if(!t)return 0;this.camera.getWorldDirection(i);const s=1-Cn(9,24,e.y-t.hAt(e.x,-e.z)),r=e.x+i.x*10,a=-e.z-i.z*10;if(s<=0)return 0;let l=0;for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++){const h=Math.round(r+c*7-t.B.x0),f=Math.round(a+o*7-t.B.y0);h>=0&&f>=0&&h<t.W&&f<t.L&&(l+=Math.min(1,t.K[(f*t.W+h)*4+2]*1.4))}return s*Cn(.03,.4,l/25)}frame(t){{const l=this.camera.position,o=this.pinGroup.position,c=Math.atan2(l.z-o.z,o.x-l.x);let h=this.flagYaw-c;h-=Math.round(h/(2*Math.PI))*2*Math.PI;const f=h<0?-1:1,u=Math.min(Math.PI-.7,Math.max(.7,Math.abs(h)));this.pinGroup.rotation.y=c+f*u}He.uTime.value=t;const e=(l,o)=>this.h*l/(2*Math.tan(this.camera.fov*Math.PI/360)*o),i=this.camera.position.distanceTo(this.pinGroup.position);this.pinGroup.scale.setScalar(Vt(34/e(2.5,i),Math.min(1,Math.max(.5,150/e(2.5,i))),3.4));for(const l of[this.ball,this.rivalBall])l.scale.setScalar(Math.max(1.4,7/e(.068,this.camera.position.distanceTo(l.position))));const s=this.flag.geometry.attributes.position,r=this.flag.geometry.attributes.color,a=.4+He.uWind.value*1.2;for(let l=0;l<s.count;l++){const o=this.f0[l*3]+.475,c=o*19.8-t*7*a;s.setZ(l,Math.sin(c)*.032*Math.min(1,o*2.2));const h=.86+.14*Math.cos(c+.6)-(this.f0[l*3+1]<-.27?.1:0);r.setXYZ(l,h,h,h),s.setY(l,this.f0[l*3+1]-o*o*Kt(.42,.08,Math.min(1,a/1.4)))}s.needsUpdate=r.needsUpdate=!0,this.renderer.toneMappingExposure=1+.75*this.under(),this.renderer.info.reset(),this.renderer.render(this.scene,this.camera)}stats(){return{tris:this.renderer.info.render.triangles,calls:this.renderer.info.render.calls}}dispose(){this.disposeHole(),this.lines.forEach(t=>this.removeLine(t)),this.atlas.dispose(),this.leaf.dispose(),this.shared.noise.dispose(),this.shared.turf.dispose(),this.renderer.dispose()}}class NS{scale=1;simple;slow=0;times=[];median=0;constructor(t){this.simple=t}tier(){return this.simple||this.slow>=3?"low":"med"}sample(t){t>0&&t<250&&this.times.push(t)}judge(t){const e=this.times.sort((i,s)=>i-s);this.times=[],!(e.length<30)&&(this.median=e[e.length>>1],this.median>21&&(this.slow++,this.scale=Math.max(.6,this.scale*.82),t.size(t.w,t.h,this.scale)))}}const US=[2,2.6];function FS(n,t,e=!1){const i=n.option.kind==="putt"||n.option.kind==="tapin",s=n.option.carry;if(n.forced)return{flight:0,ground:.7,land:.7,cards:.7,end:1.35};const r=US[e?1:0];if(t)return{flight:.4,ground:0,land:.4,cards:.45,end:.45+r};const a=i||n.option.kind==="drop"?0:n.option.peak<6&&s>25?Vt(.8+s/130,1,1.7):s>200?2.5:s>120?2.4:s>45?1.7:1.2,l=!i&&n.result.ground.length>1&&cS(n.option),o=i?1.5:l?Vt((n.option.total-n.option.carry)*.035,.7,1.4):n.option.kind==="drop"?.3:n.result.ground.length?Vt(.35+n.result.ground.length*.02,.5,.8):.1,c=Math.min(a,5.85-r-.1-o),h=c+o;return{flight:c,ground:o,land:h,cards:h+.1,end:h+.1+r}}const Ma=(n,t)=>{if(n.length<2)return(n[0]??new F).clone();const e=Vt(t,0,1)*(n.length-1),i=Math.min(n.length-2,Math.floor(e));return n[i].clone().lerp(n[i+1],e-i)};class OS{t;at=0;tracks=[];from;to;mine;low;st;reduced;constructor(t,e,i,s,r,a,l,o,c,h=!1){this.st=t,this.reduced=c,this.t=FS(i,c,h),this.from=l;const f=s&&Math.hypot(s.result.finish[0]-i.result.finish[0],s.result.finish[1]-i.result.finish[1])<.3,u=(x,m,p)=>{const _=C=>{const D=t.path(C,e.heightAt);return p&&D.forEach(L=>{L.x+=p}),D},b=_(x.result.flight),y=x.result.ground,A=x.option.kind==="putt"&&y.length?mS(Math.hypot(x.result.finish[0]-x.from[0],x.result.finish[1]-x.from[1]),x.option.slope?.right??0):0,S=t.roll(y,A),v=S.map((C,D)=>{const L=D/Math.max(1,S.length-1)*(y.length-1),I=Math.min(y.length-1,Math.floor(L)),O=Math.min(y.length-1,I+1),z=k=>Math.max(0,k[2]-e.heightAt(k[0],k[1]));return C.clone().setY(C.y+Kt(z(y[I]),z(y[O]),L-I))}),M=t.at(x.result.finish);p&&(M.x+=p),!b.length&&!S.length&&(S.push(t.at(x.from),M.clone()),v.push(...S));const R=b[0]??S[0],T=[...b,...S.slice(b.length?1:0)];return T.length<2&&T.push(R.clone().setY(R.y+.01)),{air:b,run:v,end:M,line:t.addLine(T,m?2.8:2.4,m?16777215:9422079,{dash:!m}),ball:m?t.ball:t.rivalBall,hide:x.result.holed||x.result.end==="water"}};this.mine=u(i,r,0),this.tracks.push(this.mine),s&&this.tracks.push(u(s,!r,f?.4:0));for(const x of this.tracks)x.ball.visible=!0;const d=i.result.splash??i.result.finish,g=i.option.kind==="putt"||i.option.kind==="tapin";this.to=g?l:gS(t,d,i.from,a,o),!g&&s&&!s.result.holed&&Math.hypot(s.result.finish[0]-d[0],s.result.finish[1]-d[1])<45&&(this.to=this.both(this.to,t.at(d),t.at(s.result.finish))),g||(t.clearView(l.eye,i.from),t.clearView(this.to.eye,d,!0)),this.low=t.course.hAt(...d),this.step(0)}step(t){this.at=t;const{flight:e,ground:i}=this.t;for(const p of this.tracks){const _=e?Vt(t/e,0,1):1,b=1-(1-_)**1.55,y=i?Vt((t-e)/i,0,1):t>=e?1:0,A=1-(1-y)**2,S=p.air.length,v=p.run.length,M=S+Math.max(0,v-(S?1:0))-1;S&&_<1?p.ball.position.copy(Ma(p.air,b)):y<1&&v>1?p.ball.position.copy(Ma(p.run,A)):p.ball.position.copy(p.hide?Ma(p.run.length?p.run:p.air,1):p.end),p.line.head(M<=0?1:_<1&&S?b*(S-1)/M:v>1?((S?S-1:0)+A*(v-1))/M:1),p.ball.visible=!(p.hide&&y>=1&&_>=1)}for(const p of this.tracks)p!==this.mine&&p.line.fade(1-Vt((t-e-i)/.4,0,1));if(this.st.thin(this.mine.ball.position,this.reduced?1:Cn(.1,.6,t)),this.reduced)return this.st.pose(t<this.t.flight?this.from:this.to),t>=this.t.end;if(!e)return this.st.pose(this.keep(La(this.from,this.to,Cn(0,1,t/Math.max(.1,i))),this.mine.ball.position,1)),t>=this.t.end;const s=Vt((this.mine.air.length?this.from.eye.distanceTo(this.mine.end)-60:0)/100,0,1)*Math.min(.5,e*.25),r=Vt((t-s)/(e*.95-s*.4),0,1),a=r*r*(3-2*r),l=this.mine.ball.position,o=this.mine.air.at(-1)??this.mine.end,c=new F(o.x-this.from.eye.x,0,o.z-this.from.eye.z).normalize(),h=this.from.eye.distanceTo(o),f=Math.min(24,h*.3),u=Ma(this.mine.air,1-(1-Vt((t-.25)/e,0,1))**1.55),d=u.clone().addScaledVector(c,-f);d.y=Math.max(u.y+f*.24,this.low+f*.3,this.st.course.hAt(d.x,-d.z)+2.5);const g=Cn(.12,.4,t/e),x=Ya(d,l.clone().lerp(o,.35+.65*Math.max(g,.5*a)),42,Kt(.42,.62,g)),m=La(this.from,x,Cn(0,.35,r));return this.st.pose(this.keep(La(m,this.to,Cn(.5,1,(t-s)/(e+i*.7-s))),l,Cn(0,.14,t))),t>=this.t.end}both(t,e,i){const s=this.st,r=new vn,a=u=>(Ic(r,u,s.w,s.h),[e,i].every(d=>{const g=d.clone().project(r);return g.z<1&&Math.abs(g.x)<.86&&g.y<.72&&g.y>-.5})),l=e.clone().lerp(i,.5),o=new F(Math.sin(t.yaw),0,-Math.cos(t.yaw)),c=Math.max(8,e.distanceTo(t.eye));if(a(t))return t;let h=null,f=1/0;for(const u of[1,1.3,1.7,2.2,2.8,3.5]){const d=l.clone().addScaledVector(o,-c*u);d.y=Math.max(l.y,s.course.hAt(d.x,-d.z))+(t.eye.y-e.y)*u;const g=Ya(d,l,42,.5);if(a(g)){const x=Yl(s.course,d,l)+u*.5;x<f&&(f=x,h=g)}}return h??t}keep(t,e,i){const s=Math.tan(t.fov*Math.PI/360),r=Math.sin(t.yaw),a=Math.cos(t.yaw),l=(e.x-t.eye.x)*r+(t.eye.z-e.z)*a,o=!this.t.flight,c=o?1.2:9,h=t.eye.clone();if(l<c){const b=c-l;h.x-=r*b,h.z+=a*b,h.y+=b*.15}const f=e.x-h.x,u=h.z-e.z,d=Math.hypot(f,u),g=Math.atan(s*(this.st.w/this.st.h)*.72),x=Math.atan(s*Math.max(.1,.72-2*t.lift)),m=Math.atan(s*(.55+2*t.lift));o||(h.y+=i*(d<30?1:.75)*Math.max(0,e.y-h.y-d*Math.tan(Math.min(1.2,t.pitch+x))));let p=Math.atan2(f,u)-t.yaw;p-=Math.round(p/(2*Math.PI))*2*Math.PI;const _=Math.atan2(e.y-h.y,d)-t.pitch;return{...t,eye:h,yaw:t.yaw+i*(Math.max(0,p-g)+Math.min(0,p+g)),pitch:t.pitch+i*(Math.max(0,_-x)+(o?0:Math.min(0,_+m)))}}yards(){const t=this.mine.ball.position,e=this.mine.air[0]??this.mine.run[0];return Math.hypot(t.x-e.x,t.z-e.z)}time(){return this.at}finish(){this.step(this.t.end+1)}clear(){this.st.thin(null),this.tracks.forEach(t=>this.st.removeLine(t.line)),this.tracks=[]}}const yh=new WeakMap,BS=(n,t)=>{if(n.nodeType===3){n.nodeValue!==t.nodeValue&&(n.nodeValue=t.nodeValue);return}const e=n,i=t;for(const s of[...e.attributes])i.hasAttribute(s.name)||e.removeAttribute(s.name);for(const s of i.attributes)e.getAttribute(s.name)!==s.value&&e.setAttribute(s.name,s.value);qf(e,i)},bh=n=>n.classList?.[0]??"",qf=(n,t)=>{const e=[...n.childNodes],i=[...t.childNodes];i.forEach((s,r)=>{const a=e[r];a?a.nodeName!==s.nodeName||bh(a)!==bh(s)||a instanceof HTMLCanvasElement?a.replaceWith(s):BS(a,s):n.append(s)}),e.slice(i.length).forEach(s=>s.remove())},Ls=(n,t)=>{if(yh.get(n)===t)return!1;yh.set(n,t);const e=document.createElement("template");return e.innerHTML=t,qf(n,e.content),!0},We=zM("skip"),Xe=Wa.skip,Ql=["Dr","3w","5w","4i","5i","6i","7i","8i","9i","PW","GW","SW","LW"],kS=["driver","3-wood","5-wood","4-iron","5-iron","6-iron","7-iron","8-iron","9-iron","pitching wedge","gap wedge","sand wedge","lob wedge"],Bs={normal:"Normal",draw:"Draw",fade:"Fade",high:"High",low:"Low",run:"Run it",chip:"Chip",flop:"Flop",die:"Die it",firm:"Firm"},Yf=n=>({geo:We,golfer:{id:n.golfer},pos:n.ball,lie:n.lie,pin:n.pin,wind:n.wind}),Zf=n=>Math.round((1-Qe.lieDist[n.lie])*Qe.golfers[n.golfer.id].lieFactor*100),zS=(n,t)=>Math.round(Hn[n.golfer.id].carry[t]*(1-Zf(n)/100)),ki=n=>n<0?"left":"right",Kf=(n,t)=>t?`${Math.abs(t)}° ${ki(t)}`:n.lie==="tee"?"Straight":"At the flag",Qf=n=>{const t=Math.abs(n);return`${Math.floor(t)||(t%1?"":0)}${t%1?"½":""}`},ro=n=>n?`${Qf(n)} ${ki(n)}`:"At the hole",HS=n=>Qf(Math.round(n*2)/2),Jl=(n,t)=>t.kind==="putt"?`${Bs[t.pace]==="Normal"?"normal pace":Bs[t.pace].toLowerCase()}, ${t.cups?`${ro(t.cups)}`:"at the hole"}`:`${t.kind==="short"?Bs[t.type].toLowerCase():kS[t.club]}, ${t.aim?Kf(n,t.aim):n.lie==="tee"?"straight":"at the flag"}`,GS=n=>(n.kind==="full"?`was ${Ql[n.club]}, `:n.kind==="short"?`was ${Bs[n.type].toLowerCase()}, `:"")+(n.kind==="putt"?"":n.aim?`${Math.abs(n.aim)}° ${ki(n.aim)}`:"0°");function Eh(n,t,e){const i=io(n.golfer.id,e),s=t.kind==="full"&&i.includes(t.type)?t.type:i[0];return ks(n,{kind:"full",club:e,type:s,aim:t.aim})}function ks(n,t,e){if(t.kind==="short")return{...t,length:Math.max(Qe.shortMinYd,Math.min(Qe.shortGameYd,e??t.length))};const i=XM(n,t.club,t.type),{length:s,...r}=t;return i?{...r,length:Math.max(i[0],Math.min(i[1],e??s??Math.round(on(n))))}:r}const Jf=n=>Array.from({length:13-Wl(n)},(t,e)=>e+Wl(n)),Oc=n=>$M(n);function VS(n){const t=n.stop.at+Math.max(12,Math.min(45,n.stop.at*.3)),e=Math.max(.5,t/240),i=Math.ceil(t/e),s={step:e,ground:[],lie:[],tree:[],end:t,cross:[]},r=We.heightAt(...n.path.from),a=n.path.len||1,l=Fi(n.path,a),o=Fi(n.path,a*.985),c=1/(Math.hypot(l[0]-o[0],l[1]-o[1])||1);let h=null;for(let f=0;f<=i;f++){const u=f*e,d=u<=a?Fi(n.path,u):[l[0]+(l[0]-o[0])*c*(u-a),l[1]+(l[1]-o[1])*c*(u-a)],g=We.lieAt(...d),x=g==="trees"?We.treeTop(...d):0;s.ground.push(We.heightAt(...d)-r),s.lie.push(g),s.tree.push(x);const m=g==="trees"?"Trees":g==="sand"?"Sand":g==="water"?"Pond":null;m&&h?.what===m?(h.to=u,h.tall=Math.max(h.tall,x)):m?s.cross.push(h={what:m,from:u,to:u,tall:x}):h=null}return s}const wh=(n,t)=>{const e=We.heightAt(...n.path.from);return(We.heightAt(...Fi(n.path,n.path.carry))-e)*Math.min(t,n.path.carry)/(n.path.carry||1)+Tc(n.path,t)};function WS(n){const t=Math.round(Math.min(n.path.carry,n.stop.at)),e=Math.round(n.stop.at),i=Math.round(n.toPin);return n.stop.fell?`Trees stop it at ${e}. Leaves ${i}.`:n.stop.end==="water"?`Into the pond at ${e}.`:n.stop.end==="sand"?`Into sand at ${e}. Leaves ${i}.`:n.stop.end==="trees"?`Into the trees at ${e}. Leaves ${i}.`:`Carries ${t}, runs ${e-t}. Leaves ${i}.`}const $S=(n,t)=>`${Hn[n.golfer.id].miss[t.kind==="short"?"wedges":Ur(t.club)].text}.`;function XS(n,t){const e=Zf(t);return[{tee:"On the tee",fairway:"Fairway",rough:"Rough",sand:"Sand",trees:"In the trees",fringe:"Fringe",green:"On the green"}[n.lie],e>0?`${e}% shorter, wilder`:n.lie==="tee"||n.lie==="fairway"?"Clean lie":n.lie==="green"?"Putting":n.lie==="fringe"?"Clean lie":"A little wilder"]}function qS(n,t){if(!n.wind.mph)return"No wind";if(t.kind==="short")return"Too short to matter";const e=Nf(n,t),i=n.wind.v,s=Qe.golfers[n.golfer.id].windFactor*e.windPart,r=s*(i[0]*e.ux+i[1]*e.uy),a=s*(i[0]*e.uy-i[1]*e.ux),l=e.length*(1+(r<0?Qe.headwind:Qe.tailwind)*r),o=Qe.cross*a*l*(1-e.share)*(n.golfer.id==="shaper"&&e.side*a>0?.5:1),c=u=>Math.round(Math.abs(u)/5)*5,h=Math.abs(o)>=3?`About ${c(o)} yd ${ki(o)}`:"",f=Math.abs(l-e.length)>=3?`plays ${c(l-e.length)} ${l<e.length?"longer":"shorter"}`:"";return h&&f?`${h}, ${f}`:h||(f?`P${f.slice(1)}`:"Hardly matters")}function jf(n,t){const e=ZM(t),i=Math.round(e.feet),s=-e.down*e.feet*12/100,r=Math.abs(e.right),a=n.strokes+1-Xe.par,l=a<=-3?"albatross":a===-2?"eagle":a===-1?"birdie":a===0?"par":a===1?"bogey":`${n.strokes+1===8?"an":"a"} ${n.strokes+1}`,o=Math.abs(s)<.25?"Level putt.":`${s>0?"Uphill":"Downhill"}, ${HS(s)} in to the hole.`,c=r<=.35?"No side slope.":`${r<1?"Gentle":r<1.7?"Medium":"Strong"} side slope, falls ${ki(e.right)}.`,h=Math.abs(e.right)>.35,f=Math.abs(e.down)>.35;return{feet:i,title:`${i} feet, putt for ${l}`,line:`${o} ${c}`,chip:h?[`Falls ${ki(e.right)}`,f?e.down>0?"and away from you":"and back to you":"across the line"]:[e.down>0?"Downhill":"Uphill",e.down>0?"falls away from you":"falls back to you"],dir:Math.atan2(e.right,e.down)*180/Math.PI}}const YS=(n,t,e)=>Math.floor(Cc(n,t,e.kind==="full"?e.type:"normal")),Fe=(n,t)=>YM(n,t);function ZS(n){const t=n.ball,e=u=>Math.hypot(u[0]-t[0],u[1]-t[1]),i=[],s=[n.pin[0]-t[0],n.pin[1]-t[1]],r=u=>(u[0]-t[0])*s[0]+(u[1]-t[1])*s[1]>0,a=u=>{const d=u.map(e);return[Math.round(Math.min(...d)),Math.round(Math.max(...d))]},l=u=>Array.from({length:16},(d,g)=>[u[0]+u[2]*Math.cos(g*.3927),u[1]+u[3]*Math.sin(g*.3927)]),o=u=>[u.reduce((d,g)=>d+g[0],0)/u.length,u.reduce((d,g)=>d+g[1],0)/u.length];for(const u of Xe.bunkers){const[d,g]=a(l(u));r([u[0],u[1]])&&i.push({at:[u[0],u[1]],text:`Sand ${d}-${g}`,d})}for(const u of Xe.trees){const d=u.p,g=d.map(_=>_[0]);if(Math.max(...g)-Math.min(...g)>20)continue;const[m,p]=a(d);r(o(d))&&i.push({at:o(d),text:`Pines ${m}-${p}`,d:m})}const c=Math.hypot(...s)||1;let h=-1;for(let u=1;u<c+70;u++){const d=[t[0]+s[0]*u/c,t[1]+s[1]*u/c],g=We.lieAt(...d)==="water";if(g&&h<0&&(h=u),!g&&h>=0){const x=(h+u)/2;i.push({at:[t[0]+s[0]*x/c,t[1]+s[1]*x/c],text:`Pond ${h}-${u}`,d:h}),h=-1}}const f=Xe.fairway.slice(1,-1).filter(u=>u[2]<=12&&r([u[0],u[1]])&&e([u[0],u[1]])>30).sort((u,d)=>e([u[0],u[1]])-e([d[0],d[1]]))[0];return f&&i.push({at:[f[0],f[1]],text:`Narrow ${Math.round(e([f[0],f[1]]))}`,d:e([f[0],f[1]])}),i.sort((u,d)=>u.d-d.d).slice(0,5)}const Ah=.55;class KS{pts=null;net=null;mat=null;st;constructor(t){this.st=t}show(t){this.hide();const e=Xe.green,[i,s]=e.tilt,r=s*Math.PI/180,a=[Math.sin(r),Math.cos(r)],l=[],o=[],c=[],h=[],f=Math.ceil(Math.max(e.a,e.b)),u=(m,p,_)=>this.st.at([m,p],_),d=(m,p)=>We.lieAt(m,p)==="green";for(let m=-f;m<=f;m++)for(let p=-f;p<=f;p++){const _=e.c[0]+m,b=e.c[1]+p;if(!d(_,b))continue;const y=u(_,b,.05),A=u(_+a[0]*Ah,b+a[1]*Ah,.05);l.push(y.x,y.y,y.z),o.push(A.x,A.y,A.z),c.push((m*7+p*11+400)%18/18);for(const[S,v]of[[1,0],[0,1]])if(d(_+S,b+v)){const M=u(_+S,b+v,.04),R=u(_,b,.04);h.push(R.x,R.y,R.z,M.x,M.y,M.z)}}const g=new be;g.setAttribute("position",new Jt(l,3)),g.setAttribute("aTo",new Jt(o,3)),g.setAttribute("aPh",new Jt(c,1)),this.mat=new $e({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uP:{value:i<.2||t?0:i<1.5?2.4:i<2.5?1.8:1.2},uA:{value:.85},uPx:{value:1}},vertexShader:"attribute vec3 aTo;attribute float aPh;uniform float uT,uP,uPx;varying float vA;void main(){float k=uP>0.?fract(uT/uP+aPh):0.;vec4 m=modelViewMatrix*vec4(mix(position,aTo,k),1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(34./-m.z,1.8,5.)*uPx;vA=uP>0.?smoothstep(0.,.15,k)*(1.-smoothstep(.85,1.,k)):1.;}",fragmentShader:"uniform float uA;varying float vA;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(1.,1.,1.,uA*vA*(1.-smoothstep(.38,.5,r)));}"}),this.pts=new Bp(g,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=4;const x=new be;x.setAttribute("position",new Jt(h,3)),this.net=new Fp(x,new cf({color:16777215,transparent:!0,opacity:.2,depthWrite:!1})),this.net.frustumCulled=!1,this.net.renderOrder=3,this.st.scene.add(this.net,this.pts)}fade(t){this.mat&&(this.mat.uniforms.uA.value=.85*t)}tick(t){this.mat&&(this.mat.uniforms.uT.value=t,this.mat.uniforms.uPx.value=this.st.renderer.getPixelRatio())}hide(){for(const t of[this.pts,this.net])t&&(this.st.scene.remove(t),t.geometry.dispose(),t.material.dispose());this.pts=this.net=null,this.mat=null}}const jl={bomber:{col:"#D9541E",tint:"#F7D9C6",curve:-15,run:12},surgeon:{col:"#1F4E8C",tint:"#CFDDF0",curve:0,run:13},shaper:{col:"#0E8074",tint:"#C6E6E0",curve:28,alt:-28,run:15},scrambler:{col:"#8A3FA0",tint:"#E6D3EC",curve:0,run:15},veteran:{col:"#8C6A1B",tint:"#EFE2BF",curve:0,run:30}},ye=(n,t=1.5,e="#20140d")=>`<path d="${n}" stroke="${e}" stroke-width="${t}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,Ri=(n,t,e=1.7,i=2.2)=>`<ellipse cx="${n}" cy="${t}" rx="${e}" ry="${i}" fill="#20140d"/><circle cx="${n+.6}" cy="${t-.8}" r=".55" fill="#fff"/>`,QS=(n,t,e,i)=>`<path d="M${n-e} ${t}Q${n} ${t+1.4} ${n+e} ${t-.6}Q${n+e*.6} ${t+i} ${n} ${t+i}Q${n-e*.7} ${t+i} ${n-e} ${t}Z" fill="#fff" stroke="#6b2a1c" stroke-width="1.1" stroke-linejoin="round"/>`,Ci=(n,t)=>ye(`M${n-2.2} ${t+1}Q${n} ${t-2.2} ${n+2.2} ${t+1}`,1.7),ur={bomber:n=>`${n==="pleased"?Ci(112,51)+Ci(121.5,51):Ri(112,51)+Ri(121.5,51)}${ye("M108.8 47.6Q111.500 45.900 114.500 47.200",1.6,"#8a5a18")}${ye(n==="beaten"?"M119.500 47.200Q122 46.800 124.500 48":"M119 46.200Q122 43.900 125 46",1.6,"#8a5a18")}${ye("M118 52.500Q119.800 55 117.300 55.400",1.1,"#C08A62")}${n==="beaten"?ye("M112 59.700Q117 60.600 121 58.700",1.6,"#6b2a1c"):QS(116.5,57.6,n==="pleased"?6.2:5.4,n==="pleased"?5:4)}<circle cx="108" cy="55.500" r="2" fill="#E59B78" opacity=".55"/>`,surgeon:n=>`${Ri(114,55.5,1.5,1.9)}${Ri(126,55.5,1.5,1.9)}<g fill="#DDE9F5" fill-opacity=".28" stroke="#0d0a08" stroke-width="1.700"><rect x="108.800" y="50" width="10" height="8.600" rx="2.800"/><rect x="121.200" y="50" width="9.600" height="8.600" rx="2.800"/></g>${ye("M118.800 53.200H121.200M108.800 53L104.500 52",1.7,"#0d0a08")}${ye("M120.500 58.500Q122.500 61.200 119.800 61.500",1.1,"#4a2a17")}${ye(n==="pleased"?"M114.500 64.300Q120 68 125.500 63.800":n==="beaten"?"M116 65.400H124":"M116 64.800Q120 66.900 124 64.600",1.6,"#2d150b")}`,shaper:n=>`${n==="pleased"?Ci(108.5,55.5)+Ci(118.5,55.5):`<ellipse cx="108.500" cy="55" rx="3" ry="2.200" fill="#fff"/><ellipse cx="118.500" cy="55" rx="3" ry="2.200" fill="#fff"/><circle cx="110" cy="55" r="1.700" fill="#20140d"/><circle cx="120" cy="55" r="1.700" fill="#20140d"/>${ye("M105.300 54.200Q108.500 51.600 111.500 54.200M115.400 54.200Q118.500 51.600 121.500 54.200",1.3)}`}${ye(n==="beaten"?"M106 51H111M116 51H121":"M105.500 51Q108.500 49.200 111.500 50.600M115.500 50Q119 47.600 122 49.800",1.4,"#2A1710")}${ye("M114 57.500Q115.800 60 113.200 60.300",1.1,"#8f5c38")}${ye(n==="beaten"?"M109.500 64.300Q113 64.800 117 63.800":n==="pleased"?"M107.500 62.500Q114 68 119.500 61.500":"M108.500 64Q114.500 65.800 119 61.500L120.200 61",1.7,"#7c2f22")}`,scrambler:n=>`${n==="pleased"?Ci(125.5,78)+Ci(136.5,78):`${Ri(125.5,78.3,1.8,1.7)}${Ri(136.5,78.3,1.8,1.7)}${ye("M122.500 77H128.700M133.500 77H139.700",1.9,"#6b4022")}`}${ye("M130.500 79Q133 82.500 129.800 82.700",1.2,"#6b4022")}${n==="beaten"?ye("M127 87.600Q131 87 135 87.300",1.7,"#C08B69"):`<path d="${n==="pleased"?"M124.200 85.200Q131.500 87 138.300 84.200Q136.500 92.300 131 92.200Q125.800 91.800 124.200 85.200Z":"M125.600 86.200Q131.300 87.700 136.800 85.200Q135 90.600 131 90.500Q127 90.200 125.600 86.200Z"}" fill="#5b1713" stroke="#C08B69" stroke-width=".9" stroke-linejoin="round"/>${ye(n==="pleased"?"M126 86.900Q131.500 88.300 136.800 86":"M127.200 87.300Q131.300 88.300 135.300 86.500",1.7,"#fff")}`}`,veteran:n=>`${n==="pleased"?Ci(94.5,55)+Ci(106,55):Ri(94.5,55,1.5,1.9)+Ri(106,55,1.5,1.9)+ye("M92.200 53.200Q94.500 51.700 96.800 53M103.700 53Q106 51.700 108.300 53.200",1.1)}${ye("M91.500 50.700Q94.500 49 97 50.300M103.500 50.300Q106 49 109 50.700",1.3,"#9aa0a3")}${ye("M89.500 55.800L87.900 54.800M89.600 57.600L88 58M111 55.800L112.600 54.800M110.900 57.600L112.500 58",.9,"#B08660")}${ye("M100.500 57Q102.300 59.800 99.600 60",1.1,"#B08660")}${ye(n==="beaten"?"M96 64.300H105":n==="pleased"?"M94 62.500Q100.500 68 107 62.500":"M95 63.300Q100.500 66.700 106 63.300",1.9,"#A8433A")}<circle cx="92.300" cy="60" r="2.100" fill="#DE9A7C" opacity=".5"/><circle cx="109.300" cy="60" r="2.100" fill="#DE9A7C" opacity=".5"/>`},Li=(n,t,e,i,s)=>{const r=t[0]-n[0],a=t[1]-n[1],l=Math.hypot(r,a)||1,o=-a/l,c=r/l,h=f=>f.toFixed(1);return`<path fill="${s}" d="M${h(n[0]+o*e)} ${h(n[1]+c*e)}A${e} ${e} 0 0 1 ${h(n[0]-o*e)} ${h(n[1]-c*e)}L${h(t[0]-o*i)} ${h(t[1]-c*i)}A${i} ${i} 0 0 1 ${h(t[0]+o*i)} ${h(t[1]+c*i)}Z"/>`},Te=(n,t,e)=>n.slice(1).map((i,s)=>Li(n[s],i,t[s],t[s+1],e)).join(""),hr=(n,t,e=1)=>`<path d="M${n}L${t}" stroke="#2b2b2b" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="${t[0]}" cy="${t[1]}" rx="${7*e}" ry="${4.6*e}" fill="#1b1b1b"/>`,Qn=(n,t,e=1,i="#f4f1e8")=>`<path fill="${i}" d="M${n-6*e} ${t-6}h${10*e}q${12*e} 3 ${13*e} 9h${-23*e}z"/>`,JS={bomber(n){const t="#EDC4A0",e="#D2A17A";return`
  ${hr([64,52],[150,34],1.35)}
  ${Te([[88,152],[74,198],[80,240]],[15,11,7],"#D3CCBB")}${Te([[108,152],[122,196],[134,232]],[16,12,7],"#F3EEE2")}
  ${Qn(80,250,-1)}<g transform="rotate(38 136 240)">${Qn(134,246,1)}</g>
  ${Te([[122,88],[98,64],[70,54]],[12,9,7],e)}
  <path fill="#D9541E" d="M72 86Q82 74 104 74Q128 74 134 90Q132 124 124 156Q100 166 76 156Q74 120 72 86Z"/><path fill="#A93E12" d="M112 74Q130 76 134 90Q132 124 124 156Q116 160 108 160Q120 120 112 74Z"/>
  ${Te([[80,92],[56,76],[64,54]],[13,10,7.5],t)}<circle cx="66" cy="53" r="9.5" fill="#fff"/>
  ${Li([106,72],[110,58],9,9,e)}<ellipse cx="113" cy="46" rx="15" ry="18" fill="${t}"/><path fill="${e}" d="M103 57q9 11 20 2q-3 9 -11 9q-8 -2 -9 -11z"/>
  <path fill="#C9922E" d="M98 44Q88 60 96 84Q100 90 103 82Q100 64 106 52Z"/><path fill="#E0AE45" d="M97 48Q95 23 114 24Q131 25 129 41Q112 35 105 50Q101 54 97 48Z"/><path fill="#fff" d="M98 38Q112 30 129 38L146 41Q147 45 142 45L128 43Q112 37 99 44Z"/>${ur.bomber(n)}`},surgeon(n){const t="#7A4A2C",e="#5E3820",i="#1F4E8C",s="#163A6B";return`
  ${hr([118,152],[158,246],.9)}<circle cx="170" cy="248" r="3.6" fill="#fff"/>
  ${Te([[86,150],[78,198],[74,240]],[12,9,6],"#1D232C")}${Te([[102,150],[106,198],[104,240]],[13,9.5,6],"#2C3440")}${Qn(76,250)}${Qn(106,250)}
  ${Te([[112,94],[122,124],[118,150]],[9,7,5.5],s)}
  <path fill="${i}" d="M80 88Q92 76 110 82Q122 88 118 104Q112 130 108 156Q94 162 78 154Q74 116 80 88Z"/><path fill="${s}" d="M80 88Q76 116 78 154Q84 158 90 158Q82 124 90 82Z"/>
  ${Te([[94,94],[106,126],[118,150]],[10,7.5,5.5],i)}<circle cx="118" cy="151" r="7" fill="#fff"/>
  ${Li([104,82],[113,68],8,7.5,i)}<g transform="rotate(16 120 54)"><path fill="#17120f" d="M103 48Q103 64 109 66L112 52Z"/><ellipse cx="119" cy="55" rx="13" ry="16.5" fill="${t}"/><path fill="${e}" d="M110 64q8 9 18 3q-6 8 -12 5z"/><path fill="#F4F1E8" d="M103 48Q103 30 120 31Q135 32 134 45L150 49Q150 53 144 53L132 49Q116 45 103 50Z"/>${ur.surgeon(n)}</g>`},shaper(n){const t="#C98F62",e="#A8714A",i="#0E8074",s="#0A5F56";return`
  ${hr([140,84],[186,40],1.15)}
  ${Te([[84,154],[62,196],[50,236]],[14,13,13],"#CBBE9F")}${Te([[104,152],[116,198],[110,238]],[15,14,14],"#EADFC8")}${Qn(48,250,-1,"#7A4A28")}${Qn(110,250,1,"#7A4A28")}
  ${Te([[118,92],[134,98],[140,84]],[11,8,6],s)}
  <path fill="${i}" d="M76 92Q90 74 114 80Q130 88 122 108Q114 132 112 158Q96 166 76 158Q70 122 76 92Z"/>
  <g stroke="#F2C14E" stroke-width="4" fill="none" opacity=".95"><path d="M76 108Q98 98 122 106M74 126Q96 118 116 124M75 144Q96 138 113 142"/></g><path fill="${s}" opacity=".55" d="M76 92Q70 122 76 158Q82 162 88 162Q78 124 88 82Z"/>
  ${Te([[88,94],[112,112],[139,86]],[12,9,6],i)}${Li([126,98],[139,86],7,6,t)}<circle cx="141" cy="83" r="8" fill="#fff"/>
  <path fill="#2A1710" d="M100 46Q84 60 84 88Q80 104 90 108Q100 100 101 84Q106 70 108 52Z"/>${Li([102,80],[108,66],8,7.5,e)}<ellipse cx="112" cy="54" rx="13" ry="16.5" fill="${t}"/><path fill="#2A1710" d="M98 42Q97 62 102 68Q106 54 114 44Z"/>
  <path fill="#F4F1E8" d="M98 44Q100 26 113 26Q126 26 127 44Z"/><path fill="#DCD5C3" d="M88 47Q112 35 138 47Q136 53 112 47Q90 53 88 47Z"/><path d="M98 43Q113 37 127 43" stroke="${i}" stroke-width="4" fill="none"/>${ur.shaper(n)}`},scrambler(n){const t="#A86F48",e="#875433",i="#8A3FA0";return`
  <path fill="#F1E6CD" d="M6 252Q60 236 110 246Q160 236 196 252V262H6Z"/>
  ${hr([128,176],[160,240],1.05)}
  ${Te([[70,170],[92,204],[66,240]],[15,12,7],"#29352C")}${Te([[84,170],[118,200],[112,242]],[16,12,7],"#3B4A3E")}${Qn(68,250,1,"#B9A98C")}${Qn(114,250,1,"#B9A98C")}
  ${Te([[118,112],[132,146],[128,174]],[10,8,6],e)}
  <path fill="${i}" d="M66 122Q84 92 116 98Q130 104 122 124Q104 152 94 180Q76 186 60 174Q58 148 66 122Z"/><path fill="#65297A" d="M66 122Q58 148 60 174Q66 179 74 181Q68 146 84 106Z"/>
  ${Li([102,112],[114,138],12,10,i)}${Te([[114,138],[127,174]],[8.5,6],t)}<circle cx="128" cy="176" r="8" fill="#fff"/>
  ${Li([110,100],[124,86],8.5,8,e)}<g transform="rotate(22 132 74)"><path fill="#1E1511" d="M113 70Q111 86 119 90L122 72Z"/><ellipse cx="131" cy="75" rx="14" ry="17" fill="${t}"/><path fill="${e}" d="M122 86q8 7 18 1q-6 8 -12 6z"/><path fill="#1E1511" d="M122 84Q128 95 138 91Q144 87 145 80Q138 86 131 84Z"/><path fill="#E9B949" d="M113 66Q115 48 132 48Q147 49 147 66Z"/><path fill="#C8962B" d="M106 74Q112 62 130 62Q150 62 156 72Q154 77 131 70Q112 72 106 74Z"/>${ur.scrambler(n)}</g>
  <g fill="#F1E6CD"><circle cx="172" cy="214" r="5"/><circle cx="184" cy="196" r="4"/><circle cx="176" cy="180" r="3"/><circle cx="190" cy="218" r="3.4"/><circle cx="166" cy="198" r="3"/><circle cx="192" cy="176" r="2.4"/></g><circle cx="186" cy="160" r="4.4" fill="#fff"/>`},veteran(n){const t="#E8C29B",e="#CBA078",i="#B98A1F",s="#8C6A1B";return`
  ${Te([[86,152],[82,198],[78,240]],[14,10.5,7],"#443729")}${Te([[104,152],[114,196],[124,240]],[14,10.5,7],"#5A4A3B")}${Qn(76,250,-1,"#2b211a")}${Qn(126,250,1,"#2b211a")}
  ${hr([146,152],[154,248],1)}
  ${Te([[78,94],[60,122],[78,146]],[11,9,7],"#B98A1F")}
  <path fill="${i}" d="M70 90Q84 76 98 78Q118 76 126 92Q128 126 120 160Q98 168 74 160Q68 124 70 90Z"/><path fill="${s}" d="M108 78Q120 78 126 92Q128 126 120 160Q112 164 104 164Q118 122 108 78Z"/><path fill="#F6F1E2" d="M88 78Q98 88 109 78L106 70H91Z"/><path d="M99 86V162" stroke="#5E4709" stroke-width="2.4"/><path d="M76 132h16M107 132h14" stroke="#5E4709" stroke-width="2.4" stroke-linecap="round"/>
  ${Te([[120,94],[140,120],[146,148]],[11,9,7],s)}<circle cx="146" cy="150" r="8" fill="${t}"/><circle cx="80" cy="147" r="7.5" fill="${t}"/>
  <circle cx="79.500" cy="52.500" r="6.800" fill="#CDD1D3"/><path d="M75.500 50.500Q79 48 83 50.500M75 54Q79 52 83.500 54.500" stroke="#AEB4B7" stroke-width="1" fill="none"/>${Li([98,78],[99,66],7.5,7.5,e)}<path fill="#D9DBDC" d="M83 43Q81.500 53 85.500 60L92 60V43ZM117 43Q118.500 50 115.500 56L110 56V43Z"/><ellipse cx="100.500" cy="54.500" rx="13.600" ry="15.800" fill="${t}"/><path fill="${e}" d="M91 66.500q9 6.500 19 0q-3.500 6.500 -9.500 6.500q-6 0 -9.500 -6.500z" opacity=".55"/><ellipse cx="87.300" cy="56.500" rx="2.500" ry="3.700" fill="${t}"/><path d="M87.800 54.800Q86.200 56.500 87.600 58.300" stroke="#B08660" stroke-width=".9" fill="none"/><circle cx="87.300" cy="61.300" r="1.150" fill="#F2C14E"/><path fill="#E3E5E6" d="M88 45Q88.500 50 91.500 52.500Q95 48 104 46.500L104 43Z"/><path fill="#3E4A57" d="M83 44Q84 26 102 26Q119 27 118 43Z"/><path fill="#2C3641" d="M82 45Q100 36 122 44Q128 48 124 50Q102 43 84 49Z"/>${ur.veteran(n)}`}},jS={bomber:[115,46],surgeon:[121,52],shaper:[112,50],scrambler:[128,74],veteran:[100,48]},ao=(n,t=36,e="normal",i=!0)=>{const[s,r]=jS[n];return`<svg viewBox="${s-25} ${r-24} 50 50" width="${t}" height="${t}" style="border-radius:50%;display:block;flex:none;background:${jl[n].tint};${i?`box-shadow:0 0 0 2.5px ${jl[n].col}`:""}" role="img" aria-label="${Hn[n].first}">${JS[n](e)}</svg>`},_t=n=>n.toFixed(1),td=n=>n.map((t,e)=>`${e?"L":"M"}${_t(t[0])} ${_t(t[1])}`).join(""),ty={normal:"M4 15Q17 -3 30 15",draw:"M4 15Q24 9 26 3",fade:"M30 15Q10 9 8 3",high:"M4 15Q17 -13 30 15",low:"M4 15Q17 7 30 15",run:"M4 15Q8 7 12 15H30",chip:"M4 15Q13 1 21 15H30",flop:"M6 15Q17 -13 26 15"},ey=(n,t)=>`<svg width="34" height="18" viewBox="0 0 34 18"><path d="${ty[n]}" fill="none" stroke="${t?"#B4FF00":"#0F4A32"}" stroke-width="2.6" stroke-linecap="round"/></svg>`,Th=(n,t="#1F4E8C")=>`<svg width="32" height="32" viewBox="0 0 30 30" style="flex:none"><circle cx="15" cy="15" r="14" fill="#EAE2CE"/><g transform="rotate(${Math.round(n)} 15 15)"><path d="M15 24V7M9 13l6-7 6 7" stroke="${t}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`,Ui=(n,t,e,i=!1)=>{const s=e.length*6.5+14;return`<g transform="translate(${_t(n)} ${_t(t)})"><rect x="${-s/2}" y="-11" width="${s}" height="22" rx="8" fill="${i?"#0A3524":"#F6F1E4"}"/><text y="4" text-anchor="middle" font-size="12" font-weight="800" fill="${i?"#fff":"#16241C"}">${e}</text></g>`},ny={water:"#3F7FA8",sand:"#E6D3A0",green:"#7CC04A",fringe:"#69A53F",fairway:"#5D9A36",tee:"#5D9A36",rough:"#3E6B26",trees:"#3E6B26"};function iy(n,t,e,i,s){const r=Fe(n,t),a=VS(r),l=e?Fe(n,e):null,o=Math.min(0,...a.ground),c=Math.max(18,r.path.peak*1.08+Math.max(0,a.ground[Math.round(r.path.carry/a.step/2)]??0),...a.tree.map((R,T)=>R+a.ground[T]),l?l.path.peak*1.08:0)+2,h=s-14,f=(h-2)/(c-o+3),u=R=>4+R/a.end*(i-8),d=R=>h-(R-o+3)*f;let g="",x="";for(let R=0;R<a.lie.length-1;){let T=R;const C=a.lie[R],D=[],L=[];for(;T<a.lie.length-1&&a.lie[T]===C;)L.push(`L${_t(u(T*a.step))} ${_t(d(a.ground[T]))}`),D.push(`L${_t(u(T*a.step))} ${_t(d(a.ground[T]+a.tree[T]))}`),T++;const I=u(R*a.step),O=u(T*a.step)+.4,z=d(a.ground[R]),k=d(a.ground[T]);C==="trees"&&(g+=`<path d="M${_t(I)} ${_t(z)}${D.join("")}L${_t(O)} ${_t(d(a.ground[T-1]+a.tree[T-1]))}V${_t(k)}Z" fill="#2E4A1E" opacity=".85"/>`),x+=`<path d="M${_t(I)} ${_t(z)}${L.join("")}L${_t(O)} ${_t(k)}V${h+2}H${_t(I)}Z" fill="${ny[C]}"/>`,R=T}const m=R=>{const T=Math.min(R.path.carry,R.stop.at,a.end),C=[];for(let D=0;D<=40;D++){const L=T*D/40;C.push([u(L),d(wh(R,L))])}return td(C)},p=Math.min(r.path.carry,r.stop.at),_=R=>a.ground[Math.min(a.ground.length-1,Math.round(R/a.step))],b=r.stop.fell,y=[];let A="";const S=(R,T)=>{const C=T.length*6.1,D=I=>y.some(O=>Math.abs(O.x-I)<(O.w+C)/2+6),L=[0,-14,14,-28,28,-44,44].map(I=>Math.max(C/2+2,Math.min(i-C/2-2,u(R)+I))).find(I=>!D(I));L!==void 0&&(y.push({x:L,w:C}),A+=`<text x="${_t(L)}" y="${s-1}" text-anchor="middle" font-size="11" font-weight="700" fill="#16241C">${T}</text>`)};b||S(p,`${Math.round(p)}`);const v=a.cross.filter(R=>R.to-R.from>1||R.to>=a.end-a.step);for(const R of b?[...v].sort((T,C)=>Math.abs(T.from-p)-Math.abs(C.from-p)):v)S((R.from+R.to)/2,`${R.what} ${Math.round(R.from)}${R.to>=a.end-a.step*1.5?"+":`-${Math.round(R.to)}`}`);S(0,"0");const M=d(b?wh(r,p):_(p));return`<svg class="side" viewBox="0 0 ${i} ${s}" preserveAspectRatio="none" role="img" aria-label="Side view along the shot"><rect width="${i}" height="${s-12}" rx="6" fill="#DCE7EA"/>${g}${x}${l?`<path d="${m(l)}" fill="none" stroke="#16241C" stroke-width="1.6" stroke-dasharray="3 3" opacity=".55"/>`:""}<path d="${m(r)}" fill="none" stroke="#0A0A0A" stroke-width="2.4"/>${b||r.stop.at-p<1?"":`<path d="M${_t(u(p))} ${_t(d(_(p)))}L${_t(u(r.stop.at))} ${_t(d(_(r.stop.at)))}" stroke="#0A0A0A" stroke-width="2" stroke-dasharray="2 2"/>`}<circle cx="${_t(u(p))}" cy="${_t(M)}" r="4" fill="#B4FF00" stroke="#0A0A0A" stroke-width="1.6"/>${A}</svg>`}const ed=(n,t,e,i,s,r,a,l)=>`<div class="r"><button class="k big5" data-h="${-i}" aria-label="${n}${l} left">◀ ${n}${e}</button><button class="k one" data-h="${-s}" aria-label="${t}${l} left">◀<small>${t}${e}</small></button><button class="ro" data-a="zero" aria-label="Back to zero"><b>${r}</b>${a}</button><button class="k one" data-h="${s}" aria-label="${t}${l} right">▶<small>${t}${e}</small></button><button class="k big5" data-h="${i}" aria-label="${n}${l} right">${n}${e} ▶</button></div>`,nd=(n,t)=>{const e=Fe(n,t),i=Math.round(Math.sin(Math.abs(t.aim)*Math.PI/180)*Math.min(e.path.carry,e.stop.at));return ed("5","1","°",5,1,Kf(n,t.aim),t.aim?Math.abs(t.aim)<=90?`${i} yd at landing`:"going back":n.lie==="tee"?"down the fairway":"tap here for zero"," degrees")},Rh=n=>`<button class="k ln" data-l="-5">−5</button><button class="k ln" data-l="-1">−1</button><div class="ro"><b>${n} yd</b>length</div><button class="k ln" data-l="1">+1</button><button class="k ln" data-l="5">+5</button>`;function id(n,t,e){return t.kind==="short"?`<div class="r len"><button class="k fold" data-a="full" aria-label="Full swing with a club">Full<small>swing</small></button>${Rh(t.length)}</div>`:t.length!==void 0&&!e?`<div class="r len"><button class="k on fold" data-a="rail" aria-label="Change club">${Ql[t.club]}<small>▲ ${YS(n,t.club,t)}</small></button>${Rh(t.length)}</div>`:`<div class="r rail">${Oc(n)?'<button class="k" data-a="short">Short<small>game</small></button>':""}${Jf(n).map(i=>`<button class="k ${i===t.club?"on":""}" data-a="club" data-v="${i}">${Ql[i]}<small>${zS(n,i)}</small></button>`).join("")}</div>`}const sy=(n,t)=>`<div class="r tp">${(t.kind==="short"?Rc(n):io(n.golfer.id,t.club)).map(e=>`<button class="k ${e===t.type?"on":""}" data-a="type" data-v="${e}">${ey(e,e===t.type)}${Bs[e]}</button>`).join("")}</div>`,Bc=(n,t,e=!1)=>`<button class="go ${e?"alt":""}" data-a="${n}">${t}</button>`,ry=(n,t,e,i,s,r,a)=>`<div class="pan p2"><div class="hd2"><b>${WS(Fe(n,t))}</b>${$S(n,t)}</div>${iy(n,t,e,s,r?40:50)}${nd(n,t)}${id(n,t,i)}${sy(n,t)}${Bc("hit","HIT")}${a?'<div class="keys">← → 1°, Shift 5°. ↑ ↓ club. 1-5 type. M look. Enter hit.</div>':""}</div>`;function ay(n,t,e,i){const s=Fe(n,t),r=Math.round(We.heightAt(...n.pin)-We.heightAt(...n.pos)),a=Math.round(s.toPin),l=Math.round(We.heightAt(...n.pin)-We.heightAt(...s.stop.p)),o=f=>Math.abs(f)<1?"Level":`${f<0?"Downhill":"Uphill"} ${Math.abs(f)} yd`,[c,h]=i==="whole"?[`${Xe.name}. Par ${Xe.par}`,`${Math.round(on(n))} to the flag, ${o(r).toLowerCase()}. Tap the map to measure.`]:i==="land"?[`From here: ${a} to the flag`,`${o(l)} from this landing spot.`]:[`${Math.round(on(n))} to the flag`,"The green slopes back toward the tee, 2 in 100."];return`<div class="pan p2"><div class="hd2"><b>${c}</b>${h}</div><div class="tab3" role="tablist">${[["whole","Whole hole"],["land","From landing"],["green","Green"]].map(([f,u])=>`<button class="${f===i?"on":""}" data-a="tab" data-v="${f}">${u}</button>`).join("")}</div>${nd(n,t)}${id(n,t,e)}${Bc("back",n.lie==="tee"?"To the tee":"Back to the ball",!0)}</div>`}const Ch={die:["just past",22],normal:["2 ft past",26],firm:["4 ft past",31]};function oy(n,t,e,i){const s=jf(n,t);return`<div class="pan p2"><div class="hd2"><b>${s.title}</b>${s.line}</div>${ed("2","½","",2,.5,ro(e.cups),"cups, start line"," cups")}<div class="r tp">${Vl.map(r=>{const a=r===e.pace,l=Ch[r][1];return`<button class="k pc ${a?"on":""}" data-a="pace" data-v="${r}"><svg width="36" height="10" viewBox="0 0 36 10"><circle cx="20" cy="5" r="3.4" fill="none" stroke="${a?"#fff":"#16241C"}" stroke-width="1.5"/><path d="M2 5H${l}" stroke="${a?"#B4FF00":"#0F4A32"}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${l}" cy="5" r="2.4" fill="${a?"#B4FF00":"#0F4A32"}"/></svg>${Bs[r]}<small>${Ch[r][0]}</small></button>`}).join("")}</div>${Bc("hit","HIT")}${i?'<div class="keys">← → half a cup, Shift 2 cups. ↑ ↓ pace. Enter hit.</div>':""}</div>`}function ly(n){const t=Math.min(12,46/Math.max(3,Math.abs(n))),e=Math.min(8,Math.floor(50/t));let i="";if(t>=5)for(let s=-e*2;s<=e*2;s++)s&&Math.abs(s*t)/2<50&&(i+=`<path d="M${_t(s*t/2)} 8v${s%2?4:8}" stroke="#fff" stroke-width="1.4" opacity=".8"/>`);return`<button class="mag" data-a="view" aria-label="Close-up of the hole. Tap to change the view"><svg viewBox="-58 -58 116 116">${i}<circle r="${_t(Math.max(2.5,t/2))}" fill="#0A0A0A" stroke="#fff" stroke-width="1.5"/><path d="M0 -4V-44l17 7l-17 7" stroke="#fff" stroke-width="2" fill="#E2401F"/><path d="M${_t(n*t*.55)} 56L${_t(n*t)} 0" stroke="#fff" stroke-width="2.6" stroke-dasharray="6 4"/><circle cx="${_t(n*t)}" r="5" fill="#B4FF00" stroke="#0A0A0A" stroke-width="1.6"/><text y="34" x="${n>0?-16:16}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">cups</text></svg></button>`}const kc='<button class="exit" data-a="exit" aria-label="Exit match">Exit</button>';function cy(n,t,e){const i=on(t),[s,r]=XS(n,t);return`${kc}<div class="pl me">${ao(n.golfer,32)}<div><b>${e}</b><span class="m">${n.over?n.strokes:n.lie==="green"?`${Math.round(i*3)} ft`:`${Math.round(i)} yd`}</span></div></div><div class="pl li"><div><b>${s}</b><small>${r}</small></div></div>`}function uy(n,t,e,i,s){const r=e&&s&&n<=10;return`<button class="tm clk ${r?"low":""}" data-a="clock" aria-label="Turn the clock ${e?"off":"on"}"><svg width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23" fill="none" stroke="${r?"#ffffff33":"#EAE2CE"}" stroke-width="4"/>${e?`<circle cx="26" cy="26" r="23" fill="none" stroke="${r?"#fff":"#0F4A32"}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${_t(144.5*Math.max(.001,t))} 200"/>`:""}</svg><span>${e?n:"–"}</span><em>${e?i?"extra time":"Clock on":"Clock off"}</em></button>`}function sd(n,t,e,i,s,r,a=()=>!1){for(let l=0;l<80;l++){const o=e+(l%2?1:-1)*Math.ceil(l/2)*6;if(o>=s&&o<=r&&!a(o)&&!n.some(c=>Math.abs(c[1]-o)<24&&Math.abs(c[0]-t)<(c[2]+i)/2+2))return o}return null}function rd(n){const{w:t,h:e,big:i}=n,s=m=>{const p=Dc(n.frame,t/e,m[0],m[1]);return[p[0]*t,p[1]*e]},r=m=>{const p=Fe(n.s,m),_=[],b=30,y=p.stop.at;for(let A=0;A<=b;A++){const S=y*A/b/(p.path.len||1),v=p.path.bulge*4*S*(1-S),M=p.path.len||1,R=(p.path.to[0]-p.path.from[0])/M,T=(p.path.to[1]-p.path.from[1])/M;_.push(s([p.path.from[0]+R*S*M+T*v,p.path.from[1]+T*S*M-R*v]))}return td(_)},a=Fe(n.s,n.x),l=s(n.v.ball),o=s(a.stop.p),c=s(n.v.pin),h=i?1.3:.8,f=Math.atan2(a.path.to[0]-a.path.from[0],a.path.to[1]-a.path.from[1])-n.x.aim*Math.PI/180,u=s([n.v.ball[0]+Math.sin(f)*30,n.v.ball[1]+Math.cos(f)*30]),d=Math.hypot(u[0]-l[0],u[1]-l[1])||1,g=[l[0]+(u[0]-l[0])/d*(i?46:20),l[1]+(u[1]-l[1])/d*(i?46:20)];let x=`<path d="M${_t(l[0])} ${_t(l[1])}L${_t(g[0])} ${_t(g[1])}" stroke="#B4FF00" stroke-width="${i?2.4:1.6}"/>`;if(n.ghost&&(x+=`<path d="${r(n.ghost)}" fill="none" stroke="#fff" stroke-width="${i?2:1.5}" stroke-dasharray="1.5 4" stroke-linecap="round" opacity=".85"/>`),x+=`<path d="${r(n.x)}" fill="none" stroke="#0a0a0a" stroke-width="${i?5:3.4}" opacity=".3"/><path d="${r(n.x)}" fill="none" stroke="#fff" stroke-width="${i?2.6:2}"/><path d="M${_t(c[0])} ${_t(c[1])}v${-14*h}l${9*h} ${3.5*h}l${-9*h} ${3.5*h}" stroke="#fff" stroke-width="1.6" fill="#E2401F"/><circle cx="${_t(l[0])}" cy="${_t(l[1])}" r="${i?4:2.6}" fill="#fff" stroke="#0a0a0a" stroke-width=".8"/>`,i&&n.marks){const m=n.marks.map(_=>({m:_,p:s(_.at)})).filter(_=>_.p[1]>74&&_.p[1]<e-8&&_.p[0]>0&&_.p[0]<t);m.push({m:{at:n.v.pin,text:`${Math.round(on(n.s))} to the flag`,d:1e6},p:c}),m.sort((_,b)=>_.p[1]-b.p[1]);const p=[[o[0],o[1],26]];for(const{m:_,p:b}of m){const y=_.text.length*6.5+14,A=b[0]<t*.55;let S=b[0]+(A?y/2+22:-y/2-22),v=Math.max(84,b[1]);S=Math.max(y/2+4,Math.min(t-y/2-4,S)),v=sd(p,S,v,y,84,e-34,M=>M<156&&S+y/2>t-172)??v,p.push([S,v,y]),x+=`<path d="M${_t(b[0])} ${_t(b[1])}L${_t(S+(A?-y/2:y/2))} ${_t(v)}" stroke="#fff" stroke-width="1.4" opacity=".9"/><circle cx="${_t(b[0])}" cy="${_t(b[1])}" r="3" fill="#fff"/>${Ui(S,v,_.text)}`}(n.s.lie==="tee"||!Oc(n.s))&&(x+=Ui(Math.min(t-84,g[0]+84),Math.min(e-34,g[1]+8),n.s.lie==="tee"?"0° = down the fairway":"0° = the flag"))}if(i&&n.at){const[m,p]=s(n.at),_=Math.hypot(n.at[0]-n.v.ball[0],n.at[1]-n.v.ball[1]),b=Math.hypot(n.at[0]-n.v.pin[0],n.at[1]-n.v.pin[1]),y=`${Math.round(_)}, leaves ${Math.round(b)}`;x+=`<g transform="translate(${_t(m)} ${_t(p)})"><circle r="9" fill="none" stroke="#fff" stroke-width="2"/><path d="M-14 0h8M6 0h8M0-14v8M0 6v8" stroke="#fff" stroke-width="2"/></g>${Ui(Math.max(62,Math.min(t-62,m+(m<t/2?74:-74))),p,y,!0)}`}return x+=`<circle cx="${_t(o[0])}" cy="${_t(o[1])}" r="${i?7:4}" fill="#B4FF00" stroke="#0A0A0A" stroke-width="1.5"/>`,`<svg viewBox="0 0 ${t} ${e}">${x}</svg>`}const zs=n=>{const t=n[0]?`${Math.abs(n[0])} ${n[0]>0?"long":"short"}`:"",e=n[1]?`${Math.abs(n[1])} ${ki(n[1])}`:"";return t&&e?Math.abs(n[0])>=Math.abs(n[1])?[t,e]:[e,t]:[t||e||"none",""]},Pi=(n,[t,e])=>`<div><b>${t}</b>${e?`<i>${e}</i>`:""}${n}</div>`,Is=n=>Math.hypot(n[0],n[1]),Yo=n=>zs(n)[0].replace(/^\d+ /,"");function hy(n,t,e){const i=n.split;if(!i)return"Close enough to tap in.";if(i.kind==="putt"){const o=n.shot,c=o.cups?`Started ${ro(o.cups).replace(" ",Math.abs(o.cups)<=1?" cup ":" cups ")}`:"Started at the hole",h=Math.abs(i.slope)<1?"the slope hardly moved it":`the slope took it ${Math.abs(i.slope)} in ${ki(i.slope)}`,f=Qe.putt.past[n.shot.pace]+i.pace,u=i.rest===null||f<=0?0:i.rest-f,d=i.rest===null?"":i.pace?` ${t} hit it ${Math.abs(i.pace)} ft ${i.pace>0?"firmer":"softer"} than you asked.`:u<=-1?" Uphill slowed it past the hole.":u>=1?" Downhill ran it on past the hole.":"";return`${c}, ${h}.${d}`}const s=[["w",i.wind],["g",i.golfer],["s",i.ground]].filter(o=>Is(o[1])>=2).sort((o,c)=>Is(c[1])-Is(o[1])),r=([o,c])=>o==="w"?`Wind took it ${Yo(c)}.`:o==="g"?`${t} hit it ${Yo(c)}.`:n.end==="trees"?"Trees stopped it.":`The ground took it ${Yo(c)}.`;if(Fe(e,n.shot).stop.end==="trees"&&(n.end!=="trees"||Is(i.ground)>15))return`${n.end==="trees"?"It got past the first trees, not the next.":"It missed the trees on your line."} ${s.filter(o=>o[0]!=="s").slice(0,1).map(r).join("")}`;const l=s.slice(0,2).map(r).join(" ");return s.length?l:`It went where you aimed.${n.end==="water"?" The pond was there.":n.end==="trees"?" The trees were there.":n.end==="sand"?" The sand was there.":""}`}function ad(n,t){if(n.holed)return"In the hole";const e=Math.hypot(n.finish[0]-t.pin[0],n.finish[1]-t.pin[1]),i=e*3<60&&(n.lie==="green"||e<15)?`${Math.max(1,Math.round(e*3))} ft to go`:`${Math.round(e)} to go`;return n.end==="water"?`In the pond. Drop, plus one. ${i}`:`${{green:"On the green",fringe:"On the fringe",fairway:"On the fairway",rough:"In the rough",sand:"In the sand",trees:"In the trees",tee:""}[n.lie]}, ${i}`}function fy(n,t,e,i,s,r,a){const l=n.split;let o="";if(l?.kind==="swing")o=Pi("Your aim",[n.shot.aim?`${Math.abs(n.shot.aim)}° ${n.shot.aim<0?"L":"R"}`:i.lie==="tee"?"straight":"flag",""])+Pi("Wind",zs(l.wind))+Pi(n.end==="trees"||Fe(i,n.shot).stop.end==="trees"?"Trees, slope":"Slope, bounce",zs(l.ground))+Pi(e,zs(l.golfer));else if(l){const c=n.shot,h=f=>[f?`${Math.abs(f)} in ${f<0?"L":"R"}`:"none",""];o=Pi("Your line",[l.aim?`${Math.abs(l.aim)} in ${l.aim<0?"L":"R"}`:"at hole",c.cups?`${ro(c.cups).split(" ")[0]} cups`:""])+Pi("Slope",h(l.slope))+Pi(e,h(l.golfer))+Pi("Pace",l.rest===null?["holed",""]:[l.rest?`${Math.abs(l.rest)} ft`:"level",l.rest?l.rest>0?"past":"short":"with hole"])}return`<div class="rz"><div class="rc res1" data-a="next">${n.timeout?`<p class="tu">Time’s up. Played your ${Jl({lie:n.lieBefore},n.shot)}.</p>`:""}<div class="row">${ao(n.golfer,38)}<div class="sp"><h4>${ad(n,t)}</h4><p>${hy(n,e,i)}</p></div></div>${r&&!s?`<div class="pic" id="pic">${a}</div>`:""}${o?`<div class="split">${o}</div>`:""}</div><button class="go" data-a="next">${t.over?"See your score":"Next shot"}</button></div>`}const Sa=(n,t)=>[(n[0]+t[0])/2,(n[1]+t[1])/2];function dy(n,t,e,i,s,r){if(t.split?.kind!=="swing"||t.shot.kind==="putt")return"";const a=Fe(n,t.shot),l=a.path.len||1,o=(a.path.to[0]-a.path.from[0])/l,c=(a.path.to[1]-a.path.from[1])/l,h=R=>{const T=Dc(e,i/s,R[0],R[1]);return[T[0]*i,T[1]*s]},f=(R,T)=>[R[0]+o*T[0]+c*T[1],R[1]+c*T[0]-o*T[1]],u=a.stop.p,d=f(u,t.split.wind),g=f(d,t.split.golfer),x=t.splash??(t.ground.length?[t.ground.at(-1)[0],t.ground.at(-1)[1]]:t.finish),m=h(u),p=h(d),_=h(g),b=h(x),y=h([u[0]-o*60,u[1]-c*60]),A=(R,T,C)=>Math.hypot(R[0]-T[0],R[1]-T[1])>2?`<path d="M${_t(R[0])} ${_t(R[1])}L${_t(T[0])} ${_t(T[1])}" stroke="#0a0a0a" stroke-width="6" opacity=".3"/><path d="M${_t(R[0])} ${_t(R[1])}L${_t(T[0])} ${_t(T[1])}" stroke="${C}" stroke-width="4"/>`:"",S=[[b[0],b[1],16],[m[0],m[1],34],[...Sa(m,p),8],[...Sa(p,_),8]],v=(R,T)=>{const C=T.length*6.5+14,D=Math.max(14,Math.min(s-14,R[1]));let L=null;for(const I of[R[0]<i/2?1:-1,R[0]<i/2?-1:1]){const O=Math.max(C/2+3,Math.min(i-C/2-3,R[0]+I*(C/2+20))),z=sd(S,O,D,C,14,s-14);z!==null&&(!L||Math.abs(z-D)<Math.abs(L[1]-D)-8)&&(L=[O,z])}return L?(S.push([L[0],L[1],C]),Ui(L[0],L[1],T)):""},M=t.split;return`<svg viewBox="0 0 ${i} ${s}"><path d="M${_t(y[0])} ${_t(y[1])}L${_t(m[0])} ${_t(m[1])}" stroke="#fff" stroke-width="2.4" stroke-dasharray="3 5"/>${A(m,p,"#8FC4FF")}${A(p,_,"#FFB38A")}${A(_,b,"#fff")}${od(m[0],m[1])}<circle cx="${_t(b[0])}" cy="${_t(b[1])}" r="5" fill="#fff" stroke="#0a0a0a" stroke-width="1.6"/>${v(m,"Your aim")}${Is(M.wind)>=2?v(Sa(m,p),`Wind ${zs(M.wind)[0]}`):""}${Is(M.golfer)>=2?v(Sa(p,_),`${r} ${zs(M.golfer)[0]}`):""}</svg>`}const od=(n,t)=>`<g class="ring"><ellipse cx="${_t(n)}" cy="${_t(t)}" rx="15" ry="5.5" fill="none" stroke="#0a0a0a" stroke-width="5" opacity=".35"/><ellipse cx="${_t(n)}" cy="${_t(t)}" rx="15" ry="5.5" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="${_t(n)}" cy="${_t(t)}" r="2.6" fill="#fff"/></g>`,py=(n,t)=>`<div class="sheet pickr"><h1>One hole, five golfers</h1><p class="nm">${Xe.name}. Par ${Xe.par}, about ${Xe.yards} yards. Build each shot yourself: aim, club and type.</p><div class="lst">${Pf.map(e=>`<button class="opt ${e===n?"on":""}" data-a="golfer" data-v="${e}" style="--c:${jl[e].col}">${ao(e,44)}<div class="sp"><b>${Hn[e].first}, the ${Hn[e].title}</b><span>${Hn[e].facts[0]}. ${Hn[e].facts[1]}.</span></div></button>`).join("")}</div><button class="go" data-a="play">${t?`Play as ${Hn[n].first}`:"Setting up the course"}</button></div>`,my={"-4":"Two better than eagle","-3":"Albatross","-2":"Eagle","-1":"Birdie",0:"Par",1:"Bogey",2:"Double bogey",3:"Triple bogey"};function gy(n,t){const e=n.strokes-Xe.par;return`<div class="sheet done"><div class="exrow">${kc}</div><div class="row">${ao(n.golfer,64)}<div><h1>${n.pickedUp?"Picked up":my[e]??`${e} over par`}</h1><p class="nm">${n.strokes} strokes on a par ${Xe.par}${n.pickedUp?". Ten is the most a hole can cost.":""}</p></div></div><div class="scr"><ol class="hist">${t.map(i=>`<li><b>${i.what}</b><span>${i.end}</span></li>`).join("")}</ol></div><button class="go" data-a="again">Play again</button><button class="go alt" data-a="change">Change golfer</button><p class="nm" style="text-align:center">Play again brings a new flag position and new wind.</p></div>`}function vy(n,t,e){const i=Math.min(t.carry,e.at),s=n.heightAt(...t.from),r=n.heightAt(...Fi(t,t.carry)),a=[],l=[],o=Math.max(2,Math.min(64,Math.ceil(i/3)));if(t.carry>.5)for(let f=0;f<=o;f++){const u=i*f/o,[d,g]=Fi(t,u);a.push([d,g,s+(r-s)*u/t.carry+Tc(t,u)])}const c=a.at(-1),h=Math.ceil((e.at-i)/1.5);c&&l.push(c);for(let f=c?1:0;f<=h;f++){const[u,d]=Fi(t,i+(e.at-i)*f/(h||1));l.push([u,d,n.heightAt(u,d)])}return(e.fell||!l.length)&&l.push([e.p[0],e.p[1],n.heightAt(...e.p)]),{air:a,ground:l.length>1?l:[]}}const Jn=n=>document.getElementById(n),es=Jn("app"),Se={gl:Jn("gl"),look:Jn("look"),tags:Jn("tags"),top:Jn("top"),clk:Jn("clk"),side:Jn("side"),note:Jn("note"),pan:Jn("pan"),over:Jn("over")},Fr=Math.PI/180,Cr=matchMedia("(prefers-reduced-motion: reduce)").matches,Ge=(n,t,e)=>Math.max(t,Math.min(e,n));let nt="start",fs="bomber",ve=null,Ct=null,ht=null,ii=0,Pr=!1,un="whole",ns=!1,Lr=null,yi="ball",Rn=null,ld=0,Ns=!0,Or=0,Dr={shot:!1,putt:!1},rn=null,zc=0,pi=null,os=[],si=null;try{Ns=localStorage.getItem("slice-clock")!=="off";const t=localStorage.getItem("slice-golfer");Pf.includes(t)&&(fs=t)}catch{}const cd=(n,t)=>{try{localStorage.setItem(n,t)}catch{}},ud=new Worker(new URL(""+new URL("worker-DLeQQ4bd.js",import.meta.url).href,import.meta.url),{type:"module",name:"game"}),ds=n=>ud.postMessage(n);ud.onmessage=n=>{const t=n.data;if(t.t==="view"){if(!Pr)return;Pr=!1,ii=t.view.game,Sy(t.view)}else{if(t.game!==ii||nt==="start")return;t.t==="clock"?(Rn=t.clock,ld=performance.now()):yy(t.swing,t.view)}};const oo=new NS(!1);let Tt,zi,Sn=null,cn=1,Ie=1,sn=!1,_n=!1,vi=!0;function xy(){Tt?.dispose();const n=document.createElement("canvas");Se.gl.replaceChildren(n),Tt=new IS(n,oo.tier()),zi=new KS(Tt),Sn&&Tt.setHole(Sn,ve?.pin??Xe.pins[1],ve?.wind??null)}function hd(){sn=innerWidth>=900,es.classList.toggle("wide",sn),cn=es.clientWidth||360,Ie=es.clientHeight||640,_n=Ie<700,es.classList.toggle("sm",_n),Tt?.size(cn,Ie,oo.scale),Ja=ja="",ve&&Ct&&(nt==="shot"||nt==="look"||nt==="putt")&&(De(),Hs(!1)),vi=!0}const is=()=>sn?40:Se.pan.firstElementChild?.offsetHeight||318,ji=()=>({panel:is()+(nt==="putt"&&!_n&&!sn?62:0),h:Ie}),Us=n=>sn?{...n,yaw:n.yaw+Math.atan(404/cn*Math.tan(n.fov*Fr/2)*(cn/Ie))}:n;let ge=null,gn=null,Za=0;const tc=()=>(so(Ct)+ht.aim)*Fr;function _y(){const n=ve,t=Ct;if(ht.kind==="putt"){const e=on(t);if(yi==="above"){const i=hs(n.ball,n.pin),s=[(n.ball[0]+n.pin[0])/2,(n.ball[1]+n.pin[1])/2],r=_n?150:200,a=Ie-ji().panel-14,l=Math.max(8,(e+1.6)*Ie/(.849*(a-r))),o=Tt.at(s);return Us(Ya(o.clone().add(new F(-Math.sin(i)*l*.12,l,Math.cos(i)*l*.12)),o,46,(r+a)/2/Ie))}return Us(yi==="hole"?ql(Tt,n.pin,n.ball,ji()):ql(Tt,n.ball,n.pin,ji()))}if(nt==="look"&&un==="land"){const e=Fe(t,ht).stop.p,i=Math.hypot(e[0]-n.pin[0],e[1]-n.pin[1]);return Us(qa(Tt,e,i>2?hs(e,n.pin):tc(),i,ji(),"fairway"))}return Us(qa(Tt,n.ball,tc(),on(t),ji(),n.lie))}function Hs(n){if(!Sn||!ve||!Ct||!ht)return;const t=_y();if(n&&!Cr&&ge){const e=ge.eye.distanceTo(t.eye)>40;gn={a:ge,b:t,t:performance.now(),ms:e?300:150}}else ge=t,gn=null,Tt.pose(t);Za=performance.now()+220,vi=!0}function My(){if(Za=0,!ve||!Ct||!ht||!ge||gn)return;const n=nt==="look"&&un==="land"&&ht.kind!=="putt"?Fe(Ct,ht).stop.p:ve.ball;ht.kind==="putt"?Tt.ghosts(ve.ball,[]):Tt.ghosts(ve.ball,ve.lie==="trees"&&nt==="shot"?[Fe(Ct,ht).stop.p]:[]),Tt.clearView(ge.eye,n),Tt.pose(ge),Tt.grass(!0),vi=!0}function Sy(n){ve=n,Ct=Yf(n),os=[],si=null,Dr={shot:!1,putt:!1},Tt.setHole(Sn,n.pin,n.wind),ja=Ja="",fd(!0)}function fd(n){const t=ve;if(pd(),Ct=Yf(t),rn=null,pi=null,Lr=null,ns=!1,yi="ball",un="whole",t.over){nt="over",De(),ti(t.strokes<Xe.par?"win":"card");return}if(ht=t.setup,Tt.ball.visible=!0,Tt.rivalBall.visible=!1,Tt.ball.position.copy(Tt.at(t.ball)),Tt.clearLines(),Tt.area(null),t.tapIn){nt="fly",De(),ge=null,ds({t:"hit",game:ii,beat:t.beat,shot:ht});return}nt=ht.kind==="putt"?"putt":n?"look":"shot",nt==="putt"?zi.show(Cr):zi.hide(),Or=performance.now()+400,zc=performance.now(),De(),Hs(!1),ds({t:"ready",game:ii,beat:t.beat})}function kn(n){if(!ve||nt!=="look"&&nt!=="shot"&&nt!=="putt"||yr(n,ht))return;pi&&!yr(pi,n)&&pi.kind!=="putt"&&(rn=pi),pi=null,rn&&yr(rn,n)&&(rn=null);const t=ht.kind==="putt";ht=n,nt==="putt"?Dr.putt=!0:Dr.shot=!0,zc=performance.now(),ds({t:"setup",game:ii,beat:ve.beat,shot:ht}),De(),t||Hs(!0),vi=!0}const yr=(n,t)=>JSON.stringify(n)===JSON.stringify(t);function dd(){!ve||nt!=="shot"&&nt!=="putt"||performance.now()<Or||(Br(),nt="fly",ds({t:"hit",game:ii,beat:ve.beat,shot:ht}),De())}function ec(){Br(),ds({t:"quit"}),ii=-1,Pr=!1,pd(),nt="start",ve=Ct=ht=null,rn=pi=null,si=null,os=[],Rn=null,gn=null,Tt?.clearLines(),zi?.hide(),De()}function Ka(){!Sn||Pr||(cd("slice-golfer",fs),nt="wait",Pr=!0,Rn=null,De(),ds({t:"new",golfer:fs,clock:Ns}))}let ln=null,ce=null,Qa=0;function pd(){ln?.r.clear(),ln=null,ce=null,Tt?.thin(null),zi?.hide()}function yy(n,t){Br();const e=Ct,i=performance.now();if(si={hit:n,view:t,spot:e},os.push({what:n.tapIn?"Tap-in":n.shot.kind==="putt"?`Putt from ${Math.round(on(e)*3)} ft, ${Jl(e,n.shot)}`:Jl(e,n.shot),end:ad(n,{...t,pin:e.pin})}),ht=n.shot,nt=n.shot.kind==="putt"?"roll":"fly",Tt.clearLines(),ve=t,rn=null,gn=null,n.tapIn||n.shot.kind==="putt"){nt="roll",yi="ball";const s=on(e)*3,r=n.ground.map(o=>Tt.at([o[0],o[1]],.04)),a=ve;ve={...t,ball:n.from,lie:"green",pin:e.pin},Ct=e;const l=Us(ql(Tt,n.from,e.pin,ji()));ve=a,n.tapIn||((!ge||ge.eye.distanceTo(l.eye)>1)&&(ge=l,Tt.pose(l)),zi.show(Cr),zi.fade(.45)),ge||(ge=l),ge=l,Tt.pose(l),Tt.clearView(l.eye,n.from),Tt.pose(l),ce={p:r,t0:i+150,ms:n.tapIn?700:Ge(1300+s*38,1600,3e3),holed:n.holed,done:!1,from:l},ti("putter")}else{const s={from:n.from,forced:!1,option:{kind:"swing",carry:n.carry,total:n.total,peak:n.peak},result:{flight:n.air,ground:n.ground,finish:n.finish,splash:n.splash,holed:n.holed,end:n.end,lie:n.lie}};(!ge||n.beat===1)&&(ge=Us(qa(Tt,n.from,(so(e)+n.shot.aim)*Fr,on(e),ji(),n.lieBefore)),Tt.pose(ge)),ln={r:new OS(Tt,We,s,null,!0,e.pin,ge,{panel:sn?40:_n?230:390,h:Ie},Cr),t0:i,landed:!1},ti(n.shot.kind==="short"?"wedge":n.shot.club<3?"wood":n.shot.club<9?"iron":"wedge")}De()}function nc(){if(!si)return;const n=si.hit;ti(n.holed?n.shot.kind==="putt"?"holed":"big":n.end==="water"?"water":n.end==="trees"?"trees":n.end==="sand"?"sand":"turf")}function ic(){nt!=="fly"&&nt!=="roll"||(nt="result",Or=performance.now()+250,oo.judge(Tt),De())}function md(){const n=performance.now();ln?(ln.r.finish(),ln.landed||(ln.landed=!0,nc()),ic()):ce&&(ce.t0=n-ce.ms-1e3)}function gd(){nt!=="result"||performance.now()<Or||fd(!1)}const Ph=(n,t,e)=>`<div class="chip">${n}<div><b>${t}</b>${e}</div></div>`;function De(){const n=ve,t=Ct,e=ht,i=nt==="look"||nt==="shot"||nt==="putt";let s="",r="",a="";if(nt==="start"?a=py(fs,!!Sn):nt==="over"?a=gy(n,os):nt==="wait"&&(a=""),n&&t&&e&&i)if(nt==="putt"){const c=jf(n,t);s=oy(n,t,e,sn),r=ly(e.cups)+Ph(Th(yi==="hole"?c.dir+180:c.dir,"#0F4A32"),...c.chip)+`<div class="tab3 views" style="bottom:${sn?16:238}px;${_n&&!sn?"display:none":""}">${[["ball","Ball"],["hole","Hole"],["above","Above"]].map(([h,f])=>`<button class="${h===yi?"on":""}" data-a="view" data-v="${h}">${f}</button>`).join("")}</div>`}else{const c=e,h=rn?.kind==="putt"?null:rn,f=nt==="look"&&un!=="land"?Gs?.rot??0:nt==="look"?hs(Fe(t,c).stop.p,n.pin):tc();s=nt==="look"?ay(t,c,ns,un):ry(t,c,h,ns,sn?352:cn-(_n?16:20),_n,sn),r=(nt==="shot"?'<button class="map" data-a="look" aria-label="Look at the hole"><span class="mapc"></span><span class="maplab">Look</span></button>':"")+Ph(Th(n.wind.toward-f/Fr),`${n.wind.mph} mph wind`,qS(t,c))}else if(nt==="result"&&si){const{hit:c,view:h,spot:f}=si,u=Hn[c.golfer].first,d=Ey();s=fy(c,{...h,pin:f.pin},u,f,_n,!!d,d?dy(f,c,sc,Da,150,u):"")}else(nt==="fly"||nt==="roll")&&(r='<button class="skipz" data-a="skip" aria-label="Skip"></button>');es.dataset.mode=nt,Ls(Se.top,n&&nt!=="over"&&nt!=="start"&&t?cy(nt==="result"||nt==="fly"||nt==="roll"?{...n,over:!1,ball:t.pos,lie:t.lie}:n,t,`Shot ${nt==="result"||nt==="fly"||nt==="roll"?os.length:os.length+1}`):nt==="wait"?kc:""),Ls(Se.side,r),Ls(Se.pan,s),Ls(Se.over,a);const l=n?nt==="putt"&&!Dr.putt?"Dots drift downhill. Aim to the high side.":nt==="shot"&&n.strokes===0&&!Dr.shot?"Turn left or right to aim. Wind is not in the line, so aim off for it.":"":"";Ls(Se.note,l?`<div>${l}</div>`:""),Se.note.style.bottom=`${sn?24:is()+(nt==="putt"&&!_n?66:10)}px`,nt==="result"&&ts&&document.getElementById("pic")?.prepend(ts),nt==="shot"&&by(),xd();const o=Se.pan.querySelector(".rail .on");if(o){const c=o.parentElement;o.dataset.v!==c.dataset.at&&(c.dataset.at=o.dataset.v,c.scrollLeft=o.offsetLeft-c.clientWidth/2+o.offsetWidth/2)}vi=!0,_d(performance.now())}let Ja="",Zo=null,Ko=null,ja="",Lh=null,Gs=null,ts=null,sc=null,Da=331;const vd=(n,t,e)=>on(Ct)<=130?Vf(Sn,n.ball,n.pin,[],t,e):vS(Sn,t,e);function by(){const n=ve,t=_n?150:170,e=`${ii}|${n.beat}|${t}`;e!==Ja&&(Ja=e,Ko=vd(n,86/(t-6),{top:.1,bottom:.16,side:.05}),Zo=Tt.map(258,(t-6)*3,Ko));const i=Se.side.querySelector(".mapc");i&&(i.contains(Zo)||i.replaceChildren(Zo,document.createElement("i")),i.lastElementChild.innerHTML=rd({v:n,s:Ct,x:ht,ghost:rn,w:86,h:t-6,frame:Ko,big:!1}))}function xd(){const n=nt==="look"&&un!=="land";if(Se.look.style.display=n?"":"none",!n)return;const t=ve,e=sn?cn-404:cn,i=sn?Ie:Ie-is()+18,s=`${ii}|${t.beat}|${un}|${e}|${i}`;if(Se.look.style.height=`${i}px`,s!==ja){ja=s;const f={top:Math.min(.32,150/i),bottom:.1,side:.06},u=Xe.green.c;Gs=un==="green"?Vf(Sn,[u[0],u[1]-34],t.pin,[],e/i,{top:Math.min(.3,130/i),bottom:.12,side:.06}):vd(t,e/i,f);const d=Math.min(2,devicePixelRatio||1);Lh=Tt.map(Math.round(e*d),Math.round(i*d),Gs),Se.look.replaceChildren(Lh,document.createElement("div"))}const r=Xe.green,a=Math.hypot(r.c[0]-t.ball[0],r.c[1]-t.ball[1]),l=[(r.c[0]-t.ball[0])/a,(r.c[1]-t.ball[1])/a],o=1/Math.hypot(l[0]/r.a,l[1]/r.b),c=ZS(t),h=un==="whole"?c:[...c.filter(f=>f.d>a-60),...[["Front",-o],["Back",o]].map(([f,u])=>({at:[r.c[0]+l[0]*u,r.c[1]+l[1]*u],text:`${f} ${Math.round(a+u)}`,d:a+u}))];Se.look.lastElementChild.innerHTML=rd({v:t,s:Ct,x:ht,ghost:rn,w:e,h:i,frame:Gs,big:!0,marks:h,at:Lr})}let Dh="";function Ey(){const{hit:n,spot:t}=si;if(_n||n.split?.kind!=="swing"||n.shot.kind==="putt")return ts=null,null;const e=`${ii}|${n.beat}`;if(e===Dh&&ts)return ts;Dh=e;const i=Fe(t,n.shot),s=i.stop.p,r=n.splash??n.finish,a=n.split,l=Math.atan2(i.path.to[0]-t.pos[0],i.path.to[1]-t.pos[1]);Da=(sn?372:Math.min(460,cn-16))-20;const o=Math.sin(l),c=Math.cos(l),h=r[0]-s[0],f=r[1]-s[1],u=[0,a.wind[0],a.wind[0]+a.golfer[0],h*o+f*c],d=[0,a.wind[1],a.wind[1]+a.golfer[1],h*c-f*o],g=Math.min(...u),x=Math.max(...u),m=Math.min(...d),p=Math.max(...d),_=(g+x)/2,b=(m+p)/2;return sc={cx:s[0]+o*_+c*b,cy:s[1]+c*_-o*b,rot:l,span:Math.max(26,(x-g)*1.45,(p-m)*1.7/Da*150)},ts=Tt.map(Da*2,300,sc),ts}const vr=n=>{const t=Tt.project(n);return t.front&&Math.abs(t.x)<4e3&&Math.abs(t.y)<4e3?[t.x,t.y]:null},fr=n=>{let t="",e=!1;for(const i of n){const s=vr(i);if(!s){e=!1;continue}t+=`${e?"L":"M"}${s[0].toFixed(1)} ${s[1].toFixed(1)}`,e=!0}return t},Ih=new vn;function Nh(n){const t=Fe(Ct,n),e=vy(We,t.path,t.stop),i=kf(Sn,e.air,We.heightAt);Ic(Ih,gn?.b??ge,cn,Ie);const s=Sn.hAt,r=i.length>2?hS(Ih,[{pts:i,carry:t.path.carry}],Ie,s,We.treeTop,_n?130:150):1,a=i.length>2?dS(i,r,s):i;return{air:a,run:t.stop.fell?[]:e.ground.map(l=>Tt.at([l[0],l[1]],.05)),end:t.stop.fell?a.at(-1)??Tt.at(t.stop.p,.05):Tt.at(t.stop.p,.05)}}function wy(){let n="";if(nt==="shot"&&ht&&ht.kind!=="putt"&&Ct){if(rn&&rn.kind!=="putt"){const a=Nh(rn);n+=`<path d="${fr(a.air)}" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="2 6" stroke-linecap="round" opacity=".8"/>`;const l=vr(a.end);if(l){const o=Ge(l[1]-22,200,Ie-is()-14);n+=Ui(Ge(l[0],o<250?160:60,cn-60),o,GS(rn))}}const t=Nh(ht),e=fr(t.air),i=vr(t.end),s=Fe(Ct,ht).stop,r=s.end==="water"?"Pond":s.end==="sand"?"Sand":s.end==="trees"?"Trees":"";n+=`<path d="${e}" fill="none" stroke="#0a0a0a" stroke-width="5.5" opacity=".28"/><path d="${e}" fill="none" stroke="#fff" stroke-width="3.2"/><path d="${fr(t.run)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 4"/>`,i&&(n+=od(i[0],i[1]),r&&(n+=Ui(Ge(i[0],60,cn-60),Ge(i[1]+24,156,Ie-is()-14),`${r} at ${Math.round(s.at)}`)))}else if(nt==="look"&&un==="land"&&Ct){const t=Tt.flagAt(),e=Fe(Ct,ht);t.front&&(n+=Ui(Ge(t.x,70,cn-70),Ge(t.y-24,140,Ie-is()-20),`${Math.round(e.toPin)} to the flag`))}else if((nt==="putt"||nt==="roll"||nt==="result")&&si?.hit.tapIn!==!0||nt==="putt"){const t=nt==="putt"?null:si?.hit,e=t?t.shot:ht;if(e?.kind==="putt"&&Ct){const i=Ct.pos,s=Ct.pin,r=Math.hypot(s[0]-i[0],s[1]-i[1]),a=(s[0]-i[0])/r,l=(s[1]-i[1])/r,o=e.cups*4.25/36,c=[s[0]+l*o,s[1]-a*o],h=Array.from({length:13},(d,g)=>Tt.at([i[0]+(c[0]-i[0])*g/12,i[1]+(c[1]-i[1])*g/12],.04)),f=fr(h),u=vr(h[12]);if(n+=`<g opacity="${nt==="putt"?1:.6}"><path d="${f}" fill="none" stroke="#0a0a0a" stroke-width="5.5" opacity=".25"/><path d="${f}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/>${u?`<circle cx="${u[0]}" cy="${u[1]}" r="5" fill="#B4FF00" stroke="#0a0a0a" stroke-width="1.6"/>`:""}</g>`,ce){const d=Math.max(2,Math.ceil(Qa*(ce.p.length-1))+1),g=ce.p.slice(0,d-1);g.push(Tt.ball.position.clone());const x=fr(Qa>=1?ce.p:g);n+=`<path d="${x}" fill="none" stroke="#0a0a0a" stroke-width="6" opacity=".25"/><path d="${x}" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>`}if(nt==="putt"&&yi==="hole"){const d=vr(Tt.at([i[0]+(c[0]-i[0])*.55-l*1.6,i[1]+(c[1]-i[1])*.55+a*1.6],.1));d&&(n+=Ui(Ge(d[0],50,cn-50),Ge(d[1],200,Ie-is()-80),"Your left"))}}}Se.tags.innerHTML=n?`<svg viewBox="0 0 ${cn} ${Ie}">${n}</svg>`:""}let Uh="",ya=0;function _d(n){const t=nt==="look"||nt==="shot"||nt==="putt";let e="";if(t&&Rn){const i=Math.max(0,Rn.leftMs-(Rn.running?n-ld:0)),s=Math.ceil(i/1e3);e=uy(s,Math.round(i/Rn.totalMs*100)/100,Rn.on,Rn.extra,Rn.running),Rn.running&&`${s}`!==Uh&&(s<=5&&s>0&&ti("last5"),Uh=`${s}`)}Ls(Se.clk,e)}function Md(n){if(requestAnimationFrame(Md),!Sn||nt==="start"||nt==="over"||nt==="wait"){ya=n;return}if(ya&&oo.sample(n-ya),ya=n,Rn&&_d(n),qs&&n>=rc&&(rc=n+125,Hc(qs)),gn){const t=Ge((n-gn.t)/gn.ms,0,1);ge=La(gn.a,gn.b,1-(1-t)**3),Tt.pose(ge),t>=1&&(ge=gn.b,gn=null),vi=!0}else Za&&n>Za&&!Le&&My();if((nt==="shot"||nt==="look")&&ht&&!yr(pi,ht)&&n-zc>1500&&(pi=ht),ln&&nt==="fly"){const t=(n-ln.t0)/1e3;ln.r.step(t),!ln.landed&&t>=ln.r.t.land&&(ln.landed=!0,nc()),t>=ln.r.t.cards+.35&&ic()}if(ce){const t=Ge((n-ce.t0)/ce.ms,0,1);Qa=1-(1-t)**2;const e=Qa*(ce.p.length-1),i=Math.min(ce.p.length-2,Math.floor(e));if(Tt.ball.position.copy(ce.p[i]).lerp(ce.p[i+1],e-i),!Cr){const s=Ge((t-.55)/.45,0,1);ge={...ce.from,fov:ce.from.fov*(1-.13*s*s*(3-2*s))},Tt.pose(ge)}if(t>=1&&!ce.done&&(ce.done=!0,nc()),ce.done&&ce.holed){const s=Ge((n-ce.t0-ce.ms)/120,0,1);Tt.ball.position.y-=s*.15,s>=1&&(Tt.ball.visible=!1)}vi=!0,nt==="roll"&&n>ce.t0+ce.ms+400&&ic()}zi.tick(n/1e3),(nt!=="look"||un==="land")&&Tt.frame(n/1e3),(vi||nt==="fly"||nt==="roll")&&(vi=!1,wy())}let qs=null,rc=0,Le=null;const Br=()=>{qs=null,Le=null};function Hc(n){if(!n.isConnected||!ht||!Ct){qs=null;return}if(ti("tick"),n.dataset.l){kn(ks(Ct,ht,(ht.length??0)+ +n.dataset.l));return}Sd(+n.dataset.h)}function Sd(n){!ht||!Ct||(ht.kind==="putt"?kn({...ht,cups:Ge(ht.cups+n,-Qe.maxCups,Qe.maxCups)}):to(ht.aim+n))}function to(n){if(!ht||ht.kind==="putt"||!Ct)return;const t=WM(Ct);t===180&&(n=((n+180)%360+360)%360-180),kn({...ht,aim:Math.round(Ge(n,-t,t))+0})}const Ds={golfer:n=>{fs=n,ti("tick"),De()},play:Ka,again:()=>{os=[],Ka()},change:ec,exit:ec,hit:dd,next:gd,skip:md,back:()=>{nt==="look"&&(nt="shot",Or=performance.now()+400,Lr=null,De(),Hs(!1))},look:()=>{nt==="shot"&&(nt="look",un="whole",De())},tab:n=>{un=n,Lr=null,De(),Hs(!1)},zero:()=>{ht?.kind==="putt"?kn({...ht,cups:0}):to(0)},rail:()=>{ns=!0,De()},club:n=>{if(Ct&&ht&&ht.kind!=="putt"){ti("tick"),ns=!1;const t=Eh(Ct,ht,+n);yr(t,ht)?De():kn(t)}},type:n=>{!ht||ht.kind==="putt"||!Ct||(ti("tick"),kn(ks(Ct,{...ht,type:n})))},full:()=>{if(Ct&&ht&&ht.kind==="short"){const n=on(Ct),t=Jf(Ct).filter(i=>i>=9)[0],e=Eh(Ct,ht,[12,11,10,9].find(i=>ks(Ct,{kind:"full",club:i,type:io(fs,i)[0],aim:0},Math.round(n)).length>=n)??t);ns=!0,kn(e)}},short:()=>{Ct&&ht&&ht.kind==="full"&&Oc(Ct)&&(ns=!1,kn(ks(Ct,{kind:"short",type:Rc(Ct)[0],aim:ht.aim,length:Math.round(on(Ct))})))},pace:n=>{ht?.kind==="putt"&&(ti("tick"),kn({...ht,pace:n}))},view:n=>{if(nt!=="putt")return;const t=["ball","hole","above"];yi=n||t[(t.indexOf(yi)+1)%3],De(),Hs(!1)},clock:()=>{Ns=!Ns,cd("slice-clock",Ns?"on":"off"),ds({t:"clock",on:Ns})}};es.addEventListener("pointerdown",n=>{const t=n.target.closest("button"),e=n.target;if(t?.dataset.h||t?.dataset.l){if(n.button)return;qs=t,rc=performance.now()+350,Hc(t);return}if(!(t||!Ct||!ht||ht.kind==="putt"||Le))if(Se.look.contains(e)&&nt==="look"){const i=Se.look.getBoundingClientRect(),s=Fe(Ct,ht).stop.p,r=Dc(Gs,i.width/i.height,s[0],s[1]),a=Math.hypot(r[0]*i.width-(n.clientX-i.x),r[1]*i.height-(n.clientY-i.y));Le={id:n.pointerId,x:n.clientX,y:n.clientY,aim:ht.aim,on:!1,map:a<34?"dot":"tap"}}else(nt==="shot"||nt==="look"&&un==="land")&&(Se.gl.contains(e)||Se.tags.contains(e))&&(Le={id:n.pointerId,x:n.clientX,y:n.clientY,aim:ht.aim,on:!1,map:null})});const yd=n=>{const t=Se.look.getBoundingClientRect(),e=(n.clientX-t.x)/t.width-.5,i=.5-(n.clientY-t.y)/t.height,s=Gs,r=e*s.span*(t.width/t.height),a=i*s.span,l=Math.cos(s.rot),o=Math.sin(s.rot);return[s.cx+r*l+a*o,s.cy-r*o+a*l]};addEventListener("pointermove",n=>{if(!Le||n.pointerId!==Le.id||!Ct||!ht||ht.kind==="putt")return;const t=n.clientX-Le.x;if(!Le.on){if(Math.hypot(t,Le.map?n.clientY-Le.y:0)<8)return;Le.on=!0}if(Le.map){const e=yd(n),i=Math.atan2(e[0]-Ct.pos[0],e[1]-Ct.pos[1])/Fr-so(Ct);to(i-Math.round(i/360)*360)}else to(Le.aim+Math.round(t/12))});const bd=n=>{qs=null,Le&&n.pointerId===Le.id&&(Le.map&&!Le.on&&n.type==="pointerup"&&nt==="look"&&(Lr=yd(n),xd()),Le=null)};addEventListener("pointerup",bd);addEventListener("pointercancel",bd);addEventListener("blur",Br);document.addEventListener("visibilitychange",()=>{document.hidden&&Br()});addEventListener("contextmenu",n=>n.preventDefault());es.addEventListener("click",n=>{QM();const t=n.target.closest("[data-a],[data-h],[data-l]");if(t){if(t.dataset.h||t.dataset.l){n.detail===0&&Hc(t);return}Ds[t.dataset.a]?.(t.dataset.v??"")}});Se.pan.addEventListener("wheel",n=>{const t=n.target.closest(".rail");t&&(t.scrollLeft+=n.deltaY+n.deltaX)},{passive:!0});addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;const t=n.key,e=t==="ArrowLeft"||t==="ArrowUp"?-1:1,i=document.activeElement?.tagName==="BUTTON";if(t==="Escape"&&nt!=="start"){ec();return}if(t==="Enter"){if(n.repeat){n.preventDefault();return}if(i&&document.activeElement.matches(":focus-visible"))return;n.preventDefault(),nt==="look"?Ds.back(""):nt==="result"?gd():nt==="fly"||nt==="roll"?md():nt==="start"?Ka():dd();return}if(!(!ht||!Ct||nt!=="look"&&nt!=="shot"&&nt!=="putt")){if(t==="ArrowLeft"||t==="ArrowRight")Sd(e*(ht.kind==="putt"?n.shiftKey?2:.5:n.shiftKey?5:1));else if(t==="ArrowUp"||t==="ArrowDown")ht.kind==="putt"?kn({...ht,pace:Vl[Ge(Vl.indexOf(ht.pace)-e,0,2)]}):ht.kind==="full"?Ds.club(`${Ge(ht.club+e,Wl(Ct),12)}`):kn(ks(Ct,ht,ht.length-e));else if(t==="0")Ds.zero("");else if(t==="m"||t==="M")Ds[nt==="look"?"back":"look"]("");else if(/^[1-5]$/.test(t)&&ht.kind!=="putt"){const s=ht.kind==="short"?Rc(Ct):io(fs,ht.club);s[+t-1]&&Ds.type(s[+t-1])}else return;n.preventDefault()}});addEventListener("resize",hd);xy();hd();De();requestAnimationFrame(Md);xS("skip").then(n=>{Sn=n,Tt.setHole(n,Xe.pins[1],null),Tt.pose(qa(Tt,[0,0],0,530,{panel:318,h:Ie},"tee")),Tt.frame(0),De(),new URLSearchParams(location.search).get("go")==="1"&&Ka()});
