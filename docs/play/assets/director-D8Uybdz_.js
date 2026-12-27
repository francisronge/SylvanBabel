import{aY as Ut,aZ as En,a_ as Jf,a$ as Gt,q as xe,b0 as Ct,b1 as At,K as H,b2 as Yn,b3 as Ts,b4 as el,b5 as lt,a as tt,b6 as On,M as yr,b7 as kn,b8 as et,b9 as Da,ba as Ht,bb as Nn,_ as vp,bc as wi,bd as Mi,be as ki,bf as br,bg as Un,bh as bn,g as as,bi as qt,e as so,R as hr,H as Bt,W as Po,f as ss,bj as Tn,bk as vt,bl as Ia,bm as Oa,bn as In,bo as sc,bp as rc,bq as Qr,br as za,bs as Lo,bt as Ms,bu as dr,bv as po,bw as cd,U as ts,S as pr,bx as xp,by as Wi,bz as af,bA as tl,bB as yp,b as ro,bC as bp,bD as Mp,bE as Sp,bF as fd,bG as wp,bH as zi,C as ls,bI as ud,Z as _p}from"./index-CTuUbXTo.js";import{c as Bi}from"./cancellation-C1NoID6E.js";import{b as Tp,e as hd,L as Ep,S as oo,s as Ap,C as Rp,f as Ho,g as oi,R as mo,h as dd,i as Pp,j as Kf,l as Lp,k as Cp,m as Np,n as Dp,o as Qf,r as Ip,q as Op}from"./Library-Cu8IC9SI.js";import"./book-open-CLlc2M7l.js";import"./WritingPen-DXF6mLnc.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lf="187",zp=0,$f=1,Fp=2,_a=1,Up=2,$r=3,_i=0,An=1,dn=2,Es=0,ao=1,Mr=2,eu=3,tu=4,pd=5,ar=100,kp=101,Bp=102,Hp=103,Gp=104,Vp=200,Wp=201,Xp=202,qp=203,md=204,gd=205,Zp=206,Yp=207,jp=208,Jp=209,Kp=210,Qp=211,$p=212,em=213,tm=214,oc=0,ac=1,lc=2,go=3,cc=4,fc=5,uc=6,hc=7,vd=0,nm=1,im=2,Hi=0,xd=1,yd=2,bd=3,Md=4,Sd=5,wd=6,_d=7,nu="attached",sm="detached",Td=300,Sr=301,vo=302,hl=303,dl=304,Ls=1e3,bi=1001,Fa=1002,sn=1003,Ed=1004,eo=1005,jt=1006,Ta=1007,qn=1008,_n=1009,Ad=1010,Rd=1011,xo=1012,cf=1013,Ti=1014,Zn=1015,jn=1016,ff=1017,uf=1018,wr=1020,Pd=35902,Ld=35899,Cd=1021,Nd=1022,si=1023,cs=1026,rs=1027,hf=1028,df=1029,Cs=1030,pf=1031,mf=1033,Ea=33776,Aa=33777,Ra=33778,Pa=33779,dc=35840,pc=35841,mc=35842,gc=35843,vc=36196,xc=37492,yc=37496,bc=37488,Mc=37489,Ua=37490,Sc=37491,wc=37808,_c=37809,Tc=37810,Ec=37811,Ac=37812,Rc=37813,Pc=37814,Lc=37815,Cc=37816,Nc=37817,Dc=37818,Ic=37819,Oc=37820,zc=37821,Fc=36492,Uc=36494,kc=36495,Bc=36283,Hc=36284,ka=36285,Gc=36286,yo=2300,bo=2301,pl=2302,iu=2303,su=2400,ru=2401,ou=2402,rm=2500,om=0,Dd=1,Vc=2,am=3200,Wc=0,lm=1,is="",hn="srgb",Gn="srgb-linear",Ba="linear",Dt="srgb",ml=7680,cm=519,fm=512,um=513,hm=514,gf=515,dm=516,pm=517,Id=518,Od=519,zd=35044,_r=35048,au="300 es",ri=2e3,Mo=2001;function mm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vm(){const i=So("canvas");return i.style.display="block",i}const lu={};function Ha(...i){const e="THREE."+i.shift();console.log(e,...i)}function Fd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Fd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Fd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mr(...i){const e=i.join(" ");e in lu||(lu[e]=!0,Ke(...i))}function xm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const ym={[oc]:oc,[lc]:uc,[cc]:cc,[go]:fc,[ac]:ac,[uc]:lc,[hc]:hc,[fc]:go};class Fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cu=1234567;const lo=Math.PI/180,Tr=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function vf(i,e){return(i%e+e)%e}function bm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mm(i,e,t){return i!==e?(t-i)/(e-i):0}function co(i,e,t){return(1-t)*i+t*e}function Sm(i,e,t,n){return co(i,e,1-Math.exp(-t*n))}function wm(i,e=1){return e-Math.abs(vf(i,e*2)-e)}function _m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Em(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Am(i,e){return i+Math.random()*(e-i)}function Rm(i){return i*(.5-Math.random())}function Pm(i){i!==void 0&&(cu=i);let e=cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lm(i){return i*lo}function Cm(i){return i*Tr}function Nm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Im(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(i,e){if(e.constructor===Float32Array)return i;const t=nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yf(i,e){if(e.constructor===Float32Array)return i;const t=nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Om={DEG2RAD:lo,RAD2DEG:Tr,generateUUID:Ei,clamp:bt,euclideanModulo:vf,mapLinear:bm,inverseLerp:Mm,lerp:co,damp:Sm,pingpong:wm,smoothstep:_m,smootherstep:Tm,randInt:Em,randFloat:Am,randFloatSpread:Rm,seededRandom:Pm,degToRad:Lm,radToDeg:Cm,isPowerOfTwo:Nm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:Im,normalize:yf,denormalize:xf},Xf=class Xf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xf.prototype.isVector2=!0;let ct=Xf;class _t{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a;const y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qf=class qf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qf.prototype.isVector3=!0;let N=qf;const gl=new N,fu=new _t,Zf=class Zf{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],M=s[4],S=s[7],w=s[2],_=s[5],x=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*m+a*M+l*_,r[6]=o*g+a*S+l*x,r[1]=c*v+u*y+h*w,r[4]=c*m+u*M+h*_,r[7]=c*g+u*S+h*x,r[2]=f*v+d*y+p*w,r[5]=f*m+d*M+p*_,r[8]=f*g+d*S+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(e,t)),this}rotate(e){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zf.prototype.isMatrix3=!0;let pt=Zf;const vl=new pt,uu=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){const i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:Ba,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}const St=zm();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ws;class Fm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=So("canvas")),Ws.width=e.width,Ws.height=e.height;const s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=So("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Um=0;class bf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xl(s[o].image)):r.push(xl(s[o]))}else r=xl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let km=0;const yl=new N;class nn extends Fs{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=bi,s=bi,r=jt,o=qn,a=si,l=_n,c=nn.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ei(),this.name="",this.source=new bf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Td;nn.DEFAULT_ANISOTROPY=1;const Yf=class Yf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(d+1)/2,w=(g+1)/2,_=(u+f)/4,x=(h+v)/4,b=(p+m)/4;return M>S&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=_/n,r=x/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yf.prototype.isVector4=!0;let rt=Yf;class Bm extends Fs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new bf(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends Bm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class kd extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hm extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $a=class $a{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gm,e,Vm)}lookAt(e,t,n){const s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Zi.crossVectors(n,zn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Zi.crossVectors(n,zn)),Zi.normalize(),Go.crossVectors(zn,Zi),s[0]=Zi.x,s[4]=Go.x,s[8]=zn.x,s[1]=Zi.y,s[5]=Go.y,s[9]=zn.y,s[2]=Zi.z,s[6]=Go.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],M=n[7],S=n[11],w=n[15],_=s[0],x=s[4],b=s[8],I=s[12],A=s[1],L=s[5],O=s[9],U=s[13],R=s[2],k=s[6],q=s[10],X=s[14],j=s[3],D=s[7],Z=s[11],K=s[15];return r[0]=o*_+a*A+l*R+c*j,r[4]=o*x+a*L+l*k+c*D,r[8]=o*b+a*O+l*q+c*Z,r[12]=o*I+a*U+l*X+c*K,r[1]=u*_+h*A+f*R+d*j,r[5]=u*x+h*L+f*k+d*D,r[9]=u*b+h*O+f*q+d*Z,r[13]=u*I+h*U+f*X+d*K,r[2]=p*_+v*A+m*R+g*j,r[6]=p*x+v*L+m*k+g*D,r[10]=p*b+v*O+m*q+g*Z,r[14]=p*I+v*U+m*X+g*K,r[3]=y*_+M*A+S*R+w*j,r[7]=y*x+M*L+S*k+w*D,r[11]=y*b+M*O+S*q+w*Z,r[15]=y*I+M*U+S*X+w*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=l*d-c*f,M=a*d-c*h,S=a*f-l*h,w=o*d-c*u,_=o*f-l*u,x=o*h-a*u;return t*(v*y-m*M+g*S)-n*(p*y-m*w+g*_)+s*(p*M-v*w+g*x)-r*(p*S-v*_+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*a-n*o,M=t*l-s*o,S=t*c-r*o,w=n*l-s*a,_=n*c-r*a,x=s*c-r*l,b=u*v-h*p,I=u*m-f*p,A=u*g-d*p,L=h*m-f*v,O=h*g-d*v,U=f*g-d*m,R=y*U-M*O+S*L+w*A-_*I+x*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/R;return e[0]=(a*U-l*O+c*L)*k,e[1]=(s*O-n*U-r*L)*k,e[2]=(v*x-m*_+g*w)*k,e[3]=(f*_-h*x-d*w)*k,e[4]=(l*A-o*U-c*I)*k,e[5]=(t*U-s*A+r*I)*k,e[6]=(m*S-p*x-g*M)*k,e[7]=(u*x-f*S+d*M)*k,e[8]=(o*O-a*A+c*b)*k,e[9]=(n*A-t*O-r*b)*k,e[10]=(p*_-v*S+g*y)*k,e[11]=(h*S-u*_-d*y)*k,e[12]=(a*I-o*L-l*b)*k,e[13]=(t*L-n*I+s*b)*k,e[14]=(v*M-p*w-m*y)*k,e[15]=(u*w-h*M+f*y)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,m=o*h,g=a*h,y=l*c,M=l*u,S=l*h,w=n.x,_=n.y,x=n.z;return s[0]=(1-(v+g))*w,s[1]=(d+S)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(f+g))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Xs.set(s[0],s[1],s[2]).length();const a=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);const c=1/o,u=1/a,h=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ri,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===ri)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Mo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===ri)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Mo)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$a.prototype.isMatrix4=!0;let Ie=$a;const Xs=new N,Qn=new Ie,Gm=new N(0,0,0),Vm=new N(1,1,1),Zi=new N,Go=new N,zn=new N,du=new Ie,pu=new _t;class Pn{constructor(e=0,t=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pu.setFromEuler(this),this.setFromQuaternion(pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Bd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wm=0;const mu=new N,qs=new _t,Pi=new Ie,Vo=new N,kr=new N,Xm=new N,qm=new _t,gu=new N(1,0,0),vu=new N(0,1,0),xu=new N(0,0,1),yu={type:"added"},Zm={type:"removed"},Zs={type:"childadded",child:null},bl={type:"childremoved",child:null};class Wt extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new N,t=new Pn,n=new _t,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new pt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(gu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return mu.copy(e).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(kr,Vo,this.up):Pi.lookAt(Vo,kr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Pi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,qm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Wt.DEFAULT_UP=new N(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Bn extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ym={type:"move"};class Ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function Sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=vf(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sl(o,r,e+1/3),this.g=Sl(o,r,e),this.b=Sl(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=Hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return St.workingToColorSpace(xn.copy(this),e),Math.round(bt(xn.r*255,0,255))*65536+Math.round(bt(xn.g*255,0,255))*256+Math.round(bt(xn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(xn.copy(this),t);const n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=hn){St.workingToColorSpace(xn.copy(this),e);const t=xn.r,n=xn.g,s=xn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Wo);const n=co(Yi.h,Wo.h,t),s=co(Yi.s,Wo.s,t),r=co(Yi.l,Wo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new ht;ht.NAMES=Hd;class As extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const $n=new N,Li=new N,wl=new N,Ci=new N,Ys=new N,js=new N,bu=new N,_l=new N,Tl=new N,El=new N,Al=new rt,Rl=new rt,Pl=new rt;class ni{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Li.subVectors(n,t),wl.subVectors(e,t);const o=$n.dot($n),a=$n.dot(Li),l=$n.dot(wl),c=Li.dot(Li),u=Li.dot(wl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Al.setScalar(0),Rl.setScalar(0),Pl.setScalar(0),Al.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,n),Pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Al,r.x),o.addScaledVector(Rl,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Li.subVectors(e,t),$n.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),$n.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ni.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ys.subVectors(s,n),js.subVectors(r,n),_l.subVectors(e,n);const l=Ys.dot(_l),c=js.dot(_l);if(l<=0&&c<=0)return t.copy(n);Tl.subVectors(e,s);const u=Ys.dot(Tl),h=js.dot(Tl);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ys,o);El.subVectors(e,r);const d=Ys.dot(El),p=js.dot(El);if(p>=0&&d<=p)return t.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(js,a);const m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return bu.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(bu,a);const g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Ys,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gn{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),qo.subVectors(this.max,Br),Js.subVectors(e.a,Br),Ks.subVectors(e.b,Br),Qs.subVectors(e.c,Br),ji.subVectors(Ks,Js),Ji.subVectors(Qs,Ks),ps.subVectors(Js,Qs);let t=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-ps.z,ps.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,ps.z,0,-ps.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-ps.y,ps.x,0];return!Ll(t,Js,Ks,Qs,qo)||(t=[1,0,0,0,1,0,0,0,1],!Ll(t,Js,Ks,Qs,qo))?!1:(Zo.crossVectors(ji,Ji),t=[Zo.x,Zo.y,Zo.z],Ll(t,Js,Ks,Qs,qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new N,new N,new N,new N,new N,new N,new N,new N],ei=new N,Xo=new gn,Js=new N,Ks=new N,Qs=new N,ji=new N,Ji=new N,ps=new N,Br=new N,qo=new N,Zo=new N,ms=new N;function Ll(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);const a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),u=n.dot(ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const en=new N,Yo=new ct;let jm=0;class Tt extends Fs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yf(e,this.array)}}class Gd extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vd extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mn extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Jm=new gn,Hr=new N,Cl=new N;class Jn{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hr.subVectors(e,this.center);const t=Hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hr.copy(e.center).add(Cl)),this.expandByPoint(Hr.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Km=0;const Wn=new Ie,Nl=new Wt,$s=new N,Fn=new gn,Gr=new gn,cn=new N;class an extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?Vd:Gd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Fn.min,Gr.min),Fn.expandByPoint(cn),cn.addVectors(Fn.max,Gr.max),Fn.expandByPoint(cn)):(Fn.expandByPoint(Gr.min),Fn.expandByPoint(Gr.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)cn.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),cn.add($s)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new N,l[I]=new N;const u=new N,h=new N,f=new N,d=new ct,p=new ct,v=new ct,m=new N,g=new N;function y(I,A,L){c[I]=c[A]=c[L]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),h.sub(u),f.sub(u),p.sub(d),v.sub(d);const O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(O),a[I].add(m),a[A].add(m),a[L].add(m),l[I].add(g),l[A].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,A=M.length;I<A;++I){const L=M[I],O=L.start,U=L.count;for(let R=O,k=O+U;R<k;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const S=new N,w=new N,_=new N,x=new N;function b(I){_.fromBufferAttribute(s,I),x.copy(_);const A=a[I];S.copy(A),S.sub(_.multiplyScalar(_.dot(A))).normalize(),w.crossVectors(x,A);const O=w.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,O)}for(let I=0,A=n.count;I<A;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Tt(f,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zd,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Mu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Sn=new N;class Mf{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?nl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xf(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yf(e,this.data.array)}}const Dl=new N,$m=new N,eg=new pt;class Oi{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Dl.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||eg.getNormalMatrix(e),s=this.coplanarPoint(Dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let tg=0;class Si extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=ao,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Di=new N,Il=new N,jo=new N,Jo=new N;class Co{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Il.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Jo.copy(this.origin).sub(Il);const r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=Jo.dot(this.direction),l=-Jo.dot(jo),c=Jo.lengthSq(),u=Math.abs(1-o*o);let h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Il).addScaledVector(jo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);const n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,S=Math.abs(l),w=Math.abs(c),_=Math.abs(u);let x,b,I,A,L,O,U,R,k,q,X,j;if(S>=w&&S>=_?(I=l,O=h,k=p,j=g,l>=0?(x=c,b=u,A=f,L=d,U=v,R=m,q=y,X=M):(x=u,b=c,A=d,L=f,U=m,R=v,q=M,X=y)):w>=_?(I=c,O=f,k=v,j=y,c>=0?(x=u,b=l,A=d,L=h,U=m,R=p,q=M,X=g):(x=l,b=u,A=h,L=d,U=p,R=m,q=g,X=M)):(I=u,O=d,k=m,j=M,u>=0?(x=l,b=c,A=h,L=f,U=p,R=v,q=g,X=y):(x=c,b=l,A=f,L=h,U=v,R=p,q=y,X=g)),I===0)return null;const D=x/I,Z=b/I,K=1/I,se=A-D*O,ue=L-Z*O,G=U-D*k,Y=R-Z*k,F=q-D*j,de=X-Z*j,re=F*Y-de*G,ye=se*de-ue*F,Ue=G*ue-Y*se;if(s){if(re<0||ye<0||Ue<0)return null}else if((re<0||ye<0||Ue<0)&&(re>0||ye>0||Ue>0))return null;const ne=re+ye+Ue;if(ne===0)return null;const ve=K*(re*O+ye*k+Ue*j);return(ne>0?ve<0:ve>0)?null:this.at(ve/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ss extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Su=new Ie,gs=new Co,Ko=new Jn,wu=new N,Qo=new N,$o=new N,ea=new N,Ol=new N,ta=new N,_u=new N,na=new N;class Lt extends Wt{constructor(e=new an,t=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Ol.fromBufferAttribute(h,e),o?ta.addScaledVector(Ol,u):ta.addScaledVector(Ol.sub(t),u))}t.add(ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Ko.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ko,wu)===null||gs.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Su),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=M;S<w;S+=3){const _=a.getX(S),x=a.getX(S+1),b=a.getX(S+2);s=ia(this,g,e,n,c,u,h,_,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const y=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=ia(this,o,e,n,c,u,h,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,w=M;S<w;S+=3){const _=S,x=S+1,b=S+2;s=ia(this,g,e,n,c,u,h,_,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const y=m,M=m+1,S=m+2;s=ia(this,o,e,n,c,u,h,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function ng(i,e,t,n,s,r,o,a){let l;if(e.side===An?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===_i,a),l===null)return null;na.copy(a),na.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(na);return c<t.near||c>t.far?null:{distance:c,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Qo),i.getVertexPosition(l,$o),i.getVertexPosition(c,ea);const u=ng(i,e,t,n,Qo,$o,ea,_u);if(u){const h=new N;ni.getBarycoord(_u,Qo,$o,ea,h),s&&(u.uv=ni.getInterpolatedAttribute(s,a,l,c,h,new ct)),r&&(u.uv1=ni.getInterpolatedAttribute(r,a,l,c,h,new ct)),o&&(u.normal=ni.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new N,materialIndex:0};ni.getNormal(Qo,$o,ea,f.normal),u.face=f,u.barycoord=h}return u}const Vr=new rt,Tu=new rt,Eu=new rt,ig=new rt,Au=new Ie,sa=new N,zl=new Jn,Ru=new Ie,Fl=new Co;class sg extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zl.copy(this.boundingSphere),zl.applyMatrix4(s),e.ray.intersectsSphere(zl)!==!1&&(Ru.copy(s).invert(),Fl.copy(e.ray).applyMatrix4(Ru),!(this.boundingBox!==null&&Fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Tu.fromBufferAttribute(s.attributes.skinIndex,e),Eu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Vr.copy(t),t.set(0,0,0,0)):(Vr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Vr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Eu.getComponent(r);if(o!==0){const a=Tu.getComponent(r);Au.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ig.copy(Vr).applyMatrix4(Au),o)}}return t.isVector4&&(t.w=Vr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Wd extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sf extends nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=sn,u=sn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Pu=new Ie,rg=new Ie;class wf{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:rg;Pu.multiplyMatrices(a,t[r]),Pu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new wf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Sf(t,e,e,si,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Ke("Skeleton: No bone found with UUID:",r),o=new Wd),this.bones.push(o),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Ns extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new Ie,Lu=new Ie,ra=[],Cu=new gn,og=new Ie,Wr=new Lt,Xr=new Jn;class No extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,og)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Cu.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Cu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Xr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),Lu.multiplyMatrices(n,er),Wr.matrixWorld=Lu,Wr.raycast(e,ra);for(let o=0,a=ra.length;o<a;o++){const l=ra[o];l.instanceId=r,l.object=this,t.push(l)}ra.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sf(new Float32Array(s*this.count),s,this.count,hf,Zn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vs=new Jn,ag=new ct(.5,.5),oa=new N;class fs{constructor(e=new Oi,t=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],M=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,d-u,g-p,w-y).normalize(),s[1].setComponents(c+o,d+u,g+p,w+y).normalize(),s[2].setComponents(c+a,d+h,g+v,w+M).normalize(),s[3].setComponents(c-a,d-h,g-v,w-M).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,g-m,w-S).normalize();else if(s[4].setComponents(c-l,d-f,g-m,w-S).normalize(),t===ri)s[5].setComponents(c+l,d+f,g+m,w+S).normalize();else if(t===Mo)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);const t=ag.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Nu=new Ie;class _f{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new _f().copy(this)}}class Xd extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ga=new N,Va=new N,Du=new Ie,qr=new Co,aa=new Jn,Ul=new N,Iu=new N;class Tf extends Wt{constructor(e=new an,t=new Xd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Va);e.setAttribute("lineDistance",new mn(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;Du.copy(s).invert(),qr.copy(e.ray).applyMatrix4(Du);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){const g=u.getX(v),y=u.getX(v+1),M=la(this,e,qr,l,g,y,v);M&&t.push(M)}if(this.isLineLoop){const v=u.getX(p-1),m=u.getX(d),g=la(this,e,qr,l,v,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){const g=la(this,e,qr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=la(this,e,qr,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function la(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),Va.fromBufferAttribute(a,r),t.distanceSqToSegment(Ga,Va,Ul,Iu)>n)return;Ul.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ul);if(!(c<e.near||c>e.far))return{distance:c,point:Iu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Ou=new N,zu=new N;class lg extends Tf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ou.fromBufferAttribute(t,s),zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ou.distanceTo(zu);e.setAttribute("lineDistance",new mn(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cg extends Tf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class qd extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fu=new Ie,Xc=new Co,ca=new Jn,fa=new N;class Zd extends Wt{constructor(e=new an,t=new qd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;Fu.copy(s).invert(),Xc.copy(e.ray).applyMatrix4(Fu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const m=c.getX(p);fa.fromBufferAttribute(h,m),Uu(fa,m,l,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)fa.fromBufferAttribute(h,p),Uu(fa,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Uu(i,e,t,n,s,r,o){const a=Xc.distanceSqToPoint(i);if(a<t){const l=new N;Xc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Yd extends nn{constructor(e=[],t=Sr,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fg extends nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ds extends nn{constructor(e,t,n=Ti,s,r,o,a=sn,l=sn,c,u=cs,h=1){if(u!==cs&&u!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class jd extends Ds{constructor(e,t=Ti,n=Sr,s,r,o=sn,a=sn,l,c=cs){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Jd extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Do extends an{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mn(c,3)),this.setAttribute("normal",new mn(u,3)),this.setAttribute("uv",new mn(h,2));function p(v,m,g,y,M,S,w,_,x,b,I){const A=S/x,L=w/b,O=S/2,U=w/2,R=_/2,k=x+1,q=b+1;let X=0,j=0;const D=new N;for(let Z=0;Z<q;Z++){const K=Z*L-U;for(let se=0;se<k;se++){const ue=se*A-O;D[v]=ue*y,D[m]=K*M,D[g]=R,c.push(D.x,D.y,D.z),D[v]=0,D[m]=0,D[g]=_>0?1:-1,u.push(D.x,D.y,D.z),h.push(se/x),h.push(1-Z/b),X+=1}}for(let Z=0;Z<b;Z++)for(let K=0;K<x;K++){const se=f+K+k*Z,ue=f+K+k*(Z+1),G=f+(K+1)+k*(Z+1),Y=f+(K+1)+k*Z;l.push(se,ue,Y),l.push(ue,G,Y),j+=6}a.addGroup(d,j,I),d+=j,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ef extends an{constructor(e=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=bt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new N,f=new ct,d=new N,p=new N,v=new N;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=t;y++){const M=n+y*u*s,S=Math.sin(M),w=Math.cos(M);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*S,h.y=e[_].y,h.z=e[_].x*w,o.push(h.x,h.y,h.z),f.x=y/t,f.y=_/(e.length-1),a.push(f.x,f.y);const x=l[3*_+0]*S,b=l[3*_+1],I=l[3*_+0]*w;c.push(x,b,I)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){const S=M+y*e.length,w=S,_=S+e.length,x=S+e.length+1,b=S+1;r.push(w,_,b),r.push(x,b,_)}this.setIndex(r),this.setAttribute("position",new mn(o,3)),this.setAttribute("uv",new mn(a,2)),this.setAttribute("normal",new mn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ef(e.points,e.segments,e.phiStart,e.phiLength)}}class Xi extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){const y=g*f-o;for(let M=0;M<c;M++){const S=M*h-r;p.push(S,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){const M=y+c*g,S=y+c*(g+1),w=y+1+c*(g+1),_=y+1+c*g;d.push(M,S,_),d.push(S,w,_)}this.setIndex(d),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(v,3)),this.setAttribute("uv",new mn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Af extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new N,f=new N,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],M=g/n,S=o+M*a,w=e*Math.cos(S),_=Math.sqrt(e*e-w*w);let x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const I=b/t,A=s+I*r;h.x=-_*Math.cos(A),h.y=w,h.z=_*Math.sin(A),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(I+x,1-M),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const M=u[g][y+1],S=u[g][y],w=u[g+1][y],_=u[g+1][y+1];(g!==0||o>0)&&d.push(M,S,_),(g!==n-1||l<Math.PI)&&d.push(S,w,_)}this.setIndex(d),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(v,3)),this.setAttribute("uv",new mn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Af(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Er(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(ku(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){const e={};for(let t=0;t<i.length;t++){const n=Er(i[t]);for(const s in n)e[s]=n[s]}return e}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ug(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const hg={clone:Er,merge:wn};var dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class mg extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rf extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ai extends Rf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qd extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gg extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function to(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function xg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Pr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class yg extends Pr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ru:r=e,a=2*t-n;break;case ou:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:o=e,l=2*n-t;break;case ou:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,S=d*m-d*v;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+y*o[c+w]+M*o[l+w]+S*o[h+w];return r}}class bg extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}}class Mg extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Sg extends Pr{interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){const p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}const f=a*2,d=e-1;for(let p=0;p!==a;++p){const v=o[c+p],m=o[l+p],g=d*f+p*2,y=h[g],M=h[g+1],S=e*f+p*2,w=u[S],_=u[S+1],x=_g(n,t,y,w,s);r[p]=$d(x,v,M,_,m)}return r}}function $d(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function wg(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _g(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){const a=$d(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;const l=wg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class li{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),to(e.settings)&&(n.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Sg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;to(this.settings)&&(Hu(this.settings.inTangents,e),Hu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;to(this.settings)&&(Gu(this.settings.inTangents,e),Gu(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gm(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{const h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){const v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,to(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=bo;class Lr extends li{constructor(e,t,n){super(e,t,n)}}Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=yo;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;class e0 extends li{constructor(e,t,n,s){super(e,t,n,s)}}e0.prototype.ValueTypeName="color";class wo extends li{constructor(e,t,n,s){super(e,t,n,s)}}wo.prototype.ValueTypeName="number";class Tg extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let u=c+a;c!==u;c+=4)_t.slerpFlat(r,0,o,c-a,o,c,l);return r}}class _o extends li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tg(this.times,this.values,this.getValueSize(),e)}}_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;class Cr extends li{constructor(e,t,n){super(e,t,n)}}Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=yo;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class Wa extends li{constructor(e,t,n,s){super(e,t,n,s)}}Wa.prototype.ValueTypeName="vector";class Eg{constructor(e="",t=-1,n=[],s=rm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Rg(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(li.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=vg(l);l=Bu(l,1,u),c=Bu(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new wo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Ag(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wo;case"vector":case"vector2":case"vector3":case"vector4":return Wa;case"color":return e0;case"quaternion":return _o;case"bool":case"boolean":return Lr;case"string":return Cr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Rg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ag(i.type);if(i.times===void 0){const n=[],s=[];xg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),to(i.settings)&&(t.settings={inTangents:ns(i.settings.inTangents,Float32Array),outTangents:ns(i.settings.outTangents,Float32Array)}),t}const Fi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Pg{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Lg=new Pg;class Nr{constructor(e){this.manager=e!==void 0?e:Lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ii={};class Cg extends Error{constructor(e,t){super(e),this.response=t}}class t0 extends Nr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Ii[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){h.read().then(({done:M,value:S})=>{if(M)g.close();else{v+=S.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let _=0,x=u.length;_<x;_++){const b=u[_];b.onProgress&&b.onProgress(w)}g.enqueue(S),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Cg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Fi.add(`file:${e}`,c);const u=Ii[e];delete Ii[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=Ii[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const tr=new WeakMap;class Ng extends Nr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=tr.get(o);h===void 0&&(h=[],tr.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=So("img");function l(){u(),t&&t(this);const h=tr.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}tr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Fi.remove(`image:${e}`);const f=tr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(h)}tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class n0 extends Nr{constructor(e){super(e)}load(e,t,n,s){const r=new nn,o=new Ng(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Pf extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const kl=new Ie,Wu=new N,Xu=new N;class Lf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Mo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ua=new N,ha=new _t,ui=new N;class i0 extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ua,ha,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,ha,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ua,ha,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,ha,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new N,qu=new ct,Zu=new ct;class Qt extends i0{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Zu),t.subVectors(Zu,qu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Dg extends Lf{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ig extends Pf{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Dg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Og extends Lf{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}}class zg extends Pf{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Og}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class il extends i0{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fg extends Lf{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ug extends Pf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Fg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class fo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Bl=new WeakMap;class kg extends Nr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Bl.has(o)===!0?(s&&s(Bl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Bl.set(l,c),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const nr=-90,ir=1;class qc extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(nr,ir,e,t);s.layers=this.layers,this.add(s);const r=new Qt(nr,ir,e,t);r.layers=this.layers,this.add(r);const o=new Qt(nr,ir,e,t);o.layers=this.layers,this.add(o);const a=new Qt(nr,ir,e,t);a.layers=this.layers,this.add(a);const l=new Qt(nr,ir,e,t);l.layers=this.layers,this.add(l);const c=new Qt(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Bg extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Cf="\\[\\]\\.:\\/",Hg=new RegExp("["+Cf+"]","g"),Nf="[^"+Cf+"]",Gg="[^"+Cf.replace("\\.","")+"]",Vg=/((?:WC+[\/:])*)/.source.replace("WC",Nf),Wg=/(WCOD+)?/.source.replace("WCOD",Gg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),Zg=new RegExp("^"+Vg+Wg+Xg+qg+"$"),Yg=["material","materials","bones","map"];class jg{constructor(e,t,n){const s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ot.Composite(e,t,n):new Ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hg,"")}static parseTrackName(e){const t=Zg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=jg;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Yu(i,e,t,n){const s=Jg(n);switch(t){case Cd:return i*e;case hf:return i*e/s.components*s.byteLength;case df:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case pf:return i*e*2/s.components*s.byteLength;case Nd:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case mf:return i*e*4/s.components*s.byteLength;case Ea:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case mc:return Math.max(i,8)*Math.max(e,8)/2;case vc:case xc:case bc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case Ua:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fc:case Uc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ka:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(i){switch(i){case _n:case Ad:return{byteLength:1,components:1};case xo:case Rd:case jn:return{byteLength:2,components:1};case ff:case uf:return{byteLength:2,components:4};case Ti:case cf:case Zn:return{byteLength:4,components:1};case Pd:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lf}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function s0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kg(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,e1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s1=`#ifdef USE_AOMAP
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
#endif`,r1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o1=`#ifdef USE_BATCHING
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
#endif`,a1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u1=`#ifdef USE_IRIDESCENCE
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
#endif`,h1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M1=`#define PI 3.141592653589793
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
} // validated`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y1=`PhysicalMaterial material;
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
#endif`,j1=`uniform sampler2D dfgLUT;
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
}`,J1=`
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ov=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,av=`#if defined( USE_POINTS_UV )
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
#endif`,lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uv=`#if defined( USE_MORPHCOLORS )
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
#endif`,hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`#ifdef USE_MORPHTARGETS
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
#endif`,pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bv=`#ifdef USE_NORMALMAP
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
#endif`,Mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zv=`float getShadowMask() {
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
}`,Fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,Hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform float backgroundBlurriness;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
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
}`,sx=`#if DEPTH_PACKING == 3200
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
}`,rx=`#define DISTANCE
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
}`,ox=`#define DISTANCE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`uniform float scale;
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
}`,fx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,hx=`uniform vec3 diffuse;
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
}`,dx=`#define LAMBERT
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
}`,px=`#define LAMBERT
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
}`,mx=`#define MATCAP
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
}`,gx=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,xx=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Mx=`#define STANDARD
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
}`,Sx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,_x=`#define TOON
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
}`,Tx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Rx=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Qg,alphahash_pars_fragment:$g,alphamap_fragment:e1,alphamap_pars_fragment:t1,alphatest_fragment:n1,alphatest_pars_fragment:i1,aomap_fragment:s1,aomap_pars_fragment:r1,batching_pars_vertex:o1,batching_vertex:a1,begin_vertex:l1,beginnormal_vertex:c1,bsdfs:f1,iridescence_fragment:u1,bumpmap_pars_fragment:h1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:p1,clipping_planes_pars_vertex:m1,clipping_planes_vertex:g1,color_fragment:v1,color_pars_fragment:x1,color_pars_vertex:y1,color_vertex:b1,common:M1,defaultnormal_vertex:S1,displacementmap_pars_vertex:w1,displacementmap_vertex:_1,emissivemap_fragment:T1,emissivemap_pars_fragment:E1,colorspace_fragment:A1,colorspace_pars_fragment:R1,envmap_fragment:P1,envmap_common_pars_fragment:L1,envmap_pars_fragment:C1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:V1,envmap_vertex:D1,fog_vertex:I1,fog_pars_vertex:O1,fog_fragment:z1,fog_pars_fragment:F1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:k1,lights_lambert_fragment:B1,lights_lambert_pars_fragment:H1,lights_pars_begin:G1,lights_toon_fragment:W1,lights_toon_pars_fragment:X1,lights_phong_fragment:q1,lights_phong_pars_fragment:Z1,lights_physical_fragment:Y1,lights_physical_pars_fragment:j1,lights_fragment_begin:J1,lights_fragment_maps:K1,lights_fragment_end:Q1,lightprobes_pars_fragment:$1,logdepthbuf_fragment:ev,logdepthbuf_pars_fragment:tv,logdepthbuf_pars_vertex:nv,logdepthbuf_vertex:iv,map_fragment:sv,map_pars_fragment:rv,map_particle_fragment:ov,map_particle_pars_fragment:av,metalnessmap_fragment:lv,metalnessmap_pars_fragment:cv,morphinstance_vertex:fv,morphcolor_vertex:uv,morphnormal_vertex:hv,morphtarget_pars_vertex:dv,morphtarget_vertex:pv,normal_fragment_begin:mv,normal_fragment_maps:gv,normal_pars_fragment:vv,normal_pars_vertex:xv,normal_vertex:yv,normalmap_pars_fragment:bv,clearcoat_normal_fragment_begin:Mv,clearcoat_normal_fragment_maps:Sv,clearcoat_pars_fragment:wv,iridescence_pars_fragment:_v,opaque_fragment:Tv,packing:Ev,premultiplied_alpha_fragment:Av,project_vertex:Rv,dithering_fragment:Pv,dithering_pars_fragment:Lv,roughnessmap_fragment:Cv,roughnessmap_pars_fragment:Nv,shadowmap_pars_fragment:Dv,shadowmap_pars_vertex:Iv,shadowmap_vertex:Ov,shadowmask_pars_fragment:zv,skinbase_vertex:Fv,skinning_pars_vertex:Uv,skinning_vertex:kv,skinnormal_vertex:Bv,specularmap_fragment:Hv,specularmap_pars_fragment:Gv,tonemapping_fragment:Vv,tonemapping_pars_fragment:Wv,transmission_fragment:Xv,transmission_pars_fragment:qv,uv_pars_fragment:Zv,uv_pars_vertex:Yv,uv_vertex:jv,worldpos_vertex:Jv,background_vert:Kv,background_frag:Qv,backgroundCube_vert:$v,backgroundCube_frag:ex,cube_vert:tx,cube_frag:nx,depth_vert:ix,depth_frag:sx,distance_vert:rx,distance_frag:ox,equirect_vert:ax,equirect_frag:lx,linedashed_vert:cx,linedashed_frag:fx,meshbasic_vert:ux,meshbasic_frag:hx,meshlambert_vert:dx,meshlambert_frag:px,meshmatcap_vert:mx,meshmatcap_frag:gx,meshnormal_vert:vx,meshnormal_frag:xx,meshphong_vert:yx,meshphong_frag:bx,meshphysical_vert:Mx,meshphysical_frag:Sx,meshtoon_vert:wx,meshtoon_frag:_x,points_vert:Tx,points_frag:Ex,shadow_vert:Ax,shadow_frag:Rx,sprite_vert:Px,sprite_frag:Lx},ze={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},vi={basic:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:wn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:wn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ht(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:wn([ze.points,ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:wn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:wn([ze.common,ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:wn([ze.sprite,ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:wn([ze.common,ze.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:wn([ze.lights,ze.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};vi.physical={uniforms:wn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const da={r:0,b:0,g:0},Cx=new Ie,r0=new pt;r0.set(-1,0,0,0,1,0,0,0,1);function Nx(i,e,t,n,s,r){const o=new ht(0);let a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){const S=y.backgroundBlurriness>0;M=e.get(M,S)}return M}function p(y){let M=!1;const S=d(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),M=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,M){const S=d(M);S&&S.isCubeTexture?(c===void 0&&(c=new Lt(new Do(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Er(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(r0),c.material.toneMapped=St.getTransfer(S.colorSpace)!==Dt,(u!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Lt(new Xi(2,2),new Ft({name:"BackgroundMaterial",uniforms:Er(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=St.getTransfer(S.colorSpace)!==Dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(da,Kd(i)),t.buffers.color.setClear(da.r,da.g,da.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:v,dispose:g}}function Dx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(L,O,U,R,k){let q=!1;const X=h(L,R,U,O);r!==X&&(r=X,c(r.object)),q=d(L,R,U,k),q&&p(L,R,U,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(L,O,U,R),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,O,U,R){const k=R.wireframe===!0;let q=n[O.id];q===void 0&&(q={},n[O.id]=q);const X=L.isInstancedMesh===!0?L.id:0;let j=q[X];j===void 0&&(j={},q[X]=j);let D=j[U.id];D===void 0&&(D={},j[U.id]=D);let Z=D[k];return Z===void 0&&(Z=f(l()),D[k]=Z),Z}function f(L){const O=[],U=[],R=[];for(let k=0;k<t;k++)O[k]=0,U[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:R,object:L,attributes:{},index:null}}function d(L,O,U,R){const k=r.attributes,q=O.attributes;let X=0;const j=U.getAttributes();for(const D in j)if(j[D].location>=0){const K=k[D];let se=q[D];if(se===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),K===void 0||K.attribute!==se||se&&K.data!==se.data)return!0;X++}return r.attributesNum!==X||r.index!==R}function p(L,O,U,R){const k={},q=O.attributes;let X=0;const j=U.getAttributes();for(const D in j)if(j[D].location>=0){let K=q[D];K===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));const se={};se.attribute=K,K&&K.data&&(se.data=K.data),k[D]=se,X++}r.attributes=k,r.attributesNum=X,r.index=R}function v(){const L=r.newAttributes;for(let O=0,U=L.length;O<U;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){const U=r.newAttributes,R=r.enabledAttributes,k=r.attributeDivisors;U[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),k[L]!==O&&(i.vertexAttribDivisor(L,O),k[L]=O)}function y(){const L=r.newAttributes,O=r.enabledAttributes;for(let U=0,R=O.length;U<R;U++)O[U]!==L[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function M(L,O,U,R,k,q,X){X===!0?i.vertexAttribIPointer(L,O,U,k,q):i.vertexAttribPointer(L,O,U,R,k,q)}function S(L,O,U,R){v();const k=R.attributes,q=U.getAttributes(),X=O.defaultAttributeValues;for(const j in q){const D=q[j];if(D.location>=0){let Z=k[j];if(Z===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){const K=Z.normalized,se=Z.itemSize,ue=e.get(Z);if(ue===void 0)continue;const G=ue.buffer,Y=ue.type,F=ue.bytesPerElement,de=Y===i.INT||Y===i.UNSIGNED_INT||Z.gpuType===cf;if(Z.isInterleavedBufferAttribute){const re=Z.data,ye=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Ue=Z.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let ne=0;ne<D.locationSize;ne++)g(D.location+ne,re.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ne=0;ne<D.locationSize;ne++)m(D.location+ne);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ne=0;ne<D.locationSize;ne++)M(D.location+ne,se/D.locationSize,Y,K,ye*F,(Ue+se/D.locationSize*ne)*F,de)}else{if(Z.isInstancedBufferAttribute){for(let re=0;re<D.locationSize;re++)g(D.location+re,Z.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let re=0;re<D.locationSize;re++)m(D.location+re);i.bindBuffer(i.ARRAY_BUFFER,G);for(let re=0;re<D.locationSize;re++)M(D.location+re,se/D.locationSize,Y,K,se*F,se/D.locationSize*re*F,de)}}else if(X!==void 0){const K=X[j];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(D.location,K);break;case 3:i.vertexAttrib3fv(D.location,K);break;case 4:i.vertexAttrib4fv(D.location,K);break;default:i.vertexAttrib1fv(D.location,K)}}}}y()}function w(){I();for(const L in n){const O=n[L];for(const U in O){const R=O[U];for(const k in R){const q=R[k];for(const X in q)u(q[X].object),delete q[X];delete R[k]}}delete n[L]}}function _(L){if(n[L.id]===void 0)return;const O=n[L.id];for(const U in O){const R=O[U];for(const k in R){const q=R[k];for(const X in q)u(q[X].object),delete q[X];delete R[k]}}delete n[L.id]}function x(L){for(const O in n){const U=n[O];for(const R in U){const k=U[R];if(k[L.id]===void 0)continue;const q=k[L.id];for(const X in q)u(q[X].object),delete q[X];delete k[L.id]}}}function b(L){for(const O in n){const U=n[O],R=L.isInstancedMesh===!0?L.id:0,k=U[R];if(k!==void 0){for(const q in k){const X=k[q];for(const j in X)u(X[j].object),delete X[j];delete k[q]}delete U[R],Object.keys(U).length===0&&delete n[O]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Ix(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ox(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const b=x===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_n&&x!==Zn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:w,samples:_}}function zx(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Oi,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,M=y*4;let S=g.clippingState||null;l.value=S,S=u(p,f,M,d);for(let w=0;w!==M;++w)S[w]=t[w];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,S=d;M!==v;++M,S+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Df extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Do(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Es});r.uniforms.tEquirect.value=t;const o=new Lt(s,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=jt),new qc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const ju=256,Fx=3,Ux=20,o0=256,a0=16,kx=3,Bx=new N,Hx=new ht;class Xa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qc(1,10,null),this._boxMesh=new Lt(new Do(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Bx}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Hx));const m=new qc(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ju,Ud(e))}_fromTexture(e,t){e.mapping===Sr||e.mapping===vo?this._setSize(e.image.length===0?ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ju(e,!1,!1),n=Math.log2(e)-Fx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ju(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Sr||e.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ku()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Vx());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/a0);for(let o=0;o<=n;o++){const a=Xa.lodToRoughness(o,n);if(o>n-kx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(o0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Ju(i,e,t){return new Df(i,{minFilter:qn,generateMipmaps:e,type:jn,colorSpace:Gn,depthBuffer:t})}function Io(i,e,t){return new Ft({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:An,blending:Es,depthTest:!1,depthWrite:!1})}function Gx(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function Vx(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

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
	`)}function Wx(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Ku(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qu(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===hl||d===dl)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Df(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===hl||d===dl,v=d===Sr||d===vo;if(p||v){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Xa(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Xa(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===hl?f.mapping=Sr:d===dl&&(f.mapping=vo),f}function l(f){let d=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function qx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&mr("WebGLRenderer: "+n+" extension not supported."),s}}}function Zx(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){const v=p.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=v!==null?v.array.length:m.array.length/3-1,M=m.count>=65535?Vd:Gd,S=new M(Math.ceil(y/3)*6,1),w=S.array;if(v!==null){const x=v.array;g=v.version;for(let b=0,I=0;b<y;b+=3){const A=x[b+0],L=x[b+1],O=x[b+2];w[I++]=A,w[I++]=L,w[I++]=L,w[I++]=O,w[I++]=O,w[I++]=A}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){const I=x+0,A=x+1,L=x+2;w[b++]=I,w[b++]=A,w[b++]=A,w[b++]=L,w[b++]=L,w[b++]=I}}S.version=g;const _=r.get(p);_&&e.remove(_),r.set(p,S)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(const p in s){const v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Yx(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function jx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Jx(i,e,t){const n=new WeakMap,s=new rt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const _=new Float32Array(S*w*4*h),x=new kd(_,S,w,h);x.type=Zn,x.needsUpdate=!0;const b=M*4;for(let A=0;A<h;A++){const L=m[A],O=g[A],U=y[A],R=S*w*4*A;for(let k=0;k<L.count;k++){const q=k*b;d===!0&&(s.fromBufferAttribute(L,k),_[R+q+0]=s.x,_[R+q+1]=s.y,_[R+q+2]=s.z,_[R+q+3]=0),p===!0&&(s.fromBufferAttribute(O,k),_[R+q+4]=s.x,_[R+q+5]=s.y,_[R+q+6]=s.z,_[R+q+7]=0),v===!0&&(s.fromBufferAttribute(U,k),_[R+q+8]=s.x,_[R+q+9]=s.y,_[R+q+10]=s.z,_[R+q+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new ct(S,w)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Kx(i,e,t,n,s){let r=new WeakMap;function o(c){const u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Qx={[xd]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[Md]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[_d]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};function $x(i,e,t,n,s,r){const o=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new an;u.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mn([0,2,0,0,2,0],2));const h=new mg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(u,h),d=new il(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,y=null,M=[],S=!1;this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let x=0;x<M.length;x++){const b=M[x];b.setSize&&b.setSize(w,_)}},this.setEffects=function(w){M=w,S=M.length>0&&M[0].isRenderPass===!0;const _=o.width,x=o.height;M.length>0&&a===null&&(a=new pn(_,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(_,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&M.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ds(_,x),r===!0&&(c.format=rs,c.type=wr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<M.length;I++){const A=M[I];A.setSize&&A.setSize(_,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===Hi&&M.length===0)return!1;if(y=_,_!==null){const x=_.width,b=_.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return S===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Hi,!0},this.hasRenderPass=function(){return S},this.end=function(w,_){w.toneMapping=g,m=!0;let x=o,b=a;for(let I=0;I<M.length;I++){const A=M[I];A.enabled!==!1&&(A.render(w,b,x,_),A.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,h.defines={},St.getTransfer(p)===Dt&&(h.defines.SRGB_TRANSFER="");const I=Qx[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const l0=new nn,c0=new Ds(1,1),f0=new jd(1),u0=new kd,h0=new Hm,d0=new Yd,$u=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function Dr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function n2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function i2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function s2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),on(t,n)}}function r2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),on(t,n)}}function o2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),on(t,n)}}function a2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function c2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function u2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function d2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function p2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function rl(i){return i.version===0&&(i.compareFunction=Od,i.needsUpdate=!0),i}function m2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(c0):r=l0,t.setTexture2D(e||r,s)}function g2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||h0,s)}function v2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(f0):r=d0,t.setTextureCube(e||r,s)}function x2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||u0,s)}function y2(i){switch(i){case 5126:return e2;case 35664:return t2;case 35665:return n2;case 35666:return i2;case 35674:return s2;case 35675:return r2;case 35676:return o2;case 5124:case 35670:return a2;case 35667:case 35671:return l2;case 35668:case 35672:return c2;case 35669:case 35673:return f2;case 5125:return u2;case 36294:return h2;case 36295:return d2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return v2;case 36289:case 36303:case 36311:case 36292:return x2}}function b2(i,e){i.uniform1fv(this.addr,e)}function M2(i,e){const t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function S2(i,e){const t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function w2(i,e){const t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function _2(i,e){const t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T2(i,e){const t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function E2(i,e){const t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A2(i,e){i.uniform1iv(this.addr,e)}function R2(i,e){i.uniform2iv(this.addr,e)}function P2(i,e){i.uniform3iv(this.addr,e)}function L2(i,e){i.uniform4iv(this.addr,e)}function C2(i,e){i.uniform1uiv(this.addr,e)}function N2(i,e){i.uniform2uiv(this.addr,e)}function D2(i,e){i.uniform3uiv(this.addr,e)}function I2(i,e){i.uniform4uiv(this.addr,e)}function O2(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rl(c0):o=l0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function z2(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||h0,r[o])}function F2(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=rl(f0):o=d0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function U2(i,e,t){const n=this.cache,s=e.length,r=sl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||u0,r[o])}function k2(i){switch(i){case 5126:return b2;case 35664:return M2;case 35665:return S2;case 35666:return w2;case 35674:return _2;case 35675:return T2;case 35676:return E2;case 5124:case 35670:return A2;case 35667:case 35671:return R2;case 35668:case 35672:return P2;case 35669:case 35673:return L2;case 5125:return C2;case 36294:return N2;case 36295:return D2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return U2}}class B2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y2(t.type)}}class H2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k2(t.type)}}class G2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Hl=/(\w+)(\])?(\[|\.)?/g;function sh(i,e){i.seq.push(e),i.map[e.id]=e}function V2(i,e,t){const n=i.name,s=n.length;for(Hl.lastIndex=0;;){const r=Hl.exec(n),o=Hl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sh(t,c===void 0?new B2(a,i,e):new H2(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new G2(a),sh(t,h)),t=h}}}class La{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);V2(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function rh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const W2=37297;let X2=0;function q2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const oh=new pt;function Z2(i){St._getMatrix(oh,St.workingColorSpace,i);const e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Ba:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ah(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q2(i.getShaderSource(e),a)}else return r}function Y2(i,e){const t=Z2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const j2={[xd]:"Linear",[yd]:"Reinhard",[bd]:"Cineon",[Md]:"ACESFilmic",[wd]:"AgX",[_d]:"Neutral",[Sd]:"Custom"};function J2(i,e){const t=j2[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pa=new N;function K2(){St.getLuminanceCoefficients(pa);const i=pa.x.toFixed(4),e=pa.y.toFixed(4),t=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function $2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function e3(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function no(i){return i!==""}function lh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ch(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const t3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(t3,n3)}function n3(i,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zc(t)}const i3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(i){return i.replace(i3,s3)}function s3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const r3={[_a]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function o3(i){return r3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const a3={[vo]:"ENVMAP_MODE_REFRACTION"};function l3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const c3={[vd]:"ENVMAP_BLENDING_MULTIPLY",[nm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function f3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c3[i.combine]||"ENVMAP_BLENDING_NONE"}function u3(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=o3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=l3(t),h=f3(t),f=Q2(t),d=$2(r),p=s.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(no).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(no).join(`
`),m.length>0&&(m+=`
`)):(v=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?J2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Y2("linearToOutputTexel",t.outputColorSpace),K2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=Zc(o),o=lh(o,t),o=ch(o,t),a=Zc(a),a=lh(a,t),a=ch(a,t),o=fh(o),a=fh(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+v+o,M=g+m+a,S=rh(s,s.VERTEX_SHADER,y),w=rh(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function _(A){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(w)||"",R=L.trim(),k=O.trim(),q=U.trim();let X=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,w);else{const D=ah(s,S,"vertex"),Z=ah(s,w,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+D+`
`+Z)}else R!==""?Ke("WebGLProgram: Program Info Log:",R):(k===""||q==="")&&(j=!1);j&&(A.diagnostics={runnable:X,programLog:R,vertexShader:{log:k,prefix:v},fragmentShader:{log:q,prefix:m}})}s.deleteShader(S),s.deleteShader(w),x=new La(s,p),b=e3(s,p)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,W2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}let h3=0;class d3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new p3(e),t.set(e,n)),n}}class p3{constructor(e){this.id=h3++,this.code=e,this.usedTimes=0}}function m3(i){return i===Cs||i===Ua||i===ka}function g3(i,e,t,n,s,r){const o=new Bd,a=new d3,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,I,A,L,O){const U=A.fog,R=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||k,q),j=f[x.type];let D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));const Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,K=Z!==void 0?Z.length:0;let se=0;R.morphAttributes.position!==void 0&&(se=1),R.morphAttributes.normal!==void 0&&(se=2),R.morphAttributes.color!==void 0&&(se=3);let ue,G,Y,F;if(j){const Le=vi[j];ue=Le.vertexShader,G=Le.fragmentShader}else{ue=x.vertexShader,G=x.fragmentShader;const Le=a.getVertexShaderStage(x),gt=a.getFragmentShaderStage(x);a.update(x,Le,gt),Y=Le.id,F=gt.id}const de=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ye=L.isInstancedMesh===!0,Ue=L.isBatchedMesh===!0,ne=!!x.map,ve=!!x.matcap,Ce=!!X,Ae=Ce&&X.isPMREMTexture===!0,Ne=!!x.aoMap,We=!!x.lightMap,je=!!x.bumpMap&&x.wireframe===!1,He=!!x.normalMap,st=!!x.displacementMap,qe=!!x.emissiveMap,nt=!!x.metalnessMap,Pe=!!x.roughnessMap,Oe=x.anisotropy>0,B=x.clearcoat>0,ot=x.diffuseRoughness>0,Qe=x.dispersion>0,Ze=x.retroreflectivity>0,pe=x.iridescence>0,mt=x.sheen>0,Ge=x.transmission>0,Xe=Oe&&!!x.anisotropyMap,P=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,J=B&&!!x.clearcoatRoughnessMap,me=ot&&!!x.diffuseRoughnessMap,le=pe&&!!x.iridescenceMap,we=pe&&!!x.iridescenceThicknessMap,Re=mt&&!!x.sheenColorMap,ce=mt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,be=!!x.specularColorMap,z=!!x.specularIntensityMap,fe=Ge&&!!x.transmissionMap,ae=Ge&&!!x.thicknessMap,Me=!!x.gradientMap,Se=!!x.alphaMap,Ee=x.alphaTest>0,Ve=!!x.alphaHash,dt=!!x.extensions;let _e=Hi;x.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_e=i.toneMapping);const ke=Ae?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ye={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:ue,fragmentShader:G,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:F,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:Ue,batchingColor:Ue&&L._colorsTexture!==null,instancing:ye,instancingColor:ye&&L.instanceColor!==null,instancingMorph:ye&&L.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ne,matcap:ve,envMap:Ce,envMapMode:Ce&&X.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?ke.length-1:null,envMapSize:Ae?ke[0].width:null,aoMap:Ne,lightMap:We,bumpMap:je,normalMap:He,displacementMap:st,emissiveMap:qe,normalMapObjectSpace:He&&x.normalMapType===lm,normalMapTangentSpace:He&&x.normalMapType===Wc,packedNormalMap:He&&x.normalMapType===Wc&&m3(x.normalMap.format),metalnessMap:nt,roughnessMap:Pe,anisotropy:Oe,anisotropyMap:Xe,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:ot,diffuseRoughnessMap:me,dispersion:Qe,retroreflection:Ze,iridescence:pe,iridescenceMap:le,iridescenceThicknessMap:we,sheen:mt,sheenColorMap:Re,sheenRoughnessMap:ce,specularMap:oe,specularColorMap:be,specularIntensityMap:z,transmission:Ge,transmissionMap:fe,thicknessMap:ae,gradientMap:Me,opaque:x.transparent===!1&&x.blending===ao&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ee,alphaHash:Ve,combine:x.combine,mapUv:ne&&d(x.map.channel),aoMapUv:Ne&&d(x.aoMap.channel),lightMapUv:We&&d(x.lightMap.channel),bumpMapUv:je&&d(x.bumpMap.channel),normalMapUv:He&&d(x.normalMap.channel),displacementMapUv:st&&d(x.displacementMap.channel),emissiveMapUv:qe&&d(x.emissiveMap.channel),metalnessMapUv:nt&&d(x.metalnessMap.channel),roughnessMapUv:Pe&&d(x.roughnessMap.channel),anisotropyMapUv:Xe&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(x.sheenRoughnessMap.channel),specularMapUv:oe&&d(x.specularMap.channel),specularColorMapUv:be&&d(x.specularColorMap.channel),specularIntensityMapUv:z&&d(x.specularIntensityMap.channel),transmissionMapUv:fe&&d(x.transmissionMap.channel),thicknessMapUv:ae&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(He||Oe),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(ne||Se),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&He===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:ne&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:qe&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){const b=f[x.type];let I;if(b){const A=vi[b];I=hg.clone(A.uniforms)}else I=x.uniforms;return I}function M(x,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new u3(i,b,x,s),c.push(I),u.set(b,I)),I}function S(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:_}}function v3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);const M=a(f,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,v,m,g){const y=a(f,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||x3),n.length>1&&n.sort(d||hh),s.length>1&&s.sort(d||hh)}function h(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function y3(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new dh,i.set(n,[o])):s>=r.length?(o=new dh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function b3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ht};break;case"SpotLight":t={position:new N,direction:new N,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function M3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let S3=0;function w3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _3(i){const e=new b3,t=M3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new Ie,o=new Ie;function a(c){let u=0,h=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,y=0,M=0,S=0,w=0,_=0,x=0,b=0,I=0,A=0;c.sort(w3);for(let O=0,U=c.length;O<U;O++){const R=c[O],k=R.color,q=R.intensity,X=R.distance;let j=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Cs?j=R.shadow.map.texture:j=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=k.r*q,h+=k.g*q,f+=k.b*q;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],q);A++}else if(R.isSunLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,K=t.get(R);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=j;const se=Z.getViewportCount();for(let ue=0;ue<se;ue++)n.sunShadowMatrix[v+ue]=Z.getMatrix(ue),n.sunShadowCascade[v+ue]=Z._cascadeData[ue];v+=se,p++}n.sun[d]=D,d++}else if(R.isDirectionalLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,K=t.get(R);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=D,m++}else if(R.isSpotLight){const D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(k).multiplyScalar(q),D.distance=X,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[y]=D;const Z=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,Z.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[y]=Z.matrix,R.castShadow){const K=t.get(R);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=j,x++}y++}else if(R.isRectAreaLight){const D=e.get(R);D.color.copy(k).multiplyScalar(q),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[M]=D,M++}else if(R.isPointLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){const Z=R.shadow,K=t.get(R);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=D,g++}else if(R.isHemisphereLight){const D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(q),D.groundColor.copy(R.groundColor).multiplyScalar(q),n.hemi[S]=D,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==b||L.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,L.sunLength=d,L.directionalLength=m,L.pointLength=g,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=b,L.numLightProbes=A,n.version=S3++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0;const g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){const S=c[y];if(S.isSunLight){const w=n.sun[h];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),h++}else if(S.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(S.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function ph(i){const e=new _3(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T3(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new ph(i),e.set(s,[a])):r>=o.length?(a=new ph(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const E3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A3=`uniform sampler2D shadow_pass;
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
}`,R3=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],P3=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],mh=new Ie,Zr=new N,Gl=new N;function L3(i,e,t){let n=new fs;const s=new ct,r=new ct,o=new rt,a=new Qd,l=new gg,c={},u=t.maxTextureSize,h={[_i]:An,[An]:_i,[dn]:dn},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:E3,fragmentShader:A3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new an;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Lt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let g=this.type;this.render=function(_,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Up&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);const I=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const U=g!==this.type;U&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=_.length;R<k;R++){const q=_[R],X=q.shadow;if(X===void 0){Ke("WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const j=X.getFrameExtents();s.multiply(j),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,X.mapSize.y=r.y));const D=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=D,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===$r){if(q.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new pn(s.x,s.y,{format:Cs,type:jn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),X.map.texture.name=q.name+".shadowMap",X.map.depthTexture=new Ds(s.x,s.y,Zn),X.map.depthTexture.name=q.name+".shadowMapDepth",X.map.depthTexture.format=cs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=sn,X.map.depthTexture.magFilter=sn}else q.isPointLight?(X.map=new Df(s.x),X.map.depthTexture=new jd(s.x,Ti)):(X.map=new pn(s.x,s.y),X.map.depthTexture=new Ds(s.x,s.y,Ti)),X.map.depthTexture.name=q.name+".shadowMap",X.map.depthTexture.format=cs,this.type===_a?(X.map.depthTexture.compareFunction=D?Id:gf,X.map.depthTexture.minFilter=jt,X.map.depthTexture.magFilter=jt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=sn,X.map.depthTexture.magFilter=sn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);const Z=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();q.isPointLight!==!0&&X.updateMatrices(q,b);const K=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let se=0;se<Z;se++){const ue=X.getCamera(se);if(q.isPointLight){const G=X.camera,Y=X.matrix,F=q.distance||G.far;F!==G.far&&(G.far=F,G.updateProjectionMatrix()),Zr.setFromMatrixPosition(q.matrixWorld),G.position.copy(Zr),Gl.copy(G.position),Gl.add(R3[se]),G.up.copy(P3[se]),G.lookAt(Gl),G.updateMatrixWorld(),Y.makeTranslation(-Zr.x,-Zr.y,-Zr.z),mh.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X._frustum.setFromProjectionMatrix(mh,G.coordinateSystem,G.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,se),i.clear();else{se===0&&(i.setRenderTarget(X.map),i.clear());const G=X.getViewport(se);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),O.viewport(o)}n=X.getFrustum(se),S(x,b,ue,q,K,this.type)}X.isPointLightShadow!==!0&&this.type===$r&&y(X,b),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,L)};function y(_,x){const b=e.update(v);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new pn(s.x,s.y,{format:Cs,type:jn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(x,null,b,d,v,null)}function M(_,x,b,I){let A=null;const L=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const O=A.uuid,U=x.uuid;let R=c[O];R===void 0&&(R={},c[O]=R);let k=R[U];k===void 0&&(k=A.clone(),R[U]=k,x.addEventListener("dispose",w)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,I===$r?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const O=i.properties.get(A);O.light=b}return A}function S(_,x,b,I,A,L){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&L===$r)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);const R=e.update(_),k=_.material;if(Array.isArray(k)){const q=R.groups;for(let X=0,j=q.length;X<j;X++){const D=q[X],Z=k[D.materialIndex];if(Z&&Z.visible){const K=M(_,Z,I,L);_.onBeforeShadow(i,_,x,b,R,K,D),i.renderBufferDirect(b,null,R,K,_,D),_.onAfterShadow(i,_,x,b,R,K,D)}}}else if(k.visible){const q=M(_,k,I,L);_.onBeforeShadow(i,_,x,b,R,q,null),i.renderBufferDirect(b,null,R,q,_,null),_.onAfterShadow(i,_,x,b,R,q,null)}}const U=_.children;for(let R=0,k=U.length;R<k;R++)S(U[R],x,b,I,A,L)}function w(_){_.target.removeEventListener("dispose",w);for(const b in c){const I=c[b],A=_.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function C3(i,e){function t(){let z=!1;const fe=new rt;let ae=null;const Me=new rt(0,0,0,0);return{setMask:function(Se){ae!==Se&&!z&&(i.colorMask(Se,Se,Se,Se),ae=Se)},setLocked:function(Se){z=Se},setClear:function(Se,Ee,Ve,dt,_e){_e===!0&&(Se*=dt,Ee*=dt,Ve*=dt),fe.set(Se,Ee,Ve,dt),Me.equals(fe)===!1&&(i.clearColor(Se,Ee,Ve,dt),Me.copy(fe))},reset:function(){z=!1,ae=null,Me.set(-1,0,0,0)}}}function n(){let z=!1,fe=!1,ae=null,Me=null,Se=null;return{setReversed:function(Ee){if(fe!==Ee){const Ve=e.get("EXT_clip_control");Ee?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),fe=Ee;const dt=Se;Se=null,this.setClear(dt)}},getReversed:function(){return fe},setTest:function(Ee){Ee?re(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!z&&(i.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(fe&&(Ee=ym[Ee]),Me!==Ee){switch(Ee){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case go:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Ee}},setLocked:function(Ee){z=Ee},setClear:function(Ee){Se!==Ee&&(Se=Ee,fe&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){z=!1,ae=null,Me=null,Se=null,fe=!1}}}function s(){let z=!1,fe=null,ae=null,Me=null,Se=null,Ee=null,Ve=null,dt=null,_e=null;return{setTest:function(ke){z||(ke?re(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(ke){fe!==ke&&!z&&(i.stencilMask(ke),fe=ke)},setFunc:function(ke,Ye,Le){(ae!==ke||Me!==Ye||Se!==Le)&&(i.stencilFunc(ke,Ye,Le),ae=ke,Me=Ye,Se=Le)},setOp:function(ke,Ye,Le){(Ee!==ke||Ve!==Ye||dt!==Le)&&(i.stencilOp(ke,Ye,Le),Ee=ke,Ve=Ye,dt=Le)},setLocked:function(ke){z=ke},setClear:function(ke){_e!==ke&&(i.clearStencil(ke),_e=ke)},reset:function(){z=!1,fe=null,ae=null,Me=null,Se=null,Ee=null,Ve=null,dt=null,_e=null}}}const r=new t,o=new n,a=new s;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,S=null,w=null,_=null,x=null,b=new ht(0,0,0),I=0,A=!1,L=null,O=null,U=null,R=null,k=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(D)[1]),X=j>=1):D.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),X=j>=2);let Z=null,K={};const se=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),G=new rt().fromArray(se),Y=new rt().fromArray(ue);function F(z,fe,ae,Me){const Se=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(z,Ee),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ae;Ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(fe+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ee}const de={};de[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(go),je(!1),He($f),re(i.CULL_FACE),Ne(Es);function re(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function ye(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Ue(z,fe){return f[z]!==fe?(i.bindFramebuffer(z,fe),f[z]=fe,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=fe),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function ne(z,fe){let ae=p,Me=!1;if(z){ae=d.get(fe),ae===void 0&&(ae=[],d.set(fe,ae));const Se=z.textures;if(ae.length!==Se.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ve=Se.length;Ee<Ve;Ee++)ae[Ee]=i.COLOR_ATTACHMENT0+Ee;ae.length=Se.length,Me=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ae)}function ve(z){return v!==z?(i.useProgram(z),v=z,!0):!1}const Ce={[ar]:i.FUNC_ADD,[kp]:i.FUNC_SUBTRACT,[Bp]:i.FUNC_REVERSE_SUBTRACT};Ce[Hp]=i.MIN,Ce[Gp]=i.MAX;const Ae={[Vp]:i.ZERO,[Wp]:i.ONE,[Xp]:i.SRC_COLOR,[md]:i.SRC_ALPHA,[Kp]:i.SRC_ALPHA_SATURATE,[jp]:i.DST_COLOR,[Zp]:i.DST_ALPHA,[qp]:i.ONE_MINUS_SRC_COLOR,[gd]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[Yp]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[$p]:i.ONE_MINUS_CONSTANT_COLOR,[em]:i.CONSTANT_ALPHA,[tm]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(z,fe,ae,Me,Se,Ee,Ve,dt,_e,ke){if(z===Es){m===!0&&(ye(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),z!==pd){if(z!==g||ke!==A){if((y!==ar||w!==ar)&&(i.blendEquation(i.FUNC_ADD),y=ar,w=ar),ke)switch(z){case ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",z);break}else switch(z){case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",z);break}M=null,S=null,_=null,x=null,b.set(0,0,0),I=0,g=z,A=ke}return}Se=Se||fe,Ee=Ee||ae,Ve=Ve||Me,(fe!==y||Se!==w)&&(i.blendEquationSeparate(Ce[fe],Ce[Se]),y=fe,w=Se),(ae!==M||Me!==S||Ee!==_||Ve!==x)&&(i.blendFuncSeparate(Ae[ae],Ae[Me],Ae[Ee],Ae[Ve]),M=ae,S=Me,_=Ee,x=Ve),(dt.equals(b)===!1||_e!==I)&&(i.blendColor(dt.r,dt.g,dt.b,_e),b.copy(dt),I=_e),g=z,A=!1}function We(z,fe){z.side===dn?ye(i.CULL_FACE):re(i.CULL_FACE);let ae=z.side===An;fe&&(ae=!ae),je(ae),z.blending===ao&&z.transparent===!1?Ne(Es):Ne(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Me=z.stencilWrite;a.setTest(Me),Me&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),qe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(z){L!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),L=z)}function He(z){z!==zp?(re(i.CULL_FACE),z!==O&&(z===$f?i.cullFace(i.BACK):z===Fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),O=z}function st(z){z!==U&&(X&&i.lineWidth(z),U=z)}function qe(z,fe,ae){z?(re(i.POLYGON_OFFSET_FILL),(R!==fe||k!==ae)&&(R=fe,k=ae,o.getReversed()&&(fe=-fe,ae=-ae),i.polygonOffset(fe,ae))):ye(i.POLYGON_OFFSET_FILL)}function nt(z){z?re(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function Pe(z){z===void 0&&(z=i.TEXTURE0+q-1),Z!==z&&(i.activeTexture(z),Z=z)}function Oe(z,fe,ae){ae===void 0&&(Z===null?ae=i.TEXTURE0+q-1:ae=Z);let Me=K[ae];Me===void 0&&(Me={type:void 0,texture:void 0},K[ae]=Me),(Me.type!==z||Me.texture!==fe)&&(Z!==ae&&(i.activeTexture(ae),Z=ae),i.bindTexture(z,fe||de[z]),Me.type=z,Me.texture=fe)}function B(){const z=K[Z];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function Ze(){try{i.texSubImage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function pe(){try{i.texSubImage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function Xe(){try{i.texStorage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function P(){try{i.texStorage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function T(){try{i.texImage2D(...arguments)}catch(z){ut("WebGLState:",z)}}function J(){try{i.texImage3D(...arguments)}catch(z){ut("WebGLState:",z)}}function me(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function le(z,fe){h[z]!==fe&&(i.pixelStorei(z,fe),h[z]=fe)}function we(z){G.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),G.copy(z))}function Re(z){Y.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Y.copy(z))}function ce(z,fe){let ae=c.get(fe);ae===void 0&&(ae=new WeakMap,c.set(fe,ae));let Me=ae.get(z);Me===void 0&&(Me=i.getUniformBlockIndex(fe,z.name),i.uniformBlockBinding(fe,Me,Me),ae.set(z,Me))}function oe(z,fe,ae){const Se=c.get(fe).get(z);l[Se]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,ae),l[Se]=ae)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,K={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,S=null,w=null,_=null,x=null,b=new ht(0,0,0),I=0,A=!1,L=null,O=null,U=null,R=null,k=null,G.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:ye,bindFramebuffer:Ue,drawBuffers:ne,useProgram:ve,setBlending:Ne,setMaterial:We,setFlipSided:je,setCullFace:He,setLineWidth:st,setPolygonOffset:qe,setScissorTest:nt,activeTexture:Pe,bindTexture:Oe,unbindTexture:B,compressedTexImage2D:ot,compressedTexImage3D:Qe,texImage2D:T,texImage3D:J,pixelStorei:le,getParameter:me,updateUBOMapping:ce,uniformBlockBinding:oe,texStorage2D:Xe,texStorage3D:P,texSubImage2D:Ze,texSubImage3D:pe,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ge,scissor:we,viewport:Re,reset:be}}function N3(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,h=new Set;let f;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):So("canvas")}function y(P,T,J){let me=1;const le=Xe(P);if((le.width>J||le.height>J)&&(me=J/Math.max(le.width,le.height)),me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const we=Math.floor(me*le.width),Re=Math.floor(me*le.height);f===void 0&&(f=g(we,Re));const ce=T?g(we,Re):f;return ce.width=we,ce.height=Re,ce.getContext("2d").drawImage(P,0,0,we,Re),Ke("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+we+"x"+Re+")."),ce}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function M(P){return P.generateMipmaps}function S(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,T,J,me,le,we=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Re;me&&(Re=e.get("EXT_texture_norm16"),Re||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=T;if(T===i.RED&&(J===i.FLOAT&&(ce=i.R32F),J===i.HALF_FLOAT&&(ce=i.R16F),J===i.UNSIGNED_BYTE&&(ce=i.R8),J===i.UNSIGNED_SHORT&&Re&&(ce=Re.R16_EXT),J===i.SHORT&&Re&&(ce=Re.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ce=i.R8UI),J===i.UNSIGNED_SHORT&&(ce=i.R16UI),J===i.UNSIGNED_INT&&(ce=i.R32UI),J===i.BYTE&&(ce=i.R8I),J===i.SHORT&&(ce=i.R16I),J===i.INT&&(ce=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ce=i.RG32F),J===i.HALF_FLOAT&&(ce=i.RG16F),J===i.UNSIGNED_BYTE&&(ce=i.RG8),J===i.UNSIGNED_SHORT&&Re&&(ce=Re.RG16_EXT),J===i.SHORT&&Re&&(ce=Re.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ce=i.RG8UI),J===i.UNSIGNED_SHORT&&(ce=i.RG16UI),J===i.UNSIGNED_INT&&(ce=i.RG32UI),J===i.BYTE&&(ce=i.RG8I),J===i.SHORT&&(ce=i.RG16I),J===i.INT&&(ce=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),J===i.UNSIGNED_INT&&(ce=i.RGB32UI),J===i.BYTE&&(ce=i.RGB8I),J===i.SHORT&&(ce=i.RGB16I),J===i.INT&&(ce=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),J===i.UNSIGNED_INT&&(ce=i.RGBA32UI),J===i.BYTE&&(ce=i.RGBA8I),J===i.SHORT&&(ce=i.RGBA16I),J===i.INT&&(ce=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Re&&(ce=Re.RGB16_EXT),J===i.SHORT&&Re&&(ce=Re.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),T===i.RGBA){const oe=we?Ba:St.getTransfer(le);J===i.FLOAT&&(ce=i.RGBA32F),J===i.HALF_FLOAT&&(ce=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ce=oe===Dt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Re&&(ce=Re.RGBA16_EXT),J===i.SHORT&&Re&&(ce=Re.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(P,T){let J;return P?T===null||T===Ti||T===wr?J=i.DEPTH24_STENCIL8:T===Zn?J=i.DEPTH32F_STENCIL8:T===xo&&(J=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ti||T===wr?J=i.DEPTH_COMPONENT24:T===Zn?J=i.DEPTH_COMPONENT32F:T===xo&&(J=i.DEPTH_COMPONENT16),J}function b(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==jt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){const T=new WeakRef(P);n.get(P).__ref=T,p.add(T),v.register(P,T,T)}function A(P){const T=n.get(P).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function L(P){U(P.target)}function O(P){R(P.target)}function U(P){P.removeEventListener("dispose",L),A(P),q(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function R(P){P.removeEventListener("dispose",O),A(P),j(P)}function k(){for(const P of p){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):U(T))}p.clear(),h.clear()}function q(P){const T=n.get(P);if(T.__webglInit===void 0)return;const J=P.source,me=d.get(J);if(me){const le=me[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&X(P),Object.keys(me).length===0&&d.delete(J)}n.remove(P)}function X(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const J=P.source,me=d.get(J);delete me[T.__cacheKey],o.memory.textures--}function j(P){const T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=P.depthTexture;if(J&&J.renderTarget===P&&U(J),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let we=0;we<T.__webglFramebuffer[le].length;we++)i.deleteFramebuffer(T.__webglFramebuffer[le][we]);else i.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)i.deleteFramebuffer(T.__webglFramebuffer[le]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const me=P.textures;for(let le=0,we=me.length;le<we;le++){const Re=n.get(me[le]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(me[le])}n.remove(P)}let D=0;function Z(){D=0}function K(){return D}function se(P){D=P}function ue(){const P=D;return P>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function G(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Y(P,T){const J=n.get(P);if(P.isVideoTexture&&mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){const me=P.image;if(me===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{We(J,P,T);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function F(P,T){const J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){We(J,P,T);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function de(P,T){const J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){We(J,P,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function re(P,T){const J=n.get(P);if(P.version>0&&J.__version!==P.version){je(J,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}const ye={[Ls]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},Ue={[sn]:i.NEAREST,[Ed]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},ne={[fm]:i.NEVER,[Od]:i.ALWAYS,[um]:i.LESS,[gf]:i.LEQUAL,[hm]:i.EQUAL,[Id]:i.GEQUAL,[dm]:i.GREATER,[pm]:i.NOTEQUAL};function ve(P,T){if(T.type===Zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===jt||T.magFilter===Ta||T.magFilter===eo||T.magFilter===qn||T.minFilter===jt||T.minFilter===Ta||T.minFilter===eo||T.minFilter===qn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ye[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ye[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ye[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ue[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ue[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==eo&&T.minFilter!==qn||T.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(P,T){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),I(T));const me=T.source;let le=d.get(me);le===void 0&&(le={},d.set(me,le));const we=G(T);if(we!==P.__cacheKey){le[we]===void 0&&(le[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),le[we].usedTimes++;const Re=le[P.__cacheKey];Re!==void 0&&(le[P.__cacheKey].usedTimes--,Re.usedTimes===0&&X(T)),P.__cacheKey=we,P.__webglTexture=le[we].texture}return J}function Ae(P,T,J){return Math.floor(Math.floor(P/J)/T)}function Ne(P,T,J,me){const we=P.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,me,T.data);else{we.sort((z,fe)=>z.start-fe.start);let Re=0;for(let z=1;z<we.length;z++){const fe=we[Re],ae=we[z],Me=fe.start+fe.count,Se=Ae(ae.start,T.width,4),Ee=Ae(fe.start,T.width,4);ae.start<=Me+1&&Se===Ee&&Ae(ae.start+ae.count-1,T.width,4)===Se?fe.count=Math.max(fe.count,ae.start+ae.count-fe.start):(++Re,we[Re]=ae)}we.length=Re+1;const ce=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let z=0,fe=we.length;z<fe;z++){const ae=we[z],Me=Math.floor(ae.start/4),Se=Math.ceil(ae.count/4),Ee=Me%T.width,Ve=Math.floor(Me/T.width),dt=Se,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ve,dt,_e,J,me,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function We(P,T,J){let me=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=i.TEXTURE_3D);const le=Ce(P,T),we=T.source;t.bindTexture(me,P.__webglTexture,i.TEXTURE0+J);const Re=n.get(we);if(we.version!==Re.__version||le===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const _e=St.getPrimaries(St.workingColorSpace),ke=T.colorSpace===is?null:St.getPrimaries(T.colorSpace),Ye=T.colorSpace===is||_e===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=y(T.image,!1,s.maxTextureSize);oe=Ge(T,oe);const be=r.convert(T.format,T.colorSpace),z=r.convert(T.type);let fe=_(T.internalFormat,be,z,T.normalized,T.colorSpace,T.isVideoTexture);ve(me,T);let ae;const Me=T.mipmaps,Se=T.isVideoTexture!==!0,Ee=Re.__version===void 0||le===!0,Ve=we.dataReady,dt=b(T,oe);if(T.isDepthTexture)fe=x(T.format===rs,T.type),Ee&&(Se?t.texStorage2D(i.TEXTURE_2D,1,fe,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,fe,oe.width,oe.height,0,be,z,null));else if(T.isDataTexture)if(Me.length>0){Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,dt,fe,Me[0].width,Me[0].height);for(let _e=0,ke=Me.length;_e<ke;_e++)ae=Me[_e],Se?Ve&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,be,z,ae.data):t.texImage2D(i.TEXTURE_2D,_e,fe,ae.width,ae.height,0,be,z,ae.data);T.generateMipmaps=!1}else Se?(Ee&&t.texStorage2D(i.TEXTURE_2D,dt,fe,oe.width,oe.height),Ve&&Ne(T,oe,be,z)):t.texImage2D(i.TEXTURE_2D,0,fe,oe.width,oe.height,0,be,z,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,fe,Me[0].width,Me[0].height,oe.depth);for(let _e=0,ke=Me.length;_e<ke;_e++)if(ae=Me[_e],T.format!==si)if(be!==null)if(Se){if(Ve)if(T.layerUpdates.size>0){const Ye=Yu(ae.width,ae.height,T.format,T.type);for(const Le of T.layerUpdates){const gt=ae.data.subarray(Le*Ye/ae.data.BYTES_PER_ELEMENT,(Le+1)*Ye/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Le,ae.width,ae.height,1,be,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ae.width,ae.height,oe.depth,be,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,fe,ae.width,ae.height,oe.depth,0,ae.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ae.width,ae.height,oe.depth,be,z,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,fe,ae.width,ae.height,oe.depth,0,be,z,ae.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&Ee&&t.texStorage2D(i.TEXTURE_2D,dt,fe,Me[0].width,Me[0].height);for(let _e=0,ke=Me.length;_e<ke;_e++)ae=Me[_e],T.format!==si?be!==null?Se?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,be,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,fe,ae.width,ae.height,0,ae.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ve&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,be,z,ae.data):t.texImage2D(i.TEXTURE_2D,_e,fe,ae.width,ae.height,0,be,z,ae.data)}else if(T.isDataArrayTexture)if(Se){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,fe,oe.width,oe.height,oe.depth),Ve)if(T.layerUpdates.size>0){const _e=Yu(oe.width,oe.height,T.format,T.type);for(const ke of T.layerUpdates){const Ye=oe.data.subarray(ke*_e/oe.data.BYTES_PER_ELEMENT,(ke+1)*_e/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,oe.width,oe.height,1,be,z,Ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,z,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,oe.width,oe.height,oe.depth,0,be,z,oe.data);else if(T.isData3DTexture)Se?(Ee&&t.texStorage3D(i.TEXTURE_3D,dt,fe,oe.width,oe.height,oe.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,z,oe.data)):t.texImage3D(i.TEXTURE_3D,0,fe,oe.width,oe.height,oe.depth,0,be,z,oe.data);else if(T.isFramebufferTexture){if(Ee)if(Se)t.texStorage2D(i.TEXTURE_2D,dt,fe,oe.width,oe.height);else{let _e=oe.width,ke=oe.height;for(let Ye=0;Ye<dt;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,fe,_e,ke,0,be,z,null),_e>>=1,ke>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),oe.parentNode!==_e){_e.appendChild(oe),h.add(T),_e.onpaint=ke=>{const Ye=ke.changedElements;for(const Le of h)Ye.includes(Le.image)&&(Le.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{const Ye=i.RGBA,Le=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,Le,gt,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Se&&Ee){const _e=Xe(Me[0]);t.texStorage2D(i.TEXTURE_2D,dt,fe,_e.width,_e.height)}for(let _e=0,ke=Me.length;_e<ke;_e++)ae=Me[_e],Se?Ve&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,be,z,ae):t.texImage2D(i.TEXTURE_2D,_e,fe,be,z,ae);T.generateMipmaps=!1}else if(Se){if(Ee){const _e=Xe(oe);t.texStorage2D(i.TEXTURE_2D,dt,fe,_e.width,_e.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,z,oe)}else t.texImage2D(i.TEXTURE_2D,0,fe,be,z,oe);M(T)&&T.mipmapsAutoUpdate===!0&&S(me),Re.__version=we.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function je(P,T,J){if(T.image.length!==6)return;const me=Ce(P,T),le=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);const we=n.get(le);if(le.version!==we.__version||me===!0){t.activeTexture(i.TEXTURE0+J);const Re=St.getPrimaries(St.workingColorSpace),ce=T.colorSpace===is?null:St.getPrimaries(T.colorSpace),oe=T.colorSpace===is||Re===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const be=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let Le=0;Le<6;Le++)!be&&!z?fe[Le]=y(T.image[Le],!0,s.maxCubemapSize):fe[Le]=z?T.image[Le].image:T.image[Le],fe[Le]=Ge(T,fe[Le]);const ae=fe[0],Me=r.convert(T.format,T.colorSpace),Se=r.convert(T.type);let Ee=_(T.internalFormat,Me,Se,T.normalized,T.colorSpace);const Ve=T.isVideoTexture!==!0,dt=we.__version===void 0||me===!0,_e=le.dataReady;let ke=b(T,ae);ve(i.TEXTURE_CUBE_MAP,T);let Ye;if(T.isDepthTexture){if(Ee=x(T.format===rs,T.type),dt)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,ae.width,ae.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,ae.width,ae.height,0,Me,Se,null)}else if(be){Ve&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Ee,ae.width,ae.height);for(let Le=0;Le<6;Le++){Ye=fe[Le].mipmaps;for(let gt=0;gt<Ye.length;gt++){const Jt=Ye[gt];T.format!==si?Me!==null?Ve?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,gt,0,0,Jt.width,Jt.height,Me,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,gt,Ee,Jt.width,Jt.height,0,Jt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,gt,0,0,Jt.width,Jt.height,Me,Se,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,gt,Ee,Jt.width,Jt.height,0,Me,Se,Jt.data)}}}else{if(Ye=T.mipmaps,Ve&&dt){Ye.length>0&&ke++;const Le=Xe(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Ee,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(z){Ve?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,fe[Le].width,fe[Le].height,Me,Se,fe[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,fe[Le].width,fe[Le].height,0,Me,Se,fe[Le].data);for(let gt=0;gt<Ye.length;gt++){const Ln=Ye[gt].image[Le].image;Ve?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,gt+1,0,0,Ln.width,Ln.height,Me,Se,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,gt+1,Ee,Ln.width,Ln.height,0,Me,Se,Ln.data)}}else{Ve?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Me,Se,fe[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,Me,Se,fe[Le]);for(let gt=0;gt<Ye.length;gt++){const Jt=Ye[gt];Ve?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,gt+1,0,0,Me,Se,Jt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,gt+1,Ee,Me,Se,Jt.image[Le])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),we.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function He(P,T,J,me,le,we){const Re=r.convert(J.format,J.colorSpace),ce=r.convert(J.type),oe=_(J.internalFormat,Re,ce,J.normalized,J.colorSpace),be=n.get(T),z=n.get(J);if(z.__renderTarget=T,!be.__hasExternalTextures){const fe=Math.max(1,T.width>>we),ae=Math.max(1,T.height>>we);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,we,oe,fe,ae,T.depth,0,Re,ce,null):t.texImage2D(le,we,oe,fe,ae,0,Re,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,le,z.__webglTexture,0,Ze(T)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,le,z.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const me=T.depthTexture,le=me&&me.isDepthTexture?me.type:null,we=x(T.stencilBuffer,le),Re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(T),we,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(T),we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{const me=T.textures;for(let le=0;le<me.length;le++){const we=me[le],Re=r.convert(we.format,we.colorSpace),ce=r.convert(we.type),oe=_(we.internalFormat,Re,ce,we.normalized,we.colorSpace);pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(T),oe,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(T),oe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,oe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(P,T,J){const me=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(T.depthTexture);le.__renderTarget=T;const we=me?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),me?re(T.depthTexture,0):Y(T.depthTexture,0);const Re=le.__webglTexture,ce=Ze(T),oe=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,be=T.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,Re,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,Re,0);else if(T.depthTexture.format===rs)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,Re,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(P){const T=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const me=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),me){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,me.removeEventListener("dispose",le)};me.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=me}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let me=0;me<6;me++)qe(T.__webglFramebuffer[me],P,me);else P.texture.mipmaps.length>0?qe(T.__webglFramebuffer[0],P,0):qe(T.__webglFramebuffer,P,0);else if(J){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]===void 0)T.__webglDepthbuffer[me]=i.createRenderbuffer(),st(T.__webglDepthbuffer[me],P,!1);else{const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,we)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),st(T.__webglDepthbuffer,P,!1);else{const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(P,T,J){const me=n.get(P);T!==void 0&&He(me.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&nt(P)}function Oe(P){const T=P.texture,J=n.get(P),me=n.get(T);P.addEventListener("dispose",O),I(P);const le=P.textures,we=P.isWebGLCubeRenderTarget===!0,Re=le.length>1;if(Re||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=T.version,o.memory.textures++),we){J.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0){J.__webglFramebuffer[ce]=[];for(let oe=0;oe<T.mipmaps.length;oe++)J.__webglFramebuffer[ce][oe]=i.createFramebuffer()}else J.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ce=0;ce<T.mipmaps.length;ce++)J.__webglFramebuffer[ce]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ce=0,oe=le.length;ce<oe;ce++){const be=n.get(le[ce]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pe(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ce=0;ce<le.length;ce++){const oe=le[ce];J.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ce]);const be=r.convert(oe.format,oe.colorSpace),z=r.convert(oe.type),fe=_(oe.internalFormat,be,z,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ae=Ze(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,fe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,J.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),st(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),ve(i.TEXTURE_CUBE_MAP,T);for(let ce=0;ce<6;ce++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)He(J.__webglFramebuffer[ce][oe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,oe);else He(J.__webglFramebuffer[ce],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);M(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let ce=0,oe=le.length;ce<oe;ce++){const be=le[ce],z=n.get(be);let fe=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,z.__webglTexture),ve(fe,be),He(J.__webglFramebuffer,P,be,i.COLOR_ATTACHMENT0+ce,fe,0),M(be)&&S(fe)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,me.__webglTexture),ve(ce,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)He(J.__webglFramebuffer[oe],P,T,i.COLOR_ATTACHMENT0,ce,oe);else He(J.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ce,0);M(T)?S(ce):T.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&nt(P)}function B(P){const T=P.textures;for(let J=0,me=T.length;J<me;J++){const le=T[J];if(M(le)&&le.mipmapsAutoUpdate===!0){const we=w(P),Re=n.get(le).__webglTexture;t.bindTexture(we,Re),S(we),t.unbindTexture()}}}const ot=[];function Qe(P){if(P.samples>0){if(pe(P)===!1){const T=P.textures,J=P.width,me=P.height;let le=i.COLOR_BUFFER_BIT;const we=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),ce=T.length>1;if(ce)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<T.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const z=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,J,me,0,0,J,me,le,i.NEAREST),l===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ot.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const z=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ze(P){return Math.min(s.maxSamples,P.samples)}function pe(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Ge(P,T){const J=P.colorSpace,me=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Gn&&J!==is&&(St.getTransfer(J)===Dt?(me!==si||le!==_n)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",J)),T}function Xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=Z,this.getTextureUnits=K,this.setTextureUnits=se,this.setTexture2D=Y,this.setTexture2DArray=F,this.setTexture3D=de,this.setTextureCube=re,this.rebindTextures=Pe,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=He,this.useMultisampledRTT=pe,this.dispose=k}function D3(i,e){function t(n,s=is){let r;const o=St.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===ff)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ad)return i.BYTE;if(n===Rd)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===cf)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Cd)return i.ALPHA;if(n===Nd)return i.RGB;if(n===si)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===hf)return i.RED;if(n===df)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===pf)return i.RG_INTEGER;if(n===mf)return i.RGBA_INTEGER;if(n===Ea||n===Aa||n===Ra||n===Pa)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===xc||n===yc||n===bc||n===Mc||n===Ua||n===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===xc)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bc)return r.COMPRESSED_R11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===_c||n===Tc||n===Ec||n===Ac||n===Rc||n===Pc||n===Lc||n===Cc||n===Nc||n===Dc||n===Ic||n===Oc||n===zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Uc||n===kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Hc||n===ka||n===Gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const I3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O3=`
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

}`;class z3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Jd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ft({vertexShader:I3,fragmentShader:O3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F3 extends Fs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",m=new z3,g={},y=t.getContextAttributes();let M=null,S=null;const w=[],_=[],x=new ct;let b=null,I=null;const A=new Qt;A.viewport=new rt;const L=new Qt;L.viewport=new rt;const O=[A,L],U=new Bg;let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Y=w[G];return Y===void 0&&(Y=new Ml,w[G]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(G){let Y=w[G];return Y===void 0&&(Y=new Ml,w[G]=Y),Y.getGripSpace()},this.getHand=function(G){let Y=w[G];return Y===void 0&&(Y=new Ml,w[G]=Y),Y.getHandSpace()};function q(G){const Y=_.indexOf(G.inputSource);if(Y===-1)return;const F=w[Y];F!==void 0&&(F.update(G.inputSource,G.frame,c||o),F.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let G=0;G<w.length;G++){const Y=_[G];Y!==null&&(_[G]=null,w[G].disconnect(Y))}R=null,k=null,m.reset();for(const G in g)delete g[G];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),I!==null){const G=I.camera;G.fov=I.fov,G.zoom=I.zoom,G.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,de=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=y.stencil?rs:cs,de=y.stencil?wr:Ti);const ye={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ye),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new pn(f.textureWidth,f.textureHeight,{format:si,type:_n,depthTexture:new Ds(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const F={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,F),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new pn(d.framebufferWidth,d.framebufferHeight,{format:si,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(G){for(let Y=0;Y<G.removed.length;Y++){const F=G.removed[Y],de=_.indexOf(F);de>=0&&(_[de]=null,w[de].disconnect(F))}for(let Y=0;Y<G.added.length;Y++){const F=G.added[Y];let de=_.indexOf(F);if(de===-1){for(let ye=0;ye<w.length;ye++)if(ye>=_.length){_.push(F),de=ye;break}else if(_[ye]===null){_[ye]=F,de=ye;break}if(de===-1)break}const re=w[de];re&&re.connect(F)}}function D(G,Y){Y===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Y.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Y=G.near,F=G.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(F=m.depthFar)),U.near=L.near=A.near=Y,U.far=L.far=A.far=F,(R!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,k=U.far),U.layers.mask=G.layers.mask|6,A.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;const de=G.parent,re=U.cameras;D(U,de);for(let ye=0;ye<re.length;ye++)D(re[ye],de);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&G.isPerspectiveCamera&&(I={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,U,de)};function Z(G,Y,F){F===null?G.matrix.copy(Y.matrixWorld):(G.matrix.copy(F.matrixWorld),G.matrix.invert(),G.matrix.multiply(Y.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Y.projectionMatrix),G.projectionMatrixInverse.copy(Y.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Tr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(G){return g[G]};let K=null;function se(G,Y){if(u=Y.getViewerPose(c||o),p=Y,u!==null){const F=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let de=!1;F.length!==U.cameras.length&&(U.cameras.length=0,de=!0);for(let ne=0;ne<F.length;ne++){const ve=F[ne];let Ce=null;if(d!==null)Ce=d.getViewport(ve);else{const Ne=h.getViewSubImage(f,ve);Ce=Ne.viewport,ne===0&&(e.setRenderTargetTextures(S,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(S))}let Ae=O[ne];Ae===void 0&&(Ae=new Qt,Ae.layers.enable(ne),Ae.viewport=new rt,O[ne]=Ae),Ae.matrix.fromArray(ve.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ve.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ne===0&&(U.matrix.copy(Ae.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),de===!0&&U.cameras.push(Ae)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const ne=h.getDepthInformation(F[0]);ne&&ne.isValid&&ne.texture&&m.init(ne,s.renderState)}if(re&&re.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let ne=0;ne<F.length;ne++){const ve=F[ne].camera;if(ve){let Ce=g[ve];Ce||(Ce=new Jd,g[ve]=Ce);const Ae=h.getCameraImage(ve);Ce.sourceTexture=Ae}}}}for(let F=0;F<w.length;F++){const de=_[F],re=w[F];de!==null&&re!==void 0&&re.update(de,Y,c||o)}K&&K(G,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),p=null}const ue=new s0;ue.setAnimationLoop(se),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}}const U3=new Ie,p0=new pt;p0.set(-1,0,0,0,1,0,0,0,1);function k3(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Kd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(U3.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(p0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B3(i,e,t,n){let s={},r={};function o(y,M){const S=M.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,M){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));const w=M.program;n.updateUBOMapping(y,w);const _=e.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){const M=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){const M=s[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let _=0,x=S.length;_<x;_++){const b=S[_];if(Array.isArray(b))for(let I=0,A=b.length;I<A;I++)u(b[I],_,I,w);else u(b,_,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,S,w){if(f(y,M,S,w)===!0){const _=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){const A=x[I],L=v(A,!0);h(A,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function h(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function f(y,M,S,w){const _=y.value,x=M+"_"+S;if(Array.isArray(_)){w[x]===void 0&&(w[x]=[]);const b=w[x];let I=!1;for(let A=0;A<_.length;A++)d(_[A],b,A)===!0&&(I=!0);return I}return d(_,w,x)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{const w=M[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){const M=y.uniforms;let S=0;const w=16;for(let x=0,b=M.length;x<b;x++){const I=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,L=I.length;A<L;A++){const O=I[A],U=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(M[x])||Array.isArray(O.value);let k=S;for(let X=0,j=U.length;X<j;X++){const D=U[X],Z=v(D,R),K=S%w,se=K%Z.boundary,ue=K+se;S+=se,ue!==0&&w-ue<Z.storage&&(S+=w-ue),X===0&&(k=S),S+=Z.storage}const q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((S-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}const _=S%w;return _>0&&(S+=w-_),y.__size=S,y.__cache={},this}function v(y,M){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){const M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}const H3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hi=null;function G3(){return hi===null&&(hi=new Sf(H3,16,16,Cs,jn),hi.name="DFG_LUT",hi.minFilter=jt,hi.magFilter=jt,hi.wrapS=bi,hi.wrapT=bi,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}class V3{constructor(e={}){const{canvas:t=vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=d,m=new Set([mf,pf,df]),g=new Set([_n,Ti,xo,wr,ff,uf]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,_=null;const x=[],b=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,O=null,U=null,R=null,k=null;this._outputColorSpace=hn;let q=0,X=0,j=null,D=-1,Z=null;const K=new rt,se=new rt;let ue=null;const G=new ht(0);let Y=0,F=t.width,de=t.height,re=1,ye=null,Ue=null;const ne=new rt(0,0,F,de),ve=new rt(0,0,F,de);let Ce=!1;const Ae=new fs,Ne=new _f;let We=!1,je=!1;const He=new Ie,st=new N,qe=new rt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function Oe(){return j===null?re:1}let B=n;function ot(E,V){return t.getContext(E,V)}let Qe,Ze,pe,mt,Ge,Xe,P,T,J,me,le,we,Re,ce,oe,be,z,fe,ae,Me,Se,Ee,Ve;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lf}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Le,!1),B===null){const V="webgl2";if(B=ot(V,E),B===null)throw ot(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(E){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ut("WebGLRenderer: "+E.message),E}function dt(){Qe=new qx(B),Qe.init(),Se=new D3(B,Qe),Ze=new Ox(B,Qe,e,Se),pe=new C3(B,Qe),Ze.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),U=B.createFramebuffer(),R=B.createFramebuffer(),k=B.createFramebuffer(),mt=new jx(B),Ge=new v3,Xe=new N3(B,Qe,pe,Ge,Ze,Se,mt),P=new Xx(A),T=new Kg(B),Ee=new Dx(B,T),J=new Zx(B,T,mt,Ee),me=new Kx(B,J,T,Ee,mt),fe=new Jx(B,Ze,Xe),oe=new zx(Ge),le=new g3(A,P,Qe,Ze,Ee,oe),we=new k3(A,Ge),Re=new y3,ce=new T3(Qe),z=new Nx(A,P,pe,me,p,l),be=new L3(A,me,Ze),Ve=new B3(B,mt,Ze,pe),ae=new Ix(B,Qe,mt),Me=new Yx(B,Qe,mt),mt.programs=le.programs,A.capabilities=Ze,A.extensions=Qe,A.properties=Ge,A.renderLists=Re,A.shadowMap=be,A.state=pe,A.info=mt}v!==_n&&(I=new $x(v,t.width,t.height,a,s,r));const _e=new F3(A,B);this.xr=_e,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=Qe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Qe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(E){E!==void 0&&(re=E,this.setSize(F,de,!1))},this.getSize=function(E){return E.set(F,de)},this.setSize=function(E,V,ie=!0){if(_e.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,de=V,t.width=Math.floor(E*re),t.height=Math.floor(V*re),ie===!0&&(t.style.width=E+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(F*re,de*re).floor()},this.setDrawingBufferSize=function(E,V,ie){F=E,de=V,re=ie,t.width=Math.floor(E*ie),t.height=Math.floor(V*ie),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(v===_n){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(ne)},this.setViewport=function(E,V,ie,Q){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,V,ie,Q),pe.viewport(K.copy(ne).multiplyScalar(Oe()).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,V,ie,Q){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,V,ie,Q),pe.scissor(se.copy(ve).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){pe.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){ye=E},this.setTransparentSort=function(E){Ue=E},this.getClearColor=function(E){return E.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,ie=!0){let Q=0;if(E){let ee=!1;if(j!==null){const C=j.texture.format;ee=m.has(C)}if(ee){const C=j.texture.type,W=g.has(C),te=z.getClearColor(),$=z.getClearAlpha(),he=te.r,Te=te.g,De=te.b;W?(y[0]=he,y[1]=Te,y[2]=De,y[3]=$,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=he,M[1]=Te,M[2]=De,M[3]=$,B.clearBufferiv(B.COLOR,0,M))}else Q|=B.COLOR_BUFFER_BIT}V&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),z.dispose(),Re.dispose(),ce.dispose(),Xe.dispose(),Ge.dispose(),P.dispose(),me.dispose(),J.dispose(),Ee.dispose(),Ve.dispose(),le.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",zr),_e.removeEventListener("sessionend",zo),Ai.stop()};function ke(E){E.preventDefault(),Ha("WebGLRenderer: Context Lost."),L=!0}function Ye(){Ha("WebGLRenderer: Context Restored."),L=!1;const E=mt.autoReset,V=be.enabled,ie=be.autoUpdate,Q=be.needsUpdate,ee=be.type;dt(),mt.autoReset=E,be.enabled=V,be.autoUpdate=ie,be.needsUpdate=Q,be.type=ee}function Le(E){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function gt(E){const V=E.target;V.removeEventListener("dispose",gt),Jt(V)}function Jt(E){Ln(E),Ge.remove(E)}function Ln(E){const V=Ge.get(E).programs;V!==void 0&&(V.forEach(function(ie){le.releaseProgram(ie)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,ie,Q,ee,C){V===null&&(V=nt);const W=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,te=ko(E,V,ie,Q,ee);pe.setMaterial(Q,W);let $=ie.index,he=1;if(Q.wireframe===!0){if($=J.getWireframeAttribute(ie),$===void 0)return;he=2}const Te=ie.drawRange,De=ie.attributes.position;let ge=Te.start*he,Be=(Te.start+Te.count)*he;C!==null&&(ge=Math.max(ge,C.start*he),Be=Math.min(Be,(C.start+C.count)*he)),$!==null?(ge=Math.max(ge,0),Be=Math.min(Be,$.count)):De!=null&&(ge=Math.max(ge,0),Be=Math.min(Be,De.count));const $e=Be-ge;if($e<0||$e===1/0)return;Ee.setup(ee,Q,te,ie,$);let ft,Je=ae;if($!==null&&(ft=T.get($),Je=Me,Je.setIndex(ft)),ee.isMesh)Q.wireframe===!0?(pe.setLineWidth(Q.wireframeLinewidth*Oe()),Je.setMode(B.LINES)):Je.setMode(B.TRIANGLES);else if(ee.isLine){let at=Q.linewidth;at===void 0&&(at=1),pe.setLineWidth(at*Oe()),ee.isLineSegments?Je.setMode(B.LINES):ee.isLineLoop?Je.setMode(B.LINE_LOOP):Je.setMode(B.LINE_STRIP)}else ee.isPoints?Je.setMode(B.POINTS):ee.isSprite&&Je.setMode(B.TRIANGLES);if(ee.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Je.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const at=ee._multiDrawStarts,Fe=ee._multiDrawCounts,Vt=ee._multiDrawCount,Mt=$?T.get($).bytesPerElement:1,ci=Ge.get(Q).currentProgram.getUniforms();for(let $t=0;$t<Vt;$t++)ci.setValue(B,"_gl_DrawID",$t),Je.render(at[$t]/Mt,Fe[$t])}else if(ee.isInstancedMesh)Je.renderInstances(ge,$e,ee.count);else if(ie.isInstancedBufferGeometry){const at=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Fe=Math.min(ie.instanceCount,at);Je.renderInstances(ge,$e,Fe)}else Je.render(ge,$e)};function Or(E,V,ie,Q){O!==null&&E.isNodeMaterial&&O.setObject(Q,E),We===!0&&oe.setState(E,ie,!1),E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,Kn(E,V,Q),E.side=_i,E.needsUpdate=!0,Kn(E,V,Q),E.side=dn):Kn(E,V,Q)}this.compile=function(E,V,ie=null){ie===null&&(ie=E),O!==null&&O.renderStart(E,V,ie),_=ce.get(ie),_.init(V),b.push(_),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(_.pushLight(ee),ee.castShadow&&_.pushShadow(ee))}),E!==ie&&E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(_.pushLight(ee),ee.castShadow&&_.pushShadow(ee))}),_.setupLights(),O!==null&&O.updateLights(_.state.lightsArray),je=this.localClippingEnabled,We=oe.init(this.clippingPlanes,je),We===!0&&oe.setGlobalState(this.clippingPlanes,V),O!==null&&be.render(_.state.shadowsArray,ie,V);const Q=new Set;return E.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const C=ee.material;if(C)if(Array.isArray(C))for(let W=0;W<C.length;W++){const te=C[W];Or(te,ie,V,ee),Q.add(te)}else Or(C,ie,V,ee),Q.add(C)}),_=b.pop(),O!==null&&O.renderEnd(),Q},this.compileAsync=function(E,V,ie=null){const Q=this.compile(E,V,ie);return new Promise(ee=>{function C(){if(Q.forEach(function(W){const $=Ge.get(W).currentProgram;($===void 0||$.isReady())&&Q.delete(W)}),Q.size===0){ee(E);return}setTimeout(C,10)}Qe.get("KHR_parallel_shader_compile")!==null?C():setTimeout(C,10)})};let Bs=null;function cl(E){Bs&&Bs(E)}function zr(){Ai.stop()}function zo(){Ai.start()}const Ai=new s0;Ai.setAnimationLoop(cl),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(E){Bs=E,_e.setAnimationLoop(E),E===null?Ai.stop():Ai.start()},_e.addEventListener("sessionstart",zr),_e.addEventListener("sessionend",zo),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(E,V);const ie=_e.enabled===!0&&_e.isPresenting===!0,Q=I!==null&&(j===null||ie)&&I.begin(A,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,V,j),_=ce.get(E,b.length),_.init(V),_.state.textureUnits=Xe.getTextureUnits(),b.push(_),He.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ne.setFromArrayCamera(V):Ae.setFromProjectionMatrix(He,ri,V.reversedDepth),je=this.localClippingEnabled,We=oe.init(this.clippingPlanes,je),w=Re.get(E,x.length),w.init(),x.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){const W=A.xr.getDepthSensingMesh();W!==null&&qi(W,V,-1/0,A.sortObjects)}qi(E,V,0,A.sortObjects),w.finish(),O!==null&&O.updateLights(_.state.lightsArray),A.sortObjects===!0&&w.sort(ye,Ue),Pe=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Pe&&z.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),We===!0&&oe.beginShadows();const ee=_.state.shadowsArray;if(be.render(ee,E,V),We===!0&&oe.endShadows(),(Q&&I.hasRenderPass())===!1){const W=w.opaque,te=w.transmissive;if(_.setupLights(),V.isArrayCamera){const $=V.cameras;if(te.length>0)for(let he=0,Te=$.length;he<Te;he++){const De=$[he];Hs(W,te,E,De)}Pe&&z.render(E);for(let he=0,Te=$.length;he<Te;he++){const De=$[he];Fr(w,E,De,De.viewport)}}else te.length>0&&Hs(W,te,E,V),Pe&&z.render(E),Fr(w,E,V)}j!==null&&X===0&&(Xe.updateMultisampleRenderTarget(j),Xe.updateRenderTargetMipmap(j)),Q&&I.end(A),E.isScene===!0&&E.onAfterRender(A,E,V),Ee.resetDefaultState(),D=-1,Z=null,b.pop(),b.length>0?(_=b[b.length-1],Xe.setTextureUnits(_.state.textureUnits),We===!0&&oe.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function qi(E,V,ie,Q){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)ie=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){const W=V.isArrayCamera?Ne:Ae;if(!E.frustumCulled||E.intersectsFrustum(W)){Q&&qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(He);const te=me.update(E),$=E.material;$.visible&&w.push(E,te,$,ie,qe.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){const W=V.isArrayCamera?Ne:Ae;if(!E.frustumCulled||E.intersectsFrustum(W)){const te=me.update(E),$=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qe.copy(E.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),qe.copy(te.boundingSphere.center)),qe.applyMatrix4(E.matrixWorld).applyMatrix4(He)),Array.isArray($)){const he=te.groups;for(let Te=0,De=he.length;Te<De;Te++){const ge=he[Te],Be=$[ge.materialIndex];Be&&Be.visible&&w.push(E,te,Be,ie,qe.z,ge,V)}}else $.visible&&w.push(E,te,$,ie,qe.z,null,V)}}}const C=E.children;for(let W=0,te=C.length;W<te;W++)qi(C[W],V,ie,Q)}function Fr(E,V,ie,Q){const{opaque:ee,transmissive:C,transparent:W}=E;_.setupLightsView(ie),We===!0&&oe.setGlobalState(A.clippingPlanes,ie),Q&&pe.viewport(K.copy(Q)),ee.length>0&&Gs(ee,V,ie),C.length>0&&Gs(C,V,ie),W.length>0&&Gs(W,V,ie),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Hs(E,V,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Q.id]===void 0){const ge=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Q.id]=new pn(1,1,{generateMipmaps:!0,type:ge?jn:_n,minFilter:qn,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const C=_.state.transmissionRenderTarget[Q.id],W=Q.viewport||K;C.setSize(W.z*A.transmissionResolutionScale,W.w*A.transmissionResolutionScale);const te=A.getRenderTarget(),$=A.getActiveCubeFace(),he=A.getActiveMipmapLevel();A.setRenderTarget(C),A.getClearColor(G),Y=A.getClearAlpha(),Y<1&&A.setClearColor(16777215,.5),A.clear(),Pe&&z.render(ie);const Te=A.toneMapping;A.toneMapping=Hi;const De=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),_.setupLightsView(Q),We===!0&&oe.setGlobalState(A.clippingPlanes,Q),Gs(E,ie,Q),Xe.updateMultisampleRenderTarget(C),Xe.updateRenderTargetMipmap(C),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Be=0,$e=V.length;Be<$e;Be++){const ft=V[Be],{object:Je,geometry:at,material:Fe,group:Vt}=ft;if(Fe.side===dn&&Je.layers.test(Q.layers)){const Mt=Fe.side;Fe.side=An,Fe.needsUpdate=!0,Fo(Je,ie,Q,at,Fe,Vt),Fe.side=Mt,Fe.needsUpdate=!0,ge=!0}}ge===!0&&(Xe.updateMultisampleRenderTarget(C),Xe.updateRenderTargetMipmap(C))}A.setRenderTarget(te,$,he),A.setClearColor(G,Y),De!==void 0&&(Q.viewport=De),A.toneMapping=Te}function Gs(E,V,ie){const Q=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,C=E.length;ee<C;ee++){const W=E[ee],{object:te,geometry:$,group:he}=W;let Te=W.material;Te.allowOverride===!0&&Q!==null&&(Te=Q),te.layers.test(ie.layers)&&Fo(te,V,ie,$,Te,he)}}function Fo(E,V,ie,Q,ee,C){O!==null&&ee.isNodeMaterial&&O.setObject(E,ee),E.onBeforeRender(A,V,ie,Q,ee,C),E.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ee.onBeforeRender(A,V,ie,Q,E,C),ee.transparent===!0&&ee.side===dn&&ee.forceSinglePass===!1?(ee.side=An,ee.needsUpdate=!0,A.renderBufferDirect(ie,V,Q,ee,E,C),ee.side=_i,ee.needsUpdate=!0,A.renderBufferDirect(ie,V,Q,ee,E,C),ee.side=dn):A.renderBufferDirect(ie,V,Q,ee,E,C),E.onAfterRender(A,V,ie,Q,ee,C)}function Ur(E){let V=0;for(const ie of E)ie.texture!==null&&V++;return V}function Kn(E,V,ie){V.isScene!==!0&&(V=nt);const Q=Ge.get(E),ee=_.state.lights,C=_.state.shadowsArray,W=ee.state.version,te=le.getParameters(E,ee.state,C,V,ie,_.state.lightProbeGridArray),$=le.getProgramCacheKey(te);let he=Q.programs;Q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;const Te=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Q.envMap=P.get(E.envMap||Q.environment,Te),Q.envMapRotation=Q.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,he===void 0&&(E.addEventListener("dispose",gt),he=new Map,Q.programs=he,Q.programVariants=new Map);let De=he.get($);if(De!==void 0){if(Q.currentProgram===De&&Q.lightsStateVersion===W)return Uo(E,te),De}else te.uniforms=le.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,ie,te),E.onBeforeCompile(te,A),De=le.acquireProgram(te,$),he.set($,De),Q.uniforms=te.uniforms;const ge=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ge.clippingPlanes=oe.uniform),Uo(E,te),Q.needsLights=ul(E),Q.lightsStateVersion=W,Q.needsLights&&(ge.ambientLightColor.value=ee.state.ambient,ge.lightProbe.value=ee.state.probe,ge.sunLights.value=ee.state.sun,ge.sunLightShadows.value=ee.state.sunShadow,ge.directionalLights.value=ee.state.directional,ge.directionalLightShadows.value=ee.state.directionalShadow,ge.spotLights.value=ee.state.spot,ge.spotLightShadows.value=ee.state.spotShadow,ge.rectAreaLights.value=ee.state.rectArea,ge.ltc_1.value=ee.state.rectAreaLTC1,ge.ltc_2.value=ee.state.rectAreaLTC2,ge.pointLights.value=ee.state.point,ge.pointLightShadows.value=ee.state.pointShadow,ge.hemisphereLights.value=ee.state.hemi,ge.sunShadowMatrix.value=ee.state.sunShadowMatrix,ge.sunShadowCascade.value=ee.state.sunShadowCascade,ge.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ge.spotLightMatrix.value=ee.state.spotLightMatrix,ge.spotLightMap.value=ee.state.spotLightMap,ge.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Ur(_.state.lightProbeGridArray),Q.currentProgram=De,Q.uniformsList=null,De}function fl(E,V,ie,Q,ee){const C=Ge.get(E),W=C.currentProgram.id+","+Q+","+ee;let te=C.programVariants.get(W);return te===void 0?(te=Kn(E,V,ie),C.programVariants.set(W,te)):(C.currentProgram=te,C.uniformsList=null,C.outputColorSpace=Q,C.toneMapping=ee),te}function hs(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=La.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Uo(E,V){const ie=Ge.get(E);ie.outputColorSpace=V.outputColorSpace,ie.batching=V.batching,ie.batchingColor=V.batchingColor,ie.instancing=V.instancing,ie.instancingColor=V.instancingColor,ie.instancingMorph=V.instancingMorph,ie.skinning=V.skinning,ie.morphTargets=V.morphTargets,ie.morphNormals=V.morphNormals,ie.morphColors=V.morphColors,ie.morphTargetsCount=V.morphTargetsCount,ie.numClippingPlanes=V.numClippingPlanes,ie.numIntersection=V.numClipIntersection,ie.vertexAlphas=V.vertexAlphas,ie.vertexTangents=V.vertexTangents,ie.toneMapping=V.toneMapping}function ko(E,V,ie,Q,ee){V.isScene!==!0&&(V=nt),Xe.resetTextureUnits();const C=V.fog,W=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,te=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:St.workingColorSpace,$=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,he=P.get(Q.envMap||W,$),Te=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,De=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ge=!!ie.morphAttributes.position,Be=!!ie.morphAttributes.normal,$e=!!ie.morphAttributes.color;let ft=Hi;Q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=A.toneMapping);const Je=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,at=Je!==void 0?Je.length:0,Fe=Ge.get(Q),Vt=_.state.lights;if(We===!0&&(je===!0||E!==Z)){const Nt=E===Z&&Q.id===D;oe.setState(Q,E,Nt)}let Mt=!1,ci=!1;Q.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Vt.state.version||ee.isBatchedMesh&&Fe.batching===!1||!ee.isBatchedMesh&&Fe.batching===!0||ee.isBatchedMesh&&Fe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Fe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Fe.instancing===!1||!ee.isInstancedMesh&&Fe.instancing===!0||ee.isSkinnedMesh&&Fe.skinning===!1||!ee.isSkinnedMesh&&Fe.skinning===!0||ee.isInstancedMesh&&Fe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Fe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Fe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Fe.instancingMorph===!1&&ee.morphTexture!==null||Fe.envMap!==he||Q.fog===!0&&Fe.fog!==C||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==Te||Fe.vertexTangents!==De||Fe.morphTargets!==ge||Fe.morphNormals!==Be||Fe.morphColors!==$e||Fe.morphTargetsCount!==at||Fe.numLightProbeGrids!==Ur(_.state.lightProbeGridArray)?Mt=!0:(Fe.outputColorSpace!==te||Fe.toneMapping!==ft)&&(ci=!0):(Mt=!0,Fe.__version=Q.version);let $t=Fe.currentProgram;(Mt===!0||ci===!0)&&($t=ci===!0?fl(Q,V,ee,te,ft):Kn(Q,V,ee),O&&Q.isNodeMaterial&&O.onUpdateProgram(Q,$t,Fe));let ds=!1,fi=!1,Vn=!1;const Et=$t.getUniforms(),Kt=Fe.uniforms;if(pe.useProgram($t.program)&&(ds=!0,fi=!0,Vn=!0),Q.id!==D&&(D=Q.id,fi=!0),ds||Z!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(B,"projectionMatrix",E.projectionMatrix),Et.setValue(B,"viewMatrix",E.matrixWorldInverse);const ln=Et.map.cameraPosition;ln!==void 0&&ln.setValue(B,st.setFromMatrixPosition(E.matrixWorld)),Ze.logarithmicDepthBuffer&&Et.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Et.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,fi=!0,Vn=!0)}if(Fe.needsLights&&(Vt.state.sunShadowMap.length>0&&Et.setValue(B,"sunShadowMap",Vt.state.sunShadowMap,Xe),Vt.state.directionalShadowMap.length>0&&Et.setValue(B,"directionalShadowMap",Vt.state.directionalShadowMap,Xe),Vt.state.spotShadowMap.length>0&&Et.setValue(B,"spotShadowMap",Vt.state.spotShadowMap,Xe),Vt.state.pointShadowMap.length>0&&Et.setValue(B,"pointShadowMap",Vt.state.pointShadowMap,Xe)),ee.isSkinnedMesh){Et.setOptional(B,ee,"bindMatrix"),Et.setOptional(B,ee,"bindMatrixInverse");const Nt=ee.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Et.setValue(B,"boneTexture",Nt.boneTexture,Xe))}ee.isBatchedMesh&&(Et.setOptional(B,ee,"batchingTexture"),Et.setValue(B,"batchingTexture",ee._matricesTexture,Xe),Et.setOptional(B,ee,"batchingIdTexture"),Et.setValue(B,"batchingIdTexture",ee._indirectTexture,Xe),Et.setOptional(B,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Et.setValue(B,"batchingColorTexture",ee._colorsTexture,Xe));const Mn=ie.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&fe.update(ee,ie,$t),(fi||Fe.receiveShadow!==ee.receiveShadow)&&(Fe.receiveShadow=ee.receiveShadow,Et.setValue(B,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(Kt.envMapIntensity.value=V.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=G3()),fi){if(Et.setValue(B,"toneMappingExposure",A.toneMappingExposure),Fe.needsLights&&Vs(Kt,Vn),C&&Q.fog===!0&&we.refreshFogUniforms(Kt,C),we.refreshMaterialUniforms(Kt,Q,re,de,_.state.transmissionRenderTarget[E.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Nt=S;let ln=0;for(const Ri of _.state.lightProbeGridArray)Ri.texture!==null&&(Nt.textures[ln]=Ri.texture,Nt.min[ln]=Ri.boundingBox.min,Nt.max[ln]=Ri.boundingBox.max,Nt.resolution[ln]=Ri.resolution,ln++);for(const Ri in Nt)Nt[Ri].length=ln;Kt.probesSH.value=Nt.textures,Kt.probesMin.value=Nt.min,Kt.probesMax.value=Nt.max,Kt.probesResolution.value=Nt.resolution}La.upload(B,hs(Fe),Kt,Xe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(La.upload(B,hs(Fe),Kt,Xe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Et.setValue(B,"center",ee.center),Et.setValue(B,"modelViewMatrix",ee.modelViewMatrix),Et.setValue(B,"normalMatrix",ee.normalMatrix),Et.setValue(B,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const Nt=Q.uniformsGroups;for(let ln=0,Ri=Nt.length;ln<Ri;ln++){const jf=Nt[ln];Ve.update(jf,$t),Ve.bind(jf,$t)}}return $t}function Vs(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function ul(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,V,ie){const Q=Ge.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=V,Ge.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){const ie=Ge.get(E);ie.__webglFramebuffer=V,ie.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,ie=0){j=E,q=V,X=ie;let Q=null,ee=!1,C=!1;if(E){const te=Ge.get(E);if(te.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,te.__webglFramebuffer),K.copy(E.viewport),se.copy(E.scissor),ue=E.scissorTest,pe.viewport(K),pe.scissor(se),pe.setScissorTest(ue),D=-1;return}else if(te.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(te.__hasExternalTextures)Xe.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Te=E.depthTexture;if(te.__boundDepthTexture!==Te){if(Te!==null&&Ge.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}const $=E.texture;($.isData3DTexture||$.isDataArrayTexture||$.isCompressedArrayTexture)&&(C=!0);const he=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(he[V])?Q=he[V][ie]:Q=he[V],ee=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?Q=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(he)?Q=he[ie]:Q=he,K.copy(E.viewport),se.copy(E.scissor),ue=E.scissorTest}else K.copy(ne).multiplyScalar(re).floor(),se.copy(ve).multiplyScalar(re).floor(),ue=Ce;if(ie!==0&&(Q=U),pe.bindFramebuffer(B.FRAMEBUFFER,Q)&&pe.drawBuffers(E,Q),pe.viewport(K),pe.scissor(se),pe.setScissorTest(ue),ee){const te=Ge.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,te.__webglTexture,ie)}else if(C){const te=V;for(let $=0;$<E.textures.length;$++){const he=Ge.get(E.textures[$]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$,he.__webglTexture,ie,te)}}else if(E!==null&&ie!==0){const te=Ge.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,te.__webglTexture,ie)}D=-1};function Bo(E){const V=Ge.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=Ze.textureFormatReadable(E.format),V.__typeReadable=Ze.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,ie,Q,ee,C,W,te=0){if(!(E&&E.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&W!==void 0&&($=$[W],Array.isArray($)&&($=$[0])),$){pe.bindFramebuffer(B.FRAMEBUFFER,$);try{const he=E.textures[te],Te=he.format,De=he.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+te);const ge=Bo(he);if(ge.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Q&&ie>=0&&ie<=E.height-ee&&B.readPixels(V,ie,Q,ee,Se.convert(Te),Se.convert(De),C)}finally{const he=j!==null?Ge.get(j).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(E,V,ie,Q,ee,C,W,te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&W!==void 0&&($=$[W],Array.isArray($)&&($=$[0])),$)if(V>=0&&V<=E.width-Q&&ie>=0&&ie<=E.height-ee){pe.bindFramebuffer(B.FRAMEBUFFER,$);const he=E.textures[te],Te=he.format,De=he.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+te);const ge=Bo(he);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.bufferData(B.PIXEL_PACK_BUFFER,C.byteLength,B.STREAM_READ),B.readPixels(V,ie,Q,ee,Se.convert(Te),Se.convert(De),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const $e=j!==null?Ge.get(j).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,$e);const ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xm(B,ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,C),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Be),B.deleteSync(ft),C}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,ie=0){const Q=Math.pow(2,-ie),ee=Math.floor(E.image.width*Q),C=Math.floor(E.image.height*Q),W=V!==null?V.x:0,te=V!==null?V.y:0;Xe.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,ie,0,0,W,te,ee,C),pe.unbindTexture()},this.copyTextureToTexture=function(E,V,ie=null,Q=null,ee=0,C=0){let W,te,$,he,Te,De,ge,Be,$e;const ft=E.isCompressedTexture?E.mipmaps[C]:E.image;if(ie!==null)W=ie.max.x-ie.min.x,te=ie.max.y-ie.min.y,$=ie.isBox3?ie.max.z-ie.min.z:1,he=ie.min.x,Te=ie.min.y,De=ie.isBox3?ie.min.z:0;else{const Et=Math.pow(2,-ee);W=Math.floor(ft.width*Et),te=Math.floor(ft.height*Et),E.isDataArrayTexture?$=ft.depth:E.isData3DTexture?$=Math.floor(ft.depth*Et):$=1,he=0,Te=0,De=0}Q!==null?(ge=Q.x,Be=Q.y,$e=Q.z):(ge=0,Be=0,$e=0);const Je=Se.convert(V.format),at=Se.convert(V.type);let Fe;V.isData3DTexture?(Xe.setTexture3D(V,0),Fe=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xe.setTexture2DArray(V,0),Fe=B.TEXTURE_2D_ARRAY):(Xe.setTexture2D(V,0),Fe=B.TEXTURE_2D),pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);const Vt=pe.getParameter(B.UNPACK_ROW_LENGTH),Mt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),ci=pe.getParameter(B.UNPACK_SKIP_PIXELS),$t=pe.getParameter(B.UNPACK_SKIP_ROWS),ds=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,ft.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ft.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,he),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Te),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,De);const fi=E.isDataArrayTexture||E.isData3DTexture,Vn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const Et=Ge.get(E),Kt=Ge.get(V),Mn=Ge.get(Et.__renderTarget),Nt=Ge.get(Kt.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let ln=0;ln<$;ln++)fi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,ee,De+ln),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(V).__webglTexture,C,$e+ln)),B.blitFramebuffer(he,Te,he+W,Te+te,ge,Be,ge+W,Be+te,B.DEPTH_BUFFER_BIT,B.NEAREST);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ee!==0||E.isRenderTargetTexture||Ge.has(E)){const Et=Ge.get(E),Kt=Ge.get(V);pe.bindFramebuffer(B.READ_FRAMEBUFFER,R),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Mn=0;Mn<$;Mn++)fi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.__webglTexture,ee,De+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Et.__webglTexture,ee),Vn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.__webglTexture,C,$e+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Kt.__webglTexture,C),ee!==0?B.blitFramebuffer(he,Te,he+W,Te+te,ge,Be,ge+W,Be+te,B.COLOR_BUFFER_BIT,B.NEAREST):Vn?B.copyTexSubImage3D(Fe,C,ge,Be,$e+Mn,he,Te,W,te):B.copyTexSubImage2D(Fe,C,ge,Be,he,Te,W,te);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Vn?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Fe,C,ge,Be,$e,W,te,$,Je,at,ft.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Fe,C,ge,Be,$e,W,te,$,Je,ft.data):B.texSubImage3D(Fe,C,ge,Be,$e,W,te,$,Je,at,ft):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,C,ge,Be,W,te,Je,at,ft.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,C,ge,Be,ft.width,ft.height,Je,ft.data):B.texSubImage2D(B.TEXTURE_2D,C,ge,Be,W,te,Je,at,ft);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Vt),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,ci),pe.pixelStorei(B.UNPACK_SKIP_ROWS,$t),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,ds),C===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&B.generateMipmap(Fe),pe.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){q=0,X=0,j=null,pe.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}function gh(i,e){if(e===om)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vc||e===Dd){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Vc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function m0(i){const e=new Map,t=new Map,n=i.clone();return g0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function g0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)g0(i.children[n],e.children[n],t)}class v0 extends Nr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Y3(t)}),this.register(function(t){return new j3(t)}),this.register(function(t){return new J3(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new Q3(t)}),this.register(function(t){return new $3(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new Z3(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new K3(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new X3(t)}),this.register(function(t){return new vh(t,yt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new vh(t,yt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ly(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=fo.extractUrlBase(e);o=fo.resolveURL(c,this.path)}else o=fo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new t0(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===x0){try{o[yt.KHR_BINARY_GLTF]=new cy(e)}catch(h){s&&s(h);return}r=JSON.parse(o[yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Sy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case yt.KHR_MATERIALS_UNLIT:o[h]=new q3;break;case yt.KHR_DRACO_MESH_COMPRESSION:o[h]=new fy(r,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:o[h]=new uy;break;case yt.KHR_MESH_QUANTIZATION:o[h]=new hy;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function W3(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Yt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class X3{constructor(e){this.parser=e,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new ht(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Gn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ug(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zg(u),c.distance=h;break;case"spot":c=new Ig(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class q3{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ss}extendParams(e,t,n){const s=[];e.color=new ht(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,hn))}return Promise.all(s)}}class Z3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Y3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ct(r,r)}return Promise.all(s)}}class j3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class J3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class K3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class Q3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new ht(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,hn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class $3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class ey{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ht().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}}class ty{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class ny{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new ht().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,hn)),Promise.all(s)}}class iy{constructor(e){this.parser=e,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class sy{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class ry{constructor(e){this.parser=e,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class oy{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class ay{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class vh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class ly{constructor(e){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const p of h){const v=new Ie,m=new N,g=new _t,y=new N(1,1,1),M=new No(p.geometry,p.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),M.setMatrixAt(w,v.compose(m,g,y));let S=null;for(const w in l)if(w==="_COLOR_0"){const _=l[w];M.instanceColor=new Ns(_.array,_.itemSize,_.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(S===null){const x=M.geometry;S=new an,S.name=x.name;for(const b in x.attributes)S.setAttribute(b,x.attributes[b]);for(const b in x.morphAttributes)S.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&S.setIndex(x.index),S.morphTargetsRelative=x.morphTargetsRelative;for(const b of x.groups)S.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(S.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(S.boundingSphere=x.boundingSphere.clone()),S.drawRange.start=x.drawRange.start,S.drawRange.count=x.drawRange.count,S.userData=Object.assign({},x.userData),M.geometry=S}const _=l[w];S.setAttribute(w,new Ns(_.array,_.itemSize,_.normalized))}Wt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const x0="glTF",Yr=12,xh={JSON:1313821514,BIN:5130562};class cy{constructor(e){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==x0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Yr,r=new DataView(e,Yr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===xh.JSON){const c=new Uint8Array(e,Yr+o,a);this.content=n.decode(c)}else if(l===xh.BIN){const c=Yr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class fy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const h=Yc[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Yc[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=vr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const p in d.attributes){const v=d.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}h(d)},a,c,Gn,f)})})}}class uy{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class hy{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}}class y0 extends Pr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,v=p-c,m=-2*d+3*f,g=d-f,y=1-m,M=g-f+h;for(let S=0;S!==a;S++){const w=o[v+S+a],_=o[v+S+l]*u,x=o[p+S+a],b=o[p+S]*u;r[S]=y*w+M*_+m*x+g*b}return r}}const dy=new _t;class py extends y0{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return dy.fromArray(r).normalize().toArray(r),r}}const Xn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yh={9728:sn,9729:jt,9984:Ed,9985:Ta,9986:eo,9987:qn},bh={33071:bi,33648:Fa,10497:Ls},Vl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},my={CUBICSPLINE:void 0,LINEAR:bo,STEP:yo},Wl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rf({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_i})),i.DefaultMaterial}function xs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function vy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function xy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yy(i){let e;const t=i.extensions&&i.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xl(t.attributes):e=i.indices+":"+Xl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xl(i.targets[n]);return e}function Xl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function by(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const My=new Ie;class Sy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new W3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new n0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new kg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new t0(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return xs(r,a,s),pi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(fo.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=Vl[s.type],a=vr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Tt(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Vl[s.type],c=vr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let v,m;if(d&&d!==h){const g=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let M=t.cache.get(y);M||(v=new c(a,g*d,s.count*d/u),M=new Qm(v,d/u),t.cache.add(y,M)),m=new Mf(M,l,f%d/u,p)}else a===null?v=new c(s.count*l):v=new c(a,f,s.count*l),m=new Tt(v,l,p);if(s.sparse!==void 0){const g=Vl.SCALAR,y=vr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,w=new y(o[1],M,s.sparse.count*g),_=new c(o[2],S,s.sparse.count*l);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=w.length;x<b;x++){const I=w[x];if(m.setX(I,_[x*l]),l>=2&&m.setY(I,_[x*l+1]),l>=3&&m.setZ(I,_[x*l+2]),l>=4&&m.setW(I,_[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=yh[f.magFilter]||jt,u.minFilter=yh[f.minFilter]||qn,u.wrapS=bh[f.wrapS]||Ls,u.wrapT=bh[f.wrapT]||Ls,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==sn&&u.minFilter!==jt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){const g=new nn(m);g.needsUpdate=!0,d(g)}),t.load(fo.resolveURL(f,r.path),v,void 0,p)})})}const h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),pi(f,o),f.userData.mimeType=o.mimeType||by(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[yt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new qd,Si.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Xd,Si.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Rf}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[yt.KHR_MATERIALS_UNLIT]){const h=s[yt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new ht(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Gn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,hn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=dn);const u=r.alphaMode||Wl.OPAQUE;if(u===Wl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Wl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ss&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ct(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ss&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ss){const h=r.emissiveFactor;a.emissive=new ht().setRGB(h[0],h[1],h[2],Gn)}return r.emissiveTexture!==void 0&&o!==Ss&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,hn)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),pi(h,r),t.associations.set(h,{materials:e}),r.extensions&&xs(s,h,r),h})}createUniqueName(e){const t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Mh(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=yy(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[yt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Mh(new an,c,t),c.mode===Xn.TRIANGLE_STRIP?f=f.then(d=>gh(d,Dd)):c.mode===Xn.TRIANGLE_FAN&&(f=f.then(d=>gh(d,Vc))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?gy(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){const v=u[d],m=o[d];let g;const y=c[d];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0){const M=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&S?new sg(v,y):new Lt(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Xn.LINES)g=new lg(v,y);else if(m.mode===Xn.LINE_STRIP)g=new Tf(v,y);else if(m.mode===Xn.LINE_LOOP)g=new cg(v,y);else if(m.mode===Xn.POINTS)g=new Zd(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&xy(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),pi(g,r),m.extensions&&xs(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&xs(s,h[0],r),h[0];const f=new Bn;r.extensions&&xs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(Om.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new il(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){a.push(h);const f=new Ie;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wf(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],p=s.samplers[d.sampler],v=d.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],p=h[2],v=h[3],m=h[4],g=[];for(let M=0,S=f.length;M<S;M++){const w=f[M],_=d[M],x=p[M],b=v[M],I=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const A=n._createAnimationTracks(w,_,x,b,I);if(A)for(let L=0;L<A.length;L++)g.push(A[L])}const y=new Eg(r,void 0,g);return pi(y,s),y})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,My)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,p=h[0];u.pivot=new N().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Wd:c.length>1?u=new Bn:c.length===1?u=c[0]:u=new Wt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),pi(u,r),r.extensions&&xs(n,u,r),r.matrix!==void 0){const h=new Ie;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Bn;n.name&&(r.name=s.createUniqueName(n.name)),pi(r,n),n.extensions&&xs(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){const f=l[u];f.parent!==null?r.add(m0(f)):r.add(f)}const c=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof Si||f instanceof nn)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Qi[r.path]===Qi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Qi[r.path]){case Qi.weights:u=wo;break;case Qi.rotation:u=_o;break;case Qi.translation:case Qi.scale:u=Wa;break;default:switch(n.itemSize){case 1:u=wo;break;case 2:case 3:default:u=Wa;break}break}const h=s.interpolation!==void 0?my[s.interpolation]:bo,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const v=new u(l[d]+"."+Qi[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=jc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof _o?py:y0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function wy(i,e,t){const n=e.attributes,s=new gn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){const u=jc(vr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new N,l=new N;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=jc(vr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Mh(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=Yc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),pi(i,e),wy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?vy(i,e.targets,t):i})}const Xt={x:-Math.sin(En)*Jf,y:Ut,z:Math.cos(En)*Jf,pitch:0,yaw:-En},ma=1.856,Is=-.242,Os=lt/2,Rn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),os=(i,e,t)=>({x:xe(i.x,e.x,t),z:xe(i.z,e.z,t)});function Sh(i,e=0){return{...el(i,tt(e,-1.12,1.12),Ut,Ht-.851),yaw:-i*En,pitch:-.291}}function Jc(i){return{x:-.136,y:Ut,z:i*Os,yaw:-Math.PI/2,pitch:-.372}}function b0(i){return{x:-.406,y:Ut,z:i*Os,yaw:Math.PI/2,pitch:-.129}}function qa(i,e){return{x:e?-.61:.792,y:Ut,z:i*Os+Nn,yaw:e?Math.PI/2:-Math.PI/2,pitch:e?-.406:-.172}}function ql(i,e=!1){const t=Math.atan2(i.x,i.z),n=Gt(Xt.yaw,t),s=(n<0?-1:1)*.32*(1-H(Math.abs(n),.012,.55)),r=t+s,o=(et-.102)/Ts(Math.sin(r),Math.cos(r));return{x:o*Math.sin(r),z:o*Math.cos(r),y:e?Ut+.043:Ut-.12,yaw:r,pitch:e?1.336:-1.306}}const _y=(i,e,t)=>({...i,yaw:i.yaw+e,pitch:tt(i.pitch+t,-1.47,1.45)});function Ca({x:i,z:e},t=.155){const n=e-Math.round(e/lt)*lt,s=Math.abs(n);if(s>Da)return i<-.95+t||i>.93-t?!1:Math.hypot(i-Yn,Os-s)>On+t;const r=Ts(i,n);return r>=et+t&&r<=Ht-t}function Ty(i,e,t){const n=t*Math.cos(i.yaw)-e*Math.sin(i.yaw),s=-e*Math.cos(i.yaw)-t*Math.sin(i.yaw),r=Math.ceil(Math.hypot(n,s)/.045),o={...i};for(let a=0;a<r;a++){const l={x:o.x+n/r,z:o.z+s/r};if(Ca(l,.211))Object.assign(o,l);else if(Ca({x:l.x,z:o.z},.211))o.x=l.x;else if(Ca({x:o.x,z:l.z},.211))o.z=l.z;else break}return o}function Ey(i,e){const t=Rn(i,e);if(t<.001)return[i,e];const n=tt(((i.x-e.x)*i.x+(i.z-e.z)*i.z)/(t*t)),s=os(i,e,n);if(Math.hypot(s.x,s.z)>=ma)return[i,e];const r=Math.atan2(i.x,i.z),o=Math.atan2(e.x,e.z),a=Gt(r,o),l=Math.sign(a),c=p=>Math.acos(Math.min(1,ma/Math.hypot(p.x,p.z))),u=r+c(i)*l,h=r+a-c(e)*l,f=Math.ceil(Math.abs(u-h)*21)+1,d=[i];for(let p=0;p<=f;p++){const v=xe(u,h,p/f);d.push({x:Math.sin(v)*ma,z:Math.cos(v)*ma})}return d.push(e),d}function Za(i,e){const t=c=>Math.abs(c.z)>2.36?Math.sign(c.z):0,n=c=>({x:Is,z:c*2.19}),s=c=>({x:Is,z:c.z}),r=t(i),o=t(e),a=r?[i,s(i),n(r)]:[i],l=o?[n(o),s(e),e]:[e];if(r&&o&&r===o){const c=e.x-i.x,u=e.z-i.z,h=tt(((Yn-i.x)*c+(r*Os-i.z)*u)/(c*c+u*u||1)),f=os(i,e,h);return Math.hypot(Yn-f.x,r*Os-f.z)>=On+.154?[i,e]:[i,s(i),s(e),e]}return[...a.slice(0,-1),...Ey(a.at(-1),l[0]),...l.slice(1)]}function If(i){let e=i.filter((r,o)=>!o||Rn(i[o-1],r)>1e-5);for(let r=0;r<4;r++){const o=[e[0]];for(let a=1;a<e.length;a++){const l=e[a-1],c=e[a],u=Math.min(.25,.32/Rn(l,c));o.push(os(l,c,u),os(l,c,1-u))}o.push(e.at(-1)),e=o}const t=[0];for(let r=1;r<e.length;r++)t.push(t.at(-1)+Rn(e[r-1],e[r]));const n=t.at(-1);function s(r){let o=0,a=e.length-1;const l=tt(r)*n;for(;o+1<a;){const c=o+a>>1;t[c]<l?o=c:a=c}return os(e[o],e[a],(l-t[o])/(t[a]-t[o]||1))}return{at:s,length:n}}const M0=.17;function S0(i,e,t,n=.29,s=1){const r=.0246+t*.092-.122*Math.sin(n)-(.044+.021*t)*s,o=.033+t*(.024+.026*s)+.122*Math.cos(n),a=Math.sin(e),l=Math.cos(e);return{x:i.x-l*r+a*o,z:i.z+a*r+l*o,yaw:e+t*M0*s,lift:0,pitch:0}}const wh=[[0,.073],[.124,.058],[.196,.041]],w0=i=>4*i*(1-i);function Ay(i,e,t,n){const s=Gt(i.yaw,t.yaw),r=(v,m)=>({x:v.x-m*Math.sin(v.yaw),z:v.z-m*Math.cos(v.yaw)}),o=r(i,.072),a=r(t,.072),l=Rn(o,a);if(!l)return{x:0,z:0};let c=(a.z-o.z)/l,u=(o.x-a.x)/l;n*(-Math.cos(e.yaw)*c+Math.sin(e.yaw)*u)<0&&(c=-c,u=-u);const h=wh.map(([v,m])=>({...r(e,v),r:m}));let f=0,d=0;for(let v=1;v<20;v++){const m=v/20,g=w0(m),y=i.yaw+s*m,M=Math.sin(y),S=Math.cos(y),w=os(i,t,m);for(const[_,x]of wh)for(const b of h){const I=w.x-_*M-b.x,A=w.z-_*S-b.z,L=(x+b.r)**2-(A*c-I*u)**2;if(L<=0)continue;const O=I*c+A*u,U=Math.sqrt(L);f=Math.max(f,(U-O)/g),d=Math.max(d,(U+O)/g)}}const p=tt(f>d+.09?-d:f,-.28,.28);return{x:c*p,z:u*p}}function _h(i,e,t){const n=i.length-1,s=l=>(l+t)%2?-1:1,r=Array.from({length:n+2},(l,c)=>{const u=c-1;if(u<1)return e(0,s(u));if(u>=n-1)return e(1,s(u));const h=e(i[u],s(u)),f=e(i[u+1],s(u)),d=Gt(h.yaw,f.yaw),p=h.yaw+.5*d,v=.054*s(u)*H(Math.abs(d),.55,1.21),m=os(h,f,.5);return{x:m.x-Math.cos(p)*v,z:m.z+Math.sin(p)*v,yaw:p,lift:0,pitch:0}});for(let l=2;l<=n;l++){const c=r[l-1],u=r[l],h=c.yaw+.5*Gt(c.yaw,u.yaw),f=-s(l)*Math.cos(h),d=s(l)*Math.sin(h),p=(c.x-u.x)*f+(c.z-u.z)*d,v=tt(p-.465,0,.186)*(l>2&&l<n?.5:1);l>2&&(c.x-=f*v,c.z-=d*v),l<n&&(u.x+=f*v,u.z+=d*v)}const o=Array.from({length:n},(l,c)=>Ay(r[c],r[c+1],r[c+2],-s(c)));let a=0;for(const{x:l,z:c}of o)a+=l*l+c*c;for(let l=1;l<r.length;l++){const c=r[l-1],u=r[l],h=c.yaw+.5*Gt(c.yaw,u.yaw),f=s(l)*(-(c.x-u.x)*Math.cos(h)+(c.z-u.z)*Math.sin(h));a+=Math.min(0,f-.068)**2+8*Math.min(0,Rn(c,u)-.153)**2+.47*Math.max(0,f-.47)**2}return{prints:r,lead:t,arcs:o,cost:a}}function Th(i,e,t,n){const s=l=>i*xe(l,t(l)/e,.23),r=Array.from({length:i+1},(l,c)=>{if(c===0)return 0;if(c===i)return 1;let u=0,h=1;for(let f=0;f<14;f++){const d=(u+h)/2;s(d)>c?h=d:u=d}return(u+h)/2}),o=_h(r,n,1),a=_h(r,n,0);return{...a.cost<o.cost?a:o,phase:s,last:i-1}}function Ry(i,e,t,n){const s=Math.max(2,Math.ceil(Math.max(i/.43,e/.6+1.12)));let r=Th(s,e,t,n);if(s>3&&r.cost>.025){const h=Th(s-1,e,t,n);h.cost<r.cost*.86&&(r=h)}const{prints:o,lead:a,arcs:l,phase:c,last:u}=r;return h=>{const f=c(tt(h)),d=Math.min(u,Math.floor(f)),p=tt((f-d-.012)/.976),v=yr(p),m=o[d+1],g=o[d],y=o[d+2],M=H(Rn(g,y),.02,.72),S=Math.sin(Math.PI*p)**1.32*M,w={...os(g,y,v),yaw:g.yaw+Gt(g.yaw,y.yaw)*v,lift:S,pitch:S*(.279-.413*v)},_=w0(v);w.x+=l[d].x*_,w.z+=l[d].z*_;const x=(d+a)%2?[w,m]:[m,w],b=xe(Rn(g,m),Rn(m,y),v);return{feet:x,phase:Math.PI*(f+a),span:b}}}function sr(i,e){const t=Ts(i.x,i.z),n=Ts(e.x,e.z),s=t<et&&n<et,r=s?i.y>e.y:t<n,[o,a]=r?[e,i]:[i,e],l=Gt(o.yaw,a.yaw),c=Math.atan2(o.x,o.z),u=Math.cos(c),h=-Math.sin(c),f=(a.x-o.x)*u+(a.z-o.z)*h,d=1-H(Math.hypot(o.x,o.z),1.58,1.91);return{seconds:Math.max(1.12,.32+Rn(i,e)/1.42,Math.hypot(l,e.pitch-i.pitch)*.51),sample(v){if(v<=0)return i;if(v>=1)return e;const m=r?1-v:v,g=s?H(m,0,.66):H(m,.151+.145*d,1),y=H(m,0,.919),M=s?H(m,.355,1):H(m,0,.622-.062*d),S=f*(H(m,0,.619)-g);return{x:xe(o.x,a.x,g)+S*u,z:xe(o.z,a.z,g)+S*h,y:xe(o.y,a.y,M),pitch:xe(o.pitch,a.pitch,y),yaw:o.yaw+l*y}}}}function _0(i,e){const t=tt(i);return t<e?t*t/(2*e*(1-e)):t>1-e?1-(1-t)**2/(2*e*(1-e)):(t-e/2)/(1-e)}function Eh(i){if(Math.abs(i.z)<2.36)return!1;const e=Math.sign(i.z);return[b0(e),qa(e,!0),qa(e,!1)].some(t=>Rn(i,t)<.025)}function T0(i,e,t){const n=t*Math.max(Os,t*i.z),s=Za(i,{x:Is,z:n}),r=Za({x:Is,z:n-t*lt},e);return[...s,...r.slice(1).map(o=>({x:o.x,z:o.z+t*lt}))]}function Py(i,e){return E0(i,{...Xt,z:Xt.z+e*lt},e)}function E0(i,e,t=0){const n=Math.sign(e.z-i.z),s=n>0?Math.PI:0,r=Math.abs(i.z-e.z)>.84,o=r&&Eh(i),a=r&&Eh(e),l=t?Xt:e,c=Math.abs(i.z)<2.36,u=Math.abs(l.z)<2.36,h=G=>G.x<-.6?-.113:.06,f=o?{x:h(i)-.084,z:i.z+n*.231}:i,d=a?{x:h(e),z:e.z-n*.56}:e,p=t?T0(f,l,t):Za(f,d);a&&(p.length>2&&p.at(-2).z===d.z&&p.splice(-2,1),p.push({x:d.x,z:e.z},e)),o&&p.unshift(i);const{at:v,length:m}=If(p),g=o&&a&&Math.abs(i.z-e.z)<2.1,y=t?1.21:a?1.17:.641,M=o?.772:.519,S=(G,Y)=>Math.atan2(G.x-Y.x,G.z-Y.z),w=g?s+Gt(s,e.yaw)*.298:s,_=r?Gt(i.yaw,w):Gt(i.yaw,e.yaw),x=r?Gt(w,e.yaw):0,b=.432*Math.abs(_),I=.432*Math.abs(x),A=Math.max(b+I+.107,g?1.78:.7,.5*(M+y)+m/(1.68+.606*H(m,2,6)),Math.abs(Gt(i.yaw,e.yaw))*.436),L=Math.min(.42,M/A),O=Math.min(.479,y/A),U=1-(L+O)/2;function R(G){if(G<=0)return 0;if(G>=1)return m;const Y=G,F=Y<L?Y*Y/(2*L):Y>1-O?U-(1-Y)*(1-Y)/(2*O):Y-L/2;return m*F/U}const k=c?Math.min(2.33,.63+Rn(i,{x:Is,z:2.25*n})*.423):.815,q=u?Math.min(2.39,.71+Rn(l,{x:Is,z:-2.25*n})*.471):1.087,X=Math.max(b,Math.min(k,A-I-.077,A*(c?.721:.494))),j=a?Math.min(g?.225:.246,A-X-I-.024):.043,D=Math.max(I,Math.min(q,A-X-j-.019));function Z(G){if(!r)return i.yaw+_*yr(G);const Y=i.yaw+_*H(G*A,0,X),F=H(G*A,A-D-j,A-j);if(!t)return Y+x*F;const de={x:Xt.x*.459,z:t*lt+Xt.z*.459},re=S(v(R(G)/m),de);return Y+Gt(w,re)*H(G*A,X,Math.max(X+.3,A-D*.63))}function K(G){const Y=R(G),F=H(Y,0,.486)*H(m-Y,0,.602),de=v((Y+.61)/m),re=v((Y-.51)/m),ye=Z(G),Ue=Gt(ye,S(re,de)),ne=F*(.43+.57*H(Y,.22,.92)),ve=Math.atan2(Math.sin(Ue),Math.max(.224,Math.cos(Ue)))*ne;return{heading:ye+.637*Math.tanh(1.572*ve),course:ye+ve,weight:F}}const se=Ry(A,m,R,(G,Y)=>{const{course:F,weight:de}=K(G),re=F-.29*(1-de);return S0(v(R(G)/m),re,Y,Z(G)-re,1-de)});function ue(G){return{...K(G),...se(G)}}return{seconds:A,distance:R,stride:ue,sample(G){if(G<=0)return i;if(G>=1)return e;const Y=v(R(G)/m),{phase:F,weight:de}=ue(G),re=H(G,0,Math.min(.48,1.23/A)),ye=H(G,1-Math.min(.52,1.06/A),1);return{...Y,y:xe(xe(i.y,Ut,re),e.y,ye)-.0093*de*Math.cos(2*F),yaw:Z(G),pitch:xe(xe(i.pitch,-.112,re),e.pitch,ye)+.0021*de*Math.sin(2*F-.36)}}}}const Ya=.49;function Cn(i,e){if(Math.max(Math.abs(i.z),Math.abs(e.z))>2.36&&Rn(i,e)>.056)return E0(i,e);const{at:t,length:n}=If(Za(i,e)),s=Gt(i.yaw,e.yaw),r=Math.hypot(s,e.pitch-i.pitch),o=1.53+.28*H(n,1,4),a=Math.max(.18,r*.46,Math.abs(e.y-i.y)*1.12,n<.01?0:Ya+n/o),l=Math.min(.46,Ya/a),c=p=>l*p*p*p*(1-.5*p)/(1-l);function u(p){return p<l?c(tt(p/l)):p>1-l?1-c(tt((1-p)/l)):(p-l/2)/(1-l)}const h=Math.min(1,(.67+.57*Math.abs(i.y-Ut))/a),f=Math.min(1,(.7+.59*Math.abs(e.y-Ut))/a),d=H(n,.58,2.18);return{seconds:a,distance:p=>u(p)*n,sample(p){if(p<=0)return i;if(p>=1)return e;const v=u(p),m=t(v),g=yr(p),y=H(p,0,h),M=H(p,1-f,1),S=xe(xe(i.y,e.y,g),xe(xe(i.y,Ut,y),e.y,M),d),w=v*n,_=Math.PI*w/.764,x=H(w,0,.51)*H(n-w,0,.69)*H(n,.38,1.25);if(x){const b=t((w-.12)/n),I=t((w+.12)/n),A=I.x-b.x,L=I.z-b.z,O=x/(Math.hypot(A,L)||1),U=.016*Math.sin(_),R=-.0042*Math.sin(2*_);m.x+=O*(L*U+A*R),m.z+=O*(L*R-A*U)}return{...m,y:S-.012*x*Math.cos(2*_),yaw:i.yaw+s*g,pitch:xe(i.pitch,e.pitch,g)+.0021*x*Math.sin(2*_-.36)}}}}const Kc=.92;function Ly(i){const e=Cn(Xt,i),t=Math.abs(Gt(Xt.yaw,i.yaw)),n=Kc-.37+.119*H(t,.31,.746),s=Math.max(.93,e.seconds),r=.05*H(s,1.7,3),o=.29,a=(s+r*(Ya+o/2))/(1+r),l=n+a,c=.8,u={x:i.x-c*Math.sin(i.yaw),z:i.z-c*Math.cos(i.yaw),y:i.y+c*Math.tan(i.pitch)},h=.94*(1-H(t,1.08,2.3));return{seconds:l,sample(f){if(f>=1)return i;const d=f*l-n,p=d-Ya,v=tt(p/o),m=p>=o?p-o/2:o*v*v*v*(1-.5*v),g=tt((d+r*m)/s),y=e.sample(g),M=h*H(g,.014,.41);if(!M)return y;const S=Math.atan2(y.x-u.x,y.z-u.z),w=Math.atan2(u.y-y.y,Rn(u,y));return{...y,yaw:y.yaw+Gt(y.yaw,S)*M,pitch:xe(y.pitch,w,M)}}}}function Cy(i,e,t="stair"){const n=Jc(i),s=e>0,r=s?0:-Math.PI,o=t==="passage",a=o?r-e*Ct:n.yaw-e*Ct,l=.077,c=.83,u=l+c/2,h=1.429,f=.729;return{seconds:4.08,sample(d){const p=tt(d),v=_0((p-l)/c,.138),m=v*e*Ct,g=H(p,s?.139:.239,s?.458:.43)*(1-H(p,.57,s?.859:.812)),y=H(p,s?.135:.25,s?.38:.445)*(1-H(p,.555,.746)),M=H(p,0,.179),S=H(p,.803,1),w=H(v,0,.094)*H(1-v,0,.094)*(1-y),_=Math.PI*v*kn,x=.605-.492*y+.008*w*Math.sin(_),b=s?xe(.931,h,H(p,.137,.391)):xe(.843,h,H(p,.305,.477)),I=r-m-e*b,A=xe(n.yaw,I,M),L=a+e*.67,O=r-e*(Math.PI+h),U=xe(O,L,1-(1-tt((p-u)/(f-u)))**2),R=p<u?A:o?xe(U,a,H(p,f,1)):xe(A,a,H(p,.706,1)),k=xe(n.pitch,s?-.734:-1.008,H(p,0,.177)),q=xe(k,s?1.432:-1.491,g);return{x:xe(xe(n.x,Yn-x*Math.cos(m),M),o?Is:n.x,S),z:n.z-Math.sin(m)*x*M*(1-S)-(o?e*.354*H(p,.858,1):0),y:Ut+At*e*v-.008*w*Math.cos(_),yaw:R,pitch:xe(q,o?-.149:n.pitch,H(p,.792,1))}}}}function Ny(i,e,t){const{at:n,length:s}=If(T0(i,e,t)),r={...e,z:e.z+t*lt},o=.38+s/2.77,a=t>0?Math.PI:0,l=Gt(i.yaw,a),c=Gt(a,e.yaw),u=h=>_0(h,.39/o)*s;return{seconds:o,distance:u,sample(h){if(h<=0)return i;if(h>=1)return r;const f=u(h),d=n(f/s),p=H(h,0,Math.min(.43,1.34/o)),v=H(h,1-Math.min(.43,1.34/o),1),m=Math.sin(Ct*f/.776)*.0068*p*(1-v);return{...d,y:xe(xe(i.y,Ut,p),e.y,v)+m,yaw:i.yaw+l*p+c*v,pitch:xe(xe(i.pitch,-.107,p),e.pitch,v)}}}}function Dy(i){const e=Math.atan2(i.x,i.z);return{x:1.961*Math.sin(e),y:Ut,z:1.961*Math.cos(e),yaw:e,pitch:-.394}}function Iy(i){const e=m=>i.getObjectByName(m),t=e("root"),n=new N,s=new _t,r=e("head"),o=e("neck02"),a=e("spine02"),l=e("spine04");i.updateMatrixWorld(!0);const c=["L","R"].map((m,g)=>{const y=g?-1:1,M=D=>e(D+"_"+m),S=M("upperleg01"),w=M("lowerleg01"),_=M("foot"),x=w.position.clone().add(M("upperleg02").position),b=_.position.clone().add(M("lowerleg02").position),I=Math.hypot(x.y,x.z),A=Math.hypot(b.y,b.z),L=Math.atan2(-x.z,-x.y),O=Math.atan2(-b.z,-b.y),U=new N().setFromMatrixPosition(S.matrixWorld),R=new N().setFromMatrixPosition(_.matrixWorld),k=M("upperarm01"),q=M("lowerarm01"),X=M("wrist"),j=[[.152,.087,-.311,-.238],[.022,-.076,-.237,-.146],[-.049,-.177,-.217,-.117],[-.116,-.349,-.278,-.113]].map(([D,Z,K,se],ue)=>({pitch:D,yaw:Z,bend:K,curl:se,root:M("finger"+(ue+2)+"-1"),middle:M("finger"+(ue+2)+"-2")}));return{socket:U,neutral:R,target:new N,twist:0,pitch:0,offset:x.x+b.x,pupil:M("eye"),sign:y,arm:k,elbow:q,wrist:X,fingers:j,radius:M("lowerarm02"),forearmAxis:X.position.clone().normalize().negate(),thumb:M("finger1-1"),thumbJoint:M("finger1-2"),sole:new rt,hip:S,knee:w,ankle:_,a:I,b:A,h:L,k:O}}),u=new N,h=new N,f=new N(0,1,0),d=new _t,p=new Pn;function v(m,g,y,M=0){var ve,Ce;const S=Math.sin(g*1.61-.28)+.23*Math.sin(g*3.38),w=Math.sin(g*.734),_=(y==null?void 0:y.weight)??0,x=(y==null?void 0:y.phase)??0,b=1-_,I=_*(2-_),A=H(M,0,.78)*b,L=H(M,.46,1.65)*(1-H(M,2.8,4.25))*b,O=Math.cos(x)*.083*_,U=(.26+.078*A)*b,R=((y==null?void 0:y.heading)??m.yaw)-U-O,k=(y==null?void 0:y.course)===void 0?0:Gt(y.heading,y.course),q=Gt(R,m.yaw),X=.12*U,j=tt(-m.pitch-.124,-.51,.65),D=.014*Math.sin(g*1.78)+.017*S+.04*L+.021*(1-A)+.054*b,Z=Math.round((m.y-Ut)/At)*At;i.rotation.y=Math.PI+R+k;const K=(.063+.015*A+.007*w)*b,se=.054*b+.012*A+.006*w*b;t.rotation.z=K,s.copy(t.quaternion).invert(),l.rotation.set(-.034*_,.224*q-.54*k+.019*b+X,se-K-.034*_*Math.sin(x)),a.rotation.set(.012*S+.092*_+.059*b+.012*L,.146*q-.46*k+.62*O+X+.129*b+.016*w,-se-.053*b+.008*w+.008*L),o.rotation.set(j*.308-.009*S,.26*q-.23*O+.022*A-X-.078*b,-.021*w),r.rotation.set(j*.493+D-.023*_,.363*q-.39*O+.013*A-X-.044+.016*b+.026*w-.054*L,-.049*b-.013*w+.019*L);const ue=Math.cos(x-.15)*_,G=Math.cos(x-.46)*_,Y=.037*_*Math.sin(x-.55),F=H(M,.53,1.26)*b,de=.004*(S+w)*b;for(const Ae of c){const{arm:Ne,elbow:We,wrist:je,radius:He,forearmAxis:st,thumb:qe,thumbJoint:nt,fingers:Pe,sign:Oe}=Ae,B=(-.148+.015*Oe)*b+Oe*(de+.138*ue);Ne.rotation.set(B+.019*(F-A),Oe*.128-.032*ue,0),We.rotation.set((.039-.056*Oe)*b-.05*I+.11*Oe*G+.015*S,-Oe*.04,-(Oe*.121+.055)*b),He.quaternion.setFromAxisAngle(st,Oe*.174-.061*F+.103*G),je.rotation.set(-.077+.056*F+Oe*(.087*b+.054*G),-.104*Oe,Oe*(.023-.012*w)+.009*F);const ot=-Oe*Y+.017*S-.024*L+(.023*Oe-.011)*F;qe.rotation.set(.036,.018*Oe,Oe*(.217-.25*ot)),nt.rotation.set(0,-.093*Oe,Oe*(.159-.24*ot));for(const Qe of Pe)Qe.root.rotation.set(Qe.pitch,-Oe*Qe.yaw,-Oe*(Qe.bend+ot)),Qe.middle.rotation.z=-Oe*(Qe.curl+.72*ot)}i.position.set(0,0,0),i.updateMatrixWorld(!0),u.setFromMatrixPosition(c[0].pupil.matrixWorld),h.setFromMatrixPosition(c[1].pupil.matrixWorld),u.lerp(h,.5),i.position.set(m.x-u.x,0,m.z-u.z);const re=H((y==null?void 0:y.span)??0,.405,.694),ye=Math.cos(2*x);let Ue=tt(m.y-Z-Ut,-.037,.028)-_*(.022+.009*ye+re*(.033+.009*ye));Ue+=.013*b;const ne=.008+.026*_;for(const[Ae,Ne]of c.entries()){const{target:We,neutral:je,socket:He,offset:st,a:qe,b:nt,sign:Pe}=Ne,Oe=(ve=y==null?void 0:y.feet)==null?void 0:ve[Ae];if(Oe||!_){const Ze=Oe??S0(m,m.yaw-.29,Pe);We.set(Ze.x,je.y+.076*Ze.lift,Ze.z).sub(i.position).applyAxisAngle(f,-i.rotation.y),Ne.twist=Gt(R+k,Ze.yaw),Ne.pitch=Ze.pitch}else{const Ze=Math.max(0,-Math.sin(x)*Pe)*_;We.copy(je),We.z+=.242*Math.cos(x)*_*Pe,We.y+=.065*Ze,Ne.twist=0,Ne.pitch=.16*Ze}n.copy(He).sub(t.position).applyQuaternion(t.quaternion).add(t.position),We.sub(n);const B=(qe+nt)**2+st*st-We.x**2-We.z**2,ot=We.y+Math.sqrt(Math.max(.32,B))-.001,Qe=Math.max(0,ne-Math.abs(ot-Ue));Ue=Math.min(Ue,ot)-Qe*Qe/(4*ne)}i.position.y=Z+Ue;for(const[Ae,Ne]of c.entries()){const{target:We,twist:je,pitch:He,hip:st,knee:qe,ankle:nt,offset:Pe,a:Oe,b:B,h:ot,k:Qe,sign:Ze}=Ne,pe=tt(je*.63,-.82,.82),mt=Math.max(0,Ze*Math.cos(x-.48))*I,Ge=Math.max(0,Ze*We.x),Xe=Math.hypot(.024+.051*_+.021*mt,.48*Ge,.21*Math.sin(je-Ze*M0*b),.41*Math.max(0,Ze*k));We.applyAxisAngle(f,-pe);const P=Ue-We.y,T=We.z,J=Math.sqrt(P*P+We.x**2-Pe**2),me=Math.atan2(We.x,P)-Math.atan2(Pe,J),le=Math.max(0,Ze*me),we=((Ce=y==null?void 0:y.feet)==null?void 0:Ce[Ae].lift)??0,Re=(.043+.048*I+.051*we+.55*le+.005*A)*b;Ne.arm.rotation.z=Ze*(Xe+Re)+.034*b;const ce=Math.acos(tt((J*J+T*T-Oe*Oe-B*B)/(2*Oe*B),-1,1)),oe=Math.atan2(-T,J)-Math.atan2(B*Math.sin(ce),Oe+B*Math.cos(ce));st.rotation.set(oe-ot,pe,me,"YZX"),qe.rotation.x=ce-Qe+ot,d.multiplyQuaternions(st.quaternion,qe.quaternion).invert(),nt.quaternion.setFromEuler(p.set(He,je,0,"YXZ")).premultiply(d),st.quaternion.premultiply(s)}i.updateMatrixWorld(!0);for(const{ankle:Ae,sole:Ne}of c)u.set(0,-.061,-.049).applyMatrix4(Ae.matrixWorld),h.set(0,-.061,.134).applyMatrix4(Ae.matrixWorld),Ne.set(u.x,u.z,h.x,h.z)}return{pose:v,left:c[0].sole,right:c[1].sole}}function Oy(){const i=new URL("data:application/gzip;base64,H4sIAAAAAAAC/6y9D7TU1bHn2yoqKlFUTFBRWyQRtdXz/w+cbltFBQU5AioqxkZBwSAQJP5JzL0dQgxBQggqIhJzJGjQEERERIRz+yLX4XINYVyO43N8znk+l+N1fA7jOA7j8jmvvlWfX/+OeE7Ge/NYi2Wx3V2/2rXr365de+9bZky4+MBMJrNn2kGZaadkMpeOH3v5jwZPvv32qXMHD/vR4Dumzrl9+qyZg4cNrjunZnBu8C1TZ06dM3nurDnWcsHkG6fOGPzj3OAbf3DzzdZv8LDrfjT4xrvnTh09deYtc6cNHlZX21jfXPfj65MeV02feie9/N+Dh9Xk/Adjb77Zv8c/k98319bXteQGz5085xb93/qG1qa6H+d6/TXdv0RBfXNz09fH0NpYW9PwV2GorW1paan561A01DU1Nn0ZRVNzgwjrjqL+L6Coq62padqPisb6Wp+KyTfdNPX222fN6T4RmhhHctOs22bPmjl15twJd8+ear+prWtS4w9mGtLG1gaR4P9j8FUXXVhv4nDbdBON686uOaeurqa5xr7QmLN/1NTUtda1NrU0+7/q6uvrW1sa6psb7eu3Tb7LfmCNDQ21DTVN1r/2nKbGmvpWh+2nTa319Y2t6pyOL8ir7Ym82l7JazDyZs6ac9vkGdN/OHXK4GFz5/xg6v4o6/6lKPdHUP//P00NPaGsr6Ksr2+uqaviHH/h+aPPH/cVshr/8ky21FcRjDl/go1KEzP19mlTQyZmz5l+2/S50+/gn5Pnzp0z/cYfzNU/fzS4fez4URNGjb3cxeXCsaPHjruhxufm0rGjLp8wXv8w8q6+aNQlI+NfJqeDp8+cMv0m/b7hx9frY7d/b/rMQH7rrOkz5wqsydXm6nL1uYZcY64p15xrybXmaq2xNldbl6utz9U25GpNWJpytc252pZcbWuuriZnrK6ryxl36hpyJj42xLrmnNmAutZcfU2uvjZXbyjrc/UNufrGXH1Trr45V9+Sq2/NNdTkGmpzDXW5BvtiQ66hMdfQlGtozjW05Bpac401ucbaXGNdrrE+12gENeZMHxubc40tucbWnClWU22uqS7XVJ9rasg1Gb1NuabmXFNLrqk111yTa67NNdflmutzzQ05UwHT/ebmXHNLrrk1Z6ahpTbXUne9eCLbOvUC482YycZh50+jeDN1xtS5Mrk1YtXMWVOYh5mTb9OMzZk1a66J0dw5k2fePmPyXDfOplA1ta0tTaZALU0NzTYK07va1tbW+gZDcdO06TOmzJmqfrVOYpPrFvhunz195tSaxp5Q1tQ2Wnfhrq1panLtbGpqafwyyrqvImvoEVlNq02mAS11NTVOoNmL2qbWL2Or/yq2+q9gcxNTU9ccBqOprs6JrGkxO/NlbA1fxVbXC7YmmzIDGpvN+oYNazYGfhld41fR1faMrrbRdMymoK610ey2mmobG1v2Q+ey3PClEc+cetP3esFZW9PSJP7VttY11DQ7rfVN9U1fRtn8FWS9jbelyXHU1Ta0+sBtvHW1X0bW8hVkvUxFbUuj4zDbZOrlvDPR+zKy1u7Ipk2dPKVnVHWNLU5XfUNdg0tcbUuDq0t3Ie7BLHTHfuvkO3ub5KZ6J6+pocG/UtvQ3PQl/k+9e+oNo3uS3rrGulqnp948mYtxc0tz05cEYsb0KTf8YPbsqXP+KgwzZt35V2AQ/eN6HHx9XWNNTJKJputLc3N9TX3PA/jfo2joFUMMoHcM9X+ZiJtmTL5j+k0zepmG2tr4tDnZ1oZgQVNda/N+8vElwb192qwfzJgydU5Nbc8omy1y8VEZznqsXW3j/ii/JL7OpMlzbusVZWNjfWh9Q4vFNWHrahpbWvaznDU9Iq3rGWlNU8RWzWGd9rMlprvd50Fz8BcIrG2NyKzWcdXtN9i6uh5x9UZXjeOywNftyVfcw5dm984502+f+6/D0yDHLn9ujvpLjLtt6tzJN02eM3vyjF5GW1Nbb5YiHE59cxiopvr9rUrdlxTp5ukzb5k6p+7snlA6/xvMETrOpsaWJndEdU1G+344m3rCWdcbTvPdISwWTePTTHz2M/F1zT3hrO8FZ219fRMOqKGhLtyu2Y/6up45WPdXcbD1q5TVn93bpDQ3NMdgm1pamuowy/vPen1NTyh7Y6CFE031iHQT2Gu+ErDU1/aEs1cGNjXVNMHA6vKm2SKXnhlY39tomxtjGupbWsBiDr11P49bX/9V0hp656C5McfU2GKuN/yu+c39UDb0hLJ3EazDwNQ11DLlNa31tftZiPrGnpD2ysKGxmZYaIIdNseCtYaWnlnY8NexsAf1aOyVha0WLQcLa1ob6xOcjfvzsKUnnL3ysKmmnuE2NjVhrlu+4lLqW3tC2hsPjdJatLexNkFqH+pBlmt7N1qNcprOwvpG9+B19S2N+wVqDT2i7FXlmm1VE4amNoIDo2l//jXU9YSyd42rQ67rmurC1tT2GCH0EmNYUNfqIYJNaYQpFuTuJyUNDb2ECD3jtCilHhPV2IpWNDTuj7OxlxihZ5yGqTVY12AMa0H2FM99GWtTL0HCuF6E7y9FCQ3NvUQJPSP7y2HCl/W3W5jQC2V/2b83tH41TvhXIdLivUFLda3Qm3oLFHpB/bX8XGNtz5HCuB5NzNcKFBrreg4Uekb5teKExvqe44QeUf6Lw4S/in+NPccJveD8WoFCY1PPgULPo/1acUJjc89xQs8o/6VhQm+D/VpOrrG15zihN6RfJ1Boquk5UOhFBL9WnNBU23Oc0DML/6Vhwl/Fwqb6nuOEcb25368TKDQ19Bwo9MzDrxcnNDX2HCeM6yWg+ZeECT3j+DpRQlNzz1FCzzP7dYKEppaeg4Re1O0vxwizp864Y/rtvS1mvkZWs/mra/MZU2/pbT3dWttCSrOmpaGVSa1trt/PyjfX9oi019iq3qQhvLnNQH24jpb6/QS5+aur9b9AqclvpCbq6+oaGyIX02K07oezvkecvWYmaupd1Opk/JqIaWqb95vg5i8rx6xZc/86dF/Si7mzpt7eW9Rb1xIRg6mbMVChYX1T7ZdDIeRl3L9eXpp7kZce7UmtGY9EYGpNZXEXrS37peubW3oRmJ6VorWhqSovrREdNbbur7nNrb3IS2/RVlNjHQLTEAn8+tba+v0mo6WmF4HpBamF060xxQ3NGJva1rr99aWl9isS89fhq/uKyPTiiZqa9hOYRjOBX1oy3DRt1ozJcwbHxplvhmlTi02b22+aOjPZtWH/pibXUn999f+pXzY7etRBmQtGXZ7JZNZvs7/nZTJv2X83An9m/31qW6b8R4M/NXi5/X3G4D3237X0ed3+u4T2fp2ZTAft/Q1+AljtD9DncIPX0C44wdmnM6XhYINX0q7vrgB+Y5vjdHpE5ypgtS/it6J9Ge1HBB6H+wZtDh9i8GrgAw2eC34ba6YM/C1rXwjO4w1eCvxNg+fRR/Ay2gd0Bg3PMPb54N+yzfs7fKy1LwA+Ovo7fJTBLfxW/JgIThtfZjbtJ3Sm7acaPJLfiuYEVp+h9Be9Rfo/ui3Ffxp91P5tgxv4reZqEPDJ1l7ZGn00tx1b47c2pkx/8AzVfNHnzID9t5q3NcCDNV5+Ow88Cc5St/YFtC+WLNF+dmfafpbkBJyShXIPsMaVGR79NW/F4YHnrm7fOkdjz6c4rb//VnOYaUt/OyTfDWdbimdJN3h5t/7Wp4pneTd4QD76S6ay+XSMA8GvuW7Jp7wdmU/5Myif0jyR9jMMLuZTPrcDuzzQ/95taf+l29L2nPWZQrvmLvmtZGMScDbavb/znP6axxXA0u+l9D9RMkx/jfeBfCqTj9Ku/uv4bfd2ydiWfKpfSZ+TuuEcIhsCzg322w35VI/WAEsHN9JffV4Gj/RuPe0DO9P24wzenk91eQ19NJZOcFa2pXD/oLOqszvov9P6vAke2cNdtL9mcBftb0JPYveSdtm6t/KpDazQ5xsGv0674K2067t78qldTcb7zWh32l61b70BfEC3dtm6V4APM3gnsGzybvB8YL99F/wfbUvb93Vrly94hfaDgk7HozG+Bfxh8KTqL0zuO9R/V9jAjsR3zAUWPXcBH9qZ9jkg7KfDe8MeFjcYvEOyCiyc7cAa4wz6i28TaBedSX/RXwLWeEfTf3Xgd3hA9Hf4mLCNlWcN3mR9Rthfwduxq4K3hl31Php7G+1fdOv/cbR7n7fCVnv7O91+2ymbQLtsQg3wweEXnOajwuY7fBj+4ll4laNdutwA3D/6dyS+bBDwkrDh/t2l8V2H5R8TGvStLHC/+K33EZ+H0H54+JFKNxoc/jzod1gy8P7W6C+7lIG2QfFbh6XLSfuibSmdskX9gNX+xtbAKVtaAZYd3gP+crc+x+KbnuVbCQ3iQzL2I6Ldv2s+ObMTWLa0HVi+d+/WoEG+sgx8j2SAb00K2PFPCd/n7bI5NbQLZxGc3zF4NnjkN0vAGkuW304M2H9bEt+6tWe6tdfQLpuZtA+O71bp7w88oxt8evTx784NX+ntU7al7bL/1u6wfmu+0r/Vjm9N6Kl0a+/q1p7QLDv/RltK2962lIaubt/tm0+/a/60+t1iW4q/vS3FP7st/W25W//1bSmvdralvOpqS/mQyadj72pL53FfWzqPe2kvBW3ePqNbu/xFP9pP6Uz7CK60pWO3Pv7dueH3Hb6rGywfl82ncpUDPiNilarMt4B/ftBfpSFpHxi+23Eu3JbCJwX+6rcS/ODsSGK5Ijj5reNcHLGEtyvWmk27fProfKpH0/KprSjlUxuS4BQ8gfZjuo1L9nYGtGl9kMDS09n51F4l8KnR7r/VWmEeOBXzz6Vdfv9e2uXH76J9t+JM2l/r1v5Wt/Z3urV/0A3P3m3pd2XT5tMuWzctn9q9Mu0HRqxVSeC78qk9T/h5SGfKz8ODP1U7fC98UEy+JJ/6uEXAh3frI97OB1accE8+tasL4NuKiNmqviBpl/wspb982TJgxTYrgN/e5nFg1W8m8L5t6W8PivjQcWpd+FQ+9elPAIvmVfnURyf9j404s+p/1wBvj7jR4d0R+zn8bjf444jxHM6Ezyo/R3xl/qXrOfiWtIv/A4APDV/msPz7UOCt4b86NgLngDeG//I+ksm+tONPHT4sfKjDh+BzN/LdHL/NBG3eLriG9n3dvrVvW9r+aTd6Pgn/7u0fdGv/IGIJb38zYG8X3LU12iUnm7dmspvwCxXa8aHe/57woQ4fHT6lQ30U16ynv367mT5zw095+8hufQbgXzayJl0DfFy39gnhI6q/7XoxhfvTpz36VOEa+rsfBx7YmfbRt8rDor0hfJa3KxYrD4/2moC9XXGc2WqHTwy/U07Gm21Lf7uE9tHhUxzWtzraUto2m81P6K/Qp71bf413D/0nht9xWH6nfz763BN+oToXe/mt+DaE9mPChzosPrzfrc/7tA8Mm+/tsuc1/HZB2HxvX8k69zlixTbgI8KneP9+rBMT3TEbVdWppL1PrD2rOjWS38rmTKBdtrpE+zrWm89hq6fRvrlbeyb8iMOfdfvtZ9Gnqjvt+VS/RudTvRuRT/VxCnh2h3/x9t3x3aq+JO1vdmt/v1u74ATPJwFX9VG69jx2UvmTzciAYu8XkjjNYs7N2EbF55uImSWLm/ERJouVLdhS5U+eR4+UbxGefVs9Viyp3eJT6W+HfqvYU3Gg2jMveo6l6wV4bvLftYm5tv/X9Txr5OKLmazgsvWvact0bSE2sH87HsV3Hfb3eeIN0ymn3/ReupMVrFjP8Hi7xYDSncC5xeO04vOsR6y9+luL5ao07KSPjVU5kyr91qdYxZnPlATP3upxncPqY3pU3kJ8ZbGEj1F2eCj9+0d84vRsYb6SOVJuJOG5yVV1Lgyu8l++OJkvyWcyj+bH/bvvxhq2+CLfNR3uehFbbfa00klO0n5TfhGbY7JREmxrCNHnvz2GvNlWYmP5DrW3xDoio28pB6a82Qvobx/kZF7YbafHbKf4UlYfs4tay3RsgW/22+wLxGz23ew28jCSGX1Lf2wei+pvc6u5zm5hHmUnHR7m/V2uFFOZzJSq/e3vi8yXtfu3OlnLbCGWkLxtIwdl/Z23yquZja3SPJs5Lb7odrX6ra5u7Wbfqjzpw3xpjGpP+NPVlo73/bZUFwx2GpQ3MPw+F8oX9mNOle8ckk95azazyiuzjdmtzF1DPp072clkvhQP61v9Qk6ch6LH4rGqbJTBM2hb6FWFOHyazenfYbsku5KfgTFfJfU3H+452234C/t9tpOY2fy107kD2diGLa0wv1qDmowVO+GV1stbkZmdiQyETHaIBuVfZ9NH9mE5fbQetb8+Fs2FeNFJ+5qtKW8Vb2wjfhOev4OGJch58kdwR8iP4y+GPSkl3zV59rFUXgxZ1LdejvWm96l0+20iqwksXdjG/BreSkKPyVypE7nt35biNJsT8zvc7UxXgqdktiihx3x6lW/L+a1y1FpvbuVbFgN0JTzRum8rvF3Od8WHDPKQRYZfBKfFAI4fefb5Kgee6vwqTkjGYnBHJ3bbZNJtzgTyvYmc2FqvKj+S7UQ2rH/XNvRIsp3IkvK3nejLonxqxwzu+nviomXIqnzlUmydcnom68W/I05ebu0V/OYik9UK9C9E5t8O+Xf6fb22LeTk1djvqPw98m/tpb9n/aWx/T1jGbAtHe9Afqt1rsm2f2tuxKIdFWI22Vj1eT9so/92Y+xHFCtpfqlLfXJhr8qJLtjcOJ6+YTN9XnaEnDs9tRF/VhI8ikU7kZks8p8JeXZYcmcynU3ay3xrHbH036ELFeT/5YhXnWazl+5/vU83WHQWobNP9Hc+ZAL2eVkbsPNfeJIxZsMOe/vO8O/l7Qaf3+nyX6XTYuBSQlu5LR1vR1vKE+Vq/g7brtg14XmffMpzs/NVfppsV3mu/EyCcwDtc2PfxPFrLG+0hWy0hMx3VciTmAxXRLNyflrLb0/XwiE/W122q/KmNWxVVvOBs8K+RjKWVflUtrX3kcittTudsnUr88Fn6aOtc10elAc231N8KVkvA7/D/ul25Nn0zfnwWuiOt3dGzrwoPK+EjlT27yN91J7m34PT9LG4nTzGIr61K3TN28Hjv301dKrjJfzaEvp8GHD5JXTW6Ox6ib1d08euHeeF/5FffIm4ugacyh1pjbQD3bS1dnUu7N+Ov0/oi7d3hD8qbUc2LKZ1/muPTvne7cRvWoduxw5ozb4d/P3Ru9mxV+h9MqF32b9H3+2PjzEb8ux8Zg3oc7cgfEG1j+R/O3JusMvVkMgrVnGuaQueK/be25balkH5GOPeaC8l9JgNr/JB+cZkLFoDJjyRH3kJO9xOnzNDnjsSnCuQzw/JtySyYe3lZH5ltyvYCslzBTl5AJl8I/r7WHZEHx/vm7Ef53P9nvb07bvJt9aAf2/kc7z/OwE7DV2Sc9Ovl9Ad6195iW+tz6fyvxLZeC/0orQDubL1YccOZHIR8OsBl18G/yJk9aOQ4eJOYiST7a7t6PJia9/BuCz2Lr7MXsMk8PSJNVrXPyT7v8i2bN0gfmsxjtYn5X/AF5u8FQU3RUxe2UF8mIH+5RGPOfzG1ljfvZTGaT6WvpHP8fZ+4accZ5+AnX6tiQwu7yAmtN9kE10bgC4vCb1w3eyI+M1pVpxga0LvozjBZKgj6SMft4Pf7mVcivtE6z8g21o7vITtlT4mcljktxeyN5HgNFzOt+XACf3Wx2neHGsNtxVrIobsSviT8LZP7MU7/j6hv05/Fl3eASx/moy9HRr6xz6L07wv6HQ+SEcWmJ4mcycfp/aLOiOGVPvFna6/1XGtb0vHZXGUz6Psj3RzB+3ma7LJXCvGewkZMH/n8yUaFO8lY1T7S9g0xYrJeK3d6enHvkMyv33RnXJ8y387JPYgnGbFvVprJHKodUrCk/751Jaaf6wkdA5kLPSpznv/fDrXA8E5KOjxPv2ivZLQpu/uQB5a8qksjaT/goCretTGWDros4PvtoBnPfA/wJ9iPvjWl3xUIv+qzehGg9tG2cwisPg/LZ/6mvZ8qnft0NMn1vhVfbcYwPkpm7wwH/PSErluH5d82aP51IY8BT2vhK+v2sZ18LYr8s8uG29HDFD1uWvzqU1bgC3aHLar6x/ZFx5pOv6P7ANaPJ19GX2RDfk3xJM2/uwuZFs6/jJrZONXUX1aox6m42XiNPH35WStZLHiTuRfsZnaO2jfhd1Q/PYyfSTDu5hf438Vv60d/Ldas2hvblc6v1XaxP+EZpuX6rhsnVvcxRrEfFDVbiu+2gUPzX8X/4n9Dlv/ll/Bj9xD+7uxv+/9i8T5aj+3M9aYu6BTcvZPyJhsTjKWGtM7wRdEziGrPud1hi4kv9XeWYJzSj761ETer/SPyJ7Fk1U6F/Fb5a+mQHOy9/0ncrDao3+FsSuf80pi0wz+E+s1zcFubJpoVZ/mTp+n4EPELSX1r4u8dPYV5ER2Se01nZEr243+ag8xwW+2wn87gNzFnxiX5iuhczZ91rCP9if8tXKXu4k5tWexm7G30L6UPf09+Hrlsv5MrZryn38i1pKs/DnN/zs8Otorfya3vA/402jP7k7kZ3jg9Jx8OVNKxqj8/J+T/YK2tL/Z22KC39qr39XebvIt7QXvIfYze+J8uyvsT9du7IDWzn8mr6t90j8zxpp8Okb5rD3kl7R/sQcdt3VcaQ97N6J/D3GI/NEeaNCeQtJf85j0N9pKCT9bC5niBcRglxRMfslVGly5gLz3GPoo936V/R1F/H9FZ6Z8EfRP6MxULiLGG0e74qV2a7+YmGqc8PLdBJbdu8T6XMKe5iXgUe79UvDot6PpI5kZa/D52M8x9HkjvlU+HxrG0GdfwJmR0HwpeKT7l1n/EfDH/HR5FOtWay8mfLjc4FGsly+Dtg7oHwWdl4Bf+xEXg1N5XdF/MeO6gvGK5suBNwTOzMXUBV1Gu9ZKF9EufR9h3x2BPBTs3xdRt9Nm7aNoL9q3LmSO8kbzxcxdgfEKHgkexlK+hL2MC6HzML51MTrY2K39fPijurvzoU262ajfg8doKF5CH4shit3puQieDOO32utvZu4eiP4+FvG2BhoUy9eD8/Po799aRP8RtNfxW+3z1sAf0VzLdzUvTczjksDj86j80HDwQ4Pzf2k3/KL5rG79bf1fuRAZOwf6pTtn0uetgJ1vawJ2OVGO63S+pXX32cjMx4HHcSb4R7L28bUu/Dylm65lwe92g7n2PWjG+EC0V/V3CLQtjW/5GMWHs5BV8fDb0LAr6PT+ggfD885odxq0Tz0E/jwVdJYvRWayjLej22/Fn0HIw6vAFyG3Q+DJ8sCfSeTn5G48PInv7gg+ZBJ9Pw36ZRNORK4UI30T2RbPB3aDByFX6nM8/Nde/AmMhT6OZ1Pkk52f0ldtW1xI/GP+xeHLw194n2Jn5NouS/Y+2qLPy7GuzyTyI1+g/mMjVnR7dVnEPw6fR82J+HmNdLAQ8qC5O7sQPBHP6wsx75rr2kLIv/jcbO0jkI1zC8E35ZTOKaRyaHh8fjvpcxk28Bz67wS+GHvYAs6Po7/zTbJRY+0jwVMDnRuiv8+j1w/Q3sG3RjCn1r+c8KeuEPxhXC7zu7qNcSftyTwafp8v+dZhhVQ+i4VUbguFVJ6bCmED94WP83bFhwlti+lzMTjbgOcFPx3W3F0EDWXGOIp5uQRe+V5wIebXbUshlf88Y/wYn3sRcf4w4MXw+RLsXhuw21i+Kx9xPu2LA67aogsKqf25pJDapfMKqc6OLKR29cJu8nBBIdW1YiG1URcVUht1fiG1S/lCqvvFQmqjEt5q7CPg+aERSzj9in8uZbzlbnTeC3wJtn0M+GXTLgCWnx1bSH3E2ELqO0YXUh9xeSH1C+2F1F9cU0j942jkVrUHV0Jz34hzfCyCr4CeedCT+MEJhdQnju8WF01gfg8CZzKn7eCRvb26kPruKwup755USP37VYXUd99QSGOhqwqpH59YCF8s+icX0nhjMnwWPSXity8Cf+ZSvnsN/Bc9N8LDtdHH6RQN9l23XeLhZPqIhind9PSGQhqzTSmksdlNhTRmu7mQxmBTC2mcNrWQxmM3FtJ47KZCGndNKqTx2ORCGrfcUkhjvymFNH67CfmUvM0spL7ye3xLNEyDDxsDLia6eTPz/mHgd/v/Pv0Te3gTMsZvXR72AI+A/umFNP6czVy8Hu0+xrXQn8R4M5ElrwnpRvNtjF11I7MYV1f0r8K3QvObfHcEfu3azrDn0tOJnSHn6nMVcCXi5Mxo+Gl9KmOwk1cbPBr+WzxfHp3U4eArP4/Y29sle0l/9bmSdvF/onQJezgGuB9rh6T9SujZDs6R8GRct29NIJbYHjGz91kba4HiZcyL1gKXIktjiEMkeyOgZwXjHQPNFxBfyW5cTEz7aMDFsdhJgyuXEQO0qe6H77YCLyfmH8u+fBM4FxEPtyc1D8yF7GqDwWPoX0+ctjhiMOfhBmK/0djeIYx3KfHtGGxsDe0Lif1GosuKLS9lHX06eHZFHJW5HDtv8Vj5cuo8TwHPcmKt0diK0+kjXp3cLZY7HjzvRrzkfSpxNsFp+26cZXAbOy7OU3gsdHXUJTqdimeUuxwNrBo88fC6ztgfHENcpPpw4b8iaradh4q7VIM9ijXRgrawnzqT0g78rdhDdPt5XLf2PVFTV0l0Sr9N7KH18e+Wov7NeXhe/Na/dVbkPdw25mLt7/QvpxZ9dFL7Rxy4j9zsxdQyLQfPJ9TpXQJOo8FlOAc8hjo95WMvIZeimqXRyZ5yW9iuV6L2z+fl89gncn05jvzbZciJcm6Xp7kLtw/bqT+/lDhc8Bjmaw/4i9SQjwTW+a928qsD8qEjk3SeMR98uD7qgV0eJsfZn8wV57kdUt7S7bnwK55Mvmuxn8tSFzHeGHIyimPHQKfFbz4vSyOOcvlcFjGStz9KbDYaebA4pyr/xUIq/6MKqQ6OKKS6dn4h1TXr4/ZhAfHPaGKAJJZbEDFAVa8tNnD74DIO/f0jZqgksd+VhdRufBf8SwOuJPHAdwupnZHPTeyP+bWqfbu5kNo0+Y7E1t3MdzvwuaOISQRfTv2t4oHR2N7v8S3Z3qng0RinAB8ev/XxCr6V/n07U3+t3ya+SXHI9+HtXnzWGHg7g9hS8zIHOneGz3JYdM6C/4eEv/bxHhjf9W8dFPhdHvpEH6fn4KDB8R9I+6XJudpCyPw74cvK4xjLWGz1N/Bl7bSbHHt/+f3xwIolzDZV2pP6+c6wUYJlp8anuabiOObd/FrliqR+Ffjo+K3bMdF/Lf7lYPxgOzZ2LLb9yPit9xGsPNjYJNY1eDy16/JZV5OrHGbtVyPb5juK7ck6DnhdrOsz4+gjvzOBel2thScQR51En63AY6F5IGN/Lex/8Ups6UDwi2/Ga8epNaxs6xjsg7W7zkr3bY1XVp+rOHN9LbbddMl5rj5v0L8YZ5y9/ZY4r+1jv7Ez6ptFz62dsQ97Bb5De6biww1xtsv7lKL+3OdR7ZUXY74y5IQvJ2+vepjx2DGzmW7rRofN998OYP3eTn5e8AT2oWRv25O91HzI276ooXKc4sOkfPSRf9SZkbHk27XHpD7TsZ9qnxn21umcETkBl6XbON8xFrgGGzuT8xRXMt75fFf41xp8BfjXYZ+F8+186OnNnX52sqJvTTH4EOyV7HZfbKB4u8/wX8N8HYU9sdgq83E++Cx9OrIQNGgej8GOqf2kQtCs/dAB6Pj4zljLX4H/kv1PZE85gfH4uAbsyfrIGxTHp+to5/Oj5AEmpDkBx6n4U2vkRBcuKaS6IBs+ntjP1qGZKzkLPB78S+kzjrjiu9CzItYgzp9jwka5nBwZ9tPH2z/spOvCmm72WTo+g/5HhI11eT4ufuvfOibss8NHYm/HYK9uwlf2x7ZfgR2YhZ0/BFs6hrHbusNliXVQMbF1CSxfMwc8e2Kd4mM8AhrG0P+2Qmonb6X/Udjz8dgxs7du32T/f1AIHdca0PStOAmfJbm/Bvsse3gN49W64Er4oParwC/bey1xmtYRE6BB9vNqbOx48FRivePy0zf6lK+Eb+3Yq+PC3jr+YwK/48T2FpO5GI1d3RBrh8zVaQzv310bcXjmOs7cKd6+lphTNnYivD0R+jWP3wTnZ+Qkr2FdKZsp/ozinopJ2IcJZgOvZQ/U7J7/tgg8lnqhKWbrrsJetRmeG7CNOkPYTu10v20x3v5Rt+927Huc/bmCWkHtK11DzKazOROpqVCcdyV7r9rHvZLYT3gET4v6Q+fbNM6ZXpO0l0MGpsXeovOfmkbnT5l6qqvY0y+BpxTtPo/T2I/Tb6eGTXb842N/LfPdpO6iLWxXiXqGceBfAzy7W7tg7alNYCzqM5Ex6mxgO3Rqf3Yi/kJ2+Gp8TZ988HNanIvxeSlFbbb/dnbExpXEns/Ih/yoz2zi52LAPvbp4Qscp2y1xdIuS7LJbwDLnh9oOnUdfjNbCHq0f6Ic7PXouHKw13SLq0vIuexkIreKk6/jfIfZNx97kmuaxL0TEwrhQ1eS87mSOGEyv10XeQanfwDtiZ28Cd2XLijXkeid2ZbKRGK/WbQfScx2JTHSbGwm7T5f0t87rP276LvJerlEfsPmpjw5tRWuO8dhH7rDyXivw1YcHfkKH7v6XIFd+lbA3j4wcDqeY8lvTMJHjONbg6K/zxGw24QTIqfh/QeGfStez5kR5RCm4uO0/zKFNc6p1mcK/s7mrDyVXOsJfEtzava9cj3rRLMj7u/ynW5/y1dRc6LcVokaA/t9+cbzPN8g+1gWnis73V+Wb0WPbJ1eKaU1XS5jxdD9yg3Iv+mDz7vboq2pzJe3xNjVx2Cfl0lRu1X+bqKDBt9AXCFdvg7Zlk1IcNoa3+3hVPZNStSNaJ/l+qRGvS30SDWQ++hzXZxHq1yDDRyZDxu4JOpDXC9ujloLt6XSNZ1fvob2DH2moNcTaVec9l1oW5mPsWzemuLXeDvywc/Z0aeiPjfFOVPXC/1Wd2jcSn5jDzhVj/AqsZn4vDsffL4+4rHMjej4t0y/JjOPhxeCt4o/+6HLil1PQH+Vc+hfiHFpffPtQvBctSVnYR+0F3c6uqn2XCFo/iL2FLz/K8RUNyCf7aZ3k4mpbE3qcqh9PFt7lq/H95kuux0+PmIAp19r0tvBI/26sxBjPChgnzvFCearijPQR/nom9kDGmnyfAt6caG1z0SGxYtZ1KSZXajMwL6Z3ancTD6qP/rVN/o4Tunm4fjuU2ifiD3pz29lT47EXwsWX0TDtG1Ot8uhzkWa3jms+n/1m0JMK97dyLxYLFVJfKXFnZUbiYfF06nUoZktdlskWTU7W7mJOqJ522Je5AseBVaeTHmEa5Cfe01/b0b++6Djkrch22K818f9IZkb8Gs6YzU1qdEalsYJOp9yHfKvMyQ3EgOodnFKooP22xs5SyI/W0r9bzHR8T7I8I2hO5XJ6ILOdN+KTdBZ8puwG7oH5hZq53agX4I/y4csqd7mQGRJ+6rW7vKvdcRBhRi71lmHI4caq61NKlOpDVP/68HZDz0aHesRx6n5OrEQtlQ5sUEm57cwp9/Gx2l/aojB07HbpxXCxg4OPfL+i9jHvJa9APncm9P1i8/Xh5HLKk8hzrT+7hfk4+oKMS/KfZk+us0/Odoz08nVq/0mYkXDk7mNuvdR9tvp1L9pT2ca35U+ziAvofm4NTlvaLI9G/lXDDwLPyIZug3dkYx+P9kjpr/qLOSbZlP3ZXT72LWekg7eQFxhYyvPIp/Thz5+NwV5CdHg9zWQTzgCHVfOQWu/69j7+3Rb6OOM8Hc+12eFj3NbIZ6bX3NYtBmtxWnUs5m98O9Kfox3LjMt0V5Rn0s7PaZ3ndLa3OxaeTq6uRI8svMP0F96V6Zda3ydqZxCvCr6vodtV430NHR5CDSUok7S+0iPzE9UbiG211nym9EXnbW5JfWD/l3Nic6Y3cJ5N+XAb8bvbG4L+NrI8To/FcNbzOk0TIo6Q28vEscm39K5mKnQpnxCQpvOn96K3VjAb0X74nzQUIq7p5zmSdy/NB1e7c0Hf6SbGfRldMAuw+LzkYWgTbWIAwthW0rhs1xWVSd5Bn2US/wOenQ28G3EZqaDLrdH4uNm47+GFYIe2eBxwFvY756GnF/Lb+U7pln7beSEvwecI8c4m3MQ8lO3Ew+L73PJS9vcVOZw9kd7TOpfT1x3Gz7LcJVngP8U5FZ7fxaDVm7DhsgHzWHtLPh2+kh3boMG053i94knM+DRuSTzr8U7zov9JVtjl79HnarpQnkmtbWvIp/Si9fRl77cr3gnOrKG30q2LaZ3eZDfWUUf+SmdJxIN7ZFn8z7LOUc8E59isPNhEv5oBrBq6W9N4qUXY1zFiOsyCdwxPOZIeqEzmTPS/JvT4Ocfh4fftzWl19JM57eltpBJx9kWsqp1sfZ0bqVd53xvpd1+6+PlfGUlge27jpOzZuVE79R/Gu3au0nwKNf3PWDtASX0rG9LdVY1PMnYu9DT78Z9RP7d67m75lbW5vfmUx4+hd+Ub30nn8bqb6N3ihPezYdNviLWhk6DfN9ByLDikKMKoZsDw8e5bakhv3cHflN5vO9T924+0ceuGtqT8Vnzo937Lwn/6PMom2w4Xd60VzW0EHasM2qKXLa3UBc0i3hMv/0+eM4sBP0novvfp37Y4lXXhQ+jRsVlbAf7MrOw+aoTmIXe/dB++wNiOdm4u4knR2o9yXrTfGrxLvypxYuVu4g/zQcVf0Cex35TuQPfqvY72LPQ2upO9NT0v3xHctYS/R0a/s7tg/aGDkb374ncTnkOMfxH2yJebYjfZuZw19Nr1j6XswMW+zoNQ+LsktMwmvz2HORhBTqruG4Beio7bHbBeaI82RJ0U3o6Et2UjLXRv50z3Xdit6UDd7I2NN9WTPTO+rksXR9rQJ8X6aD2Om9DVvXb79Ona3jQcB3td5CDUi79juRbw4PnnHf2315HjfRMYO3DzsLHSY++z7dG5FObIN25G3p0Bi3BrzsVZ+P7Hs0HPxVzbs4HzmvIdYuGMZFjcfyKqz/JB89lMzPI2GWx/nK51fkdiyf9t/Ijx6IXigWOwV9ork8xmbwdG34Ssl2KeNJ5e0jkapy3b1HT9UPWHQX0sSHyNk7/q5Gf8fFuD59VvBt/YfLv8iMfcRe6IJ9YQs5PjdjP8R8ceYzM36I74teP0AvVUZTPi5pi7Tfdjf/SHtPfsOeu2t270cez+e3ubam+KAdl8V/5h/jovujO8ZGX8LFkQ1+8XXgsLnSaZQcOQgcXRkzoOKUj76F3gs0uOA/PDN/nc6HzBbuR5+GdYYPuYL4Mdn99MXcCz2Wuzfe5TbiYu3bvxMdZn+IP0R2dAZnLejxDf8mz1hVzkxhsa6o7Wu/9EBnTmutuziz37ybnurvkTn4rXzYH2VYe8nb6KFeZtOssSQKrNuD7/HZQPubI8edTnKOR+SvDv1Rup311PvD7nQm0a1y70B35/S3gTPTibmJa8zWVhFd7+e1lrMt+wB6Q1mVz4bl054f4o8MKMdfSi28g50PwNXcgn6cht4Mi7+Hzm4t2H5dsuPxCImMnIP+Sh9PovzTgciLzp6Ivyr8NBv5GrN18LJvwQXeyT3EuNH9AfewPWVuptvBH0HAJv5WOqAbvTvJvynkm+qJ9n3vOi3jwdto/in0W5+251Pz8BL6p5qdMDGw6UCrDqyPpIzk3Han8GJpt/D5G6bLpiOtm3259Por1UeYezgGZnyvfwx0FZkecb5nwO96umNDwln/Md0fTR3Gd1kE/hk7x+sesx7V38ENkTHb2R8i87jT4IbZda5a7k3s2TBf+hnaLx5zPEyP/5ry9mvtw7gbW2eEfEvOsRvaUf1B+7MfYIsnej4kHTJb8uxrjNwvRR/ZWMnAP9lbw39DH5MHHNYB1xA/JTZ1K+96oM3E6lWMvFoJXr1GzmthD1Wz8iBqhu639R8jeXcjAoRGfeJ/jYq3d9TPazV9m50OP9rnmY7evxw5/J/a2On5KfsD0rfRTaLDvVX7CesfsaXFeGtuUf0J942H0OTLWF10/Yd392bZM6SfkCg6hz/GxR99Vxo8ox/W35P9NH7I/wcfZ9yp/w7rMaCqXWXeYje0ok2/ZRf++nOUvs17uTx/Zz0HI7XjOZ5WZd9/LQTZMZjp+gvzIZv4tsMXc8a3hXgPm7VfFXkzmp/TRfWJl8OserZ/w3ZX50C99x+Jtp03yrHOUZWya4oREN23N63Ot9dRr9JFf+CIfNEiPjkCudL71YOBzY9/c+SDfNMDk52+xb2a7MvNYS8oGltl/sZjB8VcixvZxHR7xsPf5gvjhJ8jYWcjquRFL+LikC630eTvq2DM/wRadB/xGxBhOm2T46kLIwK6oSfZxyYZfB/xK5H69/4Wxdnb8b0a9azbBP6sQ/Gxgr2cetugHheD/gbGmLs0jZ6s94p90W2vPI/dlfq50L7pp9qXrp9hh881d87BROqP0U+jRuad5+CZbD3fMIyY5DX3RPEovfoatHoBdbYw4v2s+sZDZ08pP2cM6FDgbeyiOXzb1E5PtedTeKyb5KXph624f1wDikPnMtdnV0nzWShZXhDxHXtd1vzXunS7PZywj6X9Z3Mnm8lyMOwE65hOfSP5+hvxrPTAfO2zxto9X62D7W0zabT3rNqQScUjYk+Fe4+djHM9Z1PmsJZ/Ihy2S/V8GPDJyPm5n9H2LGRyP5v2jfOCRHH6ejznSWuZo5Ep3ZVgMkP0pMZ5qQubhi23t6Xi0VpLdno+8mb74vEsvtDacR15oMHiOibyQ8012eyjfOps1ZjKnFlc7Pe+Fr+9KeD6B774Sdt77XxT7oT7eS6JuP/sz5Oo24HeiRt3n4tWoKystIBc0ymTvZ8QGFkt3/BxbLby/IH4w+hzPJVEnnF2Qym3p5+ig6gd+jgz3x198GrUE5XvR67586/CImTsSfdmLXK2LOLlyL/UnHyA/n8Sa1Gkgrvbfqv1V5FA5uh30f584+WfYcFv3ln7GWlJ583vTGgP/rWJR3VN6LzlVyVBVVl+MPhXu97s3vY/Ixzgh8j9Ov8vw8JgX9bH2rgRWeyLnwpO0my9w3cEvOM1qt78uA2pf0A3WnW/Jt9agL8BVHbG1Z/Znqb44TvVR7P0z9GVePuZC+yfa0/8ZPqWSD161he5kEx5+kA+enxX64v0zsa/n/WVP+pi8/RxbZP7F+XNE6E72XmpRTL+chx+H73C5PT5qA9zW6fxcLTJfjDorl7c3Iy/qNOyOHIvjfyXqnXyMu6Ie1fsIvr4Q470g9v6czuFh833stbH353iGhG132g6LmKfyC+IQxYgLyX+qNnJhug6t/Jw9iEvpMyxqzou/QF8sju+6Fzt5ODhFw9H074q8SsdC9sEl/z9n79Lk3PVUvDI9LP+cOGcn7crzSy8WkMvabPK/gBjMbLXrpnzrCtOFRcmdb+CRf9F9Avch2xY/ZxciA2a3uxYgh2Y3iwuSO6+2Bv5xsU50PiPPReHUmq+MXrgulDMdv+C3uq9yAfu8uiNI39Ld5NrXTtpNPqvtFv+UF6RnDCv3cX+XxdjO/0vjTQe3V8qr2Bow+wvsWFc+6JSfMRl2/tdH/sTx10ZNYGYBtsLiH/+tbNGhhRi7com27vPfzos8ic/pHuDE7n2D9jKyvQDb1b8Q9H8S8ZLP14CIo3y8p0W+xb91aKwF3N4qz2k2v5LIhvmO0i+QK/MXpUXI0jDk/LXY73b52R7nyCqJ7E0sxNy9HLGQ9zk/YiHnz2sR5/i3+kTtnM9Xc+wpFBfig37Ab0+i7vc+2lVDsojYzGS6vBjaLF7x+aI+pLSYfbccvx0Ze9+ZRejyofT/hL25+xj7UeZrkvHamtHHfiJ7CveROzXd6FhEvldrxl9gZ8zfFH9JTszG6WOR/zW44z72ZczflO9DHjaBR/tZi619Ebzqz2/HxZ0hDo/nnjfBpbaoIfkFsOlF133Ire7MvI+8hPJ+i2jXXVIL0btXTD4XkZPfi3x+m5hkIWuTPsyRaD6uEHSqpvrYQtD5ScQhjkd7l8cDK1bRXvB95KV1fuE+fHe+EPh3RG1VdjG1fBcy1zvirIHz/9KIK/y7F1HPuQj5n0EfycD3wXlW1D752I9CZn5JvGG2tPzL5F4X+/evsIeGt/xrZMZ+n10CnSfTX7mxY81O/goaDqRPKzm6XyJLe5ETrYW1nvwl8di7zK9s+9v0/xb57cXc07gT2dDaznTGeXJGvCHlskR82/FLbNHerdFH8677qRbhWyUnCaw7Y3+JTetPf+0RqZ5hUSIzw9N2kwkf75Kwq65Tl8U91V2CLRZQHVHxV+iR8swLkSvV4/0KG669UfXXWnOt+fRfEg9onbgYn6g3bn4J/z+mj8b7PrI6O3LLpV8BfwO56hcxsOM5KvJjpYSHqv9ZTJxpsOM/J2xdJfmWyWT218hME/LzcpzhdXnQ/st4g3+N3TA/7vNYiXxyVR60H5rIj/JUi8mD2Tq8Yxm6oHs8HiB+UD7xIeridI7sfvys9XN6Lo48cNcS+GN2prQE26j88IPQbP/uWIL9VC7rV+k6q/Ir+HOA4fkVtsjwlJew/yL5XEqcI/n8NfHS69tCnrVHZnJYWcJewNZtwf863n37FXGR0d3xa+yGarvvZ35t3V78NfKg91mWIIe6z2cp8qM7cNRH+/A655XoWjYfMiY5NBvl9EvOlcv6FfZBuYWlfOvDfPCtKfb4uhJ6DjJbsTi1XU7Dt6N+3vnZP2Dn2/zYW3e5/TRgb1fO+yRrf4AaEoOd/mEREzr/JQNaT92PrR6GDGzlrPoSaDaZ8bFcHPvpbmfUp1QIPmwPOHhObeevkzuXjOZfs0ZTndhS8hi29vfxHoN9ewifaDFh13L218xulpaxZrd42vkmeZbdeZj1jtbyS9kTORxZ1frIZMjHvjxqS0r3E6O+x1xr79vkp2MpuZq3tsVcnBHnULL3s3+kvNZSaLD1v9N8fryp52ORDbF1bNf92Cjdzf4A9kc1EA+wfu9rfZyetri7WLqgc3sWY/m4Lo+6LJfnS+PenkoibwYX709+C6y5UEwonNpP65MPPl8S+VWXE9EwNB9j1G9rkEnfWzQb9SC0qfb4fmypzozcj818Ix86Uoj3y5zP+u4ByID2CGTHllBvY/Gb9xka+87lpcyFrU2c/8sjN+uy8Vb4XJ+vPrHG8bH4OwvW/0FkQHVZ96fn+HxONxCzJfRMt/YHmSOduVhGf61HlpEzN9vV8SA58/NMZpYl91RY+3JyRCYfpRXIsM49rSTHq5zOCnSqP7JaibpBh8+P3JHbzMFhu8oPo2vmp32uD2bNvow9DuXIlrEnq/3l5dh52bcHwSO9eoB1h84LPJTaLu8j27IRuRrBe2T3M7+6C+5B5jEDDZIT/VmGPGjf9n7slc7Y3o88S/aSdu3hLsPW2XqmlLSPQH4kw7ob8EFsRXs+vjUm9qS8j+SwMx9zJx35KB/6oj3cw22uHyA/dgzzODRqDFz3Twtbl32I/W7Jw4PIjMmS69o3Ys/I+fAoZ4Uexgepdm4FfkS50OWsL3S3xgr6jC2EzSG37/03Rs7H4Rb844PERcbTroeI8cyWVVbwXX9Xhn0Hk43yQ+T/B2DHXqfW9CHqS61/ZRl2TLLxEGtS1QIt58yI6YnLqvZQ9O/l2KVPgU8OOfHfKlbRWbllzMs9tGuPfeS2oFmw7rZ9CN3XulW8Uq2K+c6uh9MYzOlcz93RDzOPZqNc9hawVn0ogbdE/wXcEb0slSufu8vY91wOnTqX/SB9dJfmQ+BXPmdZ6mezD6R9HL/HeAY/nMh2PvgjOnXHo+tmW7yLtJzxzs8HH9RHZ+USeV5ltm4F+dLX8kGD9OJdw/Mg6/H38iFLo2Ovs/II9rmvyedD6KbZPdfNmqgNcN7KrykX+hA+5XjgL8j/L8cnDgZ+Leq63RYNI8Zbzp64rVuzifycXoix9O322xNibevjfSdynh0P4yuboe2pyPO7nK+LO0A6VqQ5/I5HiPFmoRdnkM/5DXU115usPsp3x2MnX+OuiUeRQ+nFw+QKzGd0rWTtYDrgfOZeJh/j7qi9cf06En15mDXyYfTvS+3cw9QOHU27Yo9+6N3ZxJzLoVlr2xXY1QOg54TI+ft4P4q8aOlh8pbKqT7Cml21ByuwP0afz7vkzfjufcZEPr+kb+n8vfmP7ApgW/P6t/TunPG96zesc+dan0eQScUDK4B1x/ty5DC7NVN6BL3QHlUCKxZ8GHhPW+CRjugO84f57hu0L4jYoGsFflxwoo+2lvHxShcsRvVvSReUF/oN8q94QL/dEzriPBedymH+hjztxnzIm777cj74KTy23nF501gOQIaVszrU5PMR9uaORJYuir3a4m/wrSbzTpvySKY7PqeK223t4zbn6IgNHP/p7NWuwFeeRPunEcf6HC2OeoCO5LemR86rA4lDHgHPYGhTbNNC+8o4v5BZiTzbGtzn8ZA4n+hwF/eoPIa86U7C37C+uAiYs9iOR2sL6XMHem264N9aHbpQ+k3ybi/917CH+wh53SPo/21keCX6ZfbF531IxB7O23PjXIPDu/E1j+ArDS49Sh2p6U72UWrS+qGnH4Z++bd2RZzjtK0KelwG8pyn+A05ikPRwdOp7VmJfTAb53SeELVAXY8Qm9kcFBNdMz9aXMk+gq39siuJ5SxO6nqUeMbicP+t4hxbqzid0kezZd5HscQ09EtyW94WNEsOzW76GK+kbiGRbb2/uZI+tt7u+C19dOfzI0mcvDW+1R75BJ+XYuQcnLeX895i0t7XfMSj6J3F29nf4lv1rtMj6MuyfOAXrHNDj0CDxdhuV2tCdzKPsvb8LB/zpTyw4pxH2aM5uRA8yaI7v8FeKRe6gjX7QGz7kMiL+neb8EFJPDOI2OboyIk5Tz7BB63Ettt3SyuTswB89yN0bSXrPp2JeIR9LvM7bg+/EbrpMnMOdRdJLH0G+rUu9vgyvyUGO5uxrIhz365rOhc7oRBzvSLu9fI+Re6G6iCPp3sqfktMrpzGb8hJmi67nn4Udzt4/x2x19CxinhecrYK/jSYPD9GPafub/wt9mEQuvMA+djf0qc/snov5yB+yxj9fmd86yB0p4k48LfwU2eXEl0+gvbW6JNN8JjOunxOipxJ12+TO+GxJ4q3tW79Lb5M64gOcrDKB3Vge22dm12F/3qAdu1N9KNde1jLt4J/eLzZl/TRW+cJHtMR/xb7ax1Ju8WO/lvlNPS23aN8qw+6IF+g92V+m9Ry0J6JtUMpgRvyEUvI3+k+/4QGW5MWEzxJ+8TImzl/5DNNth2n329P+8XI4aPkuKRHvyFmGAq8JGTYaZgWe2rVeUxksiH2nat27yx8WUP4FP9WG2uWBM6Cf2Wc5al0UJvUAj0XRs2G06wY72L77mO0aw3yGP7i+4bnMWypxVqlVcA6L7+KfNok5LlPnGfv6kD+dV/rKmrkTJ67VrHGMd9Wegw9GorMC7a1t/N2LmuZxzgbdQLfnYRP6aC/ci+PYav70Z4PH+c0oAsuP5Lt49G1YvR3OcyC8zHq1W0Mld+xDlJ+6nfEHjYGp00yYL6z9Dvm3XyYf0tyqzd3HkOedT69A1ttcuv9M3FewMc+Os7F+Lj0R/cs/Y41he6lT/DozPjvkjNx+eC59svuygfO8bw/u4o1ms7LJP1Vt/8YNU7Wnk3a36Nd61/VSf6OvTaLl7KP4TtOxHZdgm1/jPoK7WE9Rq54CHJ1ftQ3uhy2xBnPjsSuNtLnooCdJxfHvZeuv3dxTm0Vd0ydx7f0XdXCrWJv+oJCjHcue8cd5GOVZ16FnbwZPPXkZFajL7MYo2IS3RexKr1HOvtEeuY680S3++VWk58ZZ30ep15Ic7aaWMvGWXmcfUOTs/IT6Esr/UVPIvP3cG/D48ik7sj9HXJ4It+6MHLaXb9jL9jss89XTeyv+W9lb9832XscO2M+r/h7YleLO7O/J5bQHQ6PswYxXE7b+Hj722nW+t3g0urknnzaFfdKjp/olsd7gvqBiSZ7a8hv673Lx6np1d7E79NzIpUn2GtTLcHj5FVUb/M7bPJA5lE1y2ajKqsZ17cLgXMIfnw1tW3W7jwcEfbK+TMp8ic+p5dw18rjyJjJg49LvL20EOO6Bz++Glt3PX1Wcifk48QDt0HDt7jD5HFywtoXe5wYXncGPk7dgmpvfs/aVmN4kljI9KHjCWy77rL+PbZa8vAEdvgMZE86ojuEH+ftVNXiPsF4VYv7BGdOLYYor8E+aE/h9+m9RqVuMtCxhvpn6erv0Wv9+4n0nTunYVTUjbssJXdi/D6Rjbagvz3eQciuof/IbvIwKR94xsbbB5Un2S/Q+zhPQo/2F35PzLAX+I2QB5fn0ZzleYIaNuUNVmMfzIY4PYK1x7QGvbC59u9Oizts/bcXx32qpTXM+8RCyv+rmcd83GXq89sQsM/XGdxx+nvisem0vxl3nfl3O+OuLR/X59wDuSa9N9L7d2E3nmT/6DJg7Xeb7y89xVrG1iHFJ5HDPL9tijvDu9ZAp2zIGvy4rbt8XNOittDbL6AuZQ0y0xecF8eaqPwUOqJ9lyfJh29ENvrF+1kdT6Frup/hD8iV3tX6Q3L3FH38XVGzLX9I8k46v5e+JeRjzMQ7jNknmce+fEsyYH6wlNgN1Z+sSd5Ftfa1jEVvQKzBVtj6xGHt4epuwDXIzx7aKyGfPl/qrxzvk+RqzG/62C+OMztdv8fOmO0qJTRPod3fmzC5fQrZnoYMS1c20D46zimUkjGaDHc8Sftb+aBNeta3EHzIxZ5+JZkLW9f4bxuo7X+S+RqGXEnHL+a394Yv89+u5M7eJ/Gn19BfcmK2q/gUe6xT6cN9UN7naM6ZPkn+Vr55Lf5O8dgfkG3pyR+QbfM9Pr8nxN2kLqtnxN31DrdydmAt/lT3zD+Ffh0P/uHkFtayTvkQuRoZe6Ndf0CGTWd8jopx7sz7y7/beBxnS7yZVVmLnZT/Wks9j/Gx9Af43J/f1sS7sf7bPgE7/r68P/IUNJh960raBf8BWW0HVhxYeTH6vxGy6vxRzkz7FH9Ad/SOUtLHfKXzpMj7Sn+Ahjfa4luZePus+l29W70W+vXGZUKD3v57CtmzNYjj6R9vQHethVc6p5nAS4AbeLPvD+h4Zz5ok794FxlWn4/oL36q9m8t8vlJPvismsxDCjEW1iBOTyn20bJ/ZH4tfnOa743aEv/WsLgTwHm1Mu6i7FhL7tfWyy4DQ6Ou2+dO6wWzz07Dp+GXfR61T6f+a8k7Kb5aS2xmv+/4I7JqcVT5j9QJmIyW11ETkqXPObGP1rGOuj6zmZV15HWVd1qHrz/AZPVpfIH1K/6R3J3qSf6IXVI93jrgV02G/8geovXz366INwcd54iIuxzPpHiLzdvvijd9/LcXxruBPq4JvJe9jjjW5snply6YHJSS/iYHXU8TZ0rOE5nXe8fr8Ikmt86H0byB+zS+Q+/CP528z/5i8K3I+yzriOGtT1cC29rE4YZ4s9L7N8Rdr1VYdap/pL/1qSS/NXnO/JG1gNY4T2M3BiF7Wd4jfhpdtnWN0zyBd6vXwbfltJ/H2wR/RA7v7QbrbMW65D3EfNAzId5dcjzi4ccWryZ4TM67kvnVnsi65F61QvBZORzloJ5m3ao78xNZUuyxjjNQOi/5NPUeY9CL16OW2/n2XpzTcXo+iRjV2/uSL11P7YRqbp4mZ6Wc6nrscz/6nEqecz1yrhrpZ8iRmu32PruiXrryDHk27cOuJ8+5g/4fRO2cy8+OOG+VWY8eme3OPoMfMb47DY/Ge5el9fidGeBfH2/RZpM+uvPtGeTf5rW8Ab7pjdqn0RHZvmeAc/x2NTK8nvyV4oCnsScWm2Y3oI99oK0c9tnn+p54C89puyfe1PPfjg649Ay6oPvcnkFOLNbteJp2f9MOW6e3ktezlrQ/lURHbF3t8tke7S6Hc3lDOYGLw4NX/q7T8MAvnZKPSGRb/deDU/cAPMOaVHuRyW9VJ7Yu7eO0zUbvkm8p95Tol95Rehq4HXhEvEteTr4lfXw6hf1bI3ijNvlWpi39rvK/CQ9Nx31e7oo7mas8tz4+F6PjflGXh0nxBqjbluHcZ7U+ef8rn86p/Foy19qjT/ro3c+n2Xco5gP/snjHuZTM+13gbI2zVD4Wf6cgH7ydF294lTagpwa7/i6M37ruLIx3nL3P6njXzPlwL2/hrUeGF0PnKt73XE+stS4fuiMZtnjP5bmO2G99co64EPKwK+4CqurXibRzf4jTr/3HLO1HxNrH8XwWd2U4b78Zd6Y5zQeHD3L4QO6Q2QDOtcBHUQe7gRo27QNuoIZ8NfAJ1JM/i/0xP93xLP53Bfhf4+3RZ9l7Uj5hIzZtvsHPYq9Mfzo2UENisUJxA7U0Ou+f9J/Ld1WrIBvyLPRIpjeQJy9Bz4Z4/y6zkRrCe2l/O+51LyX927EnW+O3zqtXwm+Wn2WORNtG+gzABir3OAL+PBHv0znONWGX/Lvbw4752M+JN9q8/7ywY95/AXZyI/bQYsHSRvCYz/XfLg074+OtjXyLz3U57FslsUt6P/RZ2nUO5RnsXnlL8HYab6Ul9lBv4W3kt3rDdwPwgra0/962FGeffIx9Srz15ngkt6a/XQkNQ/IpzQZ3bSQvrTcNnyUm6Q7rfq0NwG3oSzl8d9ez8GE2+NfFb32uF0Yc2/EM/nceeF6OPpWNzO9C7MBW+qwHj2LdhM+LoWdD6K/LntYy8/Op7C3BRvFWtY/xtLgfz797erx96XPUGfrucy0ZWN2N/g7wb4y4uqpHusf4WfB38lvgYiK3L/OtE+PMgvNBtL0BTtVgvMpvtVe10/o8Swz8Fu1HRR2v8+39iGcqCfwuNu0A9vefYz9uETqomh+bm67nqG2wOSg9x5m1xcjwx8SuG9FTvTX8HHmMBcAfRR+XjYMCZ2kTtugu9PSAOD/oNPj7Juij7JvJWXET8bx0/Dnm/S7oeTnijfImYpV5tB8V/b39w7AP2U3w1sZb3EjcdQ9jeS/sjPf/IvA7PZ+GTSgmc21xc1eCx2h22TuC/dlNyftx0D8w3iT19tOij+PUujgLfyq8d7mJ+LA/vDoh3puobIL/WWg4Je45yWxivsw+uFx9O973rDzHGkr2YRP6aDGPz+OUeL/YcS6K2MbnugycyHbXi2GXZvA++HPQbzFPKemjs8zPETOrJmoTe/eKW5I+si1Jn0pbjOu0WFM4/UNiLVxMvrWk22/3tXWjpy2lfyffOoc7wTYSY+hOsE3YhwZ0bUjEFdnn8Udmo1w2sFeZ5+Fzez7ludkon4uNYXOqPLc+/t2h3H+eyICtKapyOx9bdHj0KSXyUM6n8jAlH/JwZMQb3kd1krJdG1lTrIT+jwJ2HcnE3QLlRMf1tvhz+PoO4E7e1d0fTt43fxZY9uc5akKWQcNx2Lfn2ONYQx+N8QnGuDvsWzEZ+1PYxrfAuZE1i/3W5/3jgJ2GQwO//7ZP0NyV2AqzpaVEHzvg4QeM/TnGvhH87/Jm+nPwdhl4jos+XYktmoud6Rd2xuf6gLAnpefRWd0f+xy2ZRK6dlisWar8aUDfP4k1S8fz8HwQeLJxf7XjHxB2rJLQMxT7eVq8ddu1GR/RYr99gfMR0uvNyJtyU5uZ96H0P4DzRy8wFr1jvom9JGuvPI98Wqzicq4cxV7swBDufkloe8N0/AVos3gjm8i/xSpdzxOrKObZjA3R/s7mJPeuvCq5Jr078Hx6R66PfWLEMM6T03mz4Hlitj3YnzPjng3/Lu/5dr3AeXO9Ub4pyQlsDZ6vifu6My+wp2C2yPmvvUvdsfB8Ui9XjvGew11tL2BXa7YGb5+Kd22cTsVv6rOJHJrydZvYp+jPWPrHXd/+22zYK6dH3+2i/1mxFutKbEIReziU+8M3s95RTcDzrB2US9mU4B8evB0c5zLKz1NHpLXVJvaFdb/i5vSeN++v/dxSW8h2jjt5XkDfdXY++a7qfjaR0zPYfUEl3nyv8kHrxKT/7LaUNluvBZ/jrjn/rmizPlU+qP/zzOk+7PPZvDGU+Lg9bSn/dQddMi96L34Te0mb21L+b4bOllhL+m9Pjbyoy4zOZOvO5OfZNzQ6q/zReajnEznJB/1Dg4ZyAr/P2L8Td1GWk/kaiC+YxLtFCd+y+fjt3thHcD6LBr33/QL3CdTkgx7536HYpe/EvQROw+DA3/ECa64R+dRWqM4q0S9r9/EuYA27mZzACOzb0IirqzZkEv39Te18aitG51NbMSGf6rL5IOftqeGDuhKfaLDzbRA1AElccRd+cDBvXif2anY+tVHWp2obFzLeY/Flz7OPsBieHBN3lXj7QRE/+2/3hW/yb2XiHIfDe8MG+nfXxjrLx1UKm+lzUQ6bWXkBuzGUPsu7tS8Km+Z4lE+yGMnngj3N6jzaWszbtb8j2/VC8v4UfdpjXeZ8XhW2zm1pTdgK/61ksob29QE7Hsm26a3TIL0u0ad/2CLHmYlvVX9b5rezu+HBpvm3MmEfYlxlzzVl97cD2kew74aOYHMSGnRe+4Xkjrth4BweNidp1/nWBKfpWpXOUluK0/Q9xdmW0qP8UoKzoy3lj2oOE55YLFcd7xttKU/2tnXjeVtKz862dOx7u/22qy3lVd98Okc721K+6V2DZE51jvIFfKXetU/m0fpUfc2QfConbflUNkr5VCYn5VM5LOVT+ZyST2Uy6b+ctWoikyPzqUz2xV6fRiwhG90SMYbXitbxHpDaX97GvLZFjNSHt9vfijjN+18Zd6F4nzM60/YB3DGo+u5TYh3q+TvdXa/73nXe4tbICyk353mz5RGXe45uJzQ0AstuNtJH8XR95J1kN90XLwYexh1cWXCSO4gaGL7VxNjVfi5jF/6auKPY5+Y7nVW77H4n6ZNlXGqfyLiG5uNOzfW0X8EYc/l4/+LVfLw/pPdE3slHDfisTq838PbbuGtU/WfEeS7nzwzuThR+3cm/JubYczWdMfc+9iWRR3D6c2E33YaXIsb1+EF27J582OF+sZaI848hH76uVz3E/HzEV3ti7zn80dZ4n+PlsG+OvyP20x3nTmI29cHueT6lJvaGHN6O/ChPKlnakPc1idebiYfaFy+w1rgXnm+Ch5PinhCttfze9c35+C7vBbjMXQef1WcK9y0Ivjnu4vMz8JOjzsfpvyn2u523Jd5pmkufgzgz/2bsu/lbBQdEnbZq/d13ZML3+P7g3liPeVz9aezrOKw1ydp8xPAfRD7I4+Eu+iyNe/Idz2txzsLvld6wrZobcl+2j/6fxZlx/9a3uUtfvJoRe9P+22zsXzusfe2tsbbxvLp86op85DV30mcu+yyCB3Ev05Z8rE22QsO3eKdM9Gsd1BE5I19rr4aGs+i/kG+tBx5Kn5XI6mZkMhd3IDifs7EHpJyUxwYV+Hwi3+pATzsY+7lxl4jT837ct6O6h9grxDY1Rf7HxzWss7r35vI5D9oauT9qA/pe042HUyJn57ZLazrp82lxD5XzMLGfwjOYd9ZWgr8IndovmkAf6cTobnjaof/42Id1WT8JeiTbR6LLkp+j0NkFtPfnt/3R33no79BYMzvf+sFbxUuD4OEXkVNyfcxgD6VL6yOecZ4vA17YrV26907EOf5d6YXqDNT/Q/DrzsES+i46G8CxAv4syocenR9vHDg9xeQcTT5iRf1Xv90b63T//cex9vc5ep3xibeJnArv2linuxy+xpiES3ftbgG+FnuifpdiZ8SfM8h5rgGPxroEHVSec3s+6taEcx02aj30nxPnfP3s3HlRe+PfG439n4at3g79h9KuMfYFXowdFv4K8tbJuE6CNvFZ+5jyHQ/gU94Fnhrnjh2Wnr3GeMdCj347Ks4g+7iE59BC8FHj/YI+U7mLfim+7ADgJ3hjQv1viDN6Pi+ruZd+CbzV+xFr4PnAQoxxPX00lqeAF9NH9/uJhzujfsPndDv3OSzAfupeU41rTGcKj4oadZ9r/fb4QvBrWJzXcHpasOfJ2E8D/9txP6rTf1jUnLvPeDtq2r3PZ9wrmMCn8q0u3pVYRixRC/4TqG/fhW08l/bjebNPMtYQZ3lcDt7gXuvd+cj5vIecrYp7I10GFkTdke7Acj++vZuNeg07IznZhdzIp2/BJg/GVn+Sj7yT+Kj3ZWdjk7fnq3tt/t0h2OEt6OBT21Kd3RS1OG5PHsU+nMaZiO3ozlJs2hDaVwA/Gnn/uOdzm9+R5DHbXH57OrZ0J77sHuz/qdhq8UGx3irGJXyPRv2Q3+GgPjvyYYMnAQ/Gbos/90QNgM7jeZ/E1g2Kmhan+YS4a8Xjg6e2pfb5UdZ9H+G7W/AvI7F70smFwNK9Hdi6PfBKfNqM/GzGhnwXvRb+y5CFCvKpNn1L69n38vH3FmREMaL8ob4pXl1FzCN62mP/pWqjXqX/gbwpLHv3ObKwk3hVcyK8E4hFO4D1NqV4OD7us3I8XzBvW7FRendGv9mM3VjFb/d2g2UrEvy653M7eNTnfeC3obkdm/MB9uoLbPKVjGsleic88gfSlSPBvz3qGKs80f2iFWJv3Z/8Cjw5gt+OI8buYIyyV5/Af8XYwvVd7Jvm7GruyN0KnccwljH0WQYseyWb+8q21KaNwwZ+xhqkoRBy2Bp1487DsdyHL5u4i3hPdAwiPhTdC7AJCf7XqIfjHkLX2Y+iFtHnawN9NH7ZgLXx9o/L7WZ0al3skbm8rSI2+wh7Ppt5HULsJF4Pivy2y8dq9rXfxjeNYF5Pj1y07h3wfZYa+u+OvWyHZUuGUHNAvsVl+mDWm+Lv58Qpmu/zIt/u8vEh9u+gQsT8O9GXQyMPn/kUmjVvb2KfdyFvl+If5c/aif9199lNyKd4tR4Z+4C4SHPyPj66P/7lUPzLq9gEnQc8rBB8Fb4t+eo9DM7D04ElZ8fGW94+p8l9s+LtN+OtBIdXx51ROkPlfHiN+q1pxPCSs3Ow/8J1HPZfvmdd1Ei7XDZFvYTj/DZrRtWmr4xaBZfzHDHwWbRPg/9N2F69qyTbNpv3mU7nnaxju8GfsjZpoM+JxK7C+RRx6UDGmIWGStQheJ+DiGM13tdoV//Z+BDxLhvvobu/n8D8ag52Yqc/Ix4TLJovoL/OSR7KOl3fOpN4T/DR2EnJaieyLL29BTmRrl4e54/8joDP8MMau2RYtvl0ZFL24xj4/zntV2Bn9NuPiHkOp4/iEI1xLPfviW957Iz6f0Ef8eQ7cUbJ5edlZOFw+NYnzg/4mvTzqNtzXed9LLcNW+NeD/envL8VtfDAQ6KWxmkYGvdaeB1hI7mO5kKsO4bEuQX3gX2Rvb3E+TWMaxE8/Ig1iuR7H+swjeVk/FEt/T9mLjqQWY1zOTKrmGkUa/NiIexwFv6sIh5L5vFseNiJzA5nvkSj7mOqifPRDu/mfIHePF5IfDUSndoT9etuP1dyl1MrsdDlhYgH7uKd41Ws7yQn/bBp18HnBvpsRJ7HFoj34OdH5ED0rWRdo7krkm9Q+w5inLH4AvFQOPsj56OQE61BLkPOZevOx3+9TvtKfPcoZFUyqfeb30d31b6E+HkMNmdIIe58uQS/JhlbDO3i7UByI9OQsfd54/mEOOelO608Bnw33pfysb8bNdM+D/rNleDZHGddPJ5cB5xFJidiZ+bDw33xnq/fLzOMeHIi9m0S+DNRI+Hvf5zM2lln7frjj8ZjM0fHnZWuL8plXVEIO688gmj4hDkSzjJra7WfEvW93v45c6ffnoXNuaZQvRfdx9iCDVH7+fgs8fxTavMkMyO523YqcyffqDfqLiU+uY650BxpvG280SD8Z2AfpmP3BI/DH8mGXIGOSFeuLcQ8SC+noNeS+R8Xgn/luHfMdbqFNyxryFHofgedHZDuX8tv9W/dRT6Bmtg7kFvl9gRn8N3qr7Pbit81d4o/lc+Yhb9TzKL3sxcR79xKzCPb/CNsvuyD3tWeH+fo/U60J7CHNxcij6T3UxZgD/VOykL0Xe/Wqb0O3zSP+erL2I+KvWy/t8XPQWz19wl8jmws5Xn4L9m0v8VWKEd4byH4Jz/1k9TvlH9aiNhS50Pno6eK636KzZFd+CVyLjuyGPnUGmo+sq238+4rBF89hwIs+u7Dhutt2V9ih5cYvLwQ/l+1YT8vhI1/GTqXR4zmfcR/+bKfQ494+wvkXPb1N8hYk+75RL/O1t1l2DTdWfFwt3h1ObqmvOUD4BHfHynEmks1UQ+BUzWKSwqxLtZe+/3onc6/PIwcqtZI8FZy208UIs6ckI/2T8jhPYQdVo3KEnyo7N6yQqz7FOutLEReVPc8i1dLkRnR3Cfq1TNPFqp53bLgFRFLl/9QiLWq/NPqQtgGvSX6u0Ka916NLKmeU+OtxLuHmccLMQ7d9f0Etkv58dXYvXajWXA/7rt4At1R3PsYum9xevnBQsRrqq/7fSF0UfP1dCHyS7oL7rfY5/egeRq53LXIs8Xt/tvh8dZwZn0h8njaZ3oKnih3tQ59Vx3Ok/BwB9+dSL7oSfDLtz5BDKa3z55BH3W2cS12soX+X/AOyzpiP/m8zcypZGMzdlI2eVMh9uj9LVjiDelmJ3xWzdgLzF27wc8RjxWN/peIISUbL2Ir9B7cC9iQT2lvIx5bh83RmxFbiXkkG1vwlbIn/4YYRrbgT+iL3g3cXQh/om9vRTaMj+UdBd563hr0zONs1z8WYi/M6CyLhkOQ5+3oguzkPyDDm6CzPeotvX0ob89tY1y6I+hF5uXMQvBtR+T/neZzo845s6cQe5SKT0Tzztjbzfy7QuRRtZ/4T9gHvbf+T/hc5fn2wH/FALsKcVZI64ZXCrGeU2z+b+GhYsOdhVgLyD68hq2wOKz8eiH2DvQGyr/FX3RC217eFX0dnZJ+vVWIXJlqh/4d8ZX06D8QD2ve3ybGS8ayIep7M39G3kbbWN4oRD5cebt/Xwj50vtN/x77qfsENKdjeB/nn7DJ4vOfWINIzv89PLHYsvweMix5/j+xvbJ17+CLBb+NPTdZ8T6qbxkB/bIJ2ov/v8GvMf9H+Cb6/wNxvu4h70KPJCfvEKfJ1v1f2KX36DOC9+7/D/Td1iLlN5Efs+feZwUxr357IG/z/T/IpObov6DX79I+lLXDh4WoVdDa/wPsg2TpI8ZiYyv/M7Kkvbt/hue6k+Q/okfmH8v/mXmUDr5fiD10vc39n7CNWje8y9pTb8D9M75A65j/jH/R+7b/DTvzOjRI7xRDfFaItz8kc/+deGAusGp1ZEP+ayHyA9KBj6DH37GDD6qj+BD5kVz9V+aoP/2f4PyX+LAl6j8z/4MxKp/9X4gxFP/8V+yM3gX7T+Qx9uRjXBq7zt7+N+ye9OufWY/rzfH/iY7rnfH/QRyi+P5/FcLf6r3sDLVqfs6HenvJm/igc3I6m/wZsXfWxvW/mN8R+cB5ZNThZP4nsbfefP+MuMvWFGXxZE+8XVL+f7FLurd5L/AnjF12Tu9K7ysEPVqv/Q/kX7L335Fh6csh1KSZ/y4fSG2S5O2g9F2t4gHU1En2DqA2zP5f5WDaBfeh7qLyYqaY4Ryc3ss4grr0ofnAqTi/n8EHc+ZF9RKHcc7U4vlyH87pbMxnKodRd6E11IHcFXBYIVM5iHbd13QAdUp6c+1gaDabUDmEmigbV/EYavzMpvm3zo71S/mw5B0Ngw/lu9Kjo3mzRrHcNzifK/vQjxrOLhvXkdTLlYdlKodTj9pXeSnO9Q8x+vtSkzySsZ/OvvSRnFu3WMJ5eF7UGxQPpf4kUwh6GmOfwun8hHd1j6RWVnN0+HnVvYbiUdTSyN8dzbhsLVY5lnuHJGdHcXZM59T6Me/y0UdQp6dzWIdT16ozUP2430nnEY7kHhKzaZUjkAHJ1ZHUrektg77UIuoe5m9QR2frjco3qbV+0+g8Fvx6V/Sb1NLovcKjoUF+59iklmlb4GlgXTCA+iKbm8oAanfF/+MYi+qFTqImR/Ugx1KHZra6cvx51RqK8nGJPOeDHr3LpnuAj6OmSLp/DDVvZ9GuNftTRueJ1OBJ5r+ZvF21NejJxhuj5ROTeiTThYHU76le8STOIMgmDwC/7mD/FnNtMuB4ZBs/h+baiPOLg6i11l1/Wc7t6p3Wk6mX1nvigzkbq3fDB1F3pzfyhlBzZXF5Jcv9VDorcRp3EGmejmcspieV09J7h8qnpLWplZORPenvSdQ4qT7lZOoJbS1WPgE7YPGS06AaUeWDTwGncmwnUmut87Mnc1eM/N8QaqKmGA2noo8Wi/h46+NMU2Vwel6ymOUsj/6cQs32IGg7kpzAKdxlqrnOcsZQa5CEHouTi6dR/3yy1pHIid4my3Ivgdn3yhBsl95kySHzeqs9x9zp/Np34K3ubjoXHdEZrjM5Q6271s/i3JzeaM5R76361TM5r6T61TPSutBMLfcGWBxYOQP6zZdVhmIDVQ9/OvZKb0MM5bzt5/TRGGVDzua8vM4Cn01dvdZWtdhG+c4zuT/K5KR4JjbE5qJ8Fmf8TTcqdcldHOUYey5qaDNnn1etxfCxjIi7jivnML/KX51FrZ3ew6qlvlfvrtZjH+SDzqWPybB/SzbN5LPcwJ1UAxN4S5xFPQc5VN1gM3ZSdYlNnIXUWdEmbMg6k4EaanffN7guqZ80HjZxJ4lyPnXYH+VqGqjp1RqkkbrBo0zv2qhZfd/oGYaP0Nq7hXtXNhsPh3MnkmzHcGoXdYaohbu8dE91C7Kterrh1N6vbwv8c1lrt3AfkWSgQIyhtUY9vkN79K3UEGrN3ApvTU8q5zFG6eQw8Ki+tIj8qN6thTMpuh87j262twWdlagrLA7jfLfikCLzojeFh3Nnhe4TPg//pfPvw6inVax4PnOk3EXCN+Nh8fxEfw0ewVkA5TDP56yQYsECd4jpzazzqME2m+J8GBH3MFeK+NyK0X8htl313kXiGfPFPi7NUZfxMM+9K2aXihcmNZ9G2wX4I72neSH+SHcOF6iTV23NCHRfubyR2DrzPZWRyTuMBl+UvM9osnEZtlfvy1+CTZDNvRiaS9DpdVMGX0R8In9xAbxSXHQx/PwAeGzYK+fboMh5l0dQ+21w8SLq7aXvY6ip1puY7cQkrxh8BfGSxcTly5Na+q2ZYjIu1Ydegh7p7OTl0CCfNZq6fYtVimOxmXp/djTjsnV65Qru7jB7V74Cf23+uDyK84yam0u508DWuuVxxHiqx74cGrQnfgU8P8Lwt3O3ntmT8qXInq1NKpeiv3on4kpskcle8VLss8HlsfDZ5tTn5eh4J8L582msl4ujsSF6b3EcPtf0wb/1VrxJVL4SuZWNHk3sYb6n+i3dDXs1PtFsbOWy5E1h48kE6pn1/tfo5Byu4RyD79bb0Jcjq1pTJHywufTfig/m+50PsoG6P+Eq+KY5GIfs6YzVWGydrXGK44k5VZ8wlj6fMafFuK/Yv7smdCFzJef6lUcagw9Sjvcq4iutI8ahp5r3MYxLOp7Mu94HH4dtsZjcaegbPM+MwffJzk/EXmmtkdCmvZUriaNE51XYN/uuj/ezwO98PjLiSb+/dna8gxbnY7bGvobffdgWcDHuYvc9EdVaD2KvRHeO5oBVIz0jgYfHGN+L+xHcd78XdzR4zP8Bcf+RsW7yd6y/DVyilvv9qF93+/k+7SuBpWOvYFtUXz0FmLu3HZ4d7wu5f5HtWEKNwQJwvgnN51KrqXHtpUa8GHea+t6Pxv1N8iEl3k/Ywm/VZ0+cyXF+raF9IrULlXiTNmo+2yKG7YRO/fZRatFVv7uYsWh/xt/D3RIyNhCatb/nZxuGB58Xx10wXpN3F2PUOqkj+e1waqTaYh0/AX5qfS/fJjxDqGnO0u75vmHUzm+NNdC91Hrqt4uof13P/frStyXJOF4M3iyPO5adD1OguR3Z6AvNKyPP7zyZwXeTsS+IcxHuU8QH0aD/r2/ta4s8oeJjzUVLwiv4IFgyJpzyTzXc3yzasnFXuvsS9ddap8i42vPRXom3VmLMwyOHoHEqTmwBVnt/YPF5DzXm4rf6Oczd7doDFT/fYE9ZbeuSGuG4V95zvJU4l+Z1VryN4PnzBfG+UNTGtsU6+4F8Ks8Lqb3vT7vud18EzhJ3yWtPZ0m8w+B49rSxrslX3730b4knGfb+1H993E3tNN9FPWoJmtdw9kF0qr/4dhS5Vp0Tk65sZCzHUoewPN5t8FhRfzaz9y2+VeKuQsc/iv5r4u0R31vM8lvtG1biTdGorYI/2usRn0dQiyGcr7O/pjGezvolS//P4Zvo177kEuCj6S9eay9eOr027LnPxbHkjdfEW7u+li/Hmxieh1+OfTiN9mSvvxjrG6enhnlUvYT4o7GrHmQPsH4rWtp5G1cyq7X2IPBP5W7GGmRAOHX30wW8AdEBnUMZ14DILThvV8Efffcd9sc1ri7mYg+2Wv01jzvoI7kaTQ6z2M1+DqB2fQ/nUM6I+6i9/STqvoZSN/s2Nv/TeNPE7Z/sxG7aXQ7IQazBruq8g3zrm5xtGRT3Jep+Dad1NfdejaD2941448jtkWz5BGyvzrC0YGNF2yRgtQnvNNpn0L4XuzQt1pa+Jh7SDa7BZ8lutzNGfWsf56B0pmUgY9xNvYRszIptvDsFfsFZcJdpL8cZOh/HHvY4+iHrRfCLX4oph3I+x211PvJSsqt7480Hx9OCLcxwDrM/dm8vb/hI9wfir5agvyPJA2ew8R3waSm1HDl4I5vTL7Gj/NZztrRLf56CH69R657jrM1qaFespT7KieyjDiFDTWBiT6S3sif70NPt/FYyI/ujsQyhJqE/9vd1+pfjfQqnX3ePK28/AJuyj9+WsAOiLRM5be+j/n3RBdkE7adIzmV/TqLPvni3yOdEtrI//YuRJ/Gx7EHHs5zTORl4HPUPfTjr8R3wrI59XqdnSeSvfI6ujfcsfH17IDoumT+R9qHEVKeCpwYdVP/+xFcTOOPwDmc6tO54A19SpuZqGnrzJv3bgUtJPT85UPmXXfQfQD5kGnLtdz3nq++puTwfRL1fjvMXr9Ce1P7lqJPfkfjFyB86DWVyAi3M31Ps+XH3ms9LlhrvFuqlN1DDMY9a6xnI6lJ+K1+ykPNfp1NnOAn9LkO/1uzCNRH/NB/8Z9JftRSj4/4W53OWOm3xZxC4JuJrp4HzJOq0R8DPfti6HLXd6qOYvNjtLEyRHOjh1G/fhS1tYb9wH3U+E4mncvy2D/ZnCrLaF1sk2X4jzme6vDZAw8ucf5mPPCTn6crUkCf2fBA418Ra2O3FtG3peb026snVJ0f/RZyjySAn09i3asGe92HeN3NOaBJ1ths4O7OHOrGJ2PhNnLObS58G7N8azqEcwXkZxXOSzd2cT5TNUT3JXdQMb8H+DKXPRGrjX8G3dMW+g89LjrN7bd3gBmrdt3COr4s6eelLH9qz1N9uxk7/f+y9CXRcxZ03Wr1vakm9t6RWq7Uv3S31IrWklnS71dr3zbYWW7Ysy4tsebfl3ZaNsY0BA8YYYsAYcICQQAghBBJixBIgLMYQJiEMkzjr5Jsv53s58+bNmTNv3syr5X/7XsmSbUgyX74Z+finqlv1r6r/VnXr3ltV/SvYN0BsVAPr57th38e7NcIeOrLmagyeGz6Ge9QxWEO9G9Zsvwv8d8Ea+GrYP/g5lH0RvldWwPj2L3C/KoA1n1tgD8I/QJ0D8F3sJKzT/kewBelnGhh/9sM6igrwVbKWMwfWyZO1ee1QfzLEl8GaZCLvQxAfg3Xp/F7F37PfQKe+9y7QLALZU6CtMVjbuw72dpHvDlOwp5LMl4gtmiF+CuxigPTfsN/BpHZ5HuZgJ2viaz9onX0wPhP6ctib44Hn0xTRGJsNcl2G8fkE8J8J9dQDzTFYv50DshSy97R0Db8B4k+BTn4Fa7Auwzj8AIzPH0N/SIb51WNA8xnsDeHXV28Bn/kE1qo+DfsiT8Eexnfh/joBY+wZ2FN5BfY8Pgs0U7BH7xPop/8Oe21OwxzsBWj3PDsrOP6MeArSC9h5UFS3ZAw4CW2RsfoY8LMI9rmcgzFyGb/PF/blkXUkFTC2XATZHdBXz8B7zlOwR88MNJ+Iyp6B8eopsHXBD4R9WAXQ1mdQzzfgnvss7JuTwB7ei7Dv6SXYe/JHWIdGxqhXoP/eDXv6XoF9fFpY93IR+vv3oH85Yax4AvbW/Q7oL8C+orMw7vF77v4IYxHRJ7H570V7SaSwX+MFWGN8BsY3AyfstyW+/SLsTbbBHq5/hTUhD4GvGmE/yD/Cs8ZReI4gNOdAD07YA1IPc5UnwB/IOodngT4L9oX54b36eYg7OUEPDk7QTxr0kSD0L14/OdBuKsxhLkD8Uxj3n4A1KpfAvpdgfDwK8Xdh/v4uPH+ehTnJJUi/CGM6mQ+Qush7vTvAny9APY9B39nBzmOkc8qTEL8MNHeAX03AXoP3YY/bBKSvg/QrMGeuAD5PgT+/C3vB6mEPy2lY63sB3uWY4X72HKzHngY/eRP2WPH7R56FfRzfgz1N/wb++SbMn8n4/xbsMyLx98GvrsL+pp/AfeFdGBv/Gcr+A6yvfkeUfhnaVcFepP8FNI/BfsN/Bp//FNa7ToOPkX0Gb0G7/L6Sf4H57bOwZ/AOuLfdwfqm6xK8/yTnTE7DNwWyLvFV+E5Bzom6BN/7iL5eg+/IeB4WfRXO+MLjjusH8I0Sz2Gi0/Bdnpyz9ANYA4DHrKuvwvcgPG+I/gC+p5x4hbVFvt2T8yEvQZz8Nv0r8C2bvEPh6fFcf/pVeF9NvrH+AM72ob8fBt8ByVkffDp5Rr8E9ZBzy6ehLJ6zT/Fxci99Db6Bkm/Hl+BsHPI7SpfgDCVyjs1rsEaCnOF2iT9fq4bV72Dr9Eam4Zs4+db8GnybJnONV+G7Kh4/pl+D7z54fkF1qIGzDd+Ebyvk2/cboDcyhr8O+h8A3UrgN3reEJV9Hc4xI/PjN+A9P7bvhTdAn2Q9wOvwTeq5V9CF1+FbG56jU34a2PdTWpb//dA34NsW+f7Lp5NnuDdAz+RcoDfhHGx8n5/i+cdzuqtvwPdxPA5F34RvlPgeMvIm+Anx5TfhDEM8rl99DfjH9K5pOHcRj3NULh3TyfSbsF4CP6dF34Kz2vC44/ohfIci8+Y34TsIeZZ7C+J4rBh5G3jDNFNvwTdc8vvRb4HdsW6n34KzcPHceOqHcBY6+V3yt+BcffLbRj+E31CY+h5Lb2d+SOvsYt8oR96Cbz3kdyTfAp3jOemFt0FXxAfehLOPyBngb4EeyHlxb0Xi5zFQfb4O9/M34PxPPF5GfwjreaZArmT2G8TT78CZdeewft6B70RYDyPvwBqMM5B+Cdb3vgVrnIhO3obvcSeAfhmcb/kWfwY16Lwb9PwOfJcn12/DtyE8bkR/BH0f+5vrR+B7+Nkn+i78fg32N5rexM4fo/SN7Psp4uPkLC8+Tp653wW9kfXPb4O9RiBewtZRUL1lw/qlt2FMI770DnxD3AI0OfA8x8uCn5Om34YzcMjamx+CvPQdL9gIj7WU539j6VTn6+A89h/C2oALwM8pqPNN+A51Edp9Gs4MfAfSn4U632L3z6tvg03xffPCu7AOB89Tqd6+x56pqU4eY+nT78L55Pj6wo/gt+mxfafeBZ6PAb0dznh5D3zsLJS9wupxvQdlH4CyA2xPAW03h9ma8ky/awMNmWceAZ85zfzE9S6MmSMQ910S0p9iZ1lMvQPfYT3ghy+xcy1oW1G27v3qO/A9sQJ4Ju/5r4D/JLNv61ffg3Um01XoAh/H4zCVi2NrYqkOK9gaxeh7sB6AjPPvwjdinE7bmma/q0Lrd8OY/CMYe8ka+3dhHcIA0BM9YLuPvBuJ7++g8efgTIv34NvfOWhXx/yQ8nmFnW8x/SM4Pwr7ydUfwforcrbYj+B8UfKble/B+orzwM/dojrPMF+iMj7LnjOuvgtnVuP5NdX5b5hN0fvwO8VkHPgA1hxin3G9D+e4PgHxh5jvTX8A8RNQ9hjb2zv1HnyPJu9VP4Cxl5yv+wGMM8RnPoAxCs8tpt+Hs4KnIP2EqM5lbJ1z9H3wsQFoV832ZI28D/fZAYinsb2lUx/A2arkvN8P4DcadkA9iD3XUD7fYfspXB+Av1VAuz7Yd/w+/ztQwGeIrau8+j582yW/6fMerIfBYxel4dhaLyo7rL2kNiL/8ByG6v8qrGPh6aeg7AV2Blr0MvBAfp/ifVj7RNbgvQffwaeq0AhPQ377+z2+bBWjp+97q5iPwToNWn+EzW0ob2F2ti21yzT7Rsf0g9h5ax/AekLy29/xdquZ7GSehcde2he2sHPPmIxsrQXVp4+tyaH94gR7j37hfZhvqEV9jZxt+D6swfgXqPMB6IMf8HPLGiYXmRv4gP4BduYTjcM5t9Q/n2K/YRTl/Y28w7gM93c8/lN/MLK1Z1O8f+L7BfUr1w+EOuVsnKeyQzqVvQLWyb8H6wpOQPoAeydK9fkpe/dOdfIrWHPyAZyr9gC09QDrs7QsfH+kPvwOnP98GcZh0q+uwBnXpI98COfS475NfeAt1l+mP4Q5AJmfX4bz2HHZC5dh/Ce/VXEF0slvrHwIa5vJc9eHsF6R7Av7EH5zYQfEm9lckeqN3+f4Ecwf2qFsEpwRfQXufaXAQy47d4jy4GDzKMq/hz1nUZp/Yf2O6ucBth+N8vYSrDW6AuMnOVv+Q5ir8/FkeG95GXyJnAV9Ge71fPwp9u3GdRl8kvwuxhVY00LWj12GeTj9PS1YE3gCyl5g33qo7C727ZuWzYLfJv4Q6El//hB8mKzjvQz05EzpD2DtKDmv/grcL3D/dH0I588T+ivwrIT7MtX5Ceizl6F/kXWAV+AeTc4kvAzjHlmHeRnmq+Qe9yH/fIHTr8C9BgHNCfbtnfoJnJsaTyfnWvPpV6H+E6xf0/QrcCbhZZAdQZ96if3uWJTXQ2kNq5PUg++zVy/DmZzk9yyuwJzcB3Ey3pLfJrsCcyRMQ+vvhr1Cl8EPK4Ae3uXTOk+w9+tUFgnrv5TmD+x9OdWVlp1NSvmvYGWpbhH7ZjL1EX/WOrT1FpzhfwXWl+Jxg+rwIXgfdgXuieR3iz6EtnA8+hGMLdifRz6C318gNFdg/rwO+u9p9hxN5U1kfYHy8Bx7J0bLXmT9i/IP7yJcH8E8swDoT7K94TR9hJ2DR+n/lcUpP39k7/kvfATjBuljH8E9l/z+10dw9jW+f0U/hrk9mft+DHNIsm7tY5AX237qY5iX4nHt6kcwtyTP6VdgjSVfz3741vARrG2WQ/qEiP/fsz5I099h+0wpz0rWB6kssktCWw+wfUxUbw44H/5D4feeaFsD8PtQH8GaOnKWKR8n982P4Tx8BHVeZftWpnmdRCH+CTur2fUxzHu3AG8atjae1q+HceNjWON64RVBXh/IdYStpaHxZpbO+i+cmfwxnDdLzmr+CPwBAZ9/YGtpaPwfYH/Qx/xv6MyUK96PyH2fpydzA55nss78I5hb4vnBSLweoHHBujC+HvK7PB/D2P5ANbOvmY0ttKyKzRmu8vVjelrPH9k4Q9vKgd/g+BjG9mRM/zG0RdaFfgTp5Azkj2AMvxuX/Rj68lWgMbJ1pLTdUvj9uCtwXvc08FnB1i5RmjNsjQDV51F2Jirl7W62xorSPwRr/j+C+HPA5xOsLE1/ivFDZdzB1jVEeb0V1LD6B2CPBu/zOTBukH5B5jMfg37IbxPzMr4EvFXAPpqPYL1rNYwtZ2Bc+hjWE+J2qU4+ZmslaJ38uryP4R3IH4F/CXtvcJXvy3z/ep3FaZ2viOIvsTVgtOzdrA/S+En4bSmeBx/En2X95QI/DvDxJ5h/0vhjzJem+bawr9L4BXYm8DSv/6gojqDsEebzNE7mSMRv4zRIFK8S4rgtKu95tqYvHp+CvvAHUT1TrCylOSqiP8rOUac0i1j6BT5+FdqC9YBxWVyieFQU754Zj+tkC8Qviso+IYo/zdZjTvN65uPPs9+hmObtxdO/Imr3dRH9O6L4ZRH9JyL+PxPFfw77Cz6OxNec0vjvWbsX+PGEpz/KaKjejrGyNH6C9fdpPj1aLfiSC/rm3YwmHn8K+uOzbA0mpX+RnW9M65xm/YXG32f9Pc7nBUj/gyj+z6wtGu9m+o/+GOw4BekjLD7Nx8l6lB/zv3EJNJ+yvk/H/zE2VsR5y7mEojmgW/y8QffafM5+m5juP/oYaHIhnay7zgJ9moHmfZZO9+D8nv3GOk0nek64xPY9/YbF6V6nX7H12IhvC4/jdE/TJ7DfJAvSE6CtT9i5gvF6yP41vn6y/4vnh3wb4uskewT4tshvl/P1Z3NC/bmcUL+XE2Qhe4t4WYKcoJMgJ+ikhhP0Vs0J+iHv6Yog3oj5LwSeS7GMefBet/kS279D7Evm9Pnw/hbT0L1CKvjd1VzoC5U4ng9jF3nXUwDjIXnWLYT3DPh5ku4/2sLqpHHiq3ieOpUH/hnE8SLgH9dP9zER38DP/1MF8F4OPz9M5cJcJRPsnsz4oe3+E/uda+SB5zgnyEVoSkB20vc5aOsz+N3YfOAt/RLbh0XGRjuUPQc+VgjztDSgJ3PXXJDlXfDJfNA5bjeaD/VngO9NQ9lc0GEatEXu+07QoZLJQu0C/FO5yLzaA20R2fNBJwnst26jBcB/4SW2f4rcKw1go5+L2iXPjKnQLimbAumkfg30iwfYnguafgz2gOTCeC6D9JOwf6EQ9kroIZ34qgl0dRL6Tj4852pAb2fYb8rT/WVnYU9EHtxftKCr82y/KsqDObwc+uBpxkOU3+unBH84B2cX8LyRb6l82XROKJvGCWXJ3gS+bDYnyEj2S/L6JGtfeRkLOUGfeZwgL+m/vIxZnKDDQk7QYTYnyEXGB15eMibwOiH7TXi9lXCCfvyc4IcBTvBVsreI97EgJ/gk2cvD+yE5B4v3+VJO8AE+rmJ7K+I+QPZZ8L4R4oS+GeKEflHOCf4c4wR/a+SEPt7ECX28hhP6DscJ/aWOE/p4mBP6dSUn9OsQJ/TfUk7oL3Wc0N9DnNB3yjmhvzRwQn+JccJ4FeWEvtPOCWNOOycaAzlh3GvnhHEPtxvvm8OcMM70ccK418cJ414PJ4yNXZwwjg1ywji8hBPGouWcMCav5IRxuPWSsAezBcYxcn/pwP3CC/Q9l9j+xN8zeppOzubqwunFoJN2qCeBpU8Vw3MQ2Qflhe+etVDPORhLvXAvrsHpJfCMRr7LlsD9CN9Hpn2gK76ef2P3GrpHlYwTIWiXtFUD6dQPYT8pmfNXQJ2n4d7hg7bKIf08pHtA3mpcjw90SOr0g07wPYjusf1Hdt+h+0ydrF2qB3quL9BY2W/cx/XgAX6cjDe6P5SMkcXQLqH3wf1xgt2bqK5G4B5XBPx7QVf0zO1LbA/sWXaPo7KcY78fTWlI3/RA2e+xeuheVzK39IOMZP7pBh4cjH+q5xS4L3ghvQRktMI90Q98ZoMeCJ9ZoP+T7H5K9TAF8wSeBvfBeHoVJ9DXcoIspA/y9Tdzgk6aOEEPuA/G9dDACTI2cYKMLZwgYz0nyEjK8rZo4gQ7NnKCLeo5wY6EH14npC1eJ4S3YuG3kuM27eAE38N9M25HclYf74dtnGAvPv08+23luO3I2Wy8rw5xQt/p5QRfHeSEfrGIE/yTTyf9bjEn+CcuG/fJLk7oO0s4oe8MckL/GuaEfrqEE/rpUk7op4s4ob8s4YT+MsoJY8Uq0V7vlZwwzqzhhHFmnBPGmRWc0PdXc8LYspYTxpy1Ill6sb+VwHi7GPukH+6hfZD+cxane6v/yGjoHmry3qYX+gIZ5/svsf3LMhane73/DcbAUmh3MdD8hI2TtK1XWJzai54LDWPXE6L4m1CPH+4vzdCPSP1tUJbsD2q4xPabEx5aIU7enzTCmGBg6ZR/opN6qJ/c9yNAcwbmon7wQzLelsPzXQx4ILptgLHiLZZOeSDf42KgkwTGz7Qf7l+knjJ4HxKGMYfwRsbGINiuCOLkGbkM6nmHjTNx3rxQzzr4jXs/PJPmg55PwBzMD/2C+GUQ+rsWZOf3t/qF+RvV5wmY7/lhbJFAu+QbPZY53o/Ie5YAvCMi6UGIq6CtY4yGynKS0dA6iU3/F5xR8BCccRGEdwXEt/z8XJcTaMjec75+cv4AX4+BE8paRH08hRPaNXBCnWmcIGMKJ8iF53txPTg5QW9kDSEvI39uwEU4P5+XsYATdJvFCXqLcYJd6jjBdo2cYLsIJ9grxgl27+cE3xsQle3jBD/p4ATf6OMEXxrmBH8m4w/vt0s5wW+HOcFv8TgT7yPLOaGPLOUEH17OCX1qKSf4+XJO8O1lnODbqzmh/67mhD6+mhP6OE9D+vV6Thh/RjihX49zQn8f44Q+vp4TxpNRTujLmzhh7NrACWPXBCeMXRs5YezawAlj1xZOGLtwPD52beSE8QqPXdNlMNfF4+EUB+NzP6ST7w5kbToH43MP0HyDjZP07IVX2NwM1cD7czwWRaPgw3jcmK4GWcjcqRJ0S9aEVfDPFJimEuyO5zn0HIz32ZhA2xphz8XU7lPsWZjGH2DxaCW8z8kCfh5g85DpcvDVDGiL+LAD6B+C52iehjwbVoB/0v32wD8Zc0Lwro/oMQQ8mEBe4vNEpyHwSXL2URn4CU6nstwB/ZQva+WEdNzv4vWTMwH4slZOqJO8b+H5JM90PJ9kXyHPA3kG5HkmZ7Xx8uK5VlwPZZwgO55rxXVVwwm65ThBtxwn6JY8s/A2wv09bpcuTrBXDyfYlNz3eVvje33cH8Y5wX+Wc4LP4D4Y95MNnOBXE5zgk7gvxH11Cyf451ZO8E9yL47AMyk55yIC/ZrcB2MwNsbAr8h3k3KgIXwGoew65j+U5hL4TBX0cRP480U4X6UGntl1cNbKGfZOg577cQzOf+DTyVkEPD2Ox2ncnFBnGSe0Vc0JPJBnQ543cp4xzzMeV+NyDXGCXGs5QfZNnKATPCeh53JchWe3BtAhB+n/zp6DpmvBH0KQ/k/wDirKv68g82CgIe/Q6mCsK4D4UXYfjzbC87sFdMvTN8H7YXIf4cvi+0Wc3ssJ9CSdpyfP9TwPtZzQFp6Hx/nB8+c4/52cwH8/J8i4hhP0gP0zroemS+ysiU/YM+B0FzxTkzlYM4zV5Lt+M/SREpDxDHvOoueQ/AGeU/h0Mrfn6Umcp8Fz73j9eH4bbxffy+Jt4XkgPbPiD2xOyM64gPG2g3+PAXEVPJd1g66KoawcnkNb4Ht0AdCQOTxZq9cFfYeMq938czcn0JPxgU+PckJZcs43X7aJE9pq4gQeejmBtxWcwPMqTpBrFX92xw/+A/3HfyxgAQtYwAIWsIAFLGABC1jAAv4PhmQB/0dCBpjrenbeAhbw36EvyP6C/Uuc/kXLfJE6FvDnHQv/HHaQ/Ql8zTc2L/jAjW3419BfZP8FdfvXoEvZTfIp+wvrQ/Yl/E/2F/Qv2XXav9nwL2Ej2U2Ocwtj2QIWsIAFLGABC1jAAhawgAUsYAELWMACFrCABSxgAQtYwAIWsIAFzL2eST4r5OPyWXSz0+fK/zKQ36Au+Zes889B85eU638H5Nexs/zPVP/Npsn/k+zwl7CH/C/gY/L/RN/8U2SWf0lf+GuUaQELWMACFrCABSxgAf99IV/AAhawgAUs4L8YVAtYwAIWsIAFLOCvGukLWMACFrCABSzgvwoUCKE4VLPCudJUs/LnguoGdaCbyLtRmRvRq26St5up88vw+UX4u5k6v0x9N6OLG8kwJzQizHXNoFII6XPFxWlzQ6hnvvKz865Xdj5+ZtNfmz933vztfpEy1+rqetd/uiw3L9OX0cWXDa9n/2t9bD6a60OjUmDwoQCVhkEcn512MyFft1AWzcq/tu7Z7c9X/7VtzWxjPrrryTG7vdl1zVdmto5uTj/o+kCzMDtvdjibdr48NEc9X4SPG9WHbqLt65VD89T1ZdtYwAIWsIAF/LeG1WbJEcNX4ufmhb9kBvyhcMDvwyEX9hHQNHLtC4RwiHAkjMshnI7mqQ8ROgJyjcvF/DFfgKZxuCxph6QHfKH5ykKbKM6TryTm98UCLD9WQsuTS47yIi4fY7QMorIcpfBxJaI8xh/mjdbLQrEuYnwo1BULkPZp2yROykC74nKiNkh4jY7nQke7pLOjs11CIWnvlDQ1NjQ1SigaG/BVU4OEAsexTQvisNjEti6gocVWMON6dr5QnsZtVksOAcQLbAV2q81aYMGwi+ovmAek7Ix2aB3XoACn55DaaL2sfpaHyyBoB2HO7TwgbUY9onYQzx+mclGecWhlLeTwZWf3hXhdpA0rqcMu0IjLiuTm2yX0s+uL15vjsoIOqS7xHxet32512Bwu3JbdMat+NEdbcT5IfSI6dA1vIpT4/Ij2ScCsa06cNw+4G9Kx/nJtOeL74vGAv2ZpsXgoTsc9iIKlcaJyNN6B3Z/2AxJS4L6B+wTtFx3tjRSNTR2SjsZOGvKdo6OxSdLY0cSuOxokfEWdtIZ2vhKchss3NGF6QtdE+hjpb5J4B+xkNDik9KR8Y0MHAemS0BHbSRW0b0LSHPYtEEGwJfN3JKLJgb481/Vs+tnIuU7eF6GZAYvVRv3oy0Dsg7PTxT4qSqN2h2tOsDvYvr1TCqaUsmuJlIHmx9Pi9mrvAPtjOzaSnEbBRxoasd0kUmLzhkacg+Mk5ONxSJoaRNdNLGySAKS4KukM+wPE+psrFOffCHPR3Wz5+WgEe6AvbV+hPLqmro52KVY/tkkn6WvMMMQCJI3GcTq1GQ5JGk6Q8n2OXIsxqz/G8yW468Utw/qiNG5fSONtSsDn8XE8SvBxqZiO2E/QFbopG90Igp7+XCA6hv5AISXoZDrGcQnVp3SGbkl/wF2H9JS4DiGOrxriGm9olFIQ7xbpRaRHDClRJu0fVGdUlySLzFVI9yJ6lBKTkDmLtIl1ELCWlO87ki+mw2KR/MUiIATyC27C4lKqIxJiUL10UiWxOM5jfgljiiiPeCbTnbST6ARTMe3gkOkJJzW0Ex01ED1QYLHINVZDE3UpOjYwVYIOpLyL8iom6XwIeXOHRF9MnxLBJ80Am5mEM3UyE9Q3sHziOPMXqgMpXFPRiIvEaUR6IyHRGlYJ1S71HUxLQ6wXkscPySygGmtg1yRokEuwOExnzBWkEja8xtOI25E03gVpr25keiIhViNJF2TngdC1aQzX0wszaLtg3HYq+6wBqL2DydzeweJYaXw5AHU/LCe7llM9sL7Wji0ml+FQDn1Mjq9JGiaRt7NQyCNpGA0MDe3x21AD0RXvTQ1xPVHH470Jx6mPYBWx60bef2CAI/lNUj6PD+fVW7GP6YmEGEQ2Ps58RyrogeoOENdTJ/UPQU+kcwn5zH8kHXx/At3JxMqXSmRyogcI46OQND7CyORUZP4a/IVcUz1A5+T7En9N8xuYf1nMVkFuEhdd8/JeD7P0QvuO2DdIH8OhDK5ltB/F9SBrZ3kyOVzLeX9ieUTuOB0pQ2wrI2B6IPSyBr4vCaC6aeDzZ/hMPE3WQHXAysion0CchHFdYMyVNh+u1Q/IKMM9goBc8yHhhcXlM/L5PAHtPM9xuWS4VxCI0mfwjPOux2dxiRfz5/Ux3MDGmC8SEiMCn3JROBvtIsxKl0uIIvk0HKdy8GGcVpCPz2/g5b0ZG3xRgC4wkAg+nI4gz0dDdo14PfD803BmnMiJXVc2f8jHZ6bPrEt03cCnE5gtJmS2IERCwj+J49DErk1Wlj8TjP+bhyDHTJlmg/KOLTZDJtH1FwX19nnaEiDwNpesN8LN62COtqFHymUzwzjfs/mXS+cElFPMKCOfI212PqR9Gbnn1YO3ZGY4nz4IbzyPImBZMBTSOWRU8OCv56pjTv5Mlpvn3VuiwPCIrtFsHmVyhVTgg8TZ9SxIRCGA0s0O4zLzEOQT6iZxKgeDIi4XHxfJSfkXoJgZl89oiwfOkxPMlScnXnSNnHPzLqRfWw/mT45hpDybjBaRPEwOBv7aCAB5PG6MEiaDguezGELvnHyL+Z8LYhnmk1EhM82gn0E3Wz45lkmuIMDXZpDHCLLSuGAHjwgKObELieP6i/G1h9pJIfOS9vh84MM7TygV5BDZh+WZZsghgKSZRSEF5lfB5FBYWJxAQeQwgAyEZw/hVQQvH4p45+PuWe2SPDdm0nuNbuey0Sz5cDmxLAY+Lk4ncYXcJONl5+1CbUNlpPIZZ8pulhEIsvMyUx2Q0OAtpn6ogNDN9ECtJxNCL0Exk70Y9OKVMRsz3RCLUj+mcaYPucItI1DIvTIWj+vNLYobZgHSDDImr0EmxFm6YH+TAaebCXBcRiDoxGxiIckTtMV0oJAT2U1mKj+VnYH4qcJD0ohkcfmKFTRGZcTC4F7qxf9pulfOUsg1T8/8nVBjMHIFf4315ib6UJAqcBzrxQsgOvIKuuL1xuuR9y+xPgwiUF3QUG5SmOVmBVNMXHIiM5EdxwkBpBE6kkF1gwsTqjgdhKwi6js4zjBLfwCmO6okGpcrFExBxVQJJAGUxPQsp7qL68KrcIN+PLP1gmEQYHCL5HfP1IPBRIDzjVQXPPcYVF4TFVgRdwsivNkEuuHllSuYrAojyMvL6p4FkJmHXMGg4CNx5ZB8GsY1gK9nyukV2R/b0msCOb0gkxGujTNlNJjA5sT+RmpNKhmVkTAvZ3LEwXpL/PpaOeeQVzEj7ikW5FYUU5BEmofNTeNYPmJPHKc+jjOIrBQKOZNPITcYCYhsmAMDAZUDi4VlwAxRlyNx4s2MRwUOFWae39m4lndPscCzB3iLh9hOHuxvHq9b1BeBR3oNvGK9YzVTPk1yg8A39S8DzycJWZwmKWicuJSYP6N5Bih/14CqDYMozsOGE3zNeKahm8+nuiUse2iI/Qfz7FaykEEFoYHGlcTHQCa5QQWg8igMyrhNZlwbjMzfiI3kBhOWlQhoYHIaFILMBuH2SuNiOalMMO2Jy+amoUimeEj/ephMFHIirUrhVslpSGRhcqoUKrlbocKqYLJiqAxULiWWUSU3xOXk4wY5ANfF4kYG7FoYxMpEVl4+kJFdK4yidIUBbqO8/ApenjgUgq1my0nkIqJhOTwMxPX4OJFTpaQgNlO5lVRGHkoit1s7I43IR4HdkocS243qQZSmMiixbY1Mflw/BemGSiMv/wy54zIrZujkGnlBVrdX6aEyEr6xLEpsSGpCBY4rqH8SPyRxFYur3CAPzaDXKqWbygzpDFo3yKoUQOhoulYEg4gWX2sNWAcqlkahwTrA6XG9MBqWBnF6rRRCAK1HSdOIg/Hp8bgSa0+pMsRpSRbNxmnxOPVNI9O30qgkI5/RoCSXs3WtUHqxkFijRG9MZx4+zusQII4TNUJcpSGKEl2D4vg40GM9UjoISSLmVMP0rxSna1UKrVJsI3xN6VhoUKm0Cg2J86D6Ar1BWQPToQBSL9EOfw1K1TDnFBvAADIZ4noU0hlYGnNqArgWg9CYqN6J/snYNkM/gh6VM52NgfI1R/qNoMLqEZXn/Z5cq5Qa7ay6NSQfuyrVtRZfYiiJbvG1hoRAoyF5CqUQJ+kk5GlFNAaSRuohcUJHugL4iAF4MNA8Woy2YRCHUM4wh01uIu166fPRGFQ31KcIRFdESxhqLJxSqVGpMagaSJ6YjsrF6wtbgAEhHCIaMj25xVCCHQiNRosoHejYTdfXaQmUiNpLw/JZ/ZTOzduD0FA6UT6BuE5WH1+XConLiAF1Gli9bI2fSAbFfPWLAfIjXi4CqHOGP4B+KC1Jp7pmeqZVkby5bErsQW3B+JnX9tg5lWJbkGuWhuJ88TKKr2frZDZm0KNZedob511T3xxtx/nCIHLOqFfLZJlPtu7eni4evd1C2NLW2kzQ1sLAX4tpefoZ6OmdCT6tF+psbWueEYrAt3VtXbgpEX/dXZjvG0BcJ20rDpI0kwdevpup94uip7url8c1+b1z6O9m6+b10jNHvbze56u3d6btMG+IB05moViXzV8QvE756zlsTdCKM3lgchbOrosvO087c8avA9xGG48vItOcNpilx7gtRD7Pp1P798wCtZVwPcMOYMd4XKjrGvtcYyNex60iffJ+z0zD67xtFgQbxNPamnn78GmgP4F2DttS2rnycBrrk4L+Z/quyAchDv1IuBZ0h2b4f8+1NDN9aaYcYh74vLiszFeEMjN47RHx3NPL8wh2FHgR0/D5YnpaT0+8vlm8Yt5aCZAAPr+1Lc5TnDdR2ozr1mt9mLbf03sNf10z5RPVNas/tM7U27z9pGemXWak98TjM9uZQ94ZNmi9QXtx9F4r2+w03hY9c/SjVpGscV22zUi71i7XHy++4Hh6M3U0t1xbpqubQRwXg5SZC3x9c5W52Tp43EwdN6pnJm3ndeibZpXpnBeMVgwUj8fpOrtvotxMxMsBmptaBBAaUVxMdz3MqGN2PYAvVH4O/CnlebrOLgHXq6upuWVGODuNQFyXGHy+GOJyovId15bv6BbFMV1jCwAJ4TV1NRJaKNvBQno9A1AHmllfSyPfhlDHdcvOBq1rrjJxdHRRNDU2AxALZ9XV2YHitHw8TsvT02sGRjMXumbEhTavxXx1zE3fMKtMO4T8Om22N4Lfc8RA1u6SUChPQla2XVyXhK9HKNeAeAj07YhfEz6zPbbAHuhnhEAvDuN1kLKsjoYZ7c7fjph+Rpt0nXInLKQWQkEmsr55Dn7j65v5MqLtJoxHSSMtx9bDs/JkHTCUlYrKSme2O6OtOB2/zlksX3yNNV0K3yTEm2bIKeZLXJcU6puDj3a6Tp/HLNmv0YE4Lm6frw/WiLO9Ezjv2on6fzpQL76PXZvWA2k4D12T/2dH2xwPCH9ZsGcD/nl8Rh4S8gCI0dN0NDP9z8/bX4FP/JXY6C+nN9Hzb/xZWJTXe530a67nKjsXjZhuHl6uwZ/DDuJ3H3OgTXwN9G0ioFl1tYlp+bT5aG6m/Gwe/xJ9YrYuxbYUhb1/ah+YrYv50uay0V/DGPHn7IsL5xAsYAELWMACFvDXjYpKhCorGGgcwXUNxOdBxo3gxMiGEMOZwVBdBagRhTWs7XLCQzkLS4OAMpbGp2NShmqEqqpZnKSTuggtQVkplKkUhSBnvDxi7cbDalaOtDmbrgyxPArE2qhEQlu0XJmQPxtpcyGVITUNdMSnzQ6BhoCP87okSMdlsZpngKcn9aamCHCmC5hdJjtLiGdls7pJGqEl12JkQjppm0dW5kxUlVdT+2CzoKpImItEa1EkilA0AmFtBJUHQsHyUBUqryL0oTCmo2VIXi3QBEsDKFgewDShcHkwEKqmtOFQVbg8Qmhrcf2EloS0nOg6iO0RDJSHaFgeKCW2xWGI1BP3qVAgSMsQREhZ3GaAleV9MCV1ph5T7CyNIt2eyus03WFPycf1zIlcjLxcDFLOjutId+CypLwjPQWQ6XDhyxSiP6Jjgrx8VkYcEqQ7MlE6oUt3uDLTXY5MV256bl4+vs5iZXGbmbmuHAyUl5uPcnFZAqw3rOhQpCocCYUjVRy2TFUkyiEugtXPhatwiMIhjmi7KlQeIAiTC1wAU4ajkapoOBKtAjvWknKIarQ8iDWJtRmKUXsTe2G6Wmp3XJbQEftgy3HE7NjuYWKbQF0wRvSN01B9HZoJJArFqJs7vWguFM5xXTgrDqB2xXaxF6YUYDMgO7FQCr5OT3FgDedgnbuI7pm1Cqh+ic2YfnlkkjAzN9OVk4N170i3u7BVM3GYScyb6XKk47w8kp+bmeciNASuTAdOynW4cnNoTm5eDknPzM1x4SI5mVw4gjh/GJEwzPmxnv3hUDjAkTQ/VjrLQygUxuoNkDCAYoE6f6AuhgJ1oRgLY6G6AA0RCSmwHupiAVSHFUgRC/h5/ZLrwiIBvJ4K7QUIB6iwwG7DQPbCApaGgeMOcm0vdBSQ0IF1iiPkGCiEkZPjQsiGlWd32Fw5Niw7Bk0ncVcuBc5wYOlAtpiPyebHQvgJe6FYXYDxzBIQvvYTPgg/BYWMJxzidm0OwmKOy+aw2QusfHs2rNAZ577FAj6fnyuJYW3R881iWLvsnLMSUjc5z8xGOLYWWEj95EysAhsWipy7BbDacizic6zE5/uIznDj2Plf8bPK+PNqrjnHar6zp25wHlL8/Jv/wPbh8f/KZ4ZzpZFQnD8XZtPMVe+N8m5U5kb08/E4H//Xq/PL8PlF+LuZOr9MfTeji+vR/TFpbnyUo41jrmseq1ZWoQvRDIq54uI0vrw4Lq5nvvLivLn4EOfPrmM+ejHt9fLma/eLlJlNx6fNd/2nynIjmvn0fLPlvkwo5ms+X7oZmhvhnnEFunszC8XYvqqQQhyfnXYz4bfb0Yw6Ps9GM/Jn1z9X+/PVPzuNj3/oQ/PKcb202fLP1s31yszW0c3o5zUOof87AaF/USH0C3xvf3AMoQ/w/OP/kyL0avTasen/0SL0bA9C75ax63+XsPBS7bW0L7awkKeda5x7rovFiY0IL6RtwgNpn/BD+Po32fXvazz+wSLww+N3KXPT/pNOiP+9/dpys2n4+kl9RAfi9LnKEvyr4ub4XsACFrCABfzXx8RwtmlbV5F5c1++dbKl2Di5zCO5td0tm+wrla7rbJYcafXJdnZXSDd1RaV3V/oVB3tydbd2ZWluD5cpHs11pWxYnae53etJGxt1pm1rrJPv7i+RfLvAkrRvaSHa2Z+aMt7WhsaWRdCxRdnSky35imORgPpYzK9c39EkWTVYh1aurEGjIzXoaHVIcyHPmXYxJz11zxoXmlyaZjpUG0x4oC5DcTqaYr5tME16Ykm6/LauLMWhmvKE8cEatG60DO2tDyRtXVGCJltKDAejpfotox7JBY/LtH1rGnqoNVH3qD9XfbSqyLp1KMt466BDcUtboXqqNqgbH/NLJlZ7JdtWuiU7Rgskk21ew8R4gfRQLMuxsbdSdaQ3xXhmsU63e7tJcmi/HD0ZckmPcq70C2VF6GhtUfJ+rkq7o9ubuKe+NHHLsE+6rafIuHFDjmz76lzp5v4802RHoel8v0p2e7s9+Y5FqYqtdZz+6JBDsWM0X7p5WU7yllWZuu0bMqRb12XLtm5wybZtSZNu3pSqnljv0G8YdRn3NoXUh+rD0v3dfun2gULd7uV5sh0b0mVbtqbKN1aHXBMduZnbut3GFYs9GcsW1SUcbvBpDtf5tRuryl2Elw2duZmTjdmuvR0h6f6BIsnOFQWyIw0B5e6GMv3eLr/iUGuZZN+iYumRukrJrqEi+d7hPOmOjpKknStz5btHcyS7R7OlW/vcyTvWZMkm16dLt67PUOzYnIp5dCi3bU6V79xilxK+iXxETiLvwdoy3b6aiqRdPWXSrcu9ss3DfumWsQLZhlGfdNN4rmyy0W/csK5IOj7qMo+vzLCOr0037hx3ynZuSJPvWpsu374lRbZrLFNGbED0T+xAdEfsSOxA7MHbgtiB6hTbgtjlaGuBZuNQSLppzC3dsSpPOjmaK93RWWQaX5ZlJ75AfIL4AvED4g/Ev453ZamO1vo1UzWhhA1DlZJ90bKkqXBlwoFYUL+30Ze0eWWxZPvKIgnvk8Q/iU+SPkD88vhQqvx4k1t5aySoPhIOa9YtrZKMjYUkq5ZFJOtWhtAUV649UlOhXrO4TkL6DukzpO+QvkL6Dd9fSD8h/YX4OelTpP/c2Z8qObooV3pLS4l8Q3szOlJfJj8crVQcjFXJJ1qbpGNDUcmm5ibpRGuzhPS/7cu9kk2LatDGzno0OVgiOdpZJNu8qEqya3FAsrOnXLqzvVq6p6latm1bGppcm4U2j3nQplXFaOfGdLRvuwEd2pKMbhlNkeyf1KN9uxj27klAU1sT0f6diWjz8gDaOFiJjg+lSyYWcZKJviiaXBJE20bd6LbOArR5SRgd2KlHG9ua0HhvPdq5Nhvta65Ge8cy0Y7VeWjfHq2E8DO1NAfd2uFFRzbppRPDZZK7w2Xo7ogP7e7AfrgkgLa3RSXbF5VLzkTd6N6ODDTV45Uc7PNK9jdVSY4Opctv2ZyA/dUjPTrgkh1ZnC/Z25Fp29bv0e7lKhP3VYVMk005zqVdbdoVPdWmieagfWdrfsq5oMP6kCc/+a4ah21dV6n5lppgwrdcrsTvZDiSbisvSb7FX5x+qMWRtmzQnTHcV5cw3F2XdLjBm3AkFtCcDTsNh5vSU08VF1tecqYmHWl0JyztxfnRQML2ltKksd5Sy9c8KYaT5cXJUw1+zcCiZt3G1lLzjvZC6/ASb8ZwU6NlsK8pYU97ln3rkjzjrs5cy9Z+j+5IfUh2YjBdcnK5RXqspwDtbw9JDjSFJYc7fJLbVyVJefmJrngdTbZXS06uSpauX+OVEj1uba2THJ/QSdatCkqInrcurkQb+mqp3on+iX2IbYiNtiz3ozuWWSUH9mjQ0Y2J6PhqEzo5akJ3jJjQqWEzjZ9aakXHh1Mlezekos1rC9EdS+1oy0Q2OjCJ/WCjEZ0YtaBTQza0d1cium3UjOuzoZMrrGj3Fhu6b60M7d+jRVOTGnRwkwlt2ZSJjm/G8Ukdumu1Dt07LkNn10rRfeukaN/uBHRglw4d3KXFfqGj5TavKaL5F5ZL0H2rVOjkokx0a3822rPZhs6sl1DagxvN6OiGJMktKxySI9u16JZxo+RwZ4bh9g570snaQt3BIYtxS1d2+mRtZdLEomDCrYOWhH0r7PpdK52a3d1ZltEVBdZt/bmG0aGQfrShzjLaFTavaqqx7ynxuJ8psBtfSUtNfDElxfb1whTj8QqPebSZs40OlutXd4fM64c9CbtWOVVr1xRq1o16NBNr8lRr1xaq1w7nWbrbW1InV6Xpbl1uVd61KDnhwIg14bY+U/LZZqtuc1dO+sTiQMLOaFXSgSGz+Y5mp/7WmoDuDJejObJLiQ5sMdJ+drTLg27ZpUB7N9rRLVsS0OE9irgOduywoYdXStDkVju6bbuM6uHwbiU6uFuD9u/VoOPrkqmej+xUUx3ePSFDp9dje+xmur1ng4zqee9eHTqwW0t1uWtTKrp13IAeGGN0JJ2UuW9MiXZvN6OvjCjRd1ok6BvdMvTNboTOrZKih1ZK0dd7pegrY1L0+JAUXeyXo/vXSGkeSeNDkvbACjW6Z7UGnV6rpOWfXozQmTUK9OQAQveuZ7Sbh1NT1qxwpQ42V+StWpVj2T2Wot24LMM23upxTYylmRc31rvWri7UrhgsSl/WFrVvihZn93U0pN5VmmMfH3YnjvcHEza1lRrH+8oTtsRKnPurC52b6nzOwY7q9LVDQd26xeW6LeWlOQ/6nZZX7Vbjo56UlBczbYZzPkfKbeX5dtJv90Y8qcta6mybe0qSNy726XdzXsdAZyR1/bJiXX875xzsC6dMDOcnjdf5szYuzrWPj2TYVo85Uvd35Bif7Jeg+1cp0HdaEdXbxSEJ1du3OiTogREV9eWn+uTo/AoplZnY5oHVUvTUIhm6MCzoivSJH9RK0BvVCP0oxN5TvNCG0PMd7H0E0d8zvSz8XgN7N8HnfasToZeaEPp+PUJvViE0HWHvSd6qROjxpRK0rTcz9WCjJ2lfNJS4dmmmY6zDm7lm1JG2qLG6sKcp7F3RXJozHKvK3VlVkL+2MZgx2l7mWNlaVHSCy7JtiIQyNjdWGE95itI2dpQnPhlNSPha0JT8Uo4peUVHUeHKzrK0I1y+fXO01LG1rtS2ra7MsiUcTtvcGUjeVO0pXNQQ8i2N1eR2N8Xy1re4M/u7K1x9HOfrbwl6Vq7IdK7rys0e6Pdmj3W4s5e3V6SvH83TbxjL12weSbFtHnCm7mwrtO6PVOq+0StBz3ZJKb7TLEXPt0vQS40S9L16CXqtRoKmOQl6NSJBl6IS9EuHlL6zuexH6JepcvQruwJ9li1F75QjtKrTk7W0x5c9WVul395Rqlve5s/d1BPU9zf5fWsWBw1jg37D8GJP5lBTddbkqEs10luUvSga9q8eLUheXFVVOthW7B3oLcnbsDzbtLw26N0YDbgGubLgQF259+SS5KQJrty5mQvb19T58u4Z0GvO1JnN6yv8njN1NsMEV5q5rqIif3FNRdna2tLs1oaqsqE2r3dgwJu1vK/YNbY4N7O3vqx06YA3oysSLl++qDhj5WBexvKlBc6xJUFjY0NtcN2AP3GopSJnbUfI0t9cXripN5gw3BLM29YV1K3s8mbtbPCbiUyDvb6c94PYJ+ok6G8zZegnBRL0XkAi+TRXin6WK0F/b1Kg39jk6OcZUnTVrkK/tKrRL20qNNziLxhvDFt/ni5Hy1vKslcNlpiHY4HipTUVJWNLi6wDkcqSJYv92R2xyvLOlhp3d1O5vy8WKh3sL3H1dIVzB5aUZPVHOHdLlKvojoWDrc11Rb2xiGcRV+Ob6C5IGy4vL908YTR2dlS6V9SXeI/2mwyj0Yjz9rVqxfKWksI1VaVFt25SKfraq3Jv7cc+Vuf3DLf4CvdMJCb01HOe9d1FacMVodLhSFnxQGOweChaVdTdUZ3XXlNTWV8XCy1pLvN0tofdS2uDvsWLAjl/myWlMv4yTYY+LJGgKyUIfVIkobJ/noXDFCnVxe+TVejXyQnod8ka9Dsz85ef5knRT/Kl6BdOKRquKveNVZW521urvUOR0kBzQ1V5Z3skr6W+snJRS7CkpS5cuYSrKW6PVVYMRSu8o9FQfltLqGxltDx/bX1J7uGlpuT+plpXdyzq7e6IZN+yXqs+tkGtXNRVkbOovdZ525hGc/ewRjO1Q6k4vkmhOLpFqdi3h2H/HoVi316l/NBOpeLoVoXi8A6F4uAuheLAHoWcxG/dolD0tEVyFnVVZi9ujTnXr7Hb+ptrM9Z1FGT1NESKVjQECpfVhYr6IlWBbTFPRlttuHJxezinq7q6YkPUn91UX1M+0BhyL6quwDYNFy+pCQcGayr8o1Vl3t7ayuDycLlvSaw0+BurAv3WokBEp7+2yxG5/h96DfqVWUP72U8cevRTRwLawPnyrhr16O9MSWioIZy3pKa8bKy6rGhT1JfZFw0HxsNl+Ysi1b7VkbK8I/XZ1s6aqsrues57a12mdV3Mn9NTh/2lqbpgZ0NB+slOq2FFv9vZ1RQuGWyLOPYMW01L+qpTH+hKSBhsqUtdOhiyDPdUWR+uNevXtHsyH4ma9GMDfuPS1tqUkd4Ky9Il5bZdw3bT+WpLcmdT2DfV6bCQORmpv6sh4plqzLK111eGhhr8JSujAU9HWzS/typcsaGiLH99eXn+aHXI3d9Qk7esstL/WaoO/caiRL9L0lJf+W2SDv2PRDXFb03Yf8xq9EmBDH2WrkZvh6ToU6cG/bhQhj516NAHhRq0g/O6PsnSoL+16dHilurcgWhFyc7qYtdkbZFzb11Bal9VZcWhqlzX/rr8lKlwXkZnU6xgoqI857aYy3y4Mi/jAJfn/EqV3bS13p/yEGc2bOzwWVqbm/J2R0vsD1ekJq8YCpom+53msVWFSZvHbJY1o/nJa1fnJK1e4U5+pDwlebLHmdrW1JS3savYcrrVkripPpjaFav1HigvtZ2rsRoPl3vStlaUZnU2xgr3VXqd99U4DLdU5mTcHU2x9jVzeYTXw1XZriXRcMk2rjjztjqnZX8sL+1XJqwPoxb9JlmHpmKu9H21+Y7P09To5ylq9HcpGvRzuwb91qCh+T/Nxj6UrEW/sinRMz0S9FynBD3fJkUPjkrRwXCZ8QCXlTXZHEjaW1NuOBbJtezlSk331Notp6ryknd0Fic9XG02buvzJJLn1H3hUutkpNLwUEWq4ULAmXS+KM+wu65StytSk7An5rHvr/LbzteYDLtbi5MmO4oTD1WW2G+ryTfurwhZXq+Uo/dL5OgXNg3ax4WSP3Oq0GWPAr1Tiu2VpaD3jF9blZTP47sk+N4tkdy5RSL5wIfnLWMSNv8ZxPPZNTI6J7pnowSd2ixFW4bdKhLfsDZPdaiqPHF3Z7FuW59XfygSSDpc6bXvj3ksx4Pu1LuKi+ybBj0J60eLNGvHPOp7wk7rw0V5xq8EXabx0RLFwdb01C2jearjVVlptwcKU7avzFaPr8nX7FuWoZns9uiPl7pTpmo81tsqipN3dBfr9zZ5jNsWe3XbxrKVe1sC2skOv+6NShl6rgPPL9ZK0NulcvRMtxQ9OixBXx3EGJAiMnd5arEUvdwgQa+HZXTO8ionRd9uk9D7xtOL2DWx0YvNEvRCqwTdvVGKTu6QoHOrETq2B8/jJhCdu9y+A9F6iG7IvfmJQYS+OoTQweUZ8o1j+arNq5xJW/tyrWdbbeqHa02Jh7j8tK/EzMkPVaQlPxjKSNrd7Mp4yJ+rX7csz/JQMDPpaGeKmYSHFqcaphanJj9c6qR0Y8vzbA8GsxMnW7LT7683J9/fbNVuHHClbhsoTLirO1W5f7lLsXOFI+mORXbVoaVp2mO7JfRbFZmHndoiQY+MIHRkn0TyxIAEHTookZyewPmbJFRHR/dK0OEDWM4mOXpkuZTq6+2gAp0fwXqoliPiM29WyNDrVVL0RlhK5x0feaToWH+K5kKNRX+2w6o8uMRqeboiWU/mtePLXfZ1QwWWsWVu86qlxaYNA7m2B6sy1RPLckybVmQa1qwq1J8vzdHsXuZI2rMsLWnXckfigcHUpL3L0hJ3DzsSJ1c4Eqf6UxMPDaQmkjyStn8oLXHdcJ6Z9O0HK7I1IyNu88PFBQmP+LL140vzLE8XuXRbBl3WW3qt5m96UrVfrU5OfLDekPTVmqTEZ7sl6LtNEuoDPwrI0Uv1MvR0n5TOQ5/oZ/NxYt+7NknRnVuwnbdL0atVCvRaOe4bBRrqMx8WqNGHRUqqg1+mKNDPMlTot2Yl+logTfN8fobq2fxMzZFIUHe2Mk/71co05WPBLPXESq/iXCRDNTpaqrplPFk23tigW9cWTTi53CRfO+RLXL8opFsz4k5cubRKfWrIJB/v4VS3rjHI1vZwmjv7rYq1IwHlnh2J8s2tFYmn+yyKPdEq3RPuXM29i4zKo1Gf7uv+dOXpUr/6/tpU/TcKc5RfD9q0D5d4VE/6nZpv5btUn2XJ0N9lyNBPc/B8x4nnQi4Nvf77RC3VwZU8DbrsVqIfcHL0Yb4GfbcB27hcid4OKNFrlQr0RpkK/ahEhf4mQ4f+zpqAfpKegH5qMaG/ydSgz+x6dNWiRZ/bEui4Ru6HvzGr0PGlNuWTnjzltvUO1WN1FsU9i5O0U+MJ2k1j+cqpDTrN/m2Jsr2TeunaRTWqde116rPL1bLb12plt63VKia6qjTbRwrkD7aalYc73YqHW4yqOwfMyrv6k7T/oNOi3yXq0C+sWnTVqkE/ydDSsZXwctWsQz8369GPs7Toxzlq9J5HzfhOS0J/k65Hn6do0RVXouTzNJXkU4uR8knmPlNr9An3LEnSnFxmVN2+VJ+wc5NJs3/MqJ9cWqjYt86svntYpzrUXag62l6gum+ZSnXPSrXiQK9bcaItXzG5pFhxpLtQvnuJV/5cVCe/uzlH9nxlspzI9rWoUX57S45q/5ICxX19BuWR1cnq7dsMms1jBfLbO2zJJ5brE7Zvsqr3rjXp9q/XJ/xBp0b/U69Cn6bpJESvP7Unow+z9JJPUxLRz6zJ6HO7Dn1mTUIvR2WyH/o0khdjctkPi7XSn6cpJL+2ySVXrWrJm8Uq5fHBFOW+tVbVwZE05ZFRo+a2QZP213aZ5NcWpeRUm8l0P2cznepLUZztsige8acbn8rNSfx6IEP2zQqL7OnSVNWFGqf8xWK77PbWXMXZamfS43UW+cUil+FsLFt+we9MPrwMP9v3ZiiOLXEqbhlJTtg9blUfXGPQfpirVPw6RSr5cUaC5PNMPNe2JaNfpWCfS1OiD7MTWHqGHH3i1GN7qSUEP3Vq0cucUvrVPoX0lYhMcjknQXKxVaM+X5Ene8hXIr8YzJHfX+aTPebP1jxclaE+3ZAjf6IwT/twoFj6aFme7MmSfOk3CtP13yhy6B+vcUqeKUjXP5ftTPxmUY70u0UO6XM+u+q5EpvmmwGH9MUsq+GFQpf08QqH+slim+m5CrPsXJND+nRuZtJjpfnSh8O5sse9XulDlY7EU92WhMfKMlX31uXJHivPkt/d7lT8TaZC/qlLLvtZllT6aGmefLpMLf1xoVTyWpVU8lyTQvZahUIyXa6UkvhTXUrp491q+ekBnfYrSzSq74ZVqrcDcul9tRna74fUSqKr083p6ueDNtlrXo36kyyF/JmiDM3xIZvqhYBJea42E7ebIz3bkSp9Nj9d/31Hmv6lPFPis2Vpku/nGBPJ9XcLLdrnC1N0D/SaJQ+22SXfKkrRkTHv6cJszTfcWcqzNXnKs5FMzTOlVvX5QK72QV+J4qmiAsW365Syc1063dc6FPKLPSrZNzoUkvtWKuT3L1fJXitXSp7ulMvuXaFWPBBONd0XcSQ97svWPB1I0T5V4lI/U2ZRf6vEqP9uKEn2fEWi6lKhXvf9Cq305VCC/OVKrew74QT5sbXJ0hc4teLINo30Rb9BdalEr/i+05Z0qcCoejXPqJ522HX3jOglr+caVK+m2fWvuqzaV9Ptuu/lGJNeyzGqD+5WS75bYNW+WJqkfKFaJ/9OlU7+7YBRfcdqrfx7oQTZdwImxcFNiYoHezWa50MG5Z3dKZo3CnXqdzxKxcveJO3xbovp6ZBR/2ZQLv9q0J50wZelvzecZjvZYLefLXPYz9cn659rUCjODyjkZ1eopXdsUMjuW6mUHdqhlh/boJV/ZYVcdnijTkn0sWu3RnWsssD+cLnVcjhaaDnW7DQ9VmXXXii3mO5tsiRvGnTZT3RZTE/VGDSPeB22OwL5qS9UqdVbRuy2J4Jm48tVKvm5Po3m+5Uq+ctVmD8MopvvVqvl36nRyL9fnKz8foVKMV2qkr9RpFe8EtLIXy7XyV8JqRXTQbV8Os+oeqFGo/hOjUr5rQaF/PmIWvlCjUr1XJ1S+XKlRv5SlUpB8GKlVvk0Z1A+0pSsuavRbnyi0pj4ZLVZ/bUSW/K3g/qEiaUZKef8LvNtZTnpB6Nu695QKGWss8T5RLNGfXKVTnXbhEq2b49admC3Sna626Tduz1BeWiLWn1gq1Z1aMSccEtZvmvHOqPh8IDF0N8ezlrdFkgf7fRmjVaWlXTW1xUtaS8tHG0uc3U31eZPcIHs1Q3F+QdrilJXtIZchzuyE8e5sPPWYG7Wlkhh/u4yd/6JaI7pImfSPh6xqs4u0qsf9aWZnuUSVF/ndLrHOEPiC5xG/gxnkL1Uo5S/EFEqn4+qFW+UKqUvVSmVRHfTIaXsyT6Z9PthJR13f1Atlz4X1Sq+GdXLvs3pZI/XGBJfLtcqHubsCevrAxmD9ZFs8kw3WeYuvD+Uaj9XZ9F/q0aruq3Y49hd4cu4rTrHerAhzzrY5y5YUe/zHA56MoY7ivO766Keu3pMCfvbM63rxzKM21ekmLdNGJJPjOq0B7ckKMj3mLtHNMrdu3SKswMJivuGtMrHGhK1d7WlJHylLVG/Y4Mxcc+65MTjy5N0E0uyU+8qysk6XJWVuaEs4N1REUrv7SwvGOyot6xfnmMaq67K2dRUZvlBjll7mstM3FcVTrqHcxrfsVj05zlL4pl2h+xis1HyWLNZcr7dKHsuppU91qbRPNmkU363Tib9Rl2i9Ov1etkzdfje05AkfbouSfZgLEXzOGfWvutWyU5UF+sPVlYkf7XAaT5UmZu1KlaVMRwt8y6PVeadLM7NGi/z+1a1u3N7WqsLlvVEjbsXZycNtoUz91S7Mw6t12uOjCVpT3TZDHcutqjv7zRoHmwyaS906BUXmpNVp/rM2sdjiQn7uYL0VfVc6v6+FNvRdrttf6U7495QWtpX/JnmF3JNpqUdtdb9kWJr/2LOMtLrdwws8uZtjhXmrm31OT81JmgejKQkHIxkZ3ylKU1+uidV+uN8ueSWEZPmxwVS6R2DBs3VVLnkTFeq9MjSDNkdA3bZ39mxv7alK6Zqs9M+SdcobuUy0m+rzrWMtZanfpCWpP5mjs0y2lvi2FnpztvUVGrdyFU4yPPyxtaSlMmhVMudHZbkO31Zrn2x/LQHw1bz46UW031difo72+2J9zXbdI9UpuqfqE9SPtSZqHqy2JH4bLFd981yg5o8bz0YTtc/m5dqOF2YnXnSk5vzSI3RsLciP299LOg6HHM5HvGmppwsLMx+JSNF19tVnt8d5fy/SEhQ7+xzJ/y9Rq3auhLPhfqzFZs3piv/qJNKt67NUmxY4tfvGsxX/1KnU3+WnKha0lWe/Z4tWb+qO5D6aHG66VhJfvap/Lyck1Wu1PNFzpTxBr9rO1eUcybosj+dlWF+1m1NfqbUmPDtErPmiWCK/pkys+aZgFX7XNCsfjEjXX+xxG7+dnZa4sOe9JQL7tTUsf4CxyPZmY47w7mmfYGigu85HPpPjAb1QDTkH+ytcKxZ6dVtWJen/KNaLtu6Lkt+aNiWsHvMrvu/lArF+nX5yv+pUilXdldaFi8Opy2KlZW2R7myN9Nsmp3lnvwjtS7HCS7XfE9ZuuNRd5p9eFl+xsHKkpRvu9KT7i/IS33UnZ18scRmecHlSHohOyXpxQxH4rfyrYbvuByJ5PrZQqvxa16L+ZFgmvG8P9V6Z1mheW1v0LS3xm87XZru2NnmNR6qys562JOXvCbmLRrkQoHGhqrKvpag7xW71fKBJSlxTVO19WcmrWbbohLt9vqK5BP1hdpDDT7dHW2ZqrOcU//rJK3s/jq7/mxdasJ9NS79qcYszYH+XOUtzW7NbxO0eF5XqN7bENRvW+LVfm7UqHdGwoaPTEkJHe1V7ulUa1JjrCbcGwuVPVaUm7iqzus5VJOVObLMY3somGp9ymsz3VlaZP5KiTPlWbfZ+EyRxfRsVkby83lWA/Gri2Up+ovBlKRHyu2G+0Nptm3Rcuv+cHHabVVZKWtbgo5tMbfr8awse1tdVaghVl3dEOPCrU2VZUs6/UUr23zZO2t9KUdCBRl3egsd93ny7L9O1CjOFWdaH8vOTHko1+V8zG+zXPCkpnwtOzv5Ub/d8veJCsUTWVmW89502wPF2dZHsjOcZ7z5tju9+c5jwTzXvuoi58ZWj2NlayBrsLmssLel1NfSEC6vj3I1T7scKQ31kfKuxkr/eL0nb0eNz3mYy3HsrCm3PljmMN1fmZF8e0V2ytM+a9ITZfaEhyvTEk+H0+zHqzPSb4nkW0/VZBn31uRlLWutyDwUKbSPV5XlrWoI5myoLinsbKzynSrMy3oy25FSH4uEOztCxS9n2JLX9OZkr+zNz307xabe1JadPdroLdpS50/7qckg31JT6jxVUphyvMJrerDcYXg/wyB7pDlJc6E0xfhURK97ImA2fT1gTnwqYDacrXAZHi51GL8asJg+NybKfpamVNxR7E69i8tOOlrms+6rKrW84rQlbmn2pm7oLnBsjpSmj/XlZ470FuQ+lJ3lbIpwVYubwoWTsaL0sWiwYKIq7NxfW2SfqA7kngs79USee6tdyfu4PNdIdWnJ+rqAa5QrdXe3lXvHastya2trq5vrY/61lWVFJz2e9K5YuLQxFqlorqsNtjU35C9pCed9tSA7qbMjktsfq3L3V5eXPRKxa1bWlhQv7axMX8RVBdauSbMdaM01PV+pV4235ueebbJrJ9cak8l9YmrQYjg0ZDYeHjIZdg3ZbHvXmrUPtBm1tw8k6Z+qTVY+W6tW371En/BEbZLm0Vat9v4+vfr9IjzfW6RXne3Taw6vMqsI3VO1Ot2TtXrt+eYk7X29CQkPNhu193aadKQsKXNiMDlx1zqTnrR9fCg5cd+g1fJehlG2b8hiIbytHUu3HWrJNo/WlniXdVY6NjS6s7+b41AT/tfUBAsfjKZqh2sDJUsrQ2XdbWUlI83eoiVNNbmL6qo9F/Nzknvay7ynPHkZrfVRf1td1N8cqanqa6rwbogFXCuqS32rIqWF7TXV4fZIpGywtrpwaVsoe7gjlLEyFs7a2V2UvHzAb9/Q7bFvavA5ltfXuMZWZVsm6nyuFU2h7CNdrsSddYXOQxVlpltrMpw7lzmMQy1l+f0tFflkrrKprihndW2la1lTsHBNkz+zp6U+c6wu7Oxrq3Utaa51ke9hG+oq7bf3mhNXLnGnL+/zOYcaoxkrG0qKNlYECh5t0WlHFxc59wxZrdvrQqbXfWrF5qaQ6buVatVob3H6REu5iVyTvL1DVsvXq5PVe5ZaLRMVgcJzXQnaJd3hjCU9YScJR5cUpY80BXMXNde5hurLi7paGzInoqUZY82+7BVNwbzulmBwcXPMtaKhOoOXifA8uTTdcKwpV7+ysbhoZZMvv7u9Nqu3vTp3Xb/HPNZQlrm0jsteHwulT1b70ldwVfnDsXDeip6gY313sW1RU6V7cTTsa4hy1U2RSHhidYpl85LMlN3d6ank3dTOunzXrlh29o6oJ2NvNC9jf31W+lQ033487HLeUhqwHq7NdGwaTbGOx0LO9bUVjv3VJfa9HS77wepi204ukLo9EkjbX1Nsn4q4LYcjRZa1sQrnGFeRe6yy2Liv0u061Ok0T662JE0tMxpWtLmL2pq54sMd+dqpymL79gmLbldffuKhcbNstMHrPterV25cVGAd7a40j3cWOW9fYZSt6/I4Nq3M1Z0ZTJJt7iqyPdKjl5L4ls4i28ZVOboHgkEJoSFphJ6Uf6hXL1/X5U4f6Q5bSN27Gootq1vduQc4n5m03d5UU0LaPrLcqF/NleUfLQ1YCL8HKjxOwu+RCp9l4zqrmdiC+BTRBbnnTQxn2MbqKlxrYuH0TdEyB/k2uLM9M33HgMO2LRJM2x0pcm6q9bn21vjs22N5OXvrslz7a/Mc+1pdqQeacmz7uGL7Hq4k5WDEYz3UUGDaWud27W7LSJ/sT7fsrC9wHmzJthzm3Jap+kLjzqUO01RjvvFQY75pc01x7v7unKTtY+m6fb3ZSXv7spM2TtgT19QEijZwwezByoqyodaIY7Q+kro5EnQeW27U7FyZod025tRt3JSmOVzus+2o9mTvr/Zbj9UXq5YOlVrJu8MPPXL63vBMKCidXG9X7ZhIUR5ZadLsGrerNlV7C85W+CS/SZWgry1BFEfGLPKz/Ukyfr31vygl6ExZmYSs8SffZ7dUlznJWvw7hw3yO5YbZbeNmGQPjUoo3c8zEZqIhJzkG+7P8hC6dS9be37vYDKtj9DdGyqT/MKYSOnJNSlDvgUTOlIvse/pwWT5XcsMMn69969TZHSPwR1V5RLS/us1CD08yt7hkrYOrbHKj680yY+tNNNyd5WHZG860xF5X0HW1hPazZvSVLvH7cqtG1NVO6o8OVPlAevFpZjHlgLN2z41OjBm1hJdEz3zOl46WGbdNJ6SNLncpduxMkP3/7P3llFaHdsabi2r1S403TTSQjfu7u7u7u7u7u7uBIfgbsGdQICgIYQEAkEDITiBEO4zV5/eZ48zzr3j/Lw/9l5jvlNrlqxZVZ2vv2b3bRnt37lzZKi8D3kX8s6GVksbLO9tcI00ISNLZ0wyokTmpMPLZAwbUSxLePcymVPvKuVjLKoe6myqrVTXdtFB/XsG+0ztlfA7bxmXjEHmKL//lu/oyxovaK+83/fO66i8z6rHD1BK2stcp/VMiJffEcu6iXyolFLn8yTEymfX+8slfPdffBvr/LdP4sUn+SW39CG5pe/EvxVI7EPGkvgdS6kTGZfUh4xbxixzk3nJ/P7n3LoVzx7foyhUOEeaHrXiU7Sqkymmff20qbqWyB4vsthEF3/3IjnStKmVKaZlvYwxvWrGpWjTMJ0X17RJhuiuJbPF982dK+2A3NnSCQ3Mkzl9v1y50kqbfrlyputRJIfXh9h6FskeLzES375yltTSVvJ2rx2fkLNUtjjRB+XOkk7ih+RNn17G2axp+qh21TLHXsmq1M30Sgn/OU6puzHKq7kfMih1LbNSV7MkzKt91cyx0kb6TxyP5JK+ZdyS3+uLPqU/+VsNWX/hst5CostaJ/6eX77rICS6fH9Cfs97PVMCl9+Dyxikf7HJ33D06ZbKmF8zwlhYPcIQu4xZ9tH9VPjy5kzbuUy2uC6ls8W1rJspRtZb+ricTalfoxPySD+iP0iR0FZ04QNzZ003Il+G1CPyZ4yRvmUPyzpIXP9cOdP2Kpgjjaxvp/JZU3eolCW1xMjYpK3MuXmT9FEt62eMln5790qhZjQJ45wIVwM6RalZDZN6c/V+h505gct+Fy5jkRxiFy7zlHchuSVG/In5b2RU6qc0CeORMUh/Mh4ZV2K/0qf0PbBjQr8Sn9iPrJPMU+Yi71n6Sexf5irrJzFik3WUmHtRCe0T+5Z1lHEJiV/eh7yLhTXCDRm7vLNEv5C0E5u898RaSHzXifUhccKlvqR2WjTIGC39zykfb8jYeufPmUbG3a1ktrg+eXKlnVEp3pxbO9wcljdDGu+dQVOrxFuSc3i+DHEj82eM7tEtyh7cLUIN7RKhFtQL9d79wDxZ0i1oEOzJ3YuxR9lD4xvGqAHdI73xSF/ynmS8MkYZl/DE2BlV4r0xy3pIP1Lv0ndiDhmP9C01JPZxTaKUjEHyyj4Rn8xDxjS2WSolY5Rxz6kTbs5tFOKNM3G+8s4Ta1nmPLNivCljlDWS9Umsb3lXsmZzy8UbsoYydrkjThVKoGFtotS8cvGqX7eUakLDaLWscFpvDvJdNRmDjHFesfS2tBN5XO2EdZRcMt/JtVOreaXTqXH14gzZp9JWYoUn+sbWjzMmVk9jzS2e3pY+E3NJf9LP0LZRXryMQcYiY5Bccq7K96a2ZUznfTdK2m7PFG9syJbe863MmdFanyOdl+/rXGn/9R2pbdliTGk3t2R6c0f2qH/Fb8mcTu3KnkrtyBqrzhRIyCd2keeVSIj99xgZk8RIPskhc5Z+pL+NmdOb0rfYZKyJ45KxyjkmeeU7XfL9sc2ZMqjtmeOMxO9vbcuS2pS7Rkjup93ZUnlc8sh9I7r8jZvcO9JG2opdbJJL5L0VEu4byS+y8K0ZMnjrtCVTem+uEi/30tZM6byc4tuXI5nH5Tt7Iu/JltLz78iS2ssrPxNIW8kh40/MKfHSz/LmCb//XdFM5pxG7cocq/ZkjlZ7sqQyJGZP1pSGfJ/t6/qMKXsK7/7bkyPSkLt2T85kxpaMGdT+HBGeX8YmXEhsiTESL3HSXmIkp+SXfqQ/ucflu4bS/6omCWOZ0jvhd9aSa1bXBL/8jCf39fQe6l/9iW9up4TYJa0TYqSt3NsT+if8XJbYRvjMbgl81NCEOPmZQHzSTn7GEl3s8ntysU/qmyCLTXRZK7FN7JeQX7jkExo9JGEsQhIvXMYhsvysID+HJM5V3rWMX2TxC5f1SpyPt04VE+zyHUKhxPWVtvIO5TuFwqUG5T1KrNSY9CHv/WDpBJ+0OZPf8HxSl1KD/6rFagk+ea9SH14dlzG97+idzW2ri9ks73eTF7PaSr5TcSEmzPu98p7SWl3J4Hg1vreEjzqZV6tTmULU6eiU6kx0CnU5E/Hxwer7uEB1ISpcXUmv1aW4IHUyQ5j6PpOjLkQnVZfT+ajLGbQ6k9dSh7KHqTMxydW5lCm8POeik3m5TqZP6tX62ZhIdSxjuDqaIZk6lDG5ZzsZl1ydjk2uDmZPqnYUCVVHs4SpvYWC1O6Svupk5hB1Jm2Y2l/YX+3PH5xAaVOrb6OSqzOxkWpL/hRqbnN/tbF4uFpbKVhtLx6sdhUJVnsLBquvq/mqXaV81c6S/mp9dVetru2j1tT0VaurBardRYLUjuJBalWNALW8RrCa1tFHje/ho6Z28lGz2vqohc1dNbWzq5Y0c9TcdrbaVMVVk7q5anYbHzW3lY9a1CBQzWjvoyZ39lXDBrleu2ldbSV/KzFikKMm9LbVtE6uGjHEUnPa254+s5OtZnS2ve+tjO1vqWFDbTWvlatmdHDVmP7427teXxKzuKWlVjS21NIWppdX2sj3XuS7AvK9Vvk+zLi+tlrRxFQjBttejHzfW9pO6mmrI8UMY1NNU22vYnrfI5DvzhwsaRjyHU75buz19Bb1YRjHCxuGfD/vcHHD+CG98a/vomytZnrf7fw2j2E8D6Fecsh3cQzjVAHDeJLUVD/HmupmvO19z+9yZsurqe+zml7OB5GmOlnQMM7lTmhzPYNh3I0y1ZXM+JIb6mmYqd66lve7WvmuwI9xtrqZxlLyHcgHEba6G22oh5GGuprJMIR/sC31Z4Cl3mlLPQ211Ysg0/vvpJf+lvrD10e99NHqeajhye99lHrlZ6nXvpbXTmTh73yVeulnq+d+CTFvfUz1e1KlXvhp9cbPUO+dhJi/dALJ3xwLl1ghkeVvfiVW/lb6cTKlfg8z1Itgw5Ml5t/byH8HCpe/F34SodQfoUo9T/LfurQRWeLl799l/NJe5JdByvsO6atAfr5LYZmXMkMZbetavDavxzuefD21ti5mts0nSQ1D2sh3JmVcj5KxvkkNb2yiS47LGW3jRqy2vstCuzhtiv4siaHupTTVk/CE72TKexD5birTuB1jmjdSa3NzwTC9oXCYO79KcOCdKNOQuFUVQmzp41xW15DvdhzO72vIWDeVCja9dxlveTHzqgQHbcsTrrfmidBT6if1OZjbTx/K72fcjuW/i2PlLHLM8Y3CfcW+umSo7+BaaYI25w/Xm/NF6GN5tL24alLrXHbHkJwnc7vGkXy+hrSfVie5fTaHNnq3jfbdlTuJ7to2Veiwypn9W5QrEtWvTrrgnXmS6KHNo50DhXzME3lcY2qdFPbpnK4hOXYW9ze7N8jue6Cwj7GycpC9upy/X93q1QI7NItL1qpMkaihlbP4LyifNKBbw+y+hwr4GisqJrHkd1zDGsX4zKyZTM+qGaEn1U0SNL98hH/tGtWCBtWNCptVO9R3Vq1wPaJhtM+wBjF+3Vun173axjt9O6eyxjVI7jOgTmzY2IaRvlNqR/qML5dFT8ubx6dvw7jgoQ3SOkOrZnMHdEluDumQ3BzTNtzo2jnOGdE20uzWPt4d3zLcHFIzs9uxSr6k8nd6A1rF6MnNkppTmiY15e9XxrZIZg1tEB3QsmnaVI0bZ4ppWLVoqnYtUyfr2SwqrH+riJDRLZO68lnHoPqxQTOahhpdmqQP6d8mxhG5b4cYq1+9LG7vphn1lBZJjF4N04SMaBXpNK6bLXXPxnGhLZtnTdK/Yl6/Kyn8fa4m9/e5H+I690Jd52RckP+JuGD//RlCA4WmlEoVPrdoirCpJVOFj6gYk2xc2eiItbkjQrZnDQtamTdZ6J5MSQJX54kIPZ06yE/sK/IlCx1eKSbZC1/beubvWC0ap4+6Fe7rinw90s/nk2kYH2zT+GgZxqMgbf9tGt7f1R9OGxLQs2Z8ihklUib9bBhK7BeiAnwT/+b+SaBjS9uvc4WHvHNMU2Qh6evHCF93ZvGUSWcVS5l0aKXYyDfaMqWPHVnCgg6lCwmQnE8DHPuVj2W+di3zfHSg789JfbTM+Q8/2zoXHegn85A5XEwV4Cv5JF7GJ21lXrOLpUgqbSWH5JY2kl/4lmxJgxNz/RLmo2V8Mi4Z36nUQf6SQ8YknyOILJ8zyLyknayLfBc9cT6SW+YreWT9Ze0T10hI5DOxQX6yzrJO0kbWcnzZqAhZcxmH5JSxy7rLeGUsl1P6+8g7lLkIfRsT6Cf5Zd5r8kSEiCzvR95/nxpxyTvXTZNycJXYyKUFIpPI2h6PD/aXWpG1kTWVdlIv0qf0IXOWfmWNZAwyXxmXkMxJdFlTWSPJPaRybKTELikYmWRX5iRBMiZ535Jf3s2DYO2tp9SZrIXMR2IPpA8NkLjEGpR48Um81OqllAHeu5X8Uq+SQ8b3MEg7UovyO0cZj4wlcYzSXsYissxBckqczEnmKOshayH7ROr0YPqQAMm9sFDysFV5I0JlXLJGEjO5dMI+mV8keZiQ1Ku872Npgv035AwP3pw9abB8XnA4exJ1IGeYOpo92NifN1QtqhGuZF2lv12Fg40juQKN3YWD1ZaSIWprtrBgab+jWJCxo2SAWp8zPERq9WC+AGNTuUC1pZy/up3UV0v7LaWCjH2FAgxZM1mjDWWDjT1FA9TXFYLVjhKBamOO8OAFhZOHLcufLIm8c3mnG8sFqRXVg9XaykHq64rI1ULUihrIlQOUzEFqNnFt+1aPSy62iWWiwiWH5JMcYpc4GYfkl9yyP87GBvr9q+//6kfySz/SX+L4EvuT9Uycg8xvQyV/dSeJj5Z1l/nIGqyvFODNWdZFfLJWUrcyf6lXWT9ZN1kbWa/EtZd1l/VeXD1cydqKTd6hvJ/E9yHvQt6ZzFHep7xLeadd6qRJObZcdIToMlf573rxy5k1oGpqrz5k3hPKREX0r5agS4zklj28oE6YWp4/WajkmlckRdicOkktmYeso8xxUumo8HEtkxn9qqdOLjZpK312qpcmZcd6aVNK7UodColP4qSNxIhf4iRmfItkhuSXcXSrE59C/NKXvD/Z/zLfkRVikskY5TxK/GxTxiexco6ILnOUuck8hGQeMk+Zv+hypggfWDV1pIxJuOQSWT7bFLlrnTQpZK9LW+GST7j0I3FiTxyjkOhiT5SFpI3o/54nMUb6SewjcRyJYxP/f/4dgv/Qf+g/9B/6D/2H/v9NC9slfPYin5vI58CJ/wbd//XfhPt/o8Qcibmln8TPmeUzXvmsV34HnWiTz1nGDE7Q5TNj+axaPkv+qmUCl1zymW9i/vkd/nu88nnznM4JsUKSV/7tO+lT2snntvI7Dfk8+9/HKGMQLp8ny+dHMi75rPp/+/fm5DOnxDWRz98TufwbdvJZlHz+L58J/V/XR3JJf5Ijsb/Efw8v8XsOkk9yS4zkl3nJ/GQuMjeZl8z9f+ZOXAeZr8wncS1lTaTf/+3dynomyrIe3udmSRLayTolvqdEOfE9yTuT9yI+eQeJ31GQzyDldwCSb3rOnEHyN1jyWb18Niuf90/u6qrGpXNne+Vq77P9JU0cc23VAO87CZO6+Hq/157U1Ud9tEy1JV9KtbFImDOncoSf9Pd1vqSBq4oFB8v3JSS/fOYvfF5Ln3+trXAZ1+bqpiFjvpw8qSFzmVs10jmcJjRAfl8hc16aM1X4v/87gx/thL/3k7nJOkhbkYWLLjnEL7kT8/5vuf4nJeaWscmcZFwyLxmPzEvGJHOUNZE5yjrI/GSdZH4yt8Q1kfX593VLXA9Z4/+57rKmsuay9rLui/NERvaulzp8U85Iv46lMmUaVzMy5I121PwaEWarJtmTzG9jq01RqVJ0LpA9a7tmsSnHlkwXVq1Eofy9ymdPtryOj3UzRYCxqFJKNbO1v/e5/PTOjqpVoWxsg9Il46c2CPb/PoPLf8fFWRM6Bpir6lnWoRKmOp46zHdP1lRqbR1HHUifxP/XlKaxLy7WWZYv1u9RsI8xYji17mN73zFJ/N2ifHab+G/x/s+1lN/LyFr8X/bZ/4yTvInfZZF+JJf0Kf3IOBLHJOORccqcZG4ybhmzzEHm++/zTFwLmausjcw7cc6yfolrKeso6y/rKOspaynrLWv4//VO5H28cW1qLdz7nZH8zWTNyuWiOraIjfjDX6vu9dMmlc/e5bsIY/tYlpy3N+Jc1bVOxvADBf3VTyH+vt0bFFBLCqe1tpfxU8NbR6nppbMq+V2CrMOtGO39flzqemLrYFvqT36XvLJpgk24+MUmvsR2EittJZ/klZzSx7/3KWORcch4ZGwyRhmvjF/GLuOWecjcvDn+1/w6lcuYbmfhUDW6YJ7gXyL81bysmUNb1MsXNq5ORPCCUmm97zBMahtgf1PSVqM6+vsKF11k7/sNxEistJG2iXkkp+QeWimnO7xGOr8ZuXP5da9QJKBHx6RJBuXOFdutQYbQFVmiwru1iA6bXzfEmls5SeCYtsGu2P5d92KJkfjE9pIrMe/A3mGqd/u0alGpWGtRnWBzRZFk/oPahQUIF11k8UucxAzoF6pGdgtRk9oFe78jk38PSX4XNqxTMjW+Xpya0VGryQ1SebrwRJvESKy0kbaJeZQylKk4bJStHKWVq3wgX+UH+asAyFCBkPiVCgKDVLAKgQcTp1UoGKqSEO16mESF0cbXwzCVlJb+HialFwUFqXDahqgIlUxFquRQCpUS0tiCVSr0ZCoKjFLRWCM9jFYx+FN4GENvscSmVnEqntjUyKnAVCoNWrxKC6aldTps6ZX8+/rx8NR400OZ0DLjz4Imcka0rMhZVDaVHS0L1hzw7ConmBNvLmy5VR4or8qn8uPJjSUHmEMVwJbbwwKqIJ78qhBYiHaFsRVURcDCqqgqhqcwenFVAl4crSRRpZBLqNJQGai4KutxwbKqHDHFiCqPVoGnDJYKUEVVCV5ZVVFV8VdGrghWVNXQqhNfA62mqqVq46+JXA2spuqg1VZ1wbpEFYNXV/VUfWwN8NeBN8TTCLkBTx3VGEt9bE3QmqpmqrlqoVpC9dEa4G0KtUJvrdpga+FhG+Lb4mmn2qsOqqPqBDVHa0pkO6gzegfVBeyiuuLp6GFXcrSAt1bdiOquekA9VS/VW/VRfaF+qj80QA2EOuBrR57u0CB8g9UQfH08HKKGEtHPw6FqGLEDPBxGb8PJOEKNhEap0VBv9O5k6AmNwdrTwzFqLL4RHo5V44ga5eE4+ukDH8weCaSC/dgfvuwLP+o6EG6o8WoC0njIUhOpZUdNgnzUZLigD7FT4IJ+tJgAFwygRThtbHZBBJWeEp6Climpch+4q6aqacRNhcar6WoG2WdCk9QsuOAkss6GC04m6zS44BRazKGNBVr0MZe9EqHmwQUj6GcGXDA5vU2EpyTXRPqMJVr2Zhy7aL5aoBaqRWqxWqKWQl+pZZDYFtDHQmiqWg6fqlaolWqVWg0XXMVYF8MFpzPSJXDBmYz0K7jgLEa6AC44m0xryDIeHM+I16p1jHQlXHAuI10FF5zHSKfDZ5BrOuP9muhwMJxxr2OvxxG9DkyHLudDBnb4eka4XG1QG9UmtRnaorZCK9Q2aLXaDi3GP5W+d8DXELdT7SJuo4e7GMUWuOBaRrECvlLtJm4OOIe+dxG/B9xDz2vh69RerLFgLOPYw7mSAdseMCu6nEjZOFn20dcOtR/6Rh1QB9UhdRjaiL6GvN/ABXerI1iP0sNG+E603eQ+Au1Vx+B7sR1Vx8Hj9HACPR2Yjp6Oc1Zlw3YcPEmmU+q0OkM/p5CPgEdof1CdpfUh+FG0vbQ8iuVb8FvanUPPCmblBPyWMywftm/BXFiycB7m4uTLhz0/PeTj1DtP1u/UBeiiuqS+p7fvsBwDj6nL2L7z8LK6gud7dRW8Sm8H4WexHqO3y9A5/Jc9PKeuqevwa/ivqhvgDfq/hj0XmIsR/ADPg+0GoyiClFfdpIcf1S3oJ3Vb/Uw/P2K5Al4h10/w69h+Id912v6g7sB/QLtLjh/IUET9Ci+CVoWcpZAKq3u0uw9dJ1q44B31G/QD0cIFf1UPoCK0ES4o/48wpcES6iEtHvHcJ+4R9Jgx/MwoHiM/oPdf6P8JUmn6vUvP5ZHK0H8VTuqntPhdPYOeqz/UC/Wnegn9jP6I9r9Dr/D87uEr9RrPn+oN+MbL/4C8r+CCT9RbbO+8vkrTx3tafFB/qY9k/YD8GnytPqF9VH+Df6vP5Hrh4WfyvSbHW/Ct+oeo1+Ab7F/AL2T9Bf4O3xMyv4Uq4X8L3sVaC6zFbCphr8CPGx+UYZiGYViGbTiGNlzIx/CFPuL5QHbD+KT80HwMf9Df+BvbPyrA+MyoAsFA4wt6JW67AOMf8Au3Uz16+uJhPXqrgbcyvB43WRV4VRVEf8FGCBRqJIHCjKRQuBEBJTMioeRGCiilkQqKMqKhGCMWcmhpGH6gn5Ga9hYYRUwcvigjHow30hAV42EaIy3zcTxMa6RjVtrDdMzFj3kFgAFGenL4gf7YMzA/fyMjmNEIxFeDmzg9vBHzCTRaotXgZq7HHOurYNplYvTBHmYyMjOHUA8zG1mYSZiHWYyszCfcw6xGNmaVzMNsRnbGndzD7Iw/CoonY3ojB7lSg3HYc2KLM3Ixk3gjN5jbyMNM0niYx8jLiNN6mJeR+0MZad+InxVywJswhwxGJ8ad0WgGNmPUTZhBA5WJ7PkYZSYP8xn5GWVmD/MbBRhlFg8LGAUZZVYPCxqFGE02DwsxqjgoF2PKxYhy0FNblQ/eVuXG0lflwdpf5WWEA8GB/BSSgREKtudnkYyMqRktmng/z3TiJ46W8BZkaMtPHvkZj2A3fv4owHh6qIKMZLgqxBhGqpz0Phoczc8luRiDYC9+OslNr/3ptz8/nXQjdzt4f37uaA/vQB/t+RmnALmGk204P38UItdoeujGTx/D4T2xDecnjtHwUeQezU8ZfeF9yNKXn2Xmc98u4OZdxJ25DP6VKmwUMYpCxcDiRgmjJFjSKGWUhguWMsrgKWaUBcsa5YzCcMFyRnmjAlywvFHRqAQXrGhUNqrABSsbVY1qcMGqRnWjBlywulGTnmp4WNPrraSxTJWC5qsyaILzuWXL0eNh8DB3bXl6FNzAjVuRHgU3c+9WpkfBrdy+VelRcBt3cHV6FNzOXGvSo+AiZlySHgWXMv/19LeQ3Ie5CzfDN5FvM7fxNvgKcmzjJl8EX6yKGLVYg9qsRx2e0qxJHagutlpGPbAeI62LZb2qC+1TZbEcAA+Qex/9LOde3scNfJib+ZCqT6YGPLXJ0gCqC9Y1GhqN4A2NxkYToyl5G3vYlEwN8e5TDaH9qhma4H7u4KbGJe7gesQInib3SSLk9j/NLViffM2N+lALsAFaI9o2Q2/kYTOjJZ7mHrY0WhmtjTZGW7At/TeGN8HazDipWkLnVSs0wfPcx02IuQ3e5lZuStwl/Ce5mS/Av8N2m9voNPyMakfuVkY7qL3RAS7Y3uhIT53I0R77BdUeuqk6ogne5K5ta7wkx03yXUS7yR3bmXYdjc5QF6MrvAsZupGjC5Zbqgt0T3VHu0fbTrS+Rzu5r19yb/WgRU+jB9QLqYvRHamrh92N3th6gt1p+VAJF3zIHfmQHPc9/kj1IqKP0ZdYwT5GP6O/McAYaAyCCw40BjOaQR4Opv8+xD9VfaBnqh/aMzWQu+gvNZhIwb+4dzsRKfgHY3xGP79zez7zbuS/uCFfwv9UQ+itnzEEGmoMgw81hhsjjJHgSPrvDx+A7xkth8IF33MXDsDrgi59DoT7Ggq73Mu+3HyjjNHGGGiUMZacQ41xxni44DhjgjERLjjBmGRMNqYYU8GpxjRaTPZwmjGdlmM8nG7MIMcoD2cYMxnZWA9n0v84MitQcStPgJtET+MWnA5FEz3dw2juwplwwVhu7pFwQZuxm7Q1sEZzB9pwB5vNvecL9zFmMcZJ4CRjtjEHLjjbmGvMgwvONeYbC+CC842FzGSBhwuZzQRyB9FygodB3N+z4YIh3OJz4YJJuMvnwwWTcqMvhAtGcK9PhQtGcrtPgwumYGZBZLbIEsRdmgQeSssk3J8R8HCiI7gzU8CTE5uC+zIaHsUZuIizsLax2FgCLjGWopfg9F0ELeXE/IoTtApYCctX6IugGuAytGWc3ILLPV6E8/grqAJYgfjlxgpsS8lTGr6C06Q2WmljJX2tQm+MZRVybeTWaKvR1hhrjXXG15wY69HWw1vgr+/Fb2DXrYBaE7nG2AhJxBpoo7GJVpuRWrDLNxpbjK3gevh6Yxu4nYzriNls7GAnb8PaAWpHxm7k227sxL8JLjE74NvwdwY7G7uM3cYepG3gFrTO7N1dUA9abmDP7cW/y9iHdzfyPnA3sbuM/eyO/vAexjc8Pdi730B9sff3Wu0yDmA5AD8I7wv2ZYcNgw+htg6yDw6Bs3gOoh82jrBnDkNHkaawG45AY8Axnm00tX8UGgGOoOdj5JQcB8ko/Rwn2yxq8xA0zzgBPwIeIeMh9AXgAi/vEfhSauAk7/cU7/UU73AZltPoZ7AuAZfw/laCi5FXGmeNb3kny8Fz8PPGd8YF4yL8Au/orOdfbVwyvsd+2biC54JxFb4Wzyo8W/GJf6txDboOfk/cDeMH6DJv4zve2HfYBNfR9gq0zrhJ+6+hK8irec9bjR+NW7S+ifUn8CfjNmP5mfez1fgFn/iv8/Z+QdpMtjvkv0MPN8Dvefc/0W4HHrHfBX/FstO4R6tfeK/3PPyF9vfx/gbegT+gSnaAO9B3YLlvPMTygLY7jUc8O9EeQQ+xPCbfft76BjLeM55QJffI+JQ2v4EPvLYPjN+NZ7R4aDzHvxe8B/+D97kfGg7+TswLnge02Wv8ScRe3u2fvN2XvN8TvPODSN/AD6D/yTs9geUE7/gVz2GyvMYusa/xnjHe8D6X84bf8u6Wg6d5zyfBU7zrd8Z744PxF3SV9/ot3otIH3je824/QBeNj8YnbB+htbyr98bfWN/znj4jvTf+4a1+wf4d8kXe1FUsZ7Ep8yySYf6D1zC/EHuJty78i2Hyvy+GZV5Gssy/wcvYPxu2+ZE+btLXTd6sY2r0j57kksfHlHy+tPhCJj/4NcPftM0AMtimPzks8wdm8TM1IbG+5m0j0HTwGERcp3KuGUGmDxl8sQRD/qA/7YPJFUJby/SDXyPSzwwyQ4m9bSQxA5GCzDDkpGYSM5zWwei+SH7mEyMCLcBMZt6lpiLJEWJGmj9RCbepgp+N5OZjWt3GE0K0n3mLqvgRusVIUpgpaX+PDEHkSkU7PzMC/I2qS27up30q7MHEBeGNMqPpJRlSMDERZgxPhHnPiDZj0aOhGHzJkH6jt1gzNRRtxpm/UmtxjEKqM86MN/+gwpKbaeDJ8UubVOZzIwXSPSotrZnOTE+rZ0YG8BGV+psRi+UFtZje/N1Ihyc1eiy9pDefov9OpUpFPzQyMtLnjDkGzERcOvModf0K/oLY12T/k4rMiDezeYx6zWy+pIZfGVnME9hfGlnNLGZm5GxmdjMHlM3MaeYCc5i50XJCeZDzwPNiyQt/Y+QxpZJPwvOhnaGmT1PD+U2p8tOGxJ3GlxfvWaMAlM88YxQ033k1X9D8QGX/RcW+NQqZ56haZRag5j55FV/YlIjCZhHzM7ukKPZieIqZxcHi2D/h/csQfwmzIFSUrCWgguZ74j+T6x/DpW1RsyS+EmYp2muztFnI/JkaLY3smGWQC5GxmFnWLGeWp8rLmxXAcmZFpIrIguXgNlkCyFYSqSzxlaDSYGWiK1Cn5eCVsFShVsuhO0ilwUB4KW8EVc1qRIbBKxBTgaiSZnVyljRrwGuYNcGy5KgFBYK1wCS0DkSvbdahdR16q+C1DvO0CrSubtZlDvXM5GZ9MofxpERqgFyfWgygaqPAujzV6aEhWRuZScEk8FpIDczGxFYFq0G1wTCqXXKkxJeadk1o1chsihyF9tiQ9k3MZmZzbI2o59RozZEeG/FYMpgteDKYLc1WeJqbran05GZGsqXA3pCIKOzRZlpquBVxz6jUeCo9A08mWqWljWAreDy2psgt8aSnVSuzDbsmjdmWbBmxpcPXDksbsz3VnRX5FfX+2miPNyu1nRm9HTWdxexAXXc0O4EdzM5mFzALPIvZFRRbR3hX7N2QukDdzO7oPZBF62D2pPp7mb3BnuyHXGYfs6/ZD94f6mcOMAciDTAHwfuag80hnqcPWh94NjAnci+wH/4hPIOIHmAORZKonOYw7DnIP5z90hvKiTTCzE+eHHiGI+WmzUhi3xij/msXjmJPjUKX3TaazEPIJ2PpDw6FnzZym+IZw14sYI4legy1/5Z9MY5dNobaL2SONyeYE9GVOcmcjDYFnAqfin08e6YItVuY/TENqTA40ZyOfTpx46n3SbQrZc6gdsuY9ahCl/qcZM6EKmMvgqcIbWZAxanskthq8MwwZ4GzqMZpWGd7/lk805BnY6lFFc6kuuuAlc05YG2euUiNqci51GBNqq8ZOA+aBc4D52OZB84ix3ye2dRaQ1CyNabVXHMBGZrQuhn1WI+6bEAViT0lnma0WAg1pEaFt6D6miG1oPYW8rREX2QuNpeAS+GLwa+owwW0bmsugy+nNltDacBF5gr8GanKttRkG3xZqbJO1Fs7cyV8lbnaXGOuNddRZWuROplfY1uHvB6+Bkm09UStAruD4u/uRXaEZyFLV3MD2M7cSJVuwt8Jexe0buZmcwu8E623Iq0naxdiNsK7efpmPN3Qt9CiG9bN2LaQowc5N0Er8W3DuhFtO9XY09zB09PcybPLk3oh9aIad5q7zT3mXp591Fl++Giqtjcxw8z91O03ROznGeztipFU8GBoCFm+oeUuaAfeYWg7kEcg7UHei7Sb/ANpMZxsI3j2kn0wsTvBndh3gZLjG1qMMg/QchSUw9sTY8Gx5kFqfBz8EJU+Gn7YPIJ+GOmIeRQcYx6jao+bJ7Adh06ap6DD5mlPOg2dMc/iOQmeRD/DnphsfgueAc94MefwieccnvPwM+A5cowzv+O5gHSB2MPQKfAQPY6hvyPeWE6YF/FeMr9np10AL2M5bl6BHyfHefMqNNm8xjOZ3XYO/SzjPkKr6+Qeh10ippJb2k+Af4fnEvJ3YBn6umH+YN4k8034RSK+N380b3n6ZegE2vfoP6FdAcV6C/yJPT4B323Pdxu6guVH9vxt82fzF/gdxjMFlLHdMe8yjmvgz9Av9PQrfR2FfjXv4Z2O9Q7SVS/ie0b4A6fDdcZ/H9+P9HeRkVzC8j2e67T6lV16lPHfYI/+xhhuE3kLScZ+H+0X5N/Ae+A9LL+Q+R4tJ3lt5fSZjvUeWX5FPgp/QKYb5kPzEXTDfIz2EOsy8wnPA6Qn5lN4a+yPzd/NZ+Zz8w/zBdIf0HPzT7hYXmL7A+0V+ArtJfiatsvMN+RYAP/KfIvtK2Keg885K/6Ev8LTlph39PGUXh6b780PeJ+AT7A/RZY+n6L9RZsP9PrR/AR+wv438u+cJ0vwvUD7nYxL6eczfb/leU3+z/ClRDyn7WL8S7D+Y34BvzDKf+DKUtZr4p6R86nJD9nWU9OCTGs5I3pv2tYb07E+mtpyrU/06Fp/mz6WBjVWH+sf09fyBf0sP1Cy+SP5wz+b/lCAFeDpDnnaoi3l/FvBqAOtQOsD2W3wDfbPjDPQWsRcPsD/YiRPGdEn+jNo25bIIMsi2mKE0srE3pZT1GZcNnIgGMy4gtFDPMmHcWkoBAzEEgKGWCvMEGx+HpexhSCHMtf3ZrAludqbQfAk9BOEnMTDrPB2nNShVpiVldMzqxlGxAZO2KRWJ07ScCvCCre2msmsSGs75+N2M7mVAn018kZTLCkskVdzcqYkZgO4wZQWKaxtZqSVDG07J2oyayUnt2AyaxN5t5FnKxRhpbTCPYywkvNEIm2nXXJrL2fcPk63VNYeMwpKZR3ghDvIqbbPjLZSWcM4/w6gp7JirIPeiRdtxVqjwUNmaiwx2MeacVaclRrpkBlrHYPiwbHsjzjrCifOWXb5VXboWfCKGW+lwRtnHTXT4v2ZXXeD8ySNlRbLA3g66xH4CGtaK72VASmd9dBMj/+BmdF6zP7KiJ7OeoftAZWfiaiXVK9U8EuqMjMxGVn9d1RjFtCyvlBlUnNfqNcsVlZsj4l6zzvJQlwSKxs81Mpu5QDfm9mR3uNvx9vKYeXEH8bq5rJyY8lhJUXrZOaE57Bygbnw5cQSjj8cWVZxH2sXZeWx8lr5WMF9Zh4r2sqPdNDMC+bHGuXxg6xgLL4CYAGrICsYZxVi7QqyQrFgPFqcVRhKC6bBkg4pA3JGpCI86ayiVma0IlYm7OmRi1jFmF9W9GzMNAtzyYwlO1QcLM6oS+ApybxKgCWZncywJLZcVinmkIuIUsykNPbSlswqH/Mow2zyeRgFj4aXZfyprXL48oNlsZTBXpZ5pLbKYylgVWC85dEKgYWsimgVrEpWZaRCPIWRCqKng6owi8pYqnpaUXhhZlMEqRpPUfxV0TOBmazqzKQI1mJQDasmlqzMqhhyLbSsYFbmkgNbbWZYC7kOWAJLbeZVF600Tx1mlxMsgbUu9tLMs67nz8088lr1wHpWfebRAK0Bcl7mVgZLfeSGUCOwALYKxJS3GhNTzsPGeBpA9fCUtZogNbaaElER3oTWzcCyHq9vNSemidUCbMG8GxPTFN6C+bbA3pI1aYWtFdaKaE1o0wJeBUtl1qIpvLXVBr0lq9IKSyt4W7At9mrY2/C0tNqxRjXxVAfborfHUgN/G7ANcgesHVmjtvjb4e1kdba6WF3xtmN1isNro3XwYjoS1R5/J3ydsNdB7oq1DljHi6iNva6Xoy5PZ6z1WanmrEM3eDd4U6s7usjdwWbIPZB7onVHas7YuxHTC08PrL2x9kbqjr0nnpbYe2Hpg60DvCdPa6Re6H3w9mJ8va2+yB3A3vjaet4+2PsyHrF3QWqP1BnexZtBF6z9rP7WAGggOMgabA0Bh1hDoWHWcI8LDrdGWCOtUdZocLQ1xhprjbPGQxPAUeBo5InYx0GjrUnI48BxXtxo/JOQJltT4JOtqeijrGlknW7NsGZas8BZ9DzYmk2fQ+lpDjjHmmvNg89lBIOxz0OajzTLWgAuIHY63nnWQmuRtdhaQsal0EjrK/Ar5CX0M4oelxExhV6XWcutFdZKcCV9rrRWgavJsQa+lqxryLUO/rW1HlxPDxuwrcM6H1xD5Dx62khfm8DN1hZ6WGptRdpobUPeYm23dtDDCnAnuJM+VoLSzyp62EWO3eTcY+2lj330sB9tL7QO237PN4u4r5HWIH9jHbAOkv2QdRg6Ah5FP0A/Rz08QK9brWNEHLWO4zlmnSDuGLSZEZyk553WKes0eJr+z5B1P/y0dRY8Sz/fop+jt7PWefA8I9rPaM7hOYv+Hf0fBA9aF6yLcMEL1iXoCHgcftD6HukIeIQ+T8APWZfpV2Z/kp6vkO9b+jtlXQWvkvWUdQ1+Bet16Jx1w+M/gD9YN/H8aN1Cv4F2Fu0n8CfGdRXrT9Zt62frF/Letu6Ad8h1G/0ueBftLlmvg9etXz3tGv474F30a9A9cv+K9yZ4E+0q/EfPc9W6b/1mPQAfwh9Zj60n1lPrd+sZ+Bz+h/XC+tN6ab2yXltvrLdo75De8ry3PuB5Ab62/kJ7ge0D9NrzvLc+gh+tT8R8sP5G/4z2D9IXeD9L2X/j+wJ9RP4EfbEMW36sMyAbTaF9sUx0x/Np27V9bF/bz35l+dt/WgH2S8vXlnG9ov9AO8AOsgOhYGx+9l/4/7SC7Pf4PlvB2EOwhdqfsf3JOD5i7Wclwepg648cYv/DeELoy7HD7KR2uB1hJ7Mj6d+2kzOWMM8SaadADmeMEXiSg8mJUnY/KwwMw+dgj7BT2qnsKMbrwn2glIw/Gi3GjrVT88TacWjRYDxxqew0kGunxRMHxuFJh5wWr/jS0y41mBqrr52BNcjIXIOZkZ8tcwq1+zMXx85kZ6bvFGAKO4s9wMpqZ2NMAyzBbMwpEzERYAQR/TjvwuzsZM5h57RzMYqcULydGz0GjKG/XNjy2HntfHZ+es3rYX56L0D/wfD8dkGwIGPIbxeCFwQLg4XtgYypoIcDvfN1IGMZaBW2i4BF7Kx2UUaQBcxiF/NGXdQubpeg55JgcfosZZem71JIpcEy9F2WUZS1y3ljyUc/+ezyYCG7Ar1VJEcluzJZqqBVtauB1eirKNmr2NXxFcVSAU8lIovaNeyadi2wFtlLg7XtOmBNsKZd164Hr4u9DBHSf327AeNqiL0RnjpE10JujNYAa2OwMXp9ImszwiaMsYnd1BtpOcZYzm4GNqfn6oy2PKMob7cAW9qtGGNrRt0GbGO3RaoCr4qnmt2O6MpgZXzVGXFlWrTAI+2q0nN7byTt6bGD3dHuRH+d7S5gB3g5eBd4B7urx7uB3RhFOXgznu52D7AH+crDW6B3pafuUA+k6vCWdk9G15O+24JtkXtgbU1sD/QWUEuk1vBedm+7j93X7gf2twfYA7H093Agnn7wPvYge7A9BBoKDiNmONQf7EPECHskfATSQHuUxwdZI6DR9hi00eij7BlWb2gQzwxuvtF4h3KjjbW9W9Yeb0+0xttj5Ia1x2Ebhz6BEY2kl2H2cmsANBC9D5Zh9gruv4mMZRD9LbdGYRtBTyOhSfS0nLtqlD2TfsbQ9zRrEvZp3NSj7aHWZKTp9DvFnmpPs6dwD06xptpj7YWeNIEck+zp9gRwhr2d+28YfIU1E301eabRfpI9GXk10nRrmi336GLuzk3WLHuTNZu2k+yZtJlD65nEzbXngrt4VnMfzrYPW/OI24w0D3m+vZkbcba9wF5oL6LFZe6dhbRfRPvL3MSLkBfjXQQuRp4LzrXPcA/OtXeBu7gPl9hL7SNkOmwJHrGW2sexXYCOcL99ZS+zl0MLwMvWCvuktdJegbSATGfAM9YqexV4hecMd90Ke7V9G7zN/bTaXmP/bK2xv6LtGuhnLD9zVy0n2y/cZMvBX8ixCr7Kvss9tcq+Yq2119lf22vt9fC19gb4fW6mDeAGeyO4yX7IPbXR3mRvtrcgb4Y22VvtbfZ2cLu9A9xp77J3g4+s3dAeaKf9mMi9tNhn76fFPmiL/Y19wD4IHrQP0eowObbS8rB9hCzbwe1YjkBHwaO03o13J7jHPkbOJ9Zx8Lh9AjyB7TDek+BJ+xR4yj4Nnqb1Pug0eJqe9zGCveBe8u2DttlnyHcMPMs4zkAnwZNkOuPN4RtG9i14Dtt5+zvanbcvwI8gCX6HdpERHCfmW6KeWheIeGpdsp9b30OX7e/tK/ZV+xr35Gvu8Tfe3X3Nlnv8Hff0O/gf1nX7Bv7r0DX7B/u6LXjNfset/Te35Afu57+5W29yu/rbf2C9CQ+wf0T2x/oj2i2i/7B+4mbwRb+F54b9E/IN6CW37T/cqbe50X62f7HvcO/dse+Cd9HjwDjkGDyx3HIucbfBOPtXcgeCgdwzP9n3yH2PGyADd06IfZ8nxE7CPZGd+yI7bWPs38Ds9gOiC4C/wh9yEuel1UOwAO3ug/ftRzz3afsIymQ/JkcDMDu8JFIJ+wmtC4AF7Kc8BYh7ClXkeUR8A/t3+xlYz34OPkery33xB/iH/QJrXQ9f4PmTHE/Bp5zNZe2X3Adl7Vf2a5439lv012BZ8CXPW/sd+M5+j/QB3gTtPfje/ovnPZaO5OnE85RxdIKa81TkPvlof+Kk/8Q539T+m9460uoz8mc8Te1/sHUEO+J/bX+h5y+2ct7AlWM4n4n9i8i/bNNRjuV8wvqJdsr5aBtEGY4N2s4HRvWGcUkLh3aOo/EY4Gdayv9M5y/8NpZ3cA13HBn5O2SDbJ+5gbpy/3Rg7M3B5p7WlfumGVzunubcOZ9s1+kA/UOEj+Pr+Dn9bH+nlx0A72sHOj5Y/J0gpz/W/twqwWj9sPth88UbwhPqJHEG22FOUjCpMxQpHHkI906EE4Eejj4Uz3A8g+2J3EASHYTVz0kGBsHDyR7khIFhxEU6fTnRI50AeHJnhu1LXzO4RZLDQ5xB3GcRtIygla8zEdnXEd0Pngx9EJZh9DKRdsPAKZz6UzjnI50JdgpnDmf9NFtO/4XYZoIpnel2KmeePd+OcuSUj0JO5cyyZyNFOws5O+fYKzmBY5yVSMvsaGeBHYtnmZ0a+gpfnLPCjnfWcBLHO2ngsZ4vzknrrMa3mvM7jZPa+Qr8inM5rROPLZ2T3sngpHMywjM5mZ0sSFmRsznZ4Ws5kXOAOZ1cTm5ng50LORc8t7OREzqPk9c5aOdz8qNt5lwW3Gjnd/JgPWAXcAo6hZwCzllOuQLOMbsg9gOcdnmwFHDOc47ldwoTURAsiL8wtAfcYxdxNuPby0l4zDsdz5KtqHMJ23noEudeEaIuEn2CE++8fcku5jy3xH7cLu6UcEo6pZzSUBmwjFPWKeaUcy4Tc5lz8SIR5fGVxPO9fdkuB5ZzrtglnQpORaiSh5XhlZ0qYCWwqlPNqe7UcGo6tdBqOrU9XsupA9bBe92u69yw6zn1nR/AH+wGTgPwndXQqYuvvtPQw+ucrY2cW5ySdZ2fOB8bOT9yzt0i+p3V2KlHm8bQLbuJc49TrxHaLSKbENvUucu52cxp6gje4bRr7jRyboI3Oe2aOC2ch+BDzrvHnIXZoWbOL3ZLp7nzq93CaYWnJdIDu5VTlhOxAafYY7u109J5AD7grGrltHFega+8c6qt085p77R2ntjtoT85PV7ZHZwv8A7EdSSqjdPJ6ex0QevsdHW6Ef/KbgfvABfshrULvu5EdKHFF9vilOnh9HR6gV/snth6IHeEetOmo9PW6UOff9p9oL/tvmiCf3N+WcT3cPpxRgn2oE1PLP2hrk5/2vd0BsC7wnujDSBTb7AdfAC2rkg9oQG0643tC3OQsXV3BjqDnMFkHewMcVyoLyjaJ3swkpxHfTmN+hFlOUOdYZw3Q6FgZ7gzwhnpjELqx+k0ChzmjHYCiQjkBBkG+YNjsI3FG8DZNNoZB47jfBpNy/FQcmcCOMGZiGUMUgj+UPhEvKOhSUSPBkPhgpPwhEKToUn4A/H6OFPoIQAMcCIZUwpOphFQcrKHcBImhyaDk+knCa2FS/uRxCbnpJlKq6m0jnSmOSk5XVI4MZxJKbFNt6c7MzhjpkMxzkz8/GQJRWOdhS0WWzR8FidLnDOb0yWNE8u5MpvzJC0Rs7HOwRaPNAecy4mSjrMlB6dLRmceJ0tGKKsz31ngLOQ8yeEsQl/MeTMffQmWRU5OZynaEqxfYV+KtIzzJxf23NBycDlnzgpnpbOKU2Ul59BqZw2x+bAux7IK21pnHbbV8DXO1856ZwO4wdlI1BpnEzEFiFpDzGZwM5Z8zhZOsgKcSKucokhbnK3ONmc7zzZnB7jD2clJVcTZBe4iaje0i5jtzh6e7XiLOnsdOYsu2Xudi/YuYvdxGu13vsF/AF7COchTgtPnoHdCXbTLk+EQ/gPgAeewcwTvPs6rvZxYR/GVRz/CWXWMM+kITwXk45xMFTiRanBqneAEqsyJVMU54ZzkXKrpnOLMaeic5iyq55zh9KjrnOUkaeR8yynRxDmH1ghsxNnQwjnP2fAdWnOwOefBeecCllbs7jbORfTWyBfQ2qO1RrqE/L1zmd3THbyCdhm9s2ftDHVHuoKtCzu1o3OVdn3YRVfBa+yjfs515wb+geAP8BtI3T39Eh7Jdgm8ROsb4A1sXfD9AP6Ado32XcAu+AY5N9mpN9m1g50f2ZfBzi320TDkYPbcGPboSOgn5zZ42/kZ/MW549yFC95xfkX6GdsI+F3i73lx97H95jzw+B2vxQMiH8Dv89zB+pPzkIh78OHOI2TRU5DlMfiQZwTZHtLiN/AubR967Z+wp1I6T6Fpzu/QTHbFM/bHc6RYj8c6fzgvnD/Bl/CX7JgX7Jcsziuk1+yW1+yajOySHM4bpMXslrfsnfnOO2ip8569kBPraip7MdW+GtsHfEudv+D58H50PkHLnRVU9t/OZ+cfor6wI74GPxD1BVrP8xf7Ix+RW4jfAv+b+ELE/uMovRZah0Xq3tCmtrQBbXPkRz7ZKQZyUVo52tZ7waLQXmJ3OVq72kf7gr7aD2mf4w/6o+1jT/jrAL2VHfANOfZQ81rvcgL0N+yHI+wEH33UCdRaB+ly7Ilj2Hx0MC0OOSH6mCcfckJ1En2FO/w4u+KYE4YtVIdBSXW4Po6lGvskQp9gnxxHTqarO5E6uU6hT7JbUuqUuiZ7JxVaSh2lo3Uqnmi0U+yeuk6MPsVuitWn2U0xuiG76jS8PpZ67KrUOlYLNmZXnWGHNXHi9Fn200X2k+ymeH0BSqMvgZfYP2n1ICo4nW7Pnkij0+pr4DXqOa1Ojye9vulVdgY9BMqo+4J9qfGM+iq7KJMeRqVn1qM49W9Rg1K1j6jAn6i2++B9KjizHsuJnkVPoeIeO1l1CiIeU4VPsE1Fj6FOn6KldLLp6Zz3v6NN48TOrmc7OfTv1GMOPZN6fAalcXLqXDq3zgnl0XmhfDq7nsOZnkv/4eTW+XUBXVC/dArpuU5hpCK6kC6qX6O/pmqL6nlUbTFdWBfXmajaHE4JXQy5BLTAKalL6dL6LbYFThm9mJouizafCi+ncyJLZa+g1srr91R2OSI+U4UVdFn9DnxHzb6nQpdjragr6cq6ov6M/QN1bOgq1OZnp5L+x6mqK+gvxFWjPv+mEqtTmVvQdlNjIgdRnzWoSj9dE6yBXosqC0GuqUOoUFfXptKCecKQwqm3ECotglqro+vqelTUcSdcV3MidH3dAE3k+jqZboivkW6sm+hI3ZT6OuE0hRroZshNsaXQzamxlOgtkFrqVro1rdogtdXtoPa6g+5ILXZC6qg7I6XSXajAWN1Vx8C76RbUWpxOTa111+c5x3voOH0OPEfdddfx2C6ifef01Bc5g9PpnlRcRp2OOuqlM+mhnJO9wN76HpWUSd/i5OyjH1MrffWPnJ/30B45/ai0zDqLzkw1ZdXZqJ3+eoYz3RmgZ/FzwDMq5bmTl+rIowdSHYP0YP2Mc22IHqqH6eHQUHCEHqlHUSN/UDOjqJrRxBWgckaDo/QYPGOompfOWGwF9Tiix+uxSIWpmVfOBCzj9UTqZqxnmaDfOOPQS9FmErU2SZcBi4LznMlEldBT8JUES+qpejL6NL2I2puOVlKXRytBlS1CL4elvJ5By5nUVlk8b51ZYFnqrZyejae8/tuZqefgXezMoZ5moM/FO1t/Qq+M5RPyPD0Xe3VqztDziV6ApwpVV5UarAJ+cubpheBCXY0zbj5RNtJC5EXE20iL9SK0AOTF1N8S6lLrpdTiV2BN+CIqcBmexXq5XoFfg1oH6pV4l+KrjXcl1VqTyizn1MIbqOvoVVhWwgOp01VUbghxYXo1TxhVuYZqXQWFg2up3Qgi61G1q/E1xpIM2zqkSDBSf03NNqDNeiIaoUVSsxuo3abIzangVnoj9duC6m1DrabSm3hS4W9H9XbCJjXdiTruwBNFxGZ9hrN1C+dqDFXdlXo+Q0V/62yltrvqbdhiwViqezs8te6md1DvO3R3cDt6nO6BJ07v5FyN17vQLjq7OT/Tou8G93CKptd7dQb4Pt2Liu6r94GZdG8qfb/uQ9X3032p7t56P3IW3Y8a76O/YQd8o7OCB6j6J85BfcDDJ5yR2XR/zstD+qB+Cj7l3OyvB7AbcuhDnJoD9GH2xBFOy5z6KJSX+h5IpR/mvJSzdTCn5jGqfZQ+DuXSJ/Dn10P0Sf3KOYWWX09AOknEaSr7jD5FvZ/COlafhZ/BOsmzj6XGx1Hh3+pzaMX0efCc/g7LFH2BWp6kL6JPhoqBl9AmY/2eGp+FNE1P15ep/EvIs5BmI3+vr+CdCc7RV7GWRVrgyWWp4vn6GlV8RV/HdkXfgF/DUwGsgH0utfqDvknUj9Ai8EfwFnhL/6Rv65/1L+Av+g7Sj/oueBftR3x3oVv6V/BXfQ/bXQ/vESmeezz3kX8F75Hhjv6NvA/0Q/Ah7RZhE8tv2H7Dex/rAw/v0+YW/FfPc5/d8gNjXEb8Iv2IHfUYfKyfgEvRVoKP2FnLOfWXsT+e6t+xPdLPkGqzM1ai12ZPPGNnPWeP/IG0mt0RgfaC/bBK/4lN9lRj9smf8HX6JfwVu6Mp/lfI68B17JO1+jW7ar1+wx56i+0dzyvsrbC+xv5ef9B/sWc2YP+avfQO+qg/YX0Pb8Eu2sK+OcUe2cIu+Ysd1kz/7e2rz+yqzvofIkTrgP4FfRPRyj3jGG5X9pNyu7HnTHcb+2aHttzu7KWd7J2d2nZlz+xh9/RkJ110bHc3u2gPu0d+CnHcjFA6fhLRbiZ2kuv2Y2ccgGfRPu5Bat/XPaRzaD/3KDXv5+al6o9Q47nYBUfYB/5udvbAYB3gPnMC3BzcD0O4FwLd4ZzzQWCgO4zoYPcYeIydEeL6uQPBgeyPUHc0OyPUDYEHu0ncMeAYosLcpG6oGwadQD7B/kjinmbnhGM7y34Jc0+xRyLckeyOcCznsckOusDumKCTuW+c79g/pXSke14nd5OD5+Dn2CvTuV2SuVO4GVK4F3RKtwwxyd1U0EWdyo1yI13BVGhTuR+i3ZTu9+yuSzrKlbYx7mX2VKwrd8dcnRpfnHtFx7uX2FVxbhrkq2izuDFmE3WNHXNTp3XT4Unj3mB3xblpkdK7V9ld83QGdyH+H9kzt+E/c/ovxHaTOs3oZnIzu1mQb6Nldh9Rz1mxZHKXE5XBzYols7tCZ3OXUL+P8GV3l1HRy3UOt5bO6T716rkW2gpO/VxubncVcc+o5JxuEp3HfQ7/Q+d1X1Dfud211HoeNy+Wl0Q31PmQ/kTO765hD+R3N1DnBcD8RBZ0pZILuW90YSwF3JdU+Fsq/DWe9VRyIfctdf1RF3H/os7fIhV1W+li7kbqfCO8qNuGOv5CdRdxv1DBf+H/SF3/TV0Xdz9T1V/wt0Mv7krdG+5W7osSbhduiW66pLsDssBS1LmJtJMqL+2a7nZuiNJgGbcHNb5Xl3Uz6HJuT34aKus6rlR5OWpcu+Wp8QpuL+6K8u5+7ooKrkYr7/bmJ6aKbh/uikruPu6NSm5fbozK7jfcGVXYEa5b1c3GvVHVzcodUs113QPcE9XA6m41domPWx30dX3YKwPYE4fZKTXYMTXc4+ySGu4RdktNN8AdjK8WOybA9WWv1ELPzh0R6NZmpwS5dcA6biAt69KurhsM1mO/hLj1oaQ8IW6op9Vzh+ja7kn2WAM3yG3I3gmmTUOwEd6kYFL2ykj2SAOsjfGHYwtzJ3AfNUFviiUJeJr90sRN5o5jv0SgX2AXNSP2vG7utkBrDjV1W7rN2BmR4HluoRTud7qF2wrPdPZajDuVfSK7qRW7pRV7IqXbmtgo5DZorZEusWti3LbuDPZMNNY47PFEib2tG+u2w9LGbe/GszPmcp6nZu/c1OnZKTfZC2ndDuyhjm4npDh4WuztiZzHHsuA1gl/R7czvLPbxe0KZXK7gd2Ql7BHfiDHMt3d7cG+6QJ2IS4rMV3YTRncnm4vtB5EZHe7I//Oblque7qyd3K52dze7K2cbh/sveDZ2Vt92E+/s79yuHncOrqvmwt7XuL6sZ/6QLmJ7o2lP958bl94XvbJAHcgvrXstEFI+ZEHgwPdwdAAdtYgt6DbkLsjnzuE6LfsrwL4BoP53aFuYaRh7C3ZTQXd4e4It4g7EtpAnPDC2Ie7xdxPepT7gb1WzB3ljmaHjXDHsOf+0WOhv9G+sO/GucrdrMfDBTdz22zVE9wteqIru26iW9ydRFu5Yya5sicnQaPdEq7BLpzMfjTcKdw1CiwJL4Vnm57qlmIXlnSnsSenudPBGW5p9uJ0dqiFbsPLYOvBbTST+2emu4c7aZZbxt0F7uJmmu3u5U4q585i11Z0K7MXK7JDyyNVdWXHVXFlD85hF85x+/NfKnPdAfy8Ns/1h89nT/m7C9g3fu5C9kENdxG40F0M1XCX4PED/dg1tdya7Lml7Im6WOqxV5ayGxq6X7nL2B9fQeFIS7AvgxpR+V9hWe42J6oxKHshnH2wAh7prmSPNHdXuavhLcBW2COp69VUdCuedlR1O3cNVbsWazxSR+T2aPHUcEZ3HbjO/Rr7ejxf4xFrd2wbqMiOYEc8PajXju5G+AawF3wTuNHdTDX2Ru6D1g/chNYf6wBqq5+7Bd4P/aUe4m6legZQV2/1MOShaNuomqFQYXAYFTKGZ6y7HfsIrDt4/yPAEehjqYqJeKWGtqNN9Kpjh7uT9z/O3QWNdye7u12pofFU0W53ArJE7aEyJlM144iUatlLfezDVsqdCi+FPs2rmP3UR2lsJvwbKuUbKkSqZDY1Mts94JZFKkt1HKQ2yqEf4kQ/AJVFOojlEOS4hznJ5TQ/whl/FGmfPuZWRD6OVMk9wRleBawEP0ktVeO8PgnOcedSTafQfJDmUUun3VPIpyFf94x7ljP7LJov6Is8z53vVdpi6upbUKRFVNl89xy1dYaImkg1kc9TWYt4llJp3xG7AFxAZV2AL8F6kXo6Dy51L2FbAi6h5i5Sa43d793LyJexLUNeRg1egQt+Rd0tp+6au1eRVoBX4CupwRbQNSrvGhW3GvsKKu6aex1tLVprpDXI190b8B+wfc2zloq76f7o1eA6+A2qbQ14C76OOrxJxa1H+wmpu3sb7Ra4Ed6d2vvZ/QXK7t7Bchs5O7V3x72Ldpda3Oj+Ct7F1h/fr+49tHtU5Ca0/u596rMf+n1kqc8B6PeRfuMZ4j6AhoEPqc6t8GHU3wNou/sIvt19jP0huA2+A3zsPoE/xjPRfer+Du6BT0Tag/0J1fmMqtxFzY5D2kWdPoMmuM/hu7H+4b4gcpJX1S+o1Bfun1TnC2iK+5KIyeBz+J/uK2yv0SaDk6nl19A+rG+o41fQXqT98LdYpyK9o6bfUdHT3ffopZE/UNnvoG/cv7CVBktzLs50P1LlH91P4N/oZdzP0Cz0A1j+QTrofqHSD7jK5yDc8Dni1foxKtz0sXwqIpngcWp/n7Z8bJ/KVPtx6t1CqujaPo5PVbAq5+lJPFXc/4ejswCuYsnCMJB7b6Z7HIIkwYIECRIIHjy4heAQ3N3d3YO7uz/c3d3d3d1d3jdTU+c/2nNPd/9n8t7W1q5XmcL31KcchvtT/P2VqfDep0RjTWMSFEWgpTLdX2BNh/eqcgxma8pJl+vH4LiunILfhnICRp9BOyzXldnILKbCVAzljL+FnPO3lbNw3VLOwemEygJYnki5AKMTKgF4AcoiOJ1IOQ+XA5TEeImVJMpicDHMTqJchtlJlYuwOJlyBU4HKpdgbpByFTZfw1sGc4OVa3A0WLkBk28QTa7chMfX/VMoKZVg5bp/SuUW9nX/VMSTK6mU1OjUym343AEO34K3t/FDFIfTaZT7+A/gbhrlrn9aoumUh/h3YWha7LXwNq3yCKamx06npFUe+4cq6ZV1cPgpfE2vhBJ5Rv4JGKo888+gZFSeEn8GQzMomZTn/hmJPKc6s5JBeekfpryCpZmUF3A4g7IB7mZRHB47/H3hn1V5DfuyKW9hZ3Ylm+LgJlicVcmuOLgZFr/1D1feITmU9/45lazKG/ANPM2hfIS14UTf+Ucon+FoLuUT3Pzsn1vZgXyFo1+IbYeLX2BoHuW7y9GfMDKv8hMrn/INjuZXvlDxB26WQH7A0F/wcRfM/AM3/8HKPchfWLoXbvpg4V6+wQWUBMoB8ABMjYSTfkpB5SDsK6QcgoWFYaBXKQIzPUpReOhTCiv+xIopPuUIPFRgYHElCrs4ctS/hFJcOc53uLhyFGZqsFJRJOyUSkm8kooKqkoJeOrok9Qfh6elFB2GllbKoEsjpZSyiMNaA11OscmUAU/5l0F0pTx5EzHA8sgZ//Iuj20lISyuQMxSKiAX/CuiHbwAdyspFRUHE8HTpOiL/tFgUnicDP5WxroERqNjlCBigUplxeFzEIyugncN7lZ1sRq6upKcTBB41b+qUsWNp1RqkAsGayg1lVpgbVfXVOogtcFY8jXAGkRjkbpYKZV6YD3yKZX66LrE64B1lAbE6qHrY9VD6oApmJJY1tZVGmLHuthQacTaFC42oroh2QZYDbEdrwF1t/wbg42VJkpTJisV1h3/ZkTvEG9OpCl4z52vZmTSYDdXWigPsFowTw/8Q5ihljxpmZxWTFI67FClNU9mpQ0YypS0RjIrbZmb9Eo7ZigjmcxKFqU9EqZ0INIOdKYos+LMTxh2B3KvmK5sSkempxPTEY7VycVwIjmUCOYjQunMZHRhanJi5cbuivXBvxvyyb+70o2J6aZ0xculdMfOreRhbnoouZiJPEpeJia/0gM7r9KTicmn5Gdieiq9lF/gLyapl9Jb+Qf+Y2Z+k//h31vpo8QjGo9YH6YmntJX+c0k/fXvq/zx78e3Pb7ST4mv7PXvrxTAG8AcFVAG4u/3H6js57s+SIlkmgYhCZipgUxVIfQh/yLMUiQzVZipKqoUYqqKoX3KYCarMLNUjEkarAzBG8J8+StDmR5FGUamuDKcGXJmqQTTM4LJKM1TjtkYqYxCj1bGMBVjiJUCnSkqR9xGEoKjmYsKYFl0RXQFZawSR2YUOqEyjlgldBzf+zi+8A6OR08gGo2VBHu8MhE9Cb8yVgx2EjCZMplYZWUKMxHDU52pmIwfCAYyGZORqco0ZTpTMxW7KjMwDZzC7FQnOoNoVfRUIjOJVYOnTbBSYc/Ca6LMhp2pwFREm8DcOcpc2NoUq5kyT5mvpMFbgB3C0xJrIZxNg26pLFIWw9QWyhJ0C7yWcLQVkcXYrZWlcDU9/jJ0K7zW8HUpshyeZiS2HHuFslJZBWtXuQxejd9eWYOsQsLAFdRkAR2W/0dFO7Ada9cq62DxWqSjsh7tYEdYnh2djegGmL4BbudQNhLLqmyC1xFKFzz+WsDwzrB5CxzfQiynshWGd4fT2+DyNjicFzZvh93biebC3wGXdxLLr+xS8sHT3bC3t7IHPx+53mT7KHsVh7u7yO6Fy3/hcH94uw/GDlT2weW98HM/DN0PVwsqA2AufxngaSTWAfAgXC0KOw85fwlgahFwMPoIsSj4eQQ8qhyDpUcRvvHE+GsAfxVQgc3DlRNw94RyEhyKJ7GOUnkSKamcUk7D6VNIaayRcPc0MkI5A5cdZp8ifha2jlTOwdizPGPxzinnYeo5ZKxygbqKMPkCOAFdidx4Mhdh63g4OgHmTlQuwdFLcM3By+gZMHSqckW5CgevINOUa/BsCtZVclfwZyHVwNnEr6ObuAxsij8HDs5TbuDNhofN0fPg4U24dxO9EBbOd71byCJwCSxcqNyGf0vAVi4Plyp3YGAr/DvYy+FPW/y7yG28FXBuJbz6D+0wbw2cW4m9RrnHswb7PrllygPYtE55iKyFYQ9d/m2AZ4/wssOqR+AmmNWZ6CaYtll5DMuewK4tWE+xn+FtAbfAvK1oB7vCu6fwLjdM2wrXnsM+h4Uv4NwLmNVTeUmmh/IK2ansVl7Dsz1Y+cnthnevYV0f5Q2s64v1RnH4twdO7odxA5W3sKwAWAAmvoOB+/Dfw7aDyge4dgB+FYFtB+HbR5h2WPmEV0z5DJMGY/OdhGNHYNln+DVE+QKjhipflW8w5CtyWvmOPg1vvoM/lJ+w5Adyloqz5L/hnYVdv+DWL6rGUHGe/G9io+HQb/AP3DnPcxH+XFT+wp5/sGgS1iXseOKfa8cXl7AnwaP4IoG4DF4m7yfiiclKAjEFlnmEn5hBZDKMSiCuwS4v/lXwquJD/IUP3ys82FfwrsNBBZyJFuIKnJNitsu9Ofg3YJsqNKES08Ucl4GOPx/+3cC7qRjCFAtd7t3CtrBNYYMWuAQG3oJ3CbFvw8NEIqG4g7cI/gUIh3mJxV24l5isTWa5kkQkFSthWVLxH2wLEE5FErEa/t2HeQHYyxXHW0nFAyWZ2IAEgg9h5TolSKyHfRuUQLEJ2eyy8CmcCxYbYV9yESyewLxg4dhP4N1TWJZHSSGewbjnsGybklKkElvBrXDtJXo77EotdsO6l/AuRLyCU6nFaxi3h9hOOBYi9ihpxFt4lVbsg23pRH/49QGrEAw7AMfSi4Ow6QDMOoyEisHIZ3iVQQyFTZ/Rx5WM4ijfpkziGF+pDOIL7MoswsRXWBUmviE/FAezoLMS/a5kE1mFg99hU3ZxAj6Gi4ziJHiSr94XYsOVLOInvMshfsGyn/DrvJJT5BAX4FsO8Rs5A+/GEbugRIiL5CNELvQEJbcYp+QSf2HhPyWPmADr8or4Ii98czCf8z+6Bl5T8vEvg9fgVH7hFf4wp4CIhEcKlhAFhMSOFAWFgDUFER3WzIZbupinFBKFYdANpTD80kQhIg6L5uMXEYa4pRSFRyY6oUgEJhLF0HeU4iIKHlmiOHYSUUIkxiuBRImS8OKeUko4jCklAsgkxS5F/J5SWpQGk4oy4iHfp2SiLHwpCzcCRTlYESzKi6ewpJwIEo/AR3y/KpAJFslFBbCieA5LKopK6BTEnimVxAu4Ei1SwJFoJJWoDGdSUrEDBlUSMegYkRoMEVXgSxXxEqakFlVhTVVRTewF9/K1qi528ZWqJt7wtaoh3vFFqikG8IV6B4Mc/qQV+5Va4j3fqdriA1+mWuIAfKoNl9KLT8ghpQ7a+S7VEUeUWNiSWdSFIWEiFisrT2aYUg+dDWZkgl9ZRH0Y0UA0hBENiZ4CT/E9yi7CYVB90Uj8Af8oTs0v+JFbNBY5iTYREWAEmcbwJyfsyA02gS0RYFP0BHiSG6sZrGmK5OJr1Vzkwc+LF0+0wPcD4+G3hDse0YqvVH7RGua0Fs5/xb4NXMoHtkW34wvVHvF3sR11HWBWW0QB2xMvIDoiQnQi1gFbiM48QnQhIol1BTuBGroL8YJgQZjXjUhX0R2rkOgBBx3uGXCuO7qI6EmkF2gKh4e3lGLYRfGi4FxRl4O9eRLBv95IEjCJ6CP6ovvwJIFtfdElRT9YGQUPE6P74vcXA+BjKbAUuf5EHE4mxe9HpATMHAg3B4lkfNEGw81k+A/4og2hagB+edgaRNV6ZSicTA7zhoIVxTA4V1lEw74YMRzGjcBLCaaEcVXQL+HYSFg2UoSA1UR1uJZG1ORbVUOMgnFpRQ2+WKNEOuFwLg3frZqiFhwcDd9qizHiI9+s9GK0qC3GilC8OL5aoWKccPiXSYznWzVe1AEniAxkYmFfGDIRDtaDXQ3BWNg3ia9ZBjEZBmYkV5/sFFhTX0ylogHxjLBvmshO1XS8cDEdyS5mkG9MVROYN5W6xjwNhMPJGVgz4VoT+DULLw+SW8yGa01FcyJ5sOfgzYFrzeBcc7g3F9bN4WlJzA/utYB18+CdB2xFtA3cyy/mE52PXoC/EKa1g2uLxGKwAPYSl4dtySyhIj+RRa61xK1xGLkU6SyWwbwO2J3h3HLY1gnsRHQp/gqeLi4PuxJdgdUdHmr4K7GKwL7C+CuxioHFxCqkN7gKXM3TGz6tgVtFxX9wJwqMwh8kBsOZteT6w5xBcGedy611yHqxgegQngH4/WHUEPi0kW/eJr54fAHhEd8/rAqwajO4BV5VFFvh1jCxDa5Fw6RomFVJbHd5VhWmjRQ74NQOvm8hYqdIC1/G8HWqBVd2Yu9Cp4czH4nWgS+flN3wIlbsFnvQe2BBXbEXL1bsE/thyX68WDAWO05MgEsT4Uh9cYB8PbAeTDkIfyaTmwTXDonDcGIqmYbiCNHp8Gc6nJmE/qLMID+V9TNhyCzsGeBR9DFwFtHZLk+OYc8Wc+FEC3EcrwXSXJzAbgEnTsCKVmALcRJ2zBWniLXGboN3UpxGzxdniJyGDW3EWbxz4jyyQFyADRfxF+CdFpfIXyCzgGh7WHKZ3BVxVVwT14k70StEFsGXhdReEzfwryHXqblO/WJwEXIFvEnVJXHL5dky7JvYS8VtnqXiDs9S+HQHucuzQtzjWQGn7sOt5djd4dM95AHPSvFQPIJrPdAr4dZjvnO9sFeJJzCrJ/4quPZEPIVbRdGr4dZasK94Jp7DtWfIIPECPYh4fxj2EiauAdewZj2s+0+8Ij8QHMh36wV1A1nzmm/ZG6rfindwcT24XrzH2wAn3yLrxAf0OmLrecNreFpWfGR9kNiEDoKrW2DmZvEJtn4iVk58hrMpxBeYWQmufnb+JuNVgrHb4Ox22MpfY/EVnn4lVgX/G/z9xl/hquI7LK6O9R2sIX7wRfyJTouVTjjfxF/C+Vb+5ou4k0xa8Qc9Gn8MkXFiFwz/C4f/wfM4vo7xZHy5B9xDLL6cCMv/Ye2lJp7cLZz/wat9wk/+g+X/iO7H3g+7PbIO31GPHA+7vXKK81+VBifyBh/v8JcJ5AHW7oPp/IOTPMgUeGQmIaW/PCxUOROW+1NxmOcAnFeoOCI0qUgHjzANR1gx2dXTYb+Uh5gDydqjQpeS9YacLUxpSV2ayFH8uUyFTcSUx8gcZR5s7OPC8U9gHxcJ5Ul3IhLJE0zFKaKnmIQAGSBbMxMB8oxILJPIs7B+PtYZkVReEMnkeabkHJJYzmcKksmLxM8LJ3OBCbhB7IoIlFdhfKBcLIKQjmCwvME8JJeXqQiW10QKKlKgA6VjBcmOzECQvMUMpJS3YX8q6Vip5XImJETeYRJC5F2RRqYB74m0shvzkEbeE+lkOvABkR7MR3q8B+ADESrTykfMRSj2Q+agF3MSKh+KDDID+ERkRD8RmWRRcpnlU6YjM3YmYmtFGBgms8isMpt8LrIiz0Q2+ZqJeQ6XB5NbC9Ozy5fMyHv4/VKEU/sMfMaEhMkNzEYO+YYJyCHfMgk55TvqIuQH5iQCOyfWOuxc8j1rPzJbZXhvblke2cis5JGbmIo88hMT8hkZyrRs5RueV36H5fnkDvj+Da8aDP8Fv/PLH/D9J7oGfk3YXkD+RkfKMbD8jygod4pC8g+cLyzHwvpdeKNFEfkXBheByX6yqNzFJBRDOziOb31xGcUcFEfiYXlhcRQSX6rYJbCLy5JgSVmKt5SWZcAisrQswnSURRLIcqz7K8qAZagtLyvAegF6QA/sriAroivKYqAHrMPsVZITRDTvrMxvqEyPl18ohV2KX4zhHQIUzERlWcVFRWpYMehKsqqshlQmUhWpRqSanMQbJ/GXpiQdVOG9VcgXp58YGY1VlbmpzvzVYHpq8ns10dVYOw2cxl+gWmQls1QLrCENspasjWchukzIfBnSJmLJRLIOVqysi3VKxEpnnhIRSSjrMWGxxOrLBuTr85xirhqgA2RDeZq/QI3wnIlLLBsxa42kM3GJmbnG6KQ8SZitJuhksglymb9ETeUl5qgJ9k3+ijSVzbCTg8mZsWDwBjMVzFQ1l4EySLaQy6hrjpWKJ4ipaol2JmuZaCFbYt0hcofpus9fl9SyFbEQMIRJa4W05knDVLVG0ss2iDNZbaUzTRlkRtkOP6N8zHS1RT8RWZibMNle5mI6ssvsTFZm2UF2lJ1kZ9lFdgW7MlXd0A5mY266ox3MKsOpyE2+B144GC5fiB7IK6avK/PXlexr0Un2pK4T0ln2Ym13fi2MaWsvnanrLfsQ7SNzMGMdZE4mrAOSy41FgBGyL08Emb5IB6IfmMnssh8dd+CtfXlvf35nAL//SgxAPjKVA5nLvu4e+iLdeE9fcKDcwl+yQdR+BD/yd2wwk5tHDpF55GYxRDrTu0UMlVuRL84Ey8/8NRsut/EXbLsYIYfzt2y4HIH1jb9nI2Re9Ej5lb9z35nykcxyAVlTjJL55U+sSGZ6NNZO5nk0Ez2G6Y6UY5nrQnKMLIwXx3QXlnEyjr9k4+R4WUiOQ3aJCeiizmxjT5ST5GQ5EZnCVJWSU8GpeKWYj2gwGm8Ssck8U+U0cBqVU4lPY67LMd1l5QTmtjRSgZksLZ1JnsDbKyLF5HQmL465L02unJxBdRGkIuisUXl3TUTlF2bylfAHy6HLUB3DbMYwo9P4rapgVd5Unby/nMX01QBrsHa2nEO0Fro6szcXXRupxawZch5zOBffRtdmCuej64KJ5AJ0LNPYkHlcgNVALpSLmLZFWI2INmUWF8vGzNkSuRhc6E7jYrSDSdxME7kUXErFMuxmcrm8yfQFMmcr5EpizeQqdDNmbzVWMNKM6bsplpNfjR+IDqY6lVzDk4o5W4O0kv8hrcHWcq1cxxSmZr7ui3V4rZm2te7UtWHK2vFklOuZvUzM23rsLHhZ5Aa5UWYm1hadCb89kexENsHpzUxeR7An2BP+5iLWEewI1zdRs5F56cUE9UZ6sHKL3Cq3ye3kdsid1PYDN+Ntx3dizkTvILpd7iKzE9zMs5t3t2fitvDkYKK2IL2ZooHM0R6mY5Dcix6E9MDbTbw/K3a72J9528qKPUhv8luQPfzGdt6+lzWDeQYxVQPlPqZtP14euV86M7ZPDiVygMkaKofhf2aWhjFbX8RBuR0ZAR7iL2ZeySzxN/OwLCB/gb/4q3lEHpUO/uBv5ih5hAk7Kg/jHWOSIqk7Bo4m81McRxdkyo67WJBpG48uJE/Ik3D9BHJKniYyHh3HBJ6RZ/FP449jKk6Dp6iJY+7OyfNM0jR5AbwgL2JdQp9jFqeAU4icQ84jF+Rl5BK/UJYJmoCc4U0zkAlMyxWsk2SnY10lcwWZgV+JyBwiM3njeSZlFnKeWZvo/GWjqhx4FX2JX67EzFxzJ2kO0VlMDv+8SGS2vM4kzQProevKG0zPDXnTxbryFk9dZmkR0kDeRi9kdu4wPbexFsu7zMZScDH6jrxHfBl+EyalKd597GXyAd49JqG5fCgfMS+r5GOiK4k8ZEoeEl8jnzA3y/EekX2I/5RIamJPsVuBzsysI/JEPsNaK58zMevkC6w2YBv5kqcN0/KcmUiL3U6+wn6N9wp7PdYbmP8aaYu3Qb5F2oPbiLyB5xux3hHZSqw91jai78EPsPID1kfwI9zfBQ4EB8Ll98S2uXlnJnYR2cv6PazeivVefqL2I/gZ/MyKgeA++YXcYPkV/ELuG7Ev+PvRB8h+x9svfyA/8Q7A95/YQ6g74Fb8gvu/5EHpMP43fP8jD/E35A8yAsb/5S/JXzkcPCT/MQOHkO/iH5l8Mp5aAL7HV4/C/QTqEZjupx6D9/HVw0yCRx3DBPipHmKjyY+SXnU0E+BT+Ssj/dU4/tooqlc9Dh6H+/7qCVjurzIBkn+Zwbsspaqql+GpVM9KTVXU09SOxTvJzKjqRZfhJ8Gz0sldlTp1uqqB19BXmQJVPS8NRMU7C8fnkLkKN2dJJz4PnCtN9RrfeFOdC0NNtQ5MtdT5sNdW4a96A77aakO4vADvlkyk3oGvAWpidZFMrDo8TqLehq0B+LfhbRJ1MbxNqjpcvQtbH8DUpGoy9T4cfYSsRO7D1iew84EMVB/B0UDVYW2Q+hBeBqvrXE6uhYXJ1edwMoX60uVeSvU1er1MpaZU38C8VOp6uJVSTY0XoqZS38o0yDt48kamVt8jadU06leZDnwHP76S2yvTqunVT9SkBdOp32FGOmq+w5z06je877DjO7VfZKiagUh6NRTMqP6AN5nUny5zMqi/wF+wJ5OakVhmNZM6DD+DepDIEL6gGdTfcCpMzawOJzsMBv3FGw6vsqiHZFb1Lwz6jTdCZlNHwqws6j+4FU/1g1MJ1OywKb4aDx5lV+NjhxNJoOaAS35qTjUcOycyGkblBCNUH1yLQDxqLiJefH9Y5lMFWoK5iXvVPDDDC4vygBrRE7AtLwzLjUgwj5qPOt2tuybzoa/JPPgG+byqSfYanMkPawog+dUC6nWYdFNGqg5fLCoKqDaxgupNvnQFYU5C/ERwp5CaEKYEqIVgTSGsxGphNQDWFIFLidSieLfhTVE3kpRYMTWJelcWV4u5eBe+RKkPXBYVh0cl0I9Bh08liUepDncC1ZLqE5dRJeBUkPpUllJLgf/BqCfUlVb/g1XJYVewWkZ9BrvKqC9kWbUs+BL9Ep4lh1nPqSmHTqG+kuXV8mAIkkoNIZqaeIjLs7TYFXhSqxXVSsTSoEPdSCi5SvjRPGnUdMQru7FQeBeNn5EnHWwKVWPgVxW8TFhVsauq1dxIJliTAfu3rKZWV/+Af+BKDTKZ1RpIGNEsxGrCoqxqLfy/sCgrPMqiZoNHtWFOfLWOGutifLgTq9ZGh+Nlh0UR8Ki2Wpeqenh+oB92XXQ8tT414WoDJKfaEB5FqI3UxliNsR0U6Fzkc4JN0I3UpkRzE2+MlRvMBU+aYOfFy6c2w26O3RS7BV5z2JQX28RrDpcMrJbYFmiqrUALtNRItTU6Um0DgwpgR8Kp1khBtS2MstV2akE41Q4ppLZXixArpHZQOyKFYFYHGFUULKp2cmOdkU4uBpDppHZRu4JFYVknpIvaDdYVUbtjFePpQqw7FV3UHuhiYDF41xPdi6cHdi+kt9oH3ZunOHzsq0bxjj54/Xh6E+mHlICVQbCwP5l+YD91AE8/4gNhaxTZQUT7EwvkGUB8sBpMphRcLQ1jn8kh6hCwjDoUbjq8LasOA4cRLasORycnU04dgQzFLwtrRyLlsR1rBPwshy6vjuIpD09HwMfU4Gj0KPxKWJWxx2BFg9HwsTKxGDAGzo7Br6KORVfBj1PHYVeBhTFYVXnGwdM4+DhOHU+0Frq66rB2gjoRr4bL1YmwtSbeXzkJnVWdhGQjOsnFbGQnw77a6hQkVp2K1MGfBh8ng3WJTyYzFR0LP6eSbYAOJzcd/k5D6mE1hKvTkRxwsqE6g6ch/gxkJjUz0bNYWx8+zmL9LKwG2M2wGlE1G5wNS5upc4jMhpuO3QJvtjoXbx52S/RcONsGmQs75xOZh8wnUoDYAqyFcHUhujXSSl3k+m3grK0uxioIFoS1beGsw9iO2EvApeiOrtVZXQYuI9IZbi6nbgXM7AQbV4IriayArUXILqdqOZFV4Cp1NRXd1TXgGvU/ov8R6+paa9S16O7qOqxu6npYugZ7LZEe6HXqBuy+RNdjb8TrATrWJnUznO+F7ok4fi9YvEndQnwzuJXKnsT7q9uwN5HbAqujeNdWrP4wezsZR2/D74O1A7sUEgjuRErD9pKs2Ym1i6c0rN6F7EaGgcPUPeBQeD8YvUfdq+7DG6zuxx6ODAP3IweIjyBzAHskOFI9yDMSfh+CySPUw3ijwFFw/DAyhugh9Yh6FG8MOgb/KNZY9Rh6LP4ROH1EPQ4ewx/PMxYuH0OfUE/C7VM8E9TTVJxGH0eqU3scHA/Pa4I1qTwBTgInseYkOIFnEoyfrJ6BkdPAmepZ9Ry8PotMxZqMPqeeR58nOxlezlQvYF1wKy+6uUv4s/Cmkr0AO88QuUBkDrHLyBz1CtEL6lWsFtjX8GaDc/GvUnGV6Dz1Ov41GHsDfwEyD5wHZ6/D1rnwdgHMvUl2AZG2xG5iLcK+hXcbqzXYGjbfwb5N9C5MvYW0JdaOyB3knnofeYC1BH3b5fodN7qE6D3WPITNd5H28P0RsSXoB8hj9Qm4DP0YfEpdN6qegQ9d1j+F76vU5+Bz9QX+ahdfEF9PzTNy/6kvwZfqK6y16mvwNd5a+P0GfIO3WX2rvoO/m118p75XP7D6IxUbsTcgb2DyJ/Uz+Jnazei31PSlapv6hcxW9CdkO9529Sv4jewHeP4df4f6Az0IvZ3nu/qT7EDyO1z274Tpv7B3uviL2h/gb2oGU7ULrv9S/2B/w97tenvVv0T2EdsL9/eD+4nsh+//YPM+cofg+j78eNo/8CA6vpZAO4R1GNtPi6cdRR+G40eodf7PRY7C6QTacXyP5rDZg+3Ej6le0Kv5eLyaP/4JIl7tpOqPd8r5r5KDp4k58+BP/BTcvAg7hXYJvKxK7SxyET6qmtDOg+fJC00jr2kX4KzUdPK6poKadgXGSs0gZmpSuwxvNc3CNvCuqiYRW7tG1MS7oSYkk4jH1G6oAegbZK/D5wCsm2piLUC7SeQWfE2CtQg7KV4y7CRaEm0RLEyq3YWvgdp9NUgLxk5K/A7MTEIkUEuupdBSYj2AlfeRIC0VsdRIKjJ3YdhDNUR7BneXwtRHSBrtkZpaS6uloyodVU9gbnowvRaqZdAyapmwQ7U0WmayabXHMDW9ll57qoaBYW5NFqoyk8sKZtWyEQvTsmvh2it4mwP9ktqncDxMewHrc5J9DhOfwdgI7SM6l5abd2TQcoHP4X24tgp8zhOu5eBNYVpO3pxNy8OTTcur5dNew/B82hs1v5Zfe6cWoCof1ktmIx/2SzBSK6gVYl0BdE4kkrdHaoXBwloRrKKuXYRfzs973tNnfmpz8vs5wByu7azJjs6lFeOX84J5teK8Ncp9+ztmqqD2Vi3Eyveq45UgF6GVZE+RWil+oQA1BbXSWhlWlkaKa5/UstpnZrKsVoKVn1nxgVMoSUVprRxPeaxPTGNZ7YtaQSurVSRfknglMtvVaO0rsxqtVSD7lXxl8iWJ/yT2Q43RnEmtokVrMVpVrQpejItVtJ9qRe0b0/2DKa2mVdN+q9XBGtT9wI/RapKtSKQ6sd/May2wFt4vprSWVptsTa2W9letg/2HuXZmNxY/VqsL1tXqMK1/1NrafuY5VquHVxs5xFzX12KZxn+qn+bEGzB7DbSGTGZDrT4Yz83VY9Ljk1U0D1kfuj5xHxEPGYXp9uD5Y6laIyayEZMomC6ViWvEpGlaY7RKpDHYBDRAQ0vIYzBnV1RLs7WmVDbSmqEbg42paI4kBBMyhc2RAKJNqWlKtaW1QLfkaUp1K3QzrTW6OdKMda3c9a2RNjzNWdsGSUx1C1a3BVtq7Yi152lDPBlyU+3ALNtaB6SF1lHrpHXWuuC1oMap6Kp107prPdDd8QLR7d1oO7SDXcl11HqyrhfYG+kIdtOCtD7kAtFdkW58E5Ly1r5aP60/65OQ6cmKAdpA9ACeXnwfBiAptEHUdmB1ENMdxFcgDXYabbAWwncimDcM4R1D8Ydow1iRAkyhDecLMRw9gqpgMiOpCaXGWTcKPxVfidHgaKrG8J0JITuKXAa+IyPBkdSMQg9hosdSlRlJx9Q8U8dQmZ3cKOYtA/M2llwc7wghkp3YOCLjiY9H59EmoONYNwYrD7NVTJuIVYi5cqZzEvMXBUYyTxPJRWiTmZQoslOwIlgZhTWJbHltKjiVqmlk4pi56VSV0Ga4+ZnaLHAWb5uCPUmbTWV5sLw2h6c8c1mB+rLM3FysCqCzejqrK/N7k1kzj9VT8GdSP19boC0EnbWLsOawfhEzWpX10eBicDHvmKktYd1SbRm1C7Xl4HxwqbZCW8l7Y5jSqsgqcCWzWxGsSLy6tppodSZ1DbhG+09bS2YFeo22jsxqVlTHW42sA2sxt2t41uOtwXb0em0DqzaybiMzXBOsib2e7CZwE9kN4GaeLdpWZBsVW5C1rreWurradnA7Vdu1HdpOcCfVjues2smKzcgW6mLJb8Suh+zki7ARqzbxHe6aHXwFdlBT3803QBqCO/EbMl8tmcBd6N3aHmQv0paIo1uDrbV9WK1c3ZrJaQe20fYzPwfAA9pB7RDawYPaYd6wF2sfVT3AHmT2oh3cT7yTdoQ5PaodQx/nN3eDzq/uYnbbIi3AE0zJSe0U+iRvPIDVnTk8gdUdPIE9FPsE8dO88TC/0R3/jHZWOwee085rF5CL+H21S+AlYnuoPI19kthJ1velk57McCd6OaJdBh3rCn0d1a6ir2jXsK9rN+jsBpPdBeyCPYgJ70IHfdx39OfdQ5k95203ecsw7RZ6IPomMpApv0lmIG+7zfvugI51F7sPMzwU+552H7xP7AErhrN+GNZDfucG34Rg9CPtsfaEuqdUDcd6gDwGR6OHUzmCmtHaM7yx4GjtufaC2kf4z3heYt0j9lR7ReVDMAT9ksw4ZCz4XHvNipdYb7Df4r3De6O9JzKe+jhWvMF+T+4D2fdEJ/BMdCMfib3XPlHxmcpXRL+4/hftK/ge/Y2at9p39FuyP4hMo/Kz9lP7Rewn8p3oVL4CE0En/4O1s5nt38hspvqX9oeqH9i/tb9M5mRwMm9Zpv2jYhkyH2uZFk+Pp8fXEyB++i/Ng/7FWj/9j+bVK7NmLl+D6TyL3e+HT1+CXoyegczke+CvL+Mt/rqCVnTnbYouQMGb4oN+utRX8C4vWJmV/COrXpWvgAqquvMmnXfqugEu1jCI6bpPN1lnIWv5eqi6zapVWkI9EZhIV9EJ9QAwgIzj2fpqLTGx1dSswkqiJ9UTIwmxkumBYCCergfpwWAwvxakJ0cH6SnQ61ixmi9PEtak1FOxIiWSBCs1WuNXdGo2aCmJb9BC9BB9q2bS4Va+NiYdSiIm1SFISipTsnYD3xincjNfpcNM5CktjX5YS6un0dPq6bBOYafXTxM9TT6Nfoo5O0PslItntHRYJ4ldwD+vheoXmM1Q/aKWQT/OXJ7mC3BaS8+bzlCRjmyoflnLqB9FrjKN15m64+TT6Jn0zPxOJp40VIfpoXoGMIOeRb/uVlxHspJNRyYTEqbf0rLp2cHsvPEms3UZ/5YWTiwHkctaDj0jVk5+JweSEStCv6PlRK7y3GFac+k36CArv5uZJ5OeW8/De7OAWfS8ei7dyeUmHgaGEY3Q87H6jpZPv63l1wvg5QNvawX0e8z5Yy1SL8gTrj+mi1tMcbj+gGghvbBehFhRPVIvih3Jmx/yBSjGbxbXo9hVZjCzXgwvM79Ugl9yfj0r0eJuT8WREvxSSX6nKG96BJbSS/MU5o1FwNJ6GXRZvZz7lvKsLMZv5EKXwy+hV9Ar6pWofaQ566L1ykhp3vFSi3axFJkiRGJ4SpMtqVfRn2slkXtaWWJVeXsM76/Ge8vx/mJY1XlvXjCvXoPfiiJajkh1vaZei9+qiK6k13Z/qTbyjl96ydenil6Ht5bljbFIXbAe73UwVq9PZV2iMayqDdbGbsAvOb9YDesV37jyvLWW3pC3N0LX0d/yXXvHF6oxv9BYb8JTl3VNkHdaU+pq6c30pi7WYkUTvTn5FnpLfqsFEqu3QjsYS7w5ui6/U05vrbfhNxuwmxp6W/0z377yxMrht+NtzfT2YDvqm+gdwA56R6Sx3omnsf5G60xXdYg0cb1PWid+o5XeBeyid9W78est9O7YHZFWrO+CdNR78HutwdZ6T70Xv9QWbKv35tfL001P4tXB6kT78DuftL56P36jj94Xry9WJ97ZgVh3t5vvfJE782td8Pvze131AUh33tSA3xiIOL/SWx+k/+V73UYf7PpD9KH6T20I8l3rw2981frx7j76MFb2Qw/XR+hfteFYfbD68c7u5P7yvf6sjeTdPfSR7tsH8rbBPL3c97chOkofrf/WxugefSyPh9/x8AUfiv7F34mvWhzv/sHfAMf6qo2m+iveON40Xh/HekcP5I0TkEHgIH2iPol3jyTuRH/zV2IyOJlfWoDtWP+0KUg8fSo4VZ/CM5W/IFOQMVjxXJ2APpy/Kh6+/H+1Sfo0fm28Pp03TgQn6jP4lZHEphGdAE4g6nzvvaCXXCCxmXx/nYpkaMebps/SZ1M3A5zBl9uibhw4jvwsstPB6eRMYqn49ifV5yCBrEyKzCEyh295MioD+arb2HOIz3L1LP4WzOadqVibmkgQ3/wAN+r8ZhBfn4L6XL4x8/T5+gLQ+d4sJLaQaEFii7Ai0Qv1QvpiKiKpmMeXLT/fskL4hfUl+lKmfSmeg8vQhcDF+nJ9hb6SupJ8iZaQK6OvQsrqq/U1+n/Ian2tvg69Xt+gbySywY2uw1/B12AluAK7JvYKsIK+iVgFpKK+mTdt4SnLV2AVuIUZb6hvZV5rsqIRso1nvb6dZ62+g7euxVqP3s4bKlG5U9+l7wZ3s3YnUg+sx3w31ffwpkas3gvuZXK3sWYfuA9vH/YOcIe+n5k8wJqWSH39IG/bCe4kdkg/rB/h2UfNEeSQfpSVR9zVR/RjvHEvX4JmWO35raasOM7KA7ypG3N3Aqs/4tjdmMKTrDkMHtZP8Z5j7tpj+mnWtnPxtH5GPwseYxK/a+f0c2Bn/Tyru4Jd9Qu8sT/WWOZmCJ4z1RfRA3iG6ZeYmst6HJN5Rb+qX0NfZari9Os8cWSu4F0Hr+s3yA3HGkFVP1b2Qw9DboI3ec8t/bZ+B7yr3wPvox/oD/VH4CP9MfhEf6o/05/rL8AX+kv9FdrBl/prrDdkXoHP9LdYb/R3yCvs23jv0G+Q93jv9A/od8hbfu2j/gn8xO/dIfcefE/ss/6F2Ges9+AnN/Kedbew7yNfwAf09JWevurfwAeu/qp/Rx6DT/B+gD/o+SfyA/zl2r/Rf5Df4F/X/oeOZ7zW4xvxjFfsJZ6RAP2O7hMYfsYH5/90D3ynew2f4c/zBcvP+Ew/ftifQS9aMYQhEdXQQM3QQd0wiJmG5WYc28CzjYRGIuMbXQaAAUZiMLHxQ09I5rueBD/ASII49nfdNpIayYglo8LBn+wlmfGbnSQzAtHJjCB0oPGHHQWjHe8fuwo2krvx5HjBRgp0SiOVkRpMbYSAIUYaMI2R1khnpCeWDkllhOKn4QkxMoAZjIxE0xuZwExGZqKpXcxMJp0RRiaUqizorOSzYGcEMxrZjOxGOFYo4uhsRg5qwqjKiZfDiDByGbmpyYKfHclDLq+bzWfkB3OgC3Ab8cH4RqRR0ChkFDaKGEWpCwPzGsWoyk82AVXFsYuRjTJKgCXIFyNXEl3CKAWWor40tpMvg+cx3nGzZY1yRnniFYhWZEUlnmKsqoREE6tArR+1lamMMaoYVY1qLlbBK21UJ1+DdZXAStx5BSI1wZqsUolEg9GwwGvUgjV+vKUWWMv1axOpxdtqI3XAqkYsuipSzahr1DPqGw2QhkYj+FLdUIzGRhOwCQxSiDTiF1XsGkgT8hJ2VUdqGk2NZkZzsLnRwmiJdrCF0cpojW4DtjHa8rQx2lHX3ugAdqC2DdlWYCviHeFlJyrbGp2RdkYXGJmIaBK0gx2NrmBS2NiNuu5GD6MnVg/EsbsbvYzeRh+jr9HP6I923jGAXxpoDAIH8WsDiHQBuxiDeU9X3jSENwxl7VB0ZzLDeAaQTQqPkxEZZgxn/QhjJDiSdwwjN8oYbQSTH443hmcYkRHGWPKjjTiYPhoJJjvGGMczxhiPjAJHGBOomkhsEjLemIw/xZgKTiXuxCaDk41pxnRjhjGTyknGLGO2McfFWcZccK4xD2sSNbOQ+axfwOq5ePPB+WQXGouoW4g49jxjMTVLqFqCtxhcjJ3SWGosA5cxcSmZuOXgcmLp8JcxNcuJhRor0OmMlTA+O3Y4kXD0KmO1scb4DylkrGWOIsiuI56dKVoH/8NYsYr8etCpW4UVid6A/s/YiP6PlRuZqY3ogsYm9GZjC28qzhtyGluZqkgwkvoNaAc3GtuM7chGcCMrNhs7WFHE2MlMbWUGCxi7wK3GbrSD25itDeBuJsxZuQFrq7GHNTuMvcY+Yz8TFMXqisYBfrUiUoyVHt6x2ziItZv1B3nKMW1lEWdSy/Gmvaw8BPMPs6YieIC58lBf2TjiTtRRag/i7QKPEjuIVAar4B0zjjNdpY0TTEsNZuokeJJ31KKmGs8RahpQUZ8Jq06VYpyiSsE7DZ7Gq8G8NTbOMDdNwabMzRnkrHEOdjdjas7idWVGziPdXOyE7mZcwO4Gvy8YF5mM3kgf8ByMbg9eQreG6ZdZewXeXwW7gl1ZdRW5AF5g9VXkGvNyDX2d9Teou8kUXEGSGrewr4BXqLuFOJW3wVvIHaw76LusuccUDOQ3OzMf91kzmtUPyD40HlHrVD4EH5G5Re1j44nx1HhmPMd+YbwEXxIbbrxy175m2m4io6l/jfWIlW+Mt9iPwEfY75D3vP89+gFyx/jAXD3nDeN4xwjjI7P3ifq34FvjMxjnel+w31L/hTd8dfEL3hSqPzKVc4xv4DfeMBEZx6rPxnfjB1PrzOws8rOZwTnM2xLjJ6t+ufgT7zfTtRRcymT9YbaWGX+xVmCvxPtnxDPjmwlMP/MfUxXfjGdGEFlreMwVTNZaWJ/LSGB6zX3gP8NrFieThylYCZM95jqmZ5/hM/15wz7D39yLvQ/O7zAUU1B7wBDmAfgmyRyHydL0maq5h2xp1jv/kc1h+CjN4zDVME2zLrouRmlyJwzdPAn3DKINeCzTMBsYtmmZjWBqQjCheRo2JjKbgWeNAPMcjExktsZy+JnITIx9Ge8izEli9oOJScGkZjIqE5uX4MZ12BFoBplPsZKYvWHIfVbcgwF34UCQ+cwINkfAnGDzIzeX3LzP2T82UphPuNPncCSlmcJ8zC3MxE+JlcpMaaYyU5tTuLNfRoj5ihsLMb9xL6nNNGZasqnNdOZ0VqQF0xJLb87h3hYaoaaDP9G/uZ0M5l9kuZGRm4iHvcLIZP4xMpsrOfNM3Ew87sLPDDM3c0NZuLsEZlZymcGd3MxmI5u5g/vyN7NzB+Gmh7sIx1KIZjNzEPdRmZNawflHcCOKmYu4z5RmblMjnhvJaeYhk9fMZx7jRiSYz0zIreSnJj86N6JxJwW4N9uM5F7ygLZZkJhlFjIb8/UoZJ7iK1LYTGSeAc9wF0W4lURmUTPAvGwUM4ubgdxOEjOKO0lqljCLoUuYJbEvGkWpKEV9aW6qCJKY2jLcVVkziXmd+ykLljNLUVUOuW+UN+9yb8FUljbLcVMVzORmBXSQWZF7LM+dpTA/cGcVuYVK3FuIGc39JEeizcrmL24sLXeT2owxf3CbVahKZ1blzn4Y6c1q3FIIUo37WmRUN0PN6ujK5k9u+bdRw3RmqqaZgbvLYNbkppYRq2VmZJpqIX5mFrQffhj3GWbW5t5qm9nABNxQFrOOGcsd5cD256bqcFd18MO5lWxmXW6qHnelYOXiFvJRlxu/HrMTwe2pRPNyL/nN+px5A049N1Z+so2NBmZDbiKSG8rHHUVyP3m5nQLcT0HiDVnViAkqhDQyC3MjjbmXJmBhTt25o8bEmnIfSbmRpmAUJ18Wvzj3VJIbiqKmlNmMeynOzZTDKsX9lOG873LeZYlUMJtzC83R5TnxStgt8FpyDxWxo/GCzVbMVgyRlpx4FWoq47fidlqTDUGizTbcRFpy6bCqch8xxKuZbcG2VLUhV5V7aWs6t1PdbMft/DTa8572pjNP7Yj95nY6gB3MGkxTR+7oLxPVkZvqZGbmbrKYnTnnzGYnzj2WCetMJDuRTmYXzrsrdm3OPxuRLpy84OTrmN3I5OOcG5jdwe7EcpPrAfbgBgqYPckWNHthJcTvDfbmvAshDcw+nH4k59yY8y5s9uW8+2EVNftzuk3NAUhJIkU50SjOcSBelDmIqsFMQzAymLNtTnYI0twcSk15nkrmMHM4fgtzBHYVTqCVOdIche+c0gg3MpJTGYXflrNqB4aao90Ta48ewxk57K1hjjXjsJzzGcsZxGFlgr21zHHgOHM8Vmd0GN54cLw5AZxgTjQnUReLPZHz6sypdUVPNCebU8jEYk/mFKdySl2IxHKG0/Anc47dqJzCCU4H66Cnweq65gxwmjmTaAQYwRnPgsEzePKS6cb5zubJx0nPJNeAk+6FnZeqOeAcTngup90b7M0NzKOiEScfSaYXN9MQbIg/n5NfAPblJuYjTTj5BWBJTnwAN7KQO3F0U86/r7kIXMT5LzaXwPoo7mYQugRVxREnWgZrqLmUO1lKtix31JxbWcZUlDGXc3uDsVfglee2hhJpRawl/gqqWnA3MXgrua1h3GEM1ipwlbnaXMMdObfZ1vwPvq8214Jrudc24AhqVuOvI9cWbMudrudG24Pt3Jutwd3GoWuCmcwN3McG9FRuopO5EW8K9iZuZgqnvRkG18ObiTUdewunN5PT28pJbuMM5+Jv4Twb4c0j2oBzW2BuB3dwQv2wFnBGffEWmTvZbz9Yuotz2IVewu6dcxhMZgg73o3scXEUuiWnsJLsXk5llLmPyBqsveBI9DpzP/sbhexnX+3NA+A69rcGqz17O2g6zK2BjjMP4Y81D7O7qchh8Ag7msKONrKjTXg9kKPgUfYy0zxGZq55nB3NxT8KHsWbh7+V7Fby89nXCfCEeZIdnXL3e5I99mNfp9jpDrxFyGnwtHkGPMMelyNn2OluqkbR9z56PkvXY+jQ6fMcOo67OMcdnEdvNC9gTaXji+gLxKZiHTEvkdkMbjYvm1eQzeBmurpKl0exj9HjVbo9bl7D2kZHu8zr5g1kF7iL319OHzexd5u3eHZztsvx92LvMW/z7KG328h+8w4n6pz5Xc71Hv46cB1dr8e/C97Fvk/3hzjhg+YD8yHWOfAc/T9EHhF/wA7OY20wH9P/Ybq/xG4es5OL5hM6PgI+dTvfaj6j8+f0fBX/Kf1vw7tGdCtn/YITPcFZv2RHL9Gn2NEr8zUnfBI8g76B7+z0lvkGuW2+Rfab7+j5nbuXu+zkPR3fpecPbr8H0Q/Nj3T9wPxEb4+RT3R7wfxsfgEvEfnqnvll8xv4zfxOt0eIXcF2zv+Z+YPIT7o9QVe/6OqV+Rv8jfeazl6Af9zzPoO+Yf4lf4P+/tLhP7fPt+ibZjxrLx3uRd+m2/jWPcTp/Cwd36e/j/SZwHLwEfq86Wc9os/P6Md07LG+YDv9fqfvx/hOhz/o8Qm9/jS91nPO1GtdpU+f9Ywz9VnXONsTdOx0+ML0t14jf0zFekVvivWX3hTrjSmsf8gbTlJaznnGtyS9qZYGapbT53u8O6Zu3cUyLNV6z/nq1n06NkHT+sDZfjAt6wHyybTpzGN9p7OE1g/kG10+MxNZP+kzwPJaT83Els9KRI8+ek5CPDExr5UE7xdnmtT6jbykt2SWc9KvzGTWTU42EAy04llB9PuWXoMsB+NbwXQajL7DySYHk1s6HeqWYaWgV/5VwkpJhyYnm8qysFJaCaxUeH5Wass56UdmasvP+myGWGmsELRtedhFGsvhx3f0FyIB7MlHh2npPK3l7CWdldj6RZ/pwfRWKBhqOWf8Au1vZXDPOSM7UCyBDsTPQN+ZsP+ZGYkFWZmwpJXZCuO8w/Alu8jMXjK7O1KtLPSfBZ2CPeh0npWu/OgwtWVjZeWEs9Hxd044G+ec3XJOO5GVnd4CrHRWON16QS99/jZzWM6pJrNy0FuolRPMSY8R9Of0lotTzU0HYWAYv58cP5eVx+0mD+J0olt5iedF5+NEU4Ep0RaYH8xPdwWIJgAT0GEkEgKGWAXpsSDapqIQWIizzE7HCcFEVmE6DbCKcKaF8dJZRek23CrmnnQSdHG6TQ+mp/+c2FHsIJlVgs5LoCPoviT9Z7BKcZol8TKxi9JEStF/bqwgMLNVhl2UcfeVyyoLlmUf5dxd5af/8uylvLuPCvQYaVWk9wJIRbf3SvRaCV2ILp3Oo/Gz0200HVZ2+y9ixdBzYnpPS8eV6TaKTovTcRW6rYKuSu9RVjW8EljV6bcGHWawatJzJuxceDWxStNtTRfLWLXouZbbeRarNt3WRpe16ridpwDz03Msnaey6tJtXXQ9dEWrPhJJt1nZTX2sgvQbzQ4a0GchqyG203MM3Tai23AwHLsq/TW2miBRYBTdN0Gq0LOzh6r0nNNq6p57U6QkPWcg1gyrptUcyU2kBftojlXLaul2Xxa/BXYeei9rtaL3cvRdh57rWq3B1uwgP3uoQOfOHurReRt6buPuoqDVlp4LkW2AtGMHbYm1R0ezi/ZgA6sDe2rIfjqynyJ4MVYnqzM30IVIZaQwkc7uTruy10ZYTrYYXmWkC3usYnWzuqO7sdNueN3dU6gK9iBSwurJfnuiq+JXt3ohPYiUtHpj13BPoDdeL/ZZA+yDbk7MOZNaVl/23IJYS6xanEAL/HJWP/c261j92Xl5awCnMABdj10PJNLOvbWBeIPYXztrMLuuxG4Hg4PYYQN21IFdDqH/RmAjdjSUnXYBuxDrbg2j9+HIMGuEu6sRSE8iPYg1pduR1ihrNF4vZDQ4mg7HEG9Gz2OxmiOO3deKA+OItaJiHLuII9aS/uPA2uhWRPuD/dnNePZRF3T2M4F9DGBHA62J4ETiE9hJLDgJXd+aTKY++5rMjtoRG2RNcffUAT2V++zIvqaxlyHsbTrx6e4euxLrbs1gX93Z10z2NRM9HH8Gdk9rFvZs93Zm4Y3Cmo090ppjzQV7g73Z2Sj2MtqahzUWHMte5rOLPtYCrH7WQqQcWI49zUfG0f0it//Fbp+T0IOtJfTeHhxMZCk9t6fnZXS+DD2V7pfT8xRrBT0vx1uJnsZeVrn9z7RWg6vdntfgDcf6D3sW3nAsp+e1eE3pey3dzrbW0fkcdjCXntcTWWdtADfQ8zz8MfTZB28e/S+g8/7WRiIb0eOtTdzCBGQTdl32MQFrM7iZXUy2trj3MxA9mf1sZT9b0YPILbW24bW3trOLpexlBTewkr0MZQ873L1Mx1qJtcPaSf+72M8u9E66/Q/8z7V34+2h29l0vp4d7KHLdfS5F28eve4D9+HNJ74f3E/XCzj/A+ziAPqg2/chut1En4fpfyK9HiaymNgh64i7i6Nu/1vR2+l1MbiYzDa6X4Z9jB0cd+9mBdYx7KnsY4V1wt3BSfpfhXWC/mdap7iBU+id7OU0kdPoNdzEGSJn2c0edrKbO5ljneOZwy7OI3utC3S+gc4PsJsL7GG/dZEdbASdnRxkD4s4zW30uJ3OLoGX6WQFchm8bF2hq+XWVewrdLISazm4g+5WItes6243O8Eb4A16WUtPs+hnN/Ye5Cb9rLduYd+mk/NY6+lkA955+nO6ukM/++jnLl1txDto3eNUDyH3ONH7dHgQuU/kAR0e5kwfcqIP0Yfwj2BvtR5Zj8Ft9H/JegI+ofdtnO1T+n+Kfkb/l8ET6JX0fZWzfc4OVhF5zi5Wuyf8wsUz6Jd0fgO8wc7WWq+IrbVeo9eym9fs5Sb9n2Mvb9jFG/QF/LfY+6x32G/ZxUX2c4DO37OLQ8gD+nxE14/BrdYHOrwEXkZ/sD66vV1Gf6Kza+A1evuEfCb+xe3xM95zrC90+5WuXiJfwW90+h35Bt5En6Of19i38c5bP9wO36F/0tVt+vuF95P+3tLhb/fM76D/0N89ur1Pv4fp8i/4F+8PXT6gw0vWP84znv0YfIqObzsn+4yOE2Afp+tnlp/9hQ499mfwC94Ly2ufottT6OuWz/7KuZ6x/O2X9O0DFfubJewznOp3uldsYb+ic2m/pufvlmrftjT7DZ1r9g+359vE9tHxL/q9Y+n2Hzo27PfIPbq+b5lE/tGpZT/kjC37kWXTr43+QDyh/QFJACawnXNOZDs9J7AD7GdWgO1nf+KEPfSc2PbSiT99faenJNhOT9+tJLZqS/rRbM1+ZyW1f9JNMvu3FWjfpTfdvkMPph1EP0G2Yf/Fdk7PsIOxH1rJ6S3Y/kdXyekuhe10Fs9O4eJTKyVnmBIdn54S0Ukq20GPncp+zjmmtkNsHycYgniJpLadPv3txHYaTtEHKmhBd2mRdGB6ek2CreFpdlI71P5Fx++sDHSsYt+l659WMlun/4x2IKjbGenUsDPZmW2TjoPtMLfbLPTLEdpZ7Wx2QiLx6DMFdgK87JxdAtAPHc6pJbZz0LEHOzHnl8bOSV8RWIJ+FLwILKe3JHjp7Vx0otFZOjsDVi47N33+snIjgUR0Og2iGwM07Tx0lQedmc6S01Nmt6usWNnoKYyOstJjXnRKIvnoKr/tnGl2rHzY8TnP7HYBOs2BlYrzjOREQ+i5IN0WRKcmVwAsRP85kEL076OqMB2no9sidFgUKxQMpdMM+EWwk9rF6LwYOqNd3HY6j7Kds9TRQXYJdlCSc82EnccuBZYilhnMQzyMTDZwuScFvTsnXNrtNpFdhm7z2WXpsKD93C/ELkcn4VgF6a0M+TT45em2gF2BygrocM65IpETnkL2K7+cVETg+9N5TvuSJ4JdFMa+5KmETmdHY1dy+4/Gy21XZgcx9F4EO5B9xNB9BnZRBTsjdhV6rkrXWexq6CxIZrs6fYdhZ7Vr2DXBvPS/3FPafuJXGp2X86/FXmqhn/jls534Y7+yYFl2lp29PWZfz/3K0fkLv+d+tdlROeKP/eqwx92eMuwv0t7oCbcPel74xbLHOmTroHOwxz2eNORf+4Wzx4Oe1ETrsve6ZHJwcyfY70FPRc4hDTWv/C55HO4VtuvZ9dn1JU999lmJvRdj37ntBi4WR8fYDdlrI+wqYBXXjiJWwm7s3mMmdAlOoYndFKxKJIs3jHPgFLxZOIVqnEMNTuKJ33LPSk6glt2ME2junsNuT3M7lt099cvPDe721Ga3zq6f+23CXufZCG70RFJTh6pY+6nfDvayx7PbU574Pk+svcNzFDzqqWC3YL9Hie/znAHPeF76tbBPek54WrDzumTrki9vv/R77RfBng96WoKFOY3znkuewtx4K7s1WJTTiPYWwS7KCcRwJtHeGLsN+22EtGGnbdlvO7u93QG7CV5TsBS7bMreqzt791Zz797Zd0ci4d4Vnur2Co9z+82IdQJrcRorPas8nbCaE2nu7n2TZx3dHvUcAY94DoOHPSfps4jX6fagpx7dvqHflvTdij4veS56WtFzZ+zK3mhva6xobqwLnbdGuthNfDH0X8Xb1a7mrQZ2I1vc7m5X9fawu7Kj7ng97V52D6S33cfuy6762f3RDvazB9i5fO3ZbV+kA3t+7x1oD+KGG2MNtgfaQ6gYCg61hxHP4i1pv/NmJPPOG4ou6Btuj7AL+obZwzmNkZwQrPCGcz4d8ZrZUb6a9nzvHO8oTmA0/nysMdi7Pbm9nezc3kXelnZpbxGv7dvrHWu3ZM9xdoBvrD0OqzN2ffuip7I3wDfOHm8H+sbbE9jdRHY9Cc+xu+NV8VZl3018bbjLRvZkd+8pfT3Bnux6CrVTibchMw1vKqcxnbOYgdcb7I3XG3smMhV0POekZnJW/e08vr6cTwQnlMeXy9cOdE4qwvfe254z6c/ZDOKk+vnaIo1hShN7ILl3nM8srCaczBDObZY7Oe+8UzmzkXhN7SK+gr4R4Ah7tj3DW8Tn4Gx7JtmOnFmUryMsasaJRflG24u8CzmrRd7RnN4P71zvfO8YezW4Cm++dzXa9u3x7vXOsfd7S3Oec2wH49ABPpuzjOMk5/J0hjGBvgBOcS5WF7CLXcc3EXFYFO1N6gvyBfomYc/jtKbYQdgpfVW9h72T8efZzXzTOK/5yHRwOrlGvimcWgufE03pm87J9vbl8fXnHAb4+nFqb73vvfl8vYnkQ4ZwVh+9WeBMfk4lvy8fONIe4ZsFjvKN8BXxRXIqI9lzcbC4b5TP2X0xpLTPwYXe0r45tu7bz06r+3RfHDiH3dXwVffV9SViZ3HsqQZ7qIs9l33VYHfd7W++yUh3uwH7mwJOsRv5mtFzC5/TdQp2MY29OV4rXyswBR3nZh+DuNO+3OxA3wDsvr6P3ln2IN9A+h3hG8RvBPqS8f6VPucMv/lW+pr4VnNy/1d3VlFWHUG/xwY/e9jdu/vgg7u7Dk4IGggQ3EMCBHdLSCAQPLgFCe7uMHNwd9fgMDO4ywDz/bqTt7vuwx0evnWpVf+qLuvuvXfVSbJWFpPc6IRmxznuCtD8Hczz3L/d+e48eIG70F3EaiE8D1zsLgGXYFvqLnOXgyvcle4qtGXuarxrwDWsVxOzGFrrrnPXkzEPXMt6PbyQquuxbCBqFbgEuRFtGdVWupvATW6kbzNR893N8BYsW/EucLeRt8DdjtyBto3cVWTuJCoM3gIucMPxL2AV7gaI2I7cTMRSKm5Fhrm73N3IXe4ebrSIChvdvfAy94ZvESfZh2Ufcj95O9k10hfh2030AeLnk7EFPIj9hm8ZMbvdQ+BOZBgRu9zDaAeIOcLaVL3hO4TlMPERvmu+MPco3sPwUXbe5x7DftV3w7eB2H3o13xXiTmOdw97zHdPEGsij7E+iX7CPUXcP74TWI+zy0H3NHia3U65Z9yz4DnkXiL2gTd8/1DtCJEnyTyP/xjZp5D73AtYjhN70b2E5wTry+hnoEv4z4Jmz0vssAftknvFvepeI+q4xWusLhF/3f0HvgFeQp7Hc5XVTYtXybmFvE7cLeu9iucIucc58T9op6l+CbzE6gr2I+AR9BvIf9zb7h33rnsPvgPedx+AD1hFuJH4IuAoOBLvA7wPwYfuI/cx/BD7E/cp9Mx9TsYLVi/wPwIfuS/dV8iX+Iz1LvYXxN+1GU+wmqpPqfiaOm/cO74IMALrG/eu747vMdbX7PLafcvOke47PE/d9+4HKj4CzQk+wG+Jj8L+Bo52P4JP3U/UueP7BN/2fSbitRtDhQg3jrhHrTjiPjeMK277bvniiQ/4PxMRX8SwR6QbT5h1XHHLd9+XQLzmfEHiM953bkJxx00kIqj+yb3tSyziivu+aGLiExUEJqFCBBFxRAJ2iCsSs0NScoOIjPZ99iUTQcQkg5MT6aNiHComFJ/cxMIRwXiTkZmESsmISCES4TH2ZOjBsEudzz5BTHKiUoAJwARCQgnYNSEVfVROJHxECvb3hCLLg6XQ6H60FOgpkYqIz75UZKUmQtp8CXsiDZlCpBXpkGk5RTooESf0RHoqpBchIgO6nwohIiN6JmwZRGbr86iWntjE5CTkHKlFFtgH+qiRBQ6hZggyvfWlh0PEUmbaCubLGmRWsYnJlFWsxJJNZBUGV7jZRQ6RU6xjoq0jKqdYDq5lLuUSa90c2NeimYg1+JcTvQLMKbKLHdjXu7lFLrTcIo/IK/Kh5wZzo+cHd7j54QCYh1VWEenbxO5RvkhfNvHIFwVG+bKKAFNwm1uAjAAYcAuKAsTnFwXRt2MpKAphKYytCLIQWFgYa7hbCDSTsSi2YnBxUQIshCwu9jPTiqOHg+FMtyL4imE/5BpZQpQES4pSYClRmvUh5ksJcdItiXYYvQz2kqIMvlKirLjpe+0rK177Ejmh4jLz6RTT6aavDBHl4JPMhZLivFtOnGMCncF7k+hTblnW58BQUV5UIK+8qIisAFYSlUUVURUqQ4Wq8FdgFVaX3QriovsVlvPgeaZNNWIrQbfwVBJfIyuDpkJVUR2szqoq+dXJq4D3K3HTNbbqyK/hG0yur8UNt4Z47tYUNcFnyFqitqgDfgPXFM/cWvAr16wMvnLr4qkr6omP9PxzPC+xPGPKvHLrkFlL1BDf4qsBPwdr2mrfiPrQN6IBXA9sKL7DX486jVg3Eo3BJtgbMRkag3XFS7cR/MH9TkQzXb4T75kyTcU78/95MHHu+r6jRjQVGotm5DYjuzn6B2Lu+qLBaLehaCqE887XDHtzIlrYmA/MmpasmoMtkK3Q4omk8Ge3NZaWUHOsbZCtIONrjd4GaiXaQq2wtIWDoaTMj9ainfhetBc/0OGtiWoHt2XVBm4PtsfSllgXdG3UD8j2SA1q8SP4o63wPZEdmAKpwFTMiQ5wDJjW6Ui0IrYTHf8T+JPoDHYm40esmcHMrH+Ev2eSCNFFdCUmE12fRnQDEyM7YBXEpbeen5AdREds3ZknPZgH3azsRmQGtO5gd+J6oBtbF2LTwD3Yz0+VtFhDRE/RS/QWfURf0Q/ORYf3ZSLkAvNh6YXel5jszIiecC+wvzBTpRerAcyCPGIgcXnBvGIQ2IdVPvR+YrDIRuRguD8Y13nkG8xkyCZ+Fr+Ios4QZFHnF/Gr+I06g8gYIIYiB1BxmCji/C6GiN/FcPA3YkaAI8QfePIwIQYgh4qRRBscKkZBQ7GNJv53okaIMawKi6JQYabGWKJMTFExDhxm5Vi00WI8GX8SPYFZMNHGF0Mrij5OTCJmnJgsphA1GR4tpmIvLaZhnwSNYzVdzMA/HZ4sZopZrGbC00VCp6xI5Ewluoz4S8wm5y8xB/kX2lzy5pE/kXrzWE1Db+X8TXYrZxb588UCsRBcKBZBC8Xf4N/4FosleJZSpyK4DFkNzeAc6pZnuiwHl2IrL5Yjq2FdwUlChZlSy/GHipXIKuxbBpyHnEvEX+A85FzOMY+sSlSoxroyXMXiPOQqsZqpsIpZsIZpsMbOhLXIGmirwFV46zAh1sINxDohHeE0BZvS5Q2ZFN+C34r1xK0RG4hoIjaCG4lcKzZhWys2iy141rDabKtshteB68RW8bOzTWwHt4sdYqcIE+FguAiIbWKX2A3uxhuGfwe4A88e/AEwIPayUwv2WSv2UXkte+yj3josm5FbyN8vDoAHqLFfHETuIecQOYeJOSyOEHUY3oi2BbkPPAIeEUeJP0bGcaJPMDcOk3MU+0lxCjyM7zTe1qwOYzsizoBnxFliTopzaKfQz2A/ReR5Yi+Ii+ISfAK8LK7gvQyfAk9R5ST6FfAKuVeZJ+mcGc418s6La+ReJ/sf+BJ4mQnSGexM7A1x0+IVa2mNp4OI8aV1ropbTIKrcFrntpju3KHKdLQ7VLoL/wPeIOceeE/cZ9bcY/VARIhIVveYTV2ZLN3Be/gikd3xRjJbHsAdwY7s0B09komxwukPRiF7MmuimBEPmSq9xCNWvdAeYXssnoC9kY/g3mBfop4iDT7D9tT6noDPxHNWL8BnyIHiJRUHMg2MfEV8H7RXzJzlTmlnMLsuB/sjX4s3ZL2lxjPwmXgHhjplnbeirPOEai/wP8f6jGljZtMQsAi5pZ24znsqvhTv4UHiA/4/mCnR6O/haPERGY3tT7HL+QP+wATbxAwbzTzahGUMnrFEjAQ/2fho5Gd8Yc5eZ5cTQ86fIob4Tc5nYiegTyNirIgjPyInExvmTMb/Gc8EEVfGwHudacyUT8R8QsaRs0U8bIvFIae5cwg5k0kUX04nOz72uHKJ2OssEYuZHbOZGcuIni0SyGUiSCaQ8ZAJZWOniZNIJpZJZFKZUDZxksJNwSTYksIJZStnpnCDFzOfzP/Z1tyZL1rAi5hPLZxF1F6AZylTJkguhZehJZNBcjmTJ5lM6KxkEjUGEzqNnWQSKZOx57fMluTyW3g9E6MhU6K7Ix2D67H5ZB+nu+OT3Z3kchUTYrVwZHJpcDUrR24QwTKFdPnHeSn7O30cSbwP3WctAs/PTsrgbfT1IGenGOiECYM7Wf2MPpDJ4slddLSSm4SWweAGJoWp6ZcpZaRz2TGZe8RlZxeR+4k8SqwmTrG676QiZg9TYL9IJY8h9zAPjtKlSqYmyqCS50Skc1xEOceIiQAjnPN0+nF6PTW+NDIK70X6N8q5KGbgi6BDxzovwXTOWCetTENUWviKSIeeVqaXITKDzChfO2+c6yIkOJO8IDJR5RrZ0x2zuk7n3qf7H9CH75wHcGZ5Vbx03lHznXOLalfwpqOWwZsii8wss8pscHYwvcwhc1I/F6uMcFaZm3UOMDu268yJ6dTMLCPYoyu59+GbrLNhySMjhcEIkU3mkVlkV/SuzIG86HlkXjgbmI1KuamYF8yL/pS+zQfmky/otPzyIVhA5pdRYqWzwomiZ1fSo2WdlU5+WUAWxJOPmPyyEPH54XxYCrN6LQohX9PLhWRR5zcR4xR1Ypy4wb+JoGCjxw0u7LyiWwvIItR5L4pSq4AsSo6pWdDmFpbFZHG4sNzlBAWbbv9AdhGiPxJvMouTUQIsjNzlBBzj/ShKYikhS8nSsiSr0nAcWYZ1CbCELCsn08PJgkvLOHRbaTgUW2mLobIcWE6Wl4lkBbAMK4PlWe21/39RfLKTBSegl5LRraFkJ5QV0RPSlRVlJWzJwGRWL4e/EpwALM+qEtbEVK5ksTyyleMGt6R7m1E7vnSDZ9JHwbIyPZNcVgGr0DdVweRgcumADt6q8FegwJPCRqSA/fTXYDrMk9tEyuBqxATLr4mrDFaW1UC/zfoKWZ2O8ktPpgreb/ol+L4ziP4a4FQjRxOrZQ3iq4HVifsa/FrWpL9uEFULq5a14NRYa8jaYG28dcAaYE3kN7IusjpcV6aS950IslLTMXWIqIXXREc5IcF3nXSyHvZacD1stSzWk9+C39JZ3yANZqDPouinkODM8p3zih565WSlG145r536RNaT9eF0YDq+7vqyAV90fbK+pYMyoKWHc9BBWelU+jI4Q/B0J0PwdbozQ3AI+jRsecnKQg/kQNZHa8A3VYQvqCjcEGxov52GrMrCpcESrOLLZMHFguPLYsEuT75CcCowZXCF4O9kI9kY/k42kU3hZrI56xZwc2wt0VrBLVm1RmsDt2bVVraT30Nt0NogW8v28gds7Vi3lz/KDqx+sFpH2Un+BHfE1oF1J9lZdpFdoZ/QfkJ2lN1kd9lD9oS7QJ3Resne/9m6yT6yL6t+nLGp7A8P4IwD/pMDoUFog5CDOfPP8hfY3MfcphEn/0UOgc19WqH9Cpv7tEH7DTb3aYs2FDY3GcqZzQ2GymGcdZj83cr2nPp3ORzuxGq4vc8Ie/o/OF9PORLuzHm7ce5RcDfO24tzj4Z7yTFyrBwHjUcbj+wL9UH70557kJyANgE5kRtM/E9OgiajTeHe/eVU+E97+37k/ImcZu85HTbPpR9yhr3nTHvDIaxmyln2hr/+p82Sf0HmnrO501A5x95trr3VT+AIOQ8ezj1G2PuMtHf7g/uMl3/L+fB4Tm3u9Le95Wi5QC6Ui+RieCx+czezWsBqDHKJvdUEuRRtolyGtgw5GVqOthy5Qq6EJ3P6KdzE3HIKOUuQk7n9SutfJVfLNXIttA5tHXK93MDtp9vbT5Mbual5FtOQm7jpDLmZm86UW7jrLLmVu5o7/4Xcxo3NzWcjt3Nvc/859v5z7c3nyR1yJ/cdCRltB3IE9wyT4fAoPH9gDZMBuUvuhvag7UHu5Xnsk/vhv3kmo4neB48mY688QMQB5EHoENoh5GF5BF5IhnmmR1ktkMfgxdBxtOPIMdB8NBN7iNgFyBP2qZ3kqZyCTqOdRp7heZ2V5+AlPOml8jzaeeQJ2DzxZVZbLi8gL/yXfxJ5kczV0CW0S/bJrpOX0S4jr0BX0VZR3+y2Sl6DztjdrvE21hB/hnd1Xf4DT+F9TeUE1+GpnOIq2Td4S1dspfXyJnQDbTrRG+DpZNzAdgu6jTYN60a0W/IOdBdtButNaHfkPd7kJt7ofd6nea+bkQ94q+btbrFvd6t9r9t4oxG8wbnQv1qEjJRR8qF8xDt7LJ/A5o3uwPoY3kHEI/mUiKfIZ7zVJ/I5HEbUM/kC6wvkLiiA9tK+3X3yFdor+3bDiX4Fmy/jNREB6A3aG/tN7JFv0d7ad39AvkN7Z9/9e+QHGQ0fhT6ifUQegz6hHZefkZ+R86H9aIeINBmHePtHiPxgv5SjRJmv5ISM4U3H2Pcax4vrxfPiwwm8kzKudwE238dpGc96Ttv3fZF1kGe+lbMyoRfkJfTMt3JeJkJL5Jlaib0YmYTsJP/JuGTH8cxfeJnAS+ZdlAnsDuaLuSSTWZv5Yi7L5GjJvcu8e5+t63jmywj2zDdxjj2DvRQ2woWFd1WK/yQ/7J6HdgPtqlSe+T7+kY6nPJPt4JOehm/wVdyW2q5u82X4vY18NRvI8Ht3ZUqsKZGpvNTeJr6djfhTe6m8NFjTINN69/AZ/z2Zzkvvbeab2iRTo6X1QohIh0zlZfDuS+NLjwzBkhFO52WCjJbZe2C/wvt8fxmxZYGy4smKzOZtk9m9HF525FboAauceHJ5ueE8UF60bOjGls3LB+VBy+Ft58vNi54fKuAZLZ9XEMqPVsiL4FveLnOgFcBSGCpitYJeUaiwtRX1HvI9F/OKe8W8SL76CFkIrQieKL7uEmgPkYW9kp7pgceyOFpxz/RACc98/U9lKa+E91KW9sp4z2VZL9Qr65lOeCJLopXzynsVoIpoFZGVoMpoVbxS3mu+9/Jo5T3z3b+RFdBKeaZzXuApRb2qtq7pmVcy1CtNbdMzlanxnl74ikpfoUWTabrlraxkdzDd8g5/Ja+aZzrko/wa7WvvI9/9J1kdrbpn+uSzrIpW1ftMr+ynM6t6prfeS9MHcbwa9ptO5NVEq4lMDNVCq4WsDdVBM997Ir7u2taWhKw43jdo3yDjQ3XR6iLN158UmZBaPjJNRD3r+xauj6/+fzIF1ACtAdKFGqI1RH7H158Cv+mAFHzv3yEbeY2p1gSu4TXli3egZmjNkMFQY7TGyCDIh/ad15xazZEtYOGZPy3syvNaQq3QNNLzWtsqbegNBTVFa+G1JbMtshXU0msHm55JabXv6RY/1AatndeeiPbIH2DTP2ms9qPXAW8HeiY1ZLSORHXC1+k/+ROchn4KsVpn+slEd0B2wd8Va9f/ZDc4xOtO93RH9vB60l294Az0WGZW92UGVt283kT3RvYhrpvN605fdbddl9Vqfb1+Xn9vANwTNh2Y3Wo9kQ/kQDIHeYPhn6Ff0HJiMfVy0o+5sRt/bvouL/5Btl9zUrEQlXJQpR85P3tDoF+tlpfuK8DqZ+83eqwQ1A/tVyxDoWFow5C/sy5A3xVBH0KvDfdGwKY/ixE9HP8fNq4IfVeC1VBvpDfKG+2NgcfSI+O88d6f9F5JaATaCNuxE2wHViRyAvm/03dVvIloE20Hlsc7EWsJOrAUlt+9Sd5kOnAKXJp6pW1d09ujqFEZGm33NB34FbuOpsOmIseyMprpt6+9aWjVqTMNNp1WlWqT6clqRE2zfTjddldNbwbaDNtdM+E63iy4nu2SOrZL6tETfyH/sr0x237Z5ttvRP50pMmbYfNmEjsHOQf5rTfX5vzlzUObh/zbmw8voMbfdmW6qyFrYzO9sZDajbxFcBNvMTwdWoK2xJ5vhrcUbSlyJrQMbRlyFrQcbbnddQU811tp91sFz/dW0xdNodZozajfmrM3QprTzbEnmsfua5BrkGuhdWjNkWZluq6Vtx5cb/tqgz3BRmq1hjahbULOhhaimbMvtGdfZPdfSdXNyM22+hb6rg20Gm0dtbdC29C2Ibezw1ZrMzutZ21s6+nSjt4OtPbI9d5Ou18YvNALhxdBAbQAcjG0C22XfV5LOOku9tnt7YG3sOdqcnd7e9ltH7QfbT/yAGfawnTYjm4829ltB1bj2eEdhDvS/12s1gnZ0TvkHabmEVt3t3cU7ShyI7QTzZxupz1dGHGdqfwjkSbjR/bpAHam1jGqH0Meh7t4JyCjdUV28U56p7zTcA9mSi+rnUZ2hg6jnSHyrJ03PZg3nZHHyToHnbWamTi9WZ3wznsXmC99vYtoF5EDoEtol5A9oFNoZvb0Zdr0QJ4l6zJ0Be0K8qp3zbvu/YO1tzcQumz9A5lCg/EZ/2CmSh8sve2UGujd8G6y52/wv7If1BftFlVuQ3fQfqHmVfgXps2v2M0OZu7c9e55970HcIQXCUd5D71H3mPoCdpIvE+YMPeRT/FFMIdues/g4exzh9rPoRdoL5AvoUdow7CbnYcxZ/7Afpsaj22tkbbWGO8VFGH3fGXrPvVee2+YOuOht2jjvHfId8g/ofdo7+1EG8He72EzGR+x2wToMdooKj9mJzPXPjDDppA9nuzH+P+dkSOZUa/szmOZTlPZ8ZWdc5PsnJvChPuT+InUNPeYyFwsR+5L4qYys6ZxPnNGM9Emk/PadvxyL9rOgo92CnyCV9gZsIKe+0zvfUau82Jspy0ldoONjbaxH4mKoz7BK8hY6cVVcVRctZKeXeXFQ4unTPdu9uKjxVemVgL12daKQd9GF8V4Qcp0YJAyvRekdlE/SG2gfpCKpn6Q+sg+QXaPIFs9yNYNshWDYFMxATLGS4ieELkXSoSWSJku3e8lRkus9ntJ1AH4X3kMSqqSqKTqmO2KM6yD1CH6MUiZngxSR+nEILWTTgxSYXRkkK0eZOsG2YpBcDIwmUoOJlc+0Kcc0FHB4EkvBZiCqqbjD7FvMpthdk1KvMlLqlzIZ7NdJSDH1hBKqtPkmxqn6d3D5KdQZzzXZpzxzD/cCJvhKfNHop3FajymA69g9tg9WGlQKz/oVynBlCoVmEqlBlOrNGAalRZMq9KB6VR6ML0KAUNUBjCDyghmVJnATCozmFllAbOorGBWlQ3MprKD2VUOMIfKCeZUucBcKjeYm1tITmKeilR5IG3PlUflhfz2dHlVPiilPWM+lR9KZU+aXxWAUtvzFlAFoTT21AVVISgt2l0vHfKBl56zR3ohnL0wZw5RRThzBlWUM2dUxThzJlWc02ZRJThtVlWS02ZTN7wc9tQ3mHLnvZz27GbeXfRy2RuYeXfJy23vcYmZd4r5mps7KFUKymNvU0qVhvLa25RWZaB89jZlVFn10CvIqZW64oWqUCJNXqi6xmwsbfOuMdNueWXQrhJhosx0u44/VP2D55qXlluaG971zA0feOaGkZ65YWF7wyL2hkXtDYupclAW+37K2dsWt7ctYW9bkluW5Xmap1tWlYcK2Kdb3p7yIdPtiVfIPtcnzLh7zNRCyszUu3amPmC+FWbnCuxYWL33SlD7mVeS2jeZ3CXVBZ7fDW5yiyl6h33M7c08feGVt7u9YL49YhaXJzvKVqmgPjDlitobfGBavvGK2Xu8Yeq99crZ25jp+c4rbm9jpmcJZeZmSWVm92uqRDHFPiCnkG3ka9YVVSVVWVVRVa2spL5S1dTXrKqC1eEaqiZUQ9Wyq5pgTVUbqqnqwLXAOuBX2GuTU5sKplJtLLXxfKW+UXVVPfWtqo9sAH4L1cXaEPmN+g5sCDZANgK/I7Yh9kZoDdHrqsZgE/RGcBOwiWoKNVHN4HqquWqhWqpWUEvVWrVhZfTWqq1qp75X7VVF+Af1o+qgOqpO6ifu2U51xtNKdSG6reqK1ga9G1p31QPuirUTcT+onkS2g0yViqyrENWL6N7U6wP9SM2OVO6r+hHbXw1AGhyoBrHTALAKspoazFPoyT5d2aer+hn8hUpd1BDwF/BX5G9qKFpPdhsMtbM7VkarwrOsyLmGEfEbOFT9roZzgp+oXg0apEZAA9l3EDiCXfsja4E9wZ7s/Ac7dgV7qJFqFPof0L/aL5xhFPgzOAQ5EhwF/obsAY4krwfRfdVoe9PR9tZj2L0ydQeze1XO11uN5Uzj1HhwLPJ3vpIRfC9f4zdyhPoT7g/WgGvB/cEJxE+ExpMxidVEcDJyCjhJTWXPKfBki1PZuTf7jkWO4QTTiB6npiMNjlMzwJmsRoPTWY0jcgaR06ExWEdTYSY8BZxJ9WnQJGrMxDKJ2DFEz1J/qdlqDnI22lxwHvoc9beaj/wbnse3u4DvcQFfZF21EFmf73UhOIuYReAiW2OuWgwuIXcxaNZL0eaqZci/1HK0RaDRlll9BdpytZLVMrXKxi5FziF3HvvOU6vZaQ17LlRr0daqdeACcA27r8XaSK1H26A2qk3QZrRFnGcFtNLusZJqW6i6Sm0Ft1BxCTW3gouRS9C2UaMpnVSPXVar7ey6Ve1A2wJuJW8n2lp2CQPDVDg7r7MYrgJkBMhszCqAdS229WADsBF1d3Gq3dBGTrVZ7QF3qb2sNoKb0Pch94L7wf32/PuJ268OWDxo5QGbt4cqzdQham7jrM1s9zfHdxjPFk64g1VAHaHmbnVUHUMehXar41TfxXqfOkHFPeoktm3UWU+FU8jm6jTaQeocUGfUWSxH1TnijxN3kogzWE4jm4HNqX+ImPX4z1PxqLpA7EXwKPEXwUvqMnPokrqCvMIUMtgdeRW8oq6p6+of6Lq6Ad5QN9UtdZtZdJvZYqbUbXUHusuM6QW2gC5R7S5oZtxl6nRX99R9sC36A2rcVBFUjYSusb6G5YGKUg+ZSbeo25mK7ZGPmGc/QHfQeuLpDD5GPmGfbuopaLQWTLZnaM+pf59Jcx9tKPyE+XRTvaDyS/CmeqVes+sbVm/RI9j7hXqH9wEYyWyKUu/BD8jhaD9C7zlPFPyek0Ujo9VH9Ul9BqOxfAZjOE9PsKeKo+PonszRuMgBTLm4YCfwJzCejqvjYY+rzbl+tWccamf2ME7ZDcsLzhVfx9evOEt8nQAZX79RCeAgVgl0EJYgnRB8pRLq10S/Zf0Sae7wyt4lvn6nEunhKrH+HTazdjh36GvP/QkZzRn7MWeHsPevWJLoydwkif5EVmKdVI+3mUnRxzPPzDoJ1gngBObZJ7gvHZZMz6dLk2vTpSuUT2/HYmaN+WsJV2D36ZVYHVbJdLBeRZSDtl0F6x106Gq+9xSsXL3T9mcKrC5RDhlCuzqMb1TqcLrVoNQe6OkAHeLpI3TCQXrBYQ+BR2qlD/Ot71Fa+3VKnUqn1hpOA6bBYjAtMjWYBkyHTKvTY0mFL6VOoUM4SYjOAKbgPCGwqzOCGfG47JEJzIRlvcqss7DfepVFn6aXsrK74jxnVTZs2XRmcB+dlZ3z5NAnOWVOnUOfAA9y5uzayBz4ThCVXedi79w6D+dJrfMiU3Om3PYGfmQ+bKnB1JwyP5xSn6WXs+kzqoA2eAp5ip4uoAvqApwmK/I0exdCngPNKc6rwvoYHX6eE2TXRfRFuvykyk+tXFQ2dfPpouyTH8ynL6hiZJ4DC6EX18V0cV3C4kVVAi6O9SL5JbCeVCW5WSlkaV2G7Fy6rC4NlqZWfrAo6zLIUF1Ol9dXVXldASrPqpyuiFZJV9Y3VCVdBVmFVQVWlXVVfFXQv0KWA8vpavprXd3ibVUdrIGsgaym7yIvqVC4BtZyOtSurjClQtmnOxPrHrrZ+6qqoGtCtbSxXVW10Grq2lBNfZ1ZVpMda6OZ6WZOVo561Yiprevoa6oOshKnMzPvG30TrKq/4aR1LdZDfqvr6wZQQ7TqcEP9nX7GTrc48W1lbLdUI3vu20gzH+8gG7HLXWLqk3GfufWcjGfMg1pk32M23WS3b6j+UplTRKjGOkI10Y05k9FrIZuCjcHGuglaU7vrd8hnqqluxsmaYq8H14Wa6Ob6g2qgzWyNYs+H8GNmVn3O9pgJZqbYY+ZXA+4SxTla6JbUaalbQU9ZP2PKPuHcvZCt9CPwDvwIiqc7YYmHLSF7vGYeNWc+vVR19Vu4OdiEE78GX+P5rFrrj+zTGi2ebq1jmE2JdBvdFr0ds6oNp4zHni1ZxwNbYjVaDDMriFoJiWynE1GjtU6Cpy3YlulkMBHye91e/6B/BL8HO+iOYCdkJ+T34Pf6J7izxR+QncEuRHXQXaEOuhuWLro7/s5gd/QeUBfdE0t3tG5wT7gX606gqfwTshcek90LX2/dR/fV/cDeUF/dH723HoAcaC0D0Qfpwfpn/Qs8GPsvFocgh+hfwT7gEDL7WByCz2T8Bg8kciDrwegD0H7VQ4n/BfxZD8P2s40axmRMrn9ncg1nbmUBlR7BFDbT9w/sf2D5nXk3AstIfMOhP/RIsoaT48M3nPxgZIgeRdxoZEYokzbzLzMyExFZyBjDVBmLLKIL66xWG2snomKVFW0s0zILMo8ex5xLx4RLC45DZqZqRibZaLQQcBQ0Wo+H/kQz9cYyswqjlYInoJ1XBalZmPlWUE9k5k1EFiJ+NFVyEpMDMtGTmEO52WGyxXHIPMy4KXBRPdXKafBUcAo8HZpA3gxkEaKnED+OjCmcY7yeqWfBf7HbTHaZifzLyvFos9Fn23PMsloxuBA0G4tZzWFOzkGW0iXtvJyr58ElWf9ttaJMyL9ZTUCfijYXnmpn6SSm5yTOMZ8bTEabim8aNNeedTpysl6Adwr6AvQp4By9kF0XgXNAs3dJZAm9GCyJdRHaYr0EbR6yJHvPY7/FYBm9FFmGPZehLdPL7Xopcj6rsujLbd4SvYKbzkabBa+wGUs53XxkVb1Sr9Kr7TSvwvReDa1ktRJPZfSKeg38FbiWedgQXqvXgeuYtOuZUlXxVWO1AV8D1huZYM10C2bQJtDoTbFu1lv0Vvwf1Db0FnoTuBXZAmzJFEmktyO36B1wS2w79TZiPzBVduJrh3c7GAbvAFuC7fBs1+HkbkcLoJmYXWjbiTByN7YA08PI3XoPtvbW2hH9R3A3q/Z24uxiluyFd4H7kPvxdgX3IPejddMHkAfxHGKi7AONtg99P76DaIeZLfvgLqx6sjqIvSd9/ps+wgw5qo8xEY7T833QjoP9kEfBE9AAGzMA7ST9b+bAMCzD9CnwBHyavGP6DHgceZKIs/iGWW2o1U/qc8ih+jwx5/+TZ/QFJsNF8BLyHNpl2MSdxX8RvmDXJ1lfZGKMAP/QZspcYhZc0lfADPoqWZfxZbDZI/Q1rFfAK/o6vgz0+xhW17FeQ/sHvk4vjqEnZ9j1KHrxBjxT3+RrW6BvYb+NXMD3P0PfwWr69A54V98jYjnf7X1oidXuoS3Dek8/wHIfXIG8Q8YKHcF3tw5ai7YGPYJvdY39klfx7a7la9zAt7lKR4KRfKlRrBvwddZDX68f2u90o37Ed/YYexT8mK+yGZbNSIOP/vsen+inyCdE7uQ72MEqDH6in4HP+GJ28p0csLZd0FMs4ViMdT/2A3wLz7E94/s4yJfxgtVB/RI6iP4MPoznGfiKL+IEb/sIb/S11d6Ar7GfQDuKfAu+5Rs4Bp6B3up3RJ3i3ZxBO6/f897eYX1v7Zd5QxfQLuF5h3aZyHP4rmAZpT/gvaKjeV+jeEMfWY8Cb+tPvKNo5AxwBm8wGr5u3+FNPJ95G7d4e7d5Cyt0DHQTLQb9AW/wAe/oHvI+cXeJXMNbieNfhYzj34C+lncQxx/B+1il4/of8oQ3osfzm/exHhnFO4jvT+B/xDrIn9Bv3s02ndD/GI7v30J8In8i/xPeyTOefyL8B4gL8icm9oBOjJbE/wL7M/iFTuJ/ydNNivcATzuZPynrpP7n8AHewSud3P8WfKN9/tfa8b/hSZ82f2WMPxg9uf89zzGF/zRPKYXfRZ7WLr7k/lfEX9XCn8IvkB/QXPQrPNfkfun/wDOUeD6wiub53ub5fYKitedX/lv26Sr/Z55aDM80hn/tuQHH8OS03zxBv/8uz26DTuk3zy2OPy7PJBXPLq4/tT8eFKmNJb4/DU/pIU8sPjdPA6e1mBiZ2J8MTMJzSgAl4lkmQabDnhRPEvilDuYmLrcM9vv86dEEGIz0uJ/PH8JagtL/UYfgEdwkOb4MsI/zZsSu/J+4kfZnYq38mf3mz2c0P7a7nDulPwuUlVvEAeNCWf3Z/Kmwb9Cp0bLDqbHGA7P7c3CnNHijdA5WOTlvPGQC7pTWnwtOBuZmlQtbTu6SDswD5uE+ufDmhczdkmDJ68/HmUPAYGR+MB+nDkbLh7WAv6C/EDfxITNgK2jv+1EX9hcGM3LDQv4ieAqh3dCZ/BlZFeV+RWCFrQhYjFvzL3r+4mh+UBNR3D6BzGg5OGduKBcnMXsWgEKoHifOkHJx/o8//3dbt3Xzd2Zo1TwwZEfN0H9t/2/5N0av2dm4aKtA5x6JY5XfKt6WnWcL9w4UbJ4jVvnLdm/cmdobGshzNiRW+S3Lr9l5sfOoQONC2WOVP6Xa/J2d484KROYoHqv8c3PEzhLzNwTGlYkTq/zmHRPs7NdmcyBVzOeysclPlPXYjpgN2wN95z2JVX77QJcduXUgMOnAoVjlp6lZacdPkYHA0FHLY5W/ucOjnf3j7gukvza7zP+n+WVGrdwbyHFhWazzJ31B/slOX7Z/zNQ4YQVmLw+USHEmVu8v+t7ZsNe5VgbCiu2IVf7BGsXDUyRYHFh29X3svp+XZcNrO7MDGbImjFX//f6wbnjCvL8FEhzNGKv86V3qhR/L0j4QOStBrPKXP68XPvbpV4HZl0/E6v7Xvq4fnvNBucCsg7tjlb9lcJ3w+UnzBypUHxOr/MoLq4Y/b58zkDze6Fjlv39VIrztpqyBkKsT/1fuP+NZ0/CSVfMFZvyyMVb5xWPqhG8ukD3wfvieWOX7PoeGx5+UOZB0yOlY5de/3SQ8fUzZwPzs92KVn2Nzm/DrmfMH6qS/EKv88NpNwqe/zRFIXTgyVvk7WtcI/3wxa+BajQ//K/cvvbdd+LWXBQJFW0fHKv/J5BbhaZ7nCUQmjd38+XtH/fBBc3IHHhRPHqv8ytdqhvdvXC6wP2Z2rM6/fWGp8DOfSweKj54Wq/ze8XKFj6xcNPD45ymxym+Qv1yZy4OWB3JOuhK777fq5rJ36q8IbDh5J1b59bamD031Bb8/FVtlDW34Bb8/KRqVDHW+4Pcn89WSode/4PenaItSoXO+4Pfnh82lQ0t9wfytGFUsdMMX/P6cTJEvNN4Psf/9GdY6Q2ivL/j9+dL7Z21eKbT6F/z+7OlUPPTAF/z+TO+YLdT7gt+fG7Urhub7gvm7MVP10Cdf8Pvz9Y4Kocu+4Pen6olCoc6l2P/+fOn9D+avGfr4C35/+setGprnC35/8uQoEzrmC35/TlYrEjrqC35/qriZQu98we9PnK5u6Mwv+P350v/+cTziQdjYxC0C/ft6scrfO/to2LUhNQIHop/H7t//H58Pa379eXiKzAtjlZ+9+u2wFmGjwpP3fher/GpLnoT17z0ubFjbbLG6/5KIiLCXTZKE5Tt6scz/xvur+2F+2fMbWwbazE0Rq/xUpfqUzZGnVuCR/1Gsnt/+e/3KVqjyOnzQy1mxyi9beWjZ7t3HhO9svDd281+NKju8z7iwT4GoWOWnCGlUNlnzJGHvxfKdxvY/GdApztBoAwA=",import.meta.url).href,e=atob(i.slice(i.indexOf(",")+1));return Uint8Array.from(e,t=>t.charCodeAt(0)).buffer}const Ah=`
  #include <common>
  #include <skinning_pars_vertex>
  void main(){
    #include <skinbase_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
  }
`;async function zy(i){if(typeof DecompressionStream>"u"){const{gunzipSync:t}=await vp(async()=>{const{gunzipSync:n}=await import("./browser-CgWEcLu2.js");return{gunzipSync:n}},[]);return t(new Uint8Array(i)).slice().buffer}const e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function Fy(i,e){Bi(i);const t=await zy(Oy());Bi(i);const{scene:n}=await new v0().parseAsync(t,""),s=n.getObjectByName("scholar");s.material.dispose();const r=Iy(n),o=new Ft({side:dn,vertexShader:Ah,fragmentShader:"void main(){gl_FragColor=vec4(.0045,.0085,.0075,0.);}"}),a=new Ft({side:dn,vertexShader:Ah,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});s.material=o,s.frustumCulled=!1,s.geometry.boundingSphere&&(s.boundingSphere=s.geometry.boundingSphere.clone());function l(u,h,f,d=0){r.pose(u,h,f,d)}function c(){n.removeFromParent(),s.geometry.dispose(),s.skeleton.dispose(),o.dispose(),a.dispose()}return i!=null&&i.aborted&&(c(),Bi(i)),{root:n,body:s,shadow:a,pose:l,left:r.left,right:r.right,dispose:c}}function Uy({frustum:i,crop:e},t,n){let s=0,r=1,o=0,a=1;for(const l of i.planes){const c=l.normal,u=l.constant+c.x*ki+c.y*(n+br)+c.z*t,h=c.z*wi,f=c.y*Mi,d=.025;if(Math.abs(h)>1e-6){const p=.5-(u+.5*Math.abs(f))/h;h>0?s=Math.max(s,p-d):r=Math.min(r,p+d)}if(Math.abs(f)>1e-6){const p=.5-(u+.5*Math.abs(h))/f;f>0?o=Math.max(o,p-d):a=Math.min(a,p+d)}}return s>=r||o>=a?e.set(0,0,1,1):e.set(s,o,r-s,a-o)}function ky(i,e,t,n,s){const r=n+br-e.y,o=t-e.z,a=s&&Uy(s,t,n),l=o+(((a==null?void 0:a.x)??0)-.5)*wi,c=r+(((a==null?void 0:a.y)??0)-.5)*Mi;i.position.set(2*ki-e.x,e.y,e.z),i.rotation.set(0,-Math.PI/2,0),i.near=e.x-ki,i.far=40,i.projectionMatrix.makePerspective(l,l+((a==null?void 0:a.z)??1)*wi,c+((a==null?void 0:a.w)??1)*Mi,c,i.near,i.far),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld()}const By=`
  uniform sampler2D otherSide,grain;
  uniform vec4 crop, windowUV;
  uniform float silvering;
  varying vec2 screen;
  vec2 through(vec2 uv){
    return clamp((uv-crop.xy)/crop.zw*windowUV.xy,windowUV.zw,windowUV.xy-windowUV.zw);
  }
  void main(){
    vec2 paper=vec2(1.-screen.x,screen.y);
    vec2 edge=min(screen,1.-screen)*vec2(1.,2.);
    float border=min(edge.x,edge.y);
    vec3 fleck=texture2D(grain,screen*vec2(.85,1.72)).rgb-.5;
    // The silver scatters a little light across both edges of an
    // outline. Zero alpha on the reader records how much of each
    // softened pixel came from the reflected passage.
    vec2 uv=paper+fleck.gb*.00086;
    vec4 reflected=texture2D(otherSide,through(uv));
    vec4 diffused=vec4(0.);
    vec2 outward=vec2(0.);
    for(int i=0;i<10;i++){
      float t=float(i)*2.399963;
      vec2 delta=vec2(cos(t),sin(t))*sqrt((float(i)+.5)*.1);
      vec4 nearby=texture2D(otherSide,through(uv+vec2(.00276,.00142)*delta));
      diffused+=nearby;
      outward+=delta*nearby.a;
    }
    diffused*=.1;
    vec4 scene=mix(reflected,diffused,mix(.36,.79,min(reflected.a,diffused.a)));
    float remote=scene.a;
    vec3 reflection=scene.rgb*mix(vec3(1.,.98,.94),vec3(.76,.87,.82),remote);
    // The lamps behind the reader draw one thin line around the outline,
    // brightest on the shoulders and the side towards the gallery.
    float glow=0.;
    for(int i=0;i<8;i++){
      float t=float(i)*2.399963+.7;
      glow+=texture2D(otherSide,through(uv+vec2(.0069,.00355)*vec2(cos(t),sin(t)))).a;
    }
    float inside=1.-reflected.a;
    float rim=inside*(.85*diffused.a+.055*glow);
    vec2 away=outward/max(length(outward),1e-4);
    reflection+=rim*(vec3(1.05,.68,.30)*(.20+.80*max(0.,dot(away,vec2(.62,.78))))
      +vec3(.38,.34,.19)*max(0.,dot(away,vec2(-.80,.60))));
    float bevel=smoothstep(.013,.019,border)-smoothstep(.019,.029,border);
    vec2 cut=uv+(.5-uv)*.042;
    reflection=mix(reflection,texture2D(otherSide,through(cut)).rgb,bevel*.63);
    float corners=dot(paper-.5,paper-.5);
    float bloom=pow(max(0.,1.-abs(.79-uv.x*.44-uv.y)*1.46),3.);
    float patina=1.-smoothstep(.009,.071,border+.055*fleck.g+.06*fleck.r);
    vec3 pane=reflection*vec3(.957,.984,.969);
    vec2 pool=(paper-vec2(.57,.646))*vec2(4.5,6.1);
    float backlight=exp(-dot(pool,pool));
    pane+=vec3(.011,.022,.021)+vec3(.036,.054,.041)*bloom;
    pane+=vec3(.086,.068,.038)*backlight*remote;
    float haze=1.-smoothstep(.25,.55,paper.y+.04*paper.x+.013*fleck.g);
    pane=mix(pane,vec3(.128,.182,.145),.46*haze);
    pane*=1.-.39*corners;
    pane+=.032*fleck.r;
    pane=mix(pane,vec3(.13,.166,.117)+.22*fleck.r,patina*.65);
    pane*=.49+.51*smoothstep(.002,.03,border);
    float aa=max(.00057,fwidth(border)*.62);
    float gilding=1.-smoothstep(.00085-aa,.00085+aa,abs(border-.03));
    gilding+=.71*(1.-smoothstep(.00061-aa,.00061+aa,abs(border-.035)));
    gilding*=min(1.,.00157/aa);
    float shine=.506+.428*sin(uv.x*3.+uv.y*11.)+.064*fleck.g;
    pane=mix(pane,vec3(.63,.481,.237)*(.61+shine),.92*gilding);
    gl_FragColor=vec4(pane,silvering);
  }
`;function Hy(i,e,t,n){const r=new Ie().set(t/2,0,0,t/2,0,-n/2,0,n/2,0,0,1,0,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse).multiply(i.matrixWorld).elements,o=Mi*(.241-.018*H(65-e.fov,0,11)),a=r[7]*o+r[15];if(a<=e.near)return"scale(0)";const l=(r[4]*o+r[12])/a,c=(r[5]*o+r[13])/a,u=r[0]-l*r[3],h=r[1]-c*r[3],f=l*r[7]-r[4],d=c*r[7]-r[5],p=Math.min(wi/1536/a,t*.92/(800*Math.abs(u)));return"matrix("+[u*p,h*p,f*p,d*p,l,c].join(",")+")"}const A0={transparent:!0,vertexShader:`varying vec2 screen;
    void main(){screen=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:By};function Gy(i){const e=new Qt,t=new As,n=new Xi(2,2),s=new Lt(n,new Ft({...A0,uniforms:{otherSide:{value:null},grain:{value:null},crop:{value:new rt(0,0,1,1)},windowUV:{value:new rt(1,1,.5,.5)},silvering:{value:1}}}));e.position.z=2,t.add(s);const r=new pn(1,1,{samples:4});return{link(){const o=i.getRenderTarget();try{i.setRenderTarget(r),i.compile(t,e)}finally{i.setRenderTarget(o)}},draw(){const o=i.getRenderTarget();try{i.setRenderTarget(r),i.render(t,e)}finally{i.setRenderTarget(o)}},dispose(){r.dispose(),s.material.dispose(),n.dispose()}}}function Vy(i,e,t,n){const s=new pn(1,1,{samples:2,resolveDepthBuffer:!1}),r=new Qt,o=new Qt(61,1,.13,6),a=new As,l=new Ds(768,768);l.compareFunction=gf,l.magFilter=l.minFilter=jt;const c=new pn(768,768,{depthTexture:l}),{shaftShadow:u,shaftProjection:h,shaftSource:f,footsteps:d,leftSole:p,rightSole:v}=n.uniforms;i.initRenderTarget(c),u.value=l;const m={frustum:new fs,crop:new rt},g=new rt,y=new Ft({...A0,uniforms:{otherSide:{value:s.texture},crop:{value:m.crop},grain:n.uniforms.leather,windowUV:{value:g},silvering:{value:1}}}),M=new Lt(new Xi(wi,Mi),y);M.visible=!1,M.rotation.y=Math.PI/2,e.add(M);const{frustum:S}=m,w=new Ie,_=new gn,x=new N(.004,Mi,wi),b=t.parentElement.style,I=new AbortController;let A,L=!1,O=!1,U,R=0;function k(se){const ue=Math.min(1.28,Math.max(.55,se)),G=Math.min(374e4,t.width*t.height*2.14),Y=Math.max(1,Math.round(Math.sqrt(G*ue))),F=Math.max(1,Math.floor(G/Y));return s.setSize(Y,F),G}function q(){if(s.width>1||!t.width||!t.height)return;const se=i.getRenderTarget(),{x:ue,y:G}=i.getSize(new ct);k(ue/G);try{i.setRenderTarget(s),i.render(new As,r)}finally{i.setRenderTarget(se)}}function X(se){const ue=i.getRenderTarget(),G=se.body.material;try{return i.setRenderTarget(c),i.compile(M,r,a),i.compile(se.body,r,a),se.body.material=se.shadow,i.compileAsync(se.body,o,a)}finally{se.body.material=G,i.setRenderTarget(ue)}}function j(se){const ue=i.getRenderTarget(),G=se.body.material,{geometry:Y}=se.body,{start:F,count:de}=Y.drawRange,re=new pn(1,1,{samples:s.samples});try{Y.setDrawRange(0,3),i.setRenderTarget(re),i.render(se.body,r),i.setRenderTarget(c),se.body.material=se.shadow,i.render(se.body,o)}finally{Y.setDrawRange(F,de),se.body.material=G,i.setRenderTarget(ue),re.dispose()}}async function D(){const{signal:se}=I;let ue;try{if(ue=await Fy(se),se.aborted||(await X(ue),se.aborted))return;j(ue),a.add(ue.root),A=ue}catch(G){se.aborted||console.warn("Unable to draw the reader in the mirror.",G)}finally{ue!==A&&(ue==null||ue.dispose())}}function Z(){U&&(b.removeProperty("--on-glass"),U=void 0)}function K(se,ue,G,Y,F,de){M.visible=!1;const re=(se.z<0?-1:1)*lt/2,ye=Math.round((se.y-Ut)/At)*At,Ue=Math.abs(se.z-re),ne=3.27;Ue>ne?(L=!1,O&&(s.setSize(1,1),s.scissorTest=!1,O=!1)):s.width>1&&(O=!0),f.value.w=0,d.value.set(se.x,ye,se.z,0),((F==null?void 0:F.weight)===1||Ue>ne)&&(R=G);const ve=re+Nn;if(Y||Ue>ne||se.x<ki+.046)return Z(),!1;S.setFromProjectionMatrix(w.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse)),_.min.set(-1.86,ye,ve-.61),_.max.set(-.74,ye+2.12,ve+.61);const Ce=Math.abs(se.y-ye-Ut)<.71&&S.intersectsBox(_);M.position.set(ki,ye+br,re);const Ae=S.intersectsBox(_.setFromCenterAndSize(M.position,x));if(!L&&Ue<lt/2-Da&&(Ce||Ae)&&(L=!0,q()),Ae&&ky(r,se,re,ye,m),A&&(Ce||Ae)&&(A.pose(se,G,F,G-R),p.value.copy(A.left),v.value.copy(A.right),d.value.w=1-H(Math.abs(se.y-ye-Ut),.035,.15)),Ce){o.position.set(1.947,ye+2.276,ve-.226),o.lookAt(-1.31,ye+.965,ve),o.updateMatrixWorld();const Oe=(1-H(Ue,2.02,2.96))*(1-H(Math.abs(se.y-ye-Ut),.43,.71));if(f.value.set(o.position.x,o.position.y,o.position.z,Oe),h.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),A||de){a.overrideMaterial=(A==null?void 0:A.shadow)??null,i.setRenderTarget(c);try{i.render(a,o),de==null||de(o)}finally{i.setRenderTarget(null),a.overrideMaterial=null}}}const Ne=!!A&&Ce&&Math.abs(se.z-ve)<.91;if(!Ae)return Z(),Ne;M.updateMatrixWorld(),y.uniforms.silvering.value=(1-H(Ue,2.65,ne))*H(se.x-ki,.046,.224);const We=k(ue.aspect);O=!0;const{width:je,height:He}=s,st=1-H(Ue,1.02,2.16)*(1-Math.min(1,Math.sqrt(264e3/We))),qe=Math.round(je*st),nt=Math.round(He*st);s.viewport.set(0,0,qe,nt),s.scissor.copy(s.viewport),s.scissorTest=st<1,g.set(qe/je,nt/He,.5/je,.5/He),i.setRenderTarget(s),i.render(e,r),A&&(i.autoClear=!1,i.render(a,r),i.autoClear=!0),i.setRenderTarget(null),M.visible=!0;const Pe=Hy(M,ue,t.clientWidth,t.clientHeight);return Pe!==U&&b.setProperty("--on-glass",Pe),U=Pe,Ne||!!A&&Ue<1.32}return{resident:D,reflect:K,primeReflection:q,dispose(){I.abort(),Z(),A==null||A.dispose(),c.dispose(),M.removeFromParent(),M.geometry.dispose(),s.dispose(),y.dispose()}}}const R0=`
vec3 developed(vec3 light) {
  vec3 over=max(light-.68,0.);
  vec3 shown=min(light,vec3(.68))+.32*(1.-exp(-over*3.125));
  float peak=max(light.r,max(light.g,light.b));
  float top=max(shown.r,max(shown.g,shown.b));
  shown=mix(shown,light*(top/max(peak,1e-4)),.62);
  return mix(shown,vec3(1.,.972,.90),.86*(1.-exp(-.34*max(peak-1.1,0.))));
}
`,Rh=5;function Wy(i){const e=i.extensions.has("EXT_color_buffer_float")?jn:_n,t=new pn(1,1,{samples:4,type:e}),n=()=>new pn(1,1,{minFilter:jt,depthBuffer:!1,type:e}),s=n(),r=n(),o=Array.from({length:Rh},n),a=o.slice(1).map(n),l=n(),c=new Ie;let u=!1;function h(){u&&(l.dispose(),u=!1)}const f=new As,d=new il(-1,1,1,-1,0,1),p=i.getRenderTarget();i.initRenderTarget(s),f.background=s.texture;try{i.setRenderTarget(r),i.render(f,d)}finally{f.background=null,i.setRenderTarget(p)}const v={depthTest:!1,depthWrite:!1,blending:Es,vertexShader:`
      varying vec2 v;
      void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
    `},m=new Ft({...v,uniforms:{source:{value:t.texture},radius:{value:new ct}},fragmentShader:`
      uniform sampler2D source;
      varying vec2 v;
      uniform vec2 radius;
      void main(){
        vec3 sum=texture2D(source,v).rgb*.2;
        for(int i=1;i<=4;i++){
          vec2 u=radius*float(i);
          float w=(5.-float(i))*.04;
          sum+=w*(texture2D(source,v-u).rgb+texture2D(source,v+u).rgb);
        }
        gl_FragColor=vec4(sum,1.);
      }
    `}),g=new Ft({...v,uniforms:{source:{value:t.texture},texel:{value:new ct},first:{value:!0}},fragmentShader:`
      uniform sampler2D source;
      uniform vec2 texel;
      uniform bool first;
      varying vec2 v;
      // Weigh the first copy by brightness, so that one bright pixel on a
      // rail cannot flash a whole tile of the picture as the reader walks.
      vec3 at(float x,float y){
        vec3 c=texture2D(source,v+texel*vec2(x,y)).rgb;
        if(first){
          float peak=max(c.r,max(c.g,c.b));
          c*=smoothstep(.42,1.25,peak)/(1.+.16*peak);
        }
        return c;
      }
      void main(){
        vec3 sum=at(0.,0.)*.125;
        sum+=(at(-1.,-1.)+at(1.,-1.)+at(-1.,1.)+at(1.,1.))*.125;
        sum+=(at(-2.,0.)+at(2.,0.)+at(0.,-2.)+at(0.,2.))*.0625;
        sum+=(at(-2.,-2.)+at(2.,-2.)+at(-2.,2.)+at(2.,2.))*.03125;
        gl_FragColor=vec4(sum,1.);
      }
    `}),y=new Ft({...v,uniforms:{near:{value:t.texture},far:{value:t.texture},texel:{value:new ct}},fragmentShader:`
      uniform sampler2D near,far;
      uniform vec2 texel;
      varying vec2 v;
      void main(){
        vec3 sum=texture2D(far,v).rgb*4.;
        for(int i=-1;i<=1;i+=2){
          float a=float(i);
          sum+=2.*(texture2D(far,v+texel*vec2(a,0.)).rgb+texture2D(far,v+texel*vec2(0.,a)).rgb);
          sum+=texture2D(far,v+texel*vec2(a,a)).rgb+texture2D(far,v+texel*vec2(a,-a)).rgb;
        }
        gl_FragColor=vec4(texture2D(near,v).rgb+sum*.0625*.86,1.);
      }
    `}),M=new Ft({...v,uniforms:{clearImage:{value:t.texture},soft:{value:r.texture},glare:{value:a[0].texture},focus:{value:0}},fragmentShader:`
      varying vec2 v;
      uniform sampler2D clearImage, soft, glare;
      uniform float focus;
      ${R0}
      void main(){
        vec3 colour=texture2D(clearImage,v).rgb;
        if(focus>0.)colour=mix(colour,texture2D(soft,v).rgb,focus*.985);
        colour+=texture2D(glare,v).rgb*.115;
        vec2 offset=v-.5;
        float rim=dot(offset,offset);
        colour*=1.-.155*rim-.91*rim*rim;
        colour=mix(colour,colour*vec3(.39,.43,.47),focus);
        colour=developed(colour);
        // Print the room like film. Deepen the shadows towards green, keep
        // the brass warm, and let a bright spine near a lamp lose its colour
        // to the light instead of filling with flat orange.
        float room=1.-focus;
        float luma=dot(colour,vec3(.28,.62,.10));
        vec3 film=mix(colour,colour*colour*(3.-2.*colour),.40);
        film=mix(vec3(dot(film,vec3(.28,.62,.10))),film,1.-.30*smoothstep(.36,.92,luma));
        film*=mix(vec3(.90,1.03,1.01),vec3(1.025,1.005,.972),smoothstep(.03,.46,luma));
        colour=mix(colour,film*1.16,room);
        colour+=vec3(.004,.008,.007);
        // Half a step of noise hides the bands in the dark of the well.
        float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        colour+=(grain-.5)/255.;
        gl_FragColor=vec4(colour,1.);
      }
    `}),S=new Lt(new Xi(2,2),M);return S.frustumCulled=!1,f.add(S),{compile(w,_,x){const b=i.getRenderTarget();try{return i.setRenderTarget(t),i.compileAsync(w,_,x)}finally{i.setRenderTarget(b)}},resize(w,_){var I;h(),t.setSize(w,_),s.setSize(Math.max(1,w>>2),Math.max(1,_>>2)),r.setSize(s.width,s.height);let x=w,b=_;for(const[A,L]of o.entries())x=Math.max(1,x>>1),b=Math.max(1,b>>1),L.setSize(x,b),(I=a[A])==null||I.setSize(x,b)},exposed:w=>u&&c.equals(w.matrixWorld),still(w,_){return u&&!c.equals(_.matrixWorld)&&h(),u||(c.copy(_.matrixWorld),i.setRenderTarget(t),i.render(w,_),i.setRenderTarget(null),l.setSize(t.width,t.height),i.initRenderTarget(l),i.copyTextureToTexture(t.texture,l.texture),u=!0),l.texture},release:h,expose(w,_,x){i.setRenderTarget(t),i.render(w,_),x>0&&(S.material=m,m.uniforms.source.value=t.texture,m.uniforms.radius.value.set((3.7+x)/t.width,0),i.setRenderTarget(s),i.render(f,d),m.uniforms.source.value=s.texture,m.uniforms.radius.value.set(0,(3.7+x)/t.height),i.setRenderTarget(r),i.render(f,d)),S.material=g;let b=t;for(const I of o)g.uniforms.first.value=b===t,g.uniforms.source.value=b.texture,g.uniforms.texel.value.set(1/b.width,1/b.height),i.setRenderTarget(I),i.render(f,d),b=I;S.material=y;for(let I=Rh-2;I>=0;I--)y.uniforms.near.value=o[I].texture,y.uniforms.far.value=b.texture,y.uniforms.texel.value.set(1/b.width,1/b.height),i.setRenderTarget(a[I]),i.render(f,d),b=a[I];S.material=M,M.uniforms.focus.value=x,i.setRenderTarget(null)},compose(){i.render(f,d)},dispose(){h(),t.dispose(),s.dispose(),r.dispose();for(const w of[...o,...a])w.dispose();m.dispose(),g.dispose(),y.dispose(),M.dispose(),S.geometry.dispose()}}}const Xy=9.4;function qy(i,e,t){e.position.copy(i.position),e.position.y=2*t-i.position.y,e.rotation.set(-i.rotation.x,i.rotation.y,-i.rotation.z,"YXZ"),e.updateMatrixWorld(!0),e.projectionMatrix.copy(i.projectionMatrix);const{elements:n}=e.projectionMatrix,s=new Oi(new N(0,1,0),-t-.004).applyMatrix4(e.matrixWorldInverse),r=new rt(s.normal.x,s.normal.y,s.normal.z,s.constant),o=new rt((Math.sign(r.x)+n[8])/n[0],(Math.sign(r.y)+n[9])/n[5],-1,(1+n[10])/n[14]);return r.multiplyScalar(2/r.dot(o)),n[2]=r.x,n[6]=r.y,n[10]=r.z+1,n[14]=r.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e}function Zy(i,e){const t=i.extensions.has("EXT_color_buffer_float")?jn:_n,n=new pn(1,1,{type:t,magFilter:jt,minFilter:qn,generateMipmaps:!0}),s=new Qt,r=new Qt;s.userData.sight=r;const{polish:o,polished:a}=e.uniforms;return{resize(l,c){n.setSize(Math.max(1,Math.round(l/2.6)),Math.max(1,Math.round(c/2.6)))},reflect(l,c){const u=Math.floor((c.position.y+.105)/At)*At,h=c.position.y-u,f=tt((h-.12)/.3)*tt((2.33-h)/.12);if(o.value=null,a.value.set(u,0,1,1),!f)return;qy(c,s,u),r.position.copy(s.position),r.quaternion.copy(s.quaternion),r.fov=c.fov,r.aspect=c.aspect,r.near=c.near,r.far=Xy,r.updateProjectionMatrix(),r.updateMatrixWorld(!0);const d=i.getRenderTarget();try{i.setRenderTarget(n),i.render(l,s)}finally{i.setRenderTarget(d)}o.value=n.texture,a.value.set(u,f,n.width,n.height)},release(){o.value=null,a.value.y=0},dispose(){n.dispose()}}}const Zl=230;function Yy(i,e){const t=as(7),n=new Float32Array(Zl*3),s=new Float32Array(Zl*3);for(let l=0;l<Zl;l++){const c=t()*Math.PI*2,u=(et-.12)*Math.sqrt(t());n.set([u*Math.sin(c),t(),u*Math.cos(c)],l*3),s.set([t(),t(),t()],l*3)}const r=new an;r.setAttribute("position",new Tt(n,3)),r.setAttribute("nature",new Tt(s,3));const o=new Ft({transparent:!0,depthWrite:!1,blending:Mr,uniforms:{time:i,screen:e},vertexShader:`
      attribute vec3 nature;
      uniform float time;
      uniform vec2 screen;
      varying float glow;
      void main(){
        float phase=nature.x*6.2832;
        // Warm air carries the dust up the well, a hand's breadth in ten seconds.
        float rise=fract(position.y+time*(.004+.005*nature.y));
        vec3 p=vec3(position.x+.07*sin(time*.19+phase),mix(.72,2.30,rise),position.z+.07*cos(time*.23+phase*1.7));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        float depth=-eye.z;
        vec3 east=vec3(${Un},${bn},0.)-p,west=vec3(-${Un},${bn},0.)-p;
        float light=1./(dot(east,east)+.25)+1./(dot(west,west)+.25);
        // Each speck flashes as a flat side turns towards the reader.
        float turn=pow(.5+.5*sin(time*(.5+1.1*nature.z)+phase*3.),6.);
        float size=screen.y*(.0024+.0026*nature.y)/max(depth,.05);
        glow=light*(.10+.90*turn)*smoothstep(.9,1.8,depth)
          *smoothstep(0.,.08,rise)*(1.-smoothstep(.92,1.,rise))*min(1.,size*.8);
        gl_PointSize=clamp(size,1.5,4.5);
        gl_Position=projectionMatrix*eye;
      }
    `,fragmentShader:`
      varying float glow;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(vec3(1.,.74,.40)*glow*1.5*exp(-r*r*3.2)*(1.-smoothstep(.8,1.,r)),1.);
      }
    `}),a=new Zd(r,o);return a.frustumCulled=!1,a.renderOrder=3,{dust:a,follow(l){a.position.set(0,Math.floor((l.y+.105)/At)*At,Math.round(l.z/lt)*lt)},dispose(){r.dispose(),o.dispose()}}}function jy(){const i=[],e=new fs,t=new Ie,n=new gn;function s(a,l){const c=new gn().setFromObject(a).expandByScalar(.05);l!==void 0&&(c.max.y=Math.max(l,c.max.y)),i.push({root:a,bounds:c})}function r(a,l,c){if(!e.intersectsBox(l))return!1;const u=l.min,h=l.max,f=a.position,d=f.z<u.z?u.z:h.z,p=f.z<u.z?h.z:u.z,v=f.z<u.z?1:-1,m=Math.floor((v*f.z+lt/2)/lt);for(let L=m;L*lt-qt<v*d;L++)for(const O of[-qt+.06,qt-.06]){const U=v*(L*lt+O);if(v*(U-f.z)<=.1||v*(d-U)<=0)continue;const R=(U-f.z)/(d-f.z),k=(U-f.z)/(p-f.z),q=f.x+Math.min(R*(u.x-f.x),k*(u.x-f.x));if(!(c&&q<=ki)&&(n.min.set(Math.max(-1.05,q),f.y+Math.min(R*(u.y-f.y),k*(u.y-f.y)),U),n.max.set(Math.min(1.05,f.x+Math.max(R*(h.x-f.x),k*(h.x-f.x))),f.y+Math.max(R*(h.y-f.y),k*(h.y-f.y)),U),n.isEmpty()||!e.intersectsBox(n)))return!1}const g=f.y<u.y?1:-1,y=g>0?u.y:h.y,M=g>0?h.y:u.y,S=Math.ceil(g*f.y/At)*At*g;if(g*(y-S)<=0||Math.abs(f.y-S)<.1||c)return!0;const w=(S-f.y)/(y-f.y),_=(S-f.y)/(M-f.y),x=f.x+Math.min(w*(u.x-f.x),_*(u.x-f.x)),b=f.x+Math.max(w*(h.x-f.x),_*(h.x-f.x)),I=f.z+Math.min(w*(u.z-f.z),_*(u.z-f.z)),A=f.z+Math.max(w*(h.z-f.z),_*(h.z-f.z));for(let L=Math.ceil((I-et-.05)*2/lt);L*lt/2<=A+et+.05;L++){const O=L%2?Yn:0,U=L*lt/2,R=L%2?On+.05:1.66,k=L%2?On+.05:et+.05;if(n.min.set(Math.max(O-R,x),S,Math.max(U-k,I)),n.max.set(Math.min(O+R,b),S,Math.min(U+k,A)),!n.isEmpty()&&e.intersectsBox(n))return!0}return!1}function o(a,l){e.setFromProjectionMatrix(t.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(const{root:c,bounds:u}of i)c.visible=r(a,u,l)}return{track:s,prepare:o}}const it={wood:0,brass:1,floor:2,leather:3,paper:4,foil:5,glass:6,shade:7,lamp:8,vellum:9,spine:10,cloth:11,soffit:12,feather:13,panelling:14,tread:15};class us{constructor(){this.vertices=[],this.normals=[],this.colours=[],this.coordinates=[],this.indices=[],this.grids={},this.frame=new Ie,this.point=new N,this.axis=new N,this.edge=new N}place(e=0,t=0,n=0,s=0,r=0){return this.frame.makeRotationY(s),r&&this.frame.multiply(new Ie().makeRotationZ(r)),this.frame.setPosition(e,t,n),this}vertex([e,t,n],s,r,o,a,l){const c=this.point.set(e,t,n).applyMatrix4(this.frame);this.vertices.push(c.x,c.y,c.z),this.normals.push(s.x,s.y,s.z),this.colours.push((r>>16&255)/255,(r>>8&255)/255,(r&255)/255,o),this.coordinates.push(a,l)}quad(e,t,n,s,r,o=it.wood,a){const l=this.axis.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),c=this.edge.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),u=l.length(),h=c.length();l.cross(c).transformDirection(this.frame);const f=this.vertices.length/3,d=e[0]+e[2]*.7,p=e[1]-e[2],v=a??(u>=h?[[d,p],[d+u,p],[d+u,p+h],[d,p+h]]:[[p,d],[p,d+u],[p+h,d+u],[p+h,d]]);return this.vertex(e,l,r,o,...v[0]),this.vertex(t,l,r,o,...v[1]),this.vertex(n,l,r,o,...v[2]),this.vertex(s,l,r,o,...v[3]),this.indices.push(f,f+1,f+2,f,f+2,f+3),this}grid(e,t,n,s,r){const o=this.vertices.length/3;this.grids[o]={cols:e,rows:t};for(let a=0;a<=t;a++)for(let l=0;l<=e;l++){const c=l/e,u=a/t,[h,f,d]=r(c,u);if(this.vertex(h,this.axis.set(...f).transformDirection(this.frame),n,s,(d==null?void 0:d[0])??c,(d==null?void 0:d[1])??u),l&&a){const p=o+(a-1)*(e+1)+l-1;this.indices.push(p,p+1,p+e+2,p,p+e+2,p+e+1)}}}box(e,t,n,s,r,o,a,l=it.wood){const c=e-s/2,u=e+s/2,h=t-r/2,f=t+r/2,d=n+o/2,p=n-o/2;return this.quad([c,h,d],[u,h,d],[u,f,d],[c,f,d],a,l),this.quad([u,h,p],[c,h,p],[c,f,p],[u,f,p],a,l),this.quad([c,f,d],[u,f,d],[u,f,p],[c,f,p],a,l),this.quad([c,h,p],[u,h,p],[u,h,d],[c,h,d],a,l),this.quad([c,h,p],[c,h,d],[c,f,d],[c,f,p],a,l),this.quad([u,h,d],[u,h,p],[u,f,p],[u,f,d],a,l),this}lathe(e,t,n,s,r,o,a=12,l=!1){const c=u=>{const h=s[Math.max(0,u-1)],f=s[Math.min(s.length-1,u+1)];return[f[0]-h[0],h[1]-f[1]]};for(let u=1;u<s.length;u++){const[h,f]=s[u-1],[d,p]=s[u],v=[d-h,f-p],m=l?c(u-1):v,g=l?c(u):v,y=this.vertices.length/3;for(let M=0;M<=a;M++){const S=M*Ct/a,w=Math.sin(S),_=Math.cos(S);if(this.axis.set(w*m[0],m[1],_*m[0]).transformDirection(this.frame),this.vertex([e+w*f,t+h,n+_*f],this.axis,r,o,M/a,h),this.axis.set(w*g[0],g[1],_*g[0]).transformDirection(this.frame),this.vertex([e+w*p,t+d,n+_*p],this.axis,r,o,M/a,d),M){const x=y+(M-1)*2;this.indices.push(x,x+2,x+3,x,x+3,x+1)}}}return this}handrail(e,t,n,s,r,o,a,l,c,u=0){const h=s/Ct,f=Math.hypot(n,h),d=this.vertices.length/3;for(let p=0;p<=a;p++){const v=u+o+(Ct-o*2)*p/a,m=Math.sin(v),g=Math.cos(v);for(let y=0;y<=l;y++){const M=y*Ct/l,S=Math.cos(M),w=Math.sin(M),_=this.axis.set(-g*S-m*w*h/f,w*n/f,-m*S+g*w*h/f);if(this.vertex([e-n*g+r*_.x,t+h*v+r*_.y,-n*m+r*_.z],_,c,it.brass,v*f,M*r),p&&y){const x=d+(p-1)*(l+1)+y-1;this.indices.push(x,x+1,x+l+2,x,x+l+2,x+l+1)}}}}orb(e,t,n,s,r,o,a=12){const l=Array.from({length:a+1},(c,u)=>[-Math.cos(u*Math.PI/a)*s,Math.sin(u*Math.PI/a)*s]);return this.lathe(e,t,n,l,r,o,a*2)}bake(e){const t=new an;return e&&(t.userData.chartEnd=this.indices.length,e(this)),t.userData.grids=this.grids,t.setAttribute("position",new Tt(new Float32Array(this.vertices),3)),t.setAttribute("normal",new Tt(new Float32Array(this.normals),3)),t.setAttribute("pigment",new Tt(new Float32Array(this.colours),4)),t.setAttribute("uv",new Tt(new Float32Array(this.coordinates),2)),t.setAttribute("illumination",new Tt(new Float32Array(this.vertices.length/3*2),2)),t.setIndex(this.indices),t.computeBoundingSphere(),t}}const xi=2048;function Jy(i){var h;const e=[],t=new N,n=new N,s=new N;function r(f,d,p,v,m=70){const g=Math.max(2,Math.ceil(p*m)),y=Math.max(2,Math.ceil(v*m));e.push({group:f,first:d,x:0,y:0,w:g,h:y})}const o=i.map((f,d)=>{var M;const{position:p,pigment:v}=f.attributes,m=new Float32Array(p.count*2);f.setAttribute("illumination",new Tt(m,2));const g=f.index.array,y=f.userData.chartEnd??g.length;for(let S=0;S<y;S+=6){const w=g[S],_=(M=f.userData.grids)==null?void 0:M[w];if(_)S+=6*(_.cols*_.rows-1);else if(g[S+1]!==w+1||g[S+5]!==w+3)continue;t.fromBufferAttribute(p,w),n.fromBufferAttribute(p,w+(_?_.cols:1)),s.fromBufferAttribute(p,w+(_?(_.cols+1)*_.rows:3));const x=t.distanceTo(n),b=t.distanceTo(s);x*b<.002||v.getW(w)===it.brass||r(d,w,x,b)}return m});for(let f=0;f<so.length*hr;f++)r(-1,f,Po*ss,Bt,144);const a=[];let l=1,c=1,u=0;e.sort((f,d)=>d.h-f.h||d.w-f.w);for(const f of e){if(l+f.w+2>xi&&(c+=u+2,l=1,u=0),c+f.h+1>xi)throw new Error("Gallery light map overflow.");if(f.x=l,f.y=c,l+=f.w+2,u=Math.max(u,f.h),f.group<0){a[f.first]=f;continue}const d=f.x/xi,p=f.y/xi,v=(f.x+f.w)/xi,m=(f.y+f.h)/xi,g=(h=i[f.group].userData.grids)==null?void 0:h[f.first],y=o[f.group];if(!g)y.set([d,p,v,p,v,m,d,m],f.first*2);else{let M=f.first*2;for(let S=0;S<=g.rows;S++)for(let w=0;w<=g.cols;w++)y[M++]=d+(v-d)*w/g.cols,y[M++]=p+(m-p)*S/g.rows}}return{charts:e,shelves:a}}const Vi=3679004,ol=7422250,Ui=1133633,To=599841,fn=11697213,Ph=14264420,ii=9066796,{brass:Rt}=it,es=1.01;function Lh(i,e,t,n,s,r=!1){const o=[[-t*Tn,e,-t],[t*Tn,e,-t],[n*Tn,e,-n],[-n*Tn,e,-n]];i.quad(o[0],o[1],o[2],o[3],s,r?it.floor:it.wood)}const Ky=[[.079,.013],[.092,.013],[.1,.0075],[.15,.0072],[.2,.0088],[.236,.0118],[.25,.0085]],Qy=[[.248,.008],[.253,.0125],[.262,.0178],[.272,.0208],[.281,.0216],[.29,.0208],[.3,.0178],[.309,.0125],[.314,.008]],$y=[[.312,.0085],[.326,.0118],[.362,.0088],[.42,.0072],[.462,.0075],[.47,.0125],[.489,.0125]],eb=[[.079,.045],[.098,.045],[.106,.038],[.115,.031],[.13,.0275],[.146,.0285],[.156,.0275],[.166,.022],[.18,.0195]],tb=[[.41,.0195],[.424,.022],[.436,.0285],[.448,.031],[.459,.027],[.47,.0275],[.481,.036],[.49,.044]];function nb(i,e){const t=et*Tn*2;i.box(0,-.106,-et,t+.015,At-vt,.032,To),i.box(0,.028,-et,t+.04,.084,.082,Ui),i.box(0,.073,-et,t+.036,.011,.086,fn,Rt),i.box(0,.509,-et,t+.028,.04,.052,fn,Rt),e?(i.box(0,-.166,-et,t+.02,.014,.057,fn,Rt),i.box(0,-.19,-et,t+.04,.034,.082,Ui),i.box(0,-.024,-et,t+.022,.024,.066,ol),i.box(0,.536,-et,t+.041,.022,.077,Vi),i.box(0,.48,-et,t+.02,.02,.027,ii,Rt),i.box(0,.16,-et,t+.012,.015,.018,ii,Rt)):i.box(0,.536,-et,t+.041,.022,.077,Vi);for(let n=-4;n<4;n++){const s=n*t/8;e?n===-4||n===0?(i.lathe(s,0,-et,eb,fn,Rt,18,!0),i.lathe(s,0,-et,[[.18,.0195],[.41,.0195]],fn,Rt,10),i.lathe(s,0,-et,tb,fn,Rt,18,!0),i.lathe(s,0,-et,[[.187,.022],[.397,.022]],Ui,it.wood,8),n===-4&&(i.lathe(s,0,-et,[[.52,.055],[.55,.055],[.569,.028],[.58,.03]],fn,Rt),i.orb(s,.6,-et,.044,1599573,it.glass,7),i.lathe(s,0,-et,[[.63,.025],[.643,.01]],Ph,Rt))):(i.lathe(s,0,-et,Ky,ii,Rt,10,!0),i.lathe(s,0,-et,Qy,Ph,Rt,14,!0),i.lathe(s,0,-et,$y,ii,Rt,10,!0)):(n%2===0&&i.box(s,.29,-et,.021,.44,.018,ii,Rt),n===-4&&i.orb(s,.6,-et,.05,1599573,it.glass,4))}}function P0(i,e){const t=Ht*Tn*2,n=qt-Ht;for(let s=0;s<=hr;s++){const r=Ia+Oa*s;i.box(0,r-.018,-qt+(n+.051)/2,t,.036,n+.051,ol),e&&(i.box(0,r-.016,-Ht+.051,t,.007,.007,fn,Rt),i.box(0,r-.039,-Ht+.017,t,.01,.041,Vi),i.box(0,r-.002,-Ht+.05,t,.004,.008,9723961))}}function ib(){const i=new us;return P0(i,!0),i.bake()}function sb(i,e){const t=Ht*Tn*2;i.box(0,vt/2,-qt+.009,qt*Tn*2+.012,vt,.02,1117705),i.box(0,.071,-Ht-.085,t,.142,.2,To),i.box(0,vt-.1,-Ht-.08,t,.2,.198,Ui),e&&(i.box(0,.035,-Ht+.025,t,.065,.066,Vi),i.box(0,.069,-Ht+.028,t,.008,.052,ii,Rt),i.box(0,vt-.068,-Ht,t,.074,.151,Vi),i.box(0,vt-.106,-Ht,t,.014,.12,fn,Rt),i.box(0,vt-.013,-Ht,t,.025,.19,ol)),P0(i,e);for(const n of[-1,1]){const s=n*(t/2-.053);if(i.box(s,vt/2,-Ht-.065,.113,vt,.27,Ui),e){i.box(s,1.19,-Ht+.074,.08,2.076,.011,To);for(let r=-1;r<=1;r++)i.box(s+r*.031,1.19,-Ht+.081,r===0?.018:.005,2.065,.009,r?fn:Ui,r?Rt:it.wood);for(const r of[.08,vt-.083])i.box(s,r,-Ht+.025,.168,.166,.158,Vi),i.box(s,r,-Ht+.1,.142,.122,.023,ii,Rt),i.box(s,r,-Ht+.113,.117,.098,.012,Ui)}}}function rb(i,e){const t=qt*Tn;for(const n of[-1,1]){const s=n*(es+t)/2;if(i.box(s,vt/2,-qt+.057,t-es,vt,.116,Ui),i.box(s,.08,-qt+.13,t-es,.16,.061,Vi),i.box(n*(es+.034),1.09,-qt+.088,.11,2.18,.17,ol),i.box(n*(es+.065),1.09,-qt+.181,.013,2.18,.022,fn,Rt),e){i.box(n*(es-.012),1.09,-qt+.099,.028,2.18,.201,Vi);for(const[r,o]of[[.56,.671],[1.537,1.15]]){i.box(s,r,-qt+.111,.368,o,.037,To);for(const a of[-1,1])i.box(s+a*.183,r,-qt+.139,.014,o,.014,ii,Rt),i.box(s,r+a*o/2,-qt+.139,.382,.014,.014,ii,Rt)}}}i.box(0,vt-.108,-qt+.1,t*2,.22,.24,To),i.box(0,vt-.106,-qt+.235,t*2,.082,.05,Ui),i.box(0,vt-.218,-qt+.102,es*2+.22,.022,.25,fn,Rt)}function ob(i,e){for(const t of[-1,1]){const n=t*Un;if(i.orb(n,bn,0,.116,16772532,it.lamp,e?18:5),i.lathe(n,bn,0,[[.096,.055],[.137,.023],[.153,.011],[.45,.009],[.49,.061],[.51,.067]],ii,Rt),e){const s=[[.085,.067],[.093,.071],[.105,.064],[.111,.047],[.137,.031],[.142,.019],[.165,.019]];i.lathe(n,bn,0,s,fn,Rt,24),i.lathe(n,bn,0,[[-.157,.004],[-.132,.014],[-.125,.021],[-.12,.027],[-.109,.047]],fn,Rt,16),i.lathe(n,bn,0,[[.203,.017],[.294,.017]],fn,Rt),i.lathe(n,bn,0,[[.4,.023],[.455,.035],[.487,.088],[.492,.119],[.51,.119]],fn,Rt,24);for(let r=0;r<6;r++){i.place(n,bn,0,En*r+.18);for(let o=0;o<14;o++){const a=(l,c)=>{const u=c*Math.PI/14;return[l*.0021,-.118*Math.cos(u),.118*Math.sin(u)]};i.quad(a(-1,o),a(1,o),a(1,o+1),a(-1,o+1),fn,Rt)}i.quad([-.028,.107,.049],[0,.075,.091],[.028,.107,.049],[0,.136,.034],8226369,Rt)}i.place()}}}function Ch(i){const e=new us;for(let t=0;t<6;t++)e.place(0,0,0,-t*En),Lh(e,0,et,qt+.002,9463116,!0),Lh(e,vt,qt+.002,et,2117185),nb(e,i),i&&(e.box(0,.002,-et-.114,(et+.114)*2*Tn,.003,.044,4139034),e.box(0,.004,-et-.114,(et+.114)*2*Tn,.002,.009,fn,Rt),e.box(0,vt-.023,-et-.074,(et+.074)*2*Tn,.049,.12,Vi),e.box(0,vt-.053,-et-.102,(et+.102)*2*Tn,.012,.052,ii,Rt)),t%3?sb(e,i):rb(e,i);return e.place(),ob(e,i),e.bake()}const Of=-.3,L0=.214,ws=(i,e=0)=>[.024*i+.039*i*Math.abs(i)+e,L0*i-e*.4,-.039*i+Math.abs(e)*.64];function C0(i,e=0){for(let n=0;n<12;n++){const s=n/12,r=(n+1)/12,o=(a,l)=>{const[c,u,h]=ws(a,l*(.0031-.00262*a));return[c,u,h+9e-4]};i.quad(o(s,-1),o(s,1),o(r,1),o(r,-1),15125656,it.feather,[[0,.5],[0,.5],[0,.5],[0,.5]])}for(const n of[-1,1]){const s=(r,o=!1)=>ws(r+.128*(1-r)*Math.min(1,(r-.202)*31),(n<0?-.0235:.0175)*Math.pow(Math.max(0,Math.sin(Math.PI*(r-.202)/.798)),.64)*(o?.49:1));for(let r=0;r<32;r++){const o=.202+.798*r/32,a=.202+.798*(r+1)/32;i.quad(ws(o),s(o),s(a,(r+n*3)%9===1),ws(a),n<0?13876614:15853267,it.feather,[[0,o],[1,o],[1,a],[0,a]])}}e&&ab(i,e)}function ab(i,e){const n=(r,o)=>{const a=o/8*Math.PI*2,[l,c,u]=ws(r),h=Math.min(1,Math.max(.12,(r-e)/.055)),f=(.0033-.0024*Math.max(0,r))*h;return[l+f*Math.cos(a),c,u+f*Math.sin(a)]},s=[e,e+.012,e+.03,e+.055,-.06,0,.1,.2,.32,.5];for(let r=1;r<s.length;r++)for(let o=0;o<8;o++){const a=s[r-1],l=s[r];i.quad(n(a,o+1),n(a,o),n(l,o),n(l,o+1),r<3?2364943:15125656,it.feather,[[0,.5],[0,.5],[0,.5],[0,.5]])}}const lb=()=>ws(Of),cb=i=>ws(Of+i/L0);function fb(){const i=new us;C0(i,Of);const e={value:-1},t=new Ft({side:dn,uniforms:{lip:e},vertexShader:`
      attribute vec4 pigment;
      varying vec3 ink, norm;
      varying vec2 coords;
      varying float height;
      void main(){
        height=position.y;
        ink=pigment.rgb;
        coords=uv;
        norm=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 ink, norm;
      varying vec2 coords;
      varying float height;
      uniform float lip;
      void main(){
        if(height<lip)discard;
        vec3 n=normalize(norm);
        if(!gl_FrontFacing)n=-n;
        // The same barbs as on the quill in the well, under the lamp
        // that lights the hand.
        float vane=coords.y*.91+coords.x*(.058-.035*coords.y);
        float barbs=sin(vane*1460.)*(1.-smoothstep(.0009,.0028,fwidth(vane)));
        vec3 base=ink*(.97+.03*barbs+.022*sin(vane*61.+4.*coords.x)-.16*coords.x);
        float key=.5+.5*dot(n,normalize(vec3(-.61,.74,.59)));
        gl_FragColor=vec4(base*mix(vec3(.72,.58,.41),vec3(1.09,1.01,.86),smoothstep(.15,.8,key)),1.);
      }
    `}),n=new Lt(i.bake(),t);return n.matrixAutoUpdate=!1,n.visible=!1,{mesh:n,place(s,r){e.value=r,n.matrix.copy(s),n.matrixWorldNeedsUpdate=!0},dispose(){n.removeFromParent(),n.geometry.dispose(),t.dispose()}}}const ga=1.098,mi=1592128,va=796964,Nh=1524537,un=6502691,Zt=11367736,{brass:Pt,floor:Dh}=it,xa=At/kn,rr=Ct/kn,ys=za*At/Ct;function It(i,e,t){return[Yn-e*Math.cos(i),t,-Math.sin(i)*e]}function ub(i){const e=new us;for(let t=0;t<kn;t++){const n=t*rr,s=t*xa,r=On,o=sc,a=4,l=u=>o+u*(r-o);e.grid(a,1,9723969,it.tread,(u,h)=>[It(n+rr*u,l(h),s),[0,1,0]]),e.quad(It(n,o,s),It(n,r,s),It(n,r,s-xa),It(n,o,s-xa),mi);const c=u=>s-xa*(1-u)-cd;e.grid(3,a,7490099,it.soffit,(u,h)=>{const f=n+h*rr,d=At/Ct;return[It(f,l(u),c(h)),[d*Math.sin(f),-l(u),-d*Math.cos(f)]]});for(const u of[o,r])e.grid(a,1,mi,it.wood,(h,f)=>{const d=n+h*rr,p=s+(c(h)-s)*f;return[It(d,u,p),[-Math.cos(d),0,-Math.sin(d)],[d*u,p]]}),e.grid(a,1,Zt,Pt,(h,f)=>{const d=n+h*rr,p=c(h)+.016*(1-f);return[It(d,u+(u===o?-.0015:.0015),p),[-Math.cos(d),0,-Math.sin(d)],[d*u,p]]});e.quad(It(n,o,s+.001),It(n,r,s+.001),It(n+.019,r,s+.001),It(n+.019,o,s+.001),Zt,Pt),e.quad(It(n-.001,o,s),It(n-.001,o,s-.018),It(n-.001,r,s-.018),It(n-.001,r,s),Zt,Pt);for(const u of[rc,Qr]){const h=u===Qr;if(h&&t===0)continue;const[f,,d]=It(n+za,u,s),p=s+ys;if(h&&(t===1||t===kn-1))e.lathe(f,p,d,[[-ys,.051],[.009-ys,.051],[.018-ys,.046],[.049,.043],[.079,.032],[.142,.03],[.192,.024],[.561,.024],[.608,.036],[.632,.03],[.709,.026],[.738,.04],[.766,.023]],Zt,Pt,18),e.lathe(f,p,d,[[.18,.025],[.202,.028],[.529,.028],[.574,.025]],mi,it.wood),e.orb(f,p+.78,d,.043,1799513,it.glass,8);else{const v=h?.026:.016;e.lathe(f,p,d,[[-ys,v],[.009-ys,v],[.017-ys,v*.82],[.052,.016],[.091,.013],[.24,.01],[.372,.0115],[.386,.011],[.394,.018],[.408,.0232],[.42,.0245],[.432,.0232],[.446,.018],[.454,.011],[.47,.0125],[.669,.011],[.693,.025]],Zt,Pt,12,!0)}}}for(const t of[rc,Qr]){const n=t===Qr?rr:0,s=n?za:0;e.handrail(Yn,.699,t,At,.023,n,kn*5,12,12814403,s),e.handrail(Yn,.634,t,At,.008,n,kn*3,6,10380855,s)}return e.bake()}function Ih(i,e,t,n,s,r){for(const o of[-1,1])i.box(e+o*(n/2+.04),t,r,.08,s+.16,.084,un),i.box(e,t+o*(s/2+.04),r,n,.08,.084,un),i.box(e+o*(n/2+.011),t,r+.05,.018,s+.052,.026,Zt,Pt),i.box(e,t+o*(s/2+.011),r+.05,n+.004,.018,.026,Zt,Pt),i.box(e+o*(n/2+.073),t,r+.044,.009,s+.151,.013,Zt,Pt),i.box(e,t+o*(s/2+.073),r+.044,n,.009,.013,Zt,Pt)}function hb(i){const e=new us,t=lt/2-qt,n=Yn+On+.066,s=In-.09,r=1.055,o=t-.002,a=Yn-On-.06,l=(f,d,p,v)=>e.quad([f,-.003,v],[d,-.003,v],[d,-.003,p],[f,-.003,p],5256220,Pt);l(a-.023,a+.023,-t,t);for(const f of[-1,1]){const d=f*o,p=f*(t+.025);l(s,n,Math.min(d,p),Math.max(d,p))}for(const f of[0,vt]){const d=On+.01;for(let g=0;g<48;g++){const y=g*Ct/48,M=(g+1)*Ct/48,S=w=>(On+.06)/Math.max(Math.abs(Math.cos(w)),Math.abs(Math.sin(w)));e.quad(It(y,d,f),It(M,d,f),It(M,S(M),f),It(y,S(y),f),f?Nh:8873032,f?it.wood:Dh),f||e.quad(It(y,d,.002),It(M,d,.002),It(M,d+.018,.002),It(y,d+.018,.002),Zt,Pt),f||e.quad(It(y,d,0),It(M,d,0),It(M,d,vt-At),It(y,d,vt-At),mi)}const p=a,v=f?it.wood:Dh,m=f?Nh:8873032;e.quad([s,f,o],[p,f,o],[p,f,-o],[s,f,-o],m,v);for(const g of[-1,1]){const y=(On+.06)*g,M=g<0?y:o*g,S=g<0?o*g:y;e.quad([p,f,M],[n,f,M],[n,f,S],[p,f,S],m,v)}}e.box(n,vt/2,0,.09,vt,2*t,1263165,it.panelling);const c=.407,u=Nn+c,h=Nn-c;for(const f of[-1,1])e.box((n+r)/2,vt/2,f*t,n-r,vt,.089,mi,it.panelling),e.box((In-.021-1.56)/2,vt/2,f*t,1.56+In-.021,vt,.083,va),e.box(n-.05,.122,f*(t/2),.06,.24,t,un),e.box(n-.05,.246,f*(t/2),.05,.014,t,Zt,Pt),e.box(r+.018,1.08,f*(t-.057),.04,2.16,.034,Zt,Pt);e.box(In-.054,vt/2,(h-t)/2,.108,vt,t+h,mi,it.panelling),e.box((ga+n)/2,vt/2,h-.043,n-ga+.052,vt,.086,mi,it.panelling),e.box(ga+.055,vt/2,h-.046,.11,vt,.096,mi);for(const f of[-1,1]){const d=f<0?In:ga;e.box(d+f*.051,vt/2,(u+t)/2,.101,vt,t-u,mi),e.box(d+f*.051,2.239,Nn,.101,.322,2*c,mi),e.box(d+f*.724,1.053,Nn,.072,2.135,.874,f<0?7688757:va),e.box(d+f*.364,-.025,Nn,.736,.066,.885,un),e.box(d+f*.364,2.102,Nn,.736,.062,.885,va);for(const p of[-1,1])e.box(d+f*.362,1.04,Nn+p*(c+.022),.754,2.08,.06,va);{e.place(d,0,Nn,-f*Math.PI/2),Ih(e,0,1.028,.806,2.04,.04);for(const p of[-1,1])e.box(.399*p,.059,-.33,.021,.12,.65,un),e.box(.396*p,.125,-.33,.026,.009,.65,Zt,Pt),e.box(.361*p,1.02,-.671,.014,2.04,.015,un);e.place()}}e.place(In,0,0,Math.PI/2);{Ih(e,0,br,wi,Mi,.05);const f=wi/2,d=br-Mi/2,p=d+Mi;e.quad([-f,d,.048],[f,d,.048],[f,p,.048],[-f,p,.048],2445389,it.glass)}return e.bake(f=>{pb(f,n-.045,-t+.0445,h-.086),db(f,t-.0415),mb(f)})}function uo(i,e,t,n){const s=(t-e)/n;for(let o=0;o<n;o++){const a=e+s*(o+.5);for(const[l,c]of[[.295,.875],[.928,2.249]]){const u=(v,m)=>{const g=s/2-.035-v,y=l+v,M=c-v;return[[a-g,y,m],[a+g,y,m],[a+g,M,m],[a-g,M,m]]},h=u(0,3e-4),f=u(.012,.009),d=u(.017,.009),p=u(.031,3e-4);for(let v=0;v<4;v++){const m=(v+1)%4;i.quad(h[v],h[m],f[m],f[v],1392951),i.quad(f[v],f[m],d[m],d[v],6640176,Pt),i.quad(d[v],d[m],p[m],p[v],798247)}}}const r=(e+t)/2;i.box(r,.901,.005,t-e,.024,.01,1720630),i.box(r,2.331,.006,t-e,.09,.012,un),i.box(r,2.28,.006,t-e,.011,.011,9793600,Pt)}function db(i,e,t){const n=wi/2+.081;i.place(In,0,0,Math.PI/2),uo(i,n,e,3),uo(i,-.924,-n,1);for(const[s,r]of[[n,e],[-.924,-n]]){const o=(s+r)/2;i.box(o,.122,.007,r-s,.24,.018,un),i.box(o,.246,.005,r-s,.014,.018,Zt,Pt)}i.place()}function pb(i,e,t,n){i.place(e,0,0,-Math.PI/2),uo(i,t+.019,n-.019,5),i.place(0,0,t),uo(i,1.13,e-.014,2),i.place(0,0,n,Math.PI),uo(i,-e+.014,-1.211,2)}function mb(i){const e=Lo,t=12751441;i.place(In,0,Nn,Math.PI/2),i.box(0,e-.032,-.399,.812,.064,.576,7357477),i.box(0,e-.021,-.111,.807,.007,.009,t,Pt),i.box(0,e-.056,-.113,.801,.012,.012,un),i.box(0,e-.112,-.167,.757,.094,.054,5320474),i.box(0,e-.152,-.137,.723,.004,.006,Zt,Pt);for(const f of[-1,1])i.box(.343*f,e-.156,-.37,.055,.202,.451,un),i.box(.335*f,1.538,-.677,.031,1.033,.03,un),i.box(.311*f,1.538,-.678,.005,1.034,.028,Zt,Pt),i.box(.395*f,1.039,-.395,.011,.039,.555,un),i.box(.393*f,1.06,-.393,.015,.004,.557,Zt,Pt);i.box(0,1.119,-.68,.658,.018,.024,un),i.box(0,1.137,-.679,.63,.004,.022,Zt,Pt);const{foot:n,head:s,low:r,high:o,half:a}=Ms,l=(f,d,p=0)=>[f,e+xe(r,o,d)+p,xe(n,s,d)],c=(f,d,p,v,m,g,y)=>i.quad(l(f,p,m),l(d,p,m),l(d,v,m),l(f,v,m),g,y);c(-a,a,0,1,0,7357477,it.wood),c(-a+.03,a-.03,.055,.945,.0012,1004094,it.leather);for(const f of[.012,.018]){const d=a-.03-f,p=.055+f/.4,v=.945-f/.4;for(const m of[-1,1])c(m*d-9e-4,m*d+9e-4,p,v,.0019,t,Pt);c(-d,d,p,p+.0045,.0019,t,Pt),c(-d,d,v-.0045,v,.0019,t,Pt)}i.quad([-a,e,n],[a,e,n],l(a,0),l(-a,0),un),i.quad([a,e,s],[-a,e,s],l(-a,1),l(a,1),un);for(const f of[-1,1]){const d=[[f*a,e,s],[f*a,e,n],l(f*a,0),l(f*a,1)];f>0&&d.reverse(),i.quad(...d,un)}i.box(0,e+r+.006,n+.003,2*a,.026,.011,un),i.box(0,e+r+.0195,n+.003,2*a-.004,.0015,.007,Zt,Pt);const u=e+dr;i.box(0,e+dr/2,(s-.687)/2,.79,dr,s+.687,6043680),i.box(0,u-.004,s+.002,.79,.004,.003,Zt,Pt);const h=po;i.lathe(h.x,u,h.z,[[0,.047],[.006,.05],[.012,.048],[.015,.036]],Zt,Pt,16),i.lathe(h.x,u,h.z,[[.014,.035],[.019,.042],[.025,.044],[.063,.041],[.067,.038],[.081,.024]],731431,it.glass,10),i.lathe(h.x,u,h.z,[[.025,.045],[.027,.045],[.028,.044]],Zt,Pt,10),i.lathe(h.x,u,h.z,[[.062,.042],[.065,.042],[.066,.04]],Zt,Pt,10),i.lathe(h.x,u,h.z,[[.086,.019],[.086,0]],530457,it.shade,16),i.lathe(h.x,u,h.z,[[.08,.025],[.086,.024],[.088,.029],[.096,.029],[.096,.018],[.074,.016]],t,Pt,16),i.place(In+h.z,u+.083,Nn-h.x,Math.PI/2),C0(i)}const Oh=[7616042,2379325,7228209,6635820,2967867,1784115,4859173,4143153,8934193,4929059,1653554,6370085,3360832,4857889,2108720,9852979,7819307,6043682,5128228];function gb(i,e,t,n){const s=e/2,r=n/2,o=s-ro;i.box(0,0,0,2*o,t-.013,n-.023,14731160,it.paper);for(const a of[-1,1])i.box(a*(s-ro/2),0,-.004,ro,t,n-.008,1462852,it.leather);return i.box(0,0,r-.013,s*1.91,t-.008,.012,3351320,it.leather)}function N0(i,e,t,n,s,r){const o=e/2,a=n/2,l=r===0?[[0,0],[1,0]]:[[0,-.004],[.012,.001],[.025,0]];if(r){if(r>1)for(const h of[.13,.302,.608,.854])l.push([h-.019,0],[h-.008,.0022],[h+.008,.0022],[h+.019,0]);l.push([.975,0],[.988,.001],[1,-.004])}const c=[1,5,12][r];function u(h,f){const d=h/c*2-1;return[o*d,-.177+l[f][0]*t,a+l[f][1]-(r?.009*d*d:0)]}for(let h=1;h<l.length;h++)for(let f=0;f<c;f++){const d=l[h-1][0],p=l[h][0];i.quad(u(f,h-1),u(f+1,h-1),u(f+1,h),u(f,h),s,it.spine,[[f/c,d],[(f+1)/c,d],[(f+1)/c,p],[f/c,p]])}if(r)for(const h of[0,l.length-1])for(let f=0;f<c;f++){const d=u(f,h),p=u(f+1,h),v=[p[0],p[1],a-.015],m=[d[0],d[1],a-.015];h?i.quad(d,p,v,m,s,it.leather):i.quad(p,d,m,v,s,it.leather)}}function vb(i){const e=new us,t=Po-.002;return i&&gb(e,t,Bt,Wi),N0(e,t,Bt,Wi,2379844,i),e.bake()}function zh(i,e){const t=new No(e,i.books,pr),n=new Ns(new Float32Array(pr*4),4);e.setAttribute("binding",n);const s=new Ns(new Float32Array(pr*4),4);return e.setAttribute("chart",s),{mesh:t,style:n,chart:s}}function ya(i,e,t,n=!1){const s=as(410),r=yp(),{mesh:o,style:a,chart:l}=zh(i,vb(e)),c=new Map,u=[],h=new Wt;let f=0;for(const A of so)for(let L=0;L<hr;L++){let O=0;for(let U=0;U<ss;U++){const R=s();(U===0||R>.54)&&(O=Oh[Math.floor(s()*Oh.length)]);const k=.82+s()*.39,q=(s()-.5)*.08,X=(s()-.5)*.006+(s()-.34)*.012,j=(s()-s())*.008,D=el(A,tl(U),af(L),Ht+Wi/2+X);h.position.set(D.x,D.y,D.z),h.rotation.set(0,-A*En+j,0,"YXZ"),h.updateMatrix(),o.setMatrixAt(f,h.matrix);const Z=t==null?void 0:t[so.indexOf(A)*hr+L];Z&&l.setXYZW(f,(Z.x+Z.w*U/ss)/xi,Z.y/xi,Z.w/ss/xi,Z.h/xi);const K=r({wall:A,row:L,column:U});u.push(K),a.setXYZW(f,(O>>16)*(k+q)/255,(O>>8&255)*k/255,(O&255)*(k-q)/255,K),c.set(ts({wall:A,row:L,column:U}),f++)}}const d=e?ss*hr:pr,p=e?so.map((A,L)=>{const O=k=>{const q=d*k.itemSize;return new Ns(k.array.subarray(L*q,(L+1)*q),k.itemSize)},U=o.geometry.clone();U.setAttribute("binding",O(a)),U.setAttribute("chart",O(l));const R=new No(U,i.books,d);return R.instanceMatrix=O(o.instanceMatrix),R.computeBoundingSphere(),R.boundingSphere.radius+=.08,R}):[o],v=A=>{p[Math.floor(A/d)].instanceMatrix.needsUpdate=!0},m=o.instanceMatrix.array.slice(),g=new Map,y=a.array.slice(),M=u.slice();function S(){const A=new us;N0(A,Po-.002,Bt,Wi,2379844,e);const L=zh(i,A.bake());return L.mesh.visible=!1,L.mesh.frustumCulled=!1,L.mesh.count=0,L}const w=n?S():void 0;let _;const x=A=>c.get(ts(A)),b=A=>{const L=x(A);o.setMatrixAt(L,g.has(L)?Fh(A,M[L]):new Ie().fromArray(m,L*16)),v(L)};function I(A){for(let L=0;L<pr;L++)a.setW(L,M[L]);for(const L of A)a.setW(x(L),-2);for(const L of p)L.geometry.attributes.binding.needsUpdate=!0}return{cases:p,reserve:I,glints:w==null?void 0:w.mesh,appearance(A){const L=x(A);return new rt(a.getX(L),a.getY(L),a.getZ(L),M[L])},lightAt(A){return new rt().fromBufferAttribute(l,x(A))},at(A){const L=x(A);return g.has(L)?Fh(A,M[L]):new Ie().fromArray(m,L*16)},fill(A,L){const O=Array.from(g.values());g.clear(),a.array.set(y);for(let U=0;U<M.length;U++)M[U]=u[U];for(let U=0;U<A.length;U++){const R=A[U],k=x(R),q=xp((L==null?void 0:L[U])??String(k)),X=as(44441+q*357673),j=.3+X()*.152;g.set(k,R),M[k]=128+q,a.setXYZW(k,.034+.068*X(),j,j*(.59+.28*X()),M[k])}for(const U of[...O,...A])b(U);if(w){const U=w.mesh;U.count=0;for(const R of g.keys()){const k=U.count++;U.instanceMatrix.copyAt(k,o.instanceMatrix,R),w.style.copyAt(k,a,R),w.chart.copyAt(k,l,R)}U.instanceMatrix.needsUpdate=w.style.needsUpdate=w.chart.needsUpdate=!0}I([])},pull(A,L){if(_&&b(_),A){const O=x(A);o.getMatrixAt(O,h.matrix),h.matrix.multiply(new Ie().makeTranslation(0,0,L)),o.setMatrixAt(O,h.matrix),v(O)}_=A}}}function Fh(i,e=128){const t=bp(e),n=el(i.wall,tl(i.column),af(i.row),Ht+Wi/2+t);return new Ie().compose(new N(n.x,n.y,n.z),new _t().setFromAxisAngle(new N(0,1,0),-i.wall*En+.011*Math.sin(e)),new N(1,1,1))}const _s=16,ja=8;function Ir(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{alpha:!1})}function Us(i){return D0(i.canvas)}function D0(i){const e=new fg(i);return e.minFilter=qn,e.magFilter=jt,e.anisotropy=4,e}function xb(){const t=Ir(1280,960);t.fillStyle="white",t.fillRect(0,0,4*320,2*480);for(let n=0;n<8;n++){t.save(),t.translate(n%4*320,Math.floor(n/4)*480),t.fillStyle="#432915",t.font='italic 12px "Crimson Pro", serif',t.textAlign="center",t.fillText("The Library of Babel",320/2,30),t.strokeStyle=t.fillStyle,wt(t,320/2,458,5);for(const r of[-1,1])kt(t,320/2+r*10,458,320/2+r*29,458,.75);t.fillRect(37,37,246,.75),t.fillStyle="#24170e",t.font='9.5px "Crimson Pro", serif';const s=hd("Babel",n+3).split(`
`);for(const[r,o]of s.entries())t.save(),t.translate(320/2,53+r*388/(Ep-1)),t.scale(252/t.measureText(o).width,1),t.fillText(o,0,0),t.restore();t.restore()}return Us(t)}function kt(i,e,t,n,s,r=1){i.lineWidth=r,i.beginPath(),i.moveTo(e,t),i.lineTo(n,s),i.stroke()}function wt(i,e,t,n,s=6,r=.38){i.beginPath();for(let o=0;o<=s*2;o++){const a=o/(s*2)*Ct,l=(o%2?r:1)*n;i.lineTo(e+Math.sin(a)*l,t-Math.cos(a)*l)}i.fill()}function tn(i,e,t,n,s,r=1,o=0){i.lineWidth=r,i.beginPath();for(let a=0;a<=s;a++){const l=a/s*Ct+o;i.lineTo(e+Math.sin(l)*n,t-Math.cos(l)*n)}i.closePath(),i.stroke()}function yb(){const e=Tp,t=Ir(1856,e),n=as(1717);let s=0,r=0;for(let o=0;o<e/2;o++){r||(r=6+Math.floor(n()*5),s=n()-.5);const a=155+63*s+(n()-.5)*81-(r===1?77:r===2?24:0);r--,t.fillStyle="rgb("+a+",0,0)",t.fillRect(0,o*2,1856,2),t.strokeStyle="rgba(35,0,0,.76)",kt(t,0,o*2,1856,o*2+1.24*(n()-.5),.88)}t.globalCompositeOperation="lighter";for(const[o,a]of[["#0000cb",2.75],["#00f400",0]]){t.save(),t.translate(1856/2+a,e/2+a),t.fillStyle=t.strokeStyle=o;for(const l of[-1,1]){for(const c of[136,151])kt(t,-1856/2+67,l*c,1856/2-67,l*c,4);for(const c of[1856/2-68,1856/2-83])kt(t,l*c,-151,l*c,151,4);for(let c=0;c<810;c+=28)wt(t,l*c,-167,4,6,.8),wt(t,l*c,167,4,6,.8);for(let c=0;c<2;c++){const u=l*(285+c*338);tn(t,u,0,27,6,4),wt(t,u,0,15);for(const h of[-1,1])kt(t,u+h*45,0,u+h*135,0,3),wt(t,u+h*149,0,7,4)}wt(t,810*l,0,29,8,.23)}tn(t,0,0,109,6,4),tn(t,0,0,96,6,3),tn(t,0,0,72,48,3),wt(t,0,0,61,8,.28),t.restore()}return Us(t)}function bb(){const i=Ir(_s*96,ja*384),e=as(451),t=oo;i.fillStyle="#000",i.fillRect(0,0,i.canvas.width,i.canvas.height);for(let n=0;n<_s*ja;n++){i.save(),i.translate(n%_s*96+48,Math.floor(n/_s)*384),i.scale(.75,.75);const s=3+Math.floor(e()*6);i.fillStyle=i.strokeStyle="#f00";const r=e()<.54,o=Mp[n-Sp],a=r||o!==void 0;for(const c of[23,72,202,360,447,489]){const u=e()*2+1;(!a||c<100||c>400)&&(kt(i,-55,c-4,55,c-4,u),kt(i,-55,c+4,55,c+4,1.5))}e()<.8&&(i.fillStyle="#00bf00",i.fillRect(-59,91,118,96),i.fillStyle="#f00",i.lineWidth=1.5,i.strokeRect(-46,98,92,82));const l=c=>Array.from({length:c},()=>t[Math.floor(e()*t.length)]).join("");if(i.textAlign="center",i.font='bold 21px "Crimson Pro", Georgia, serif',i.fillText(l(s),0,134,80),i.font="17px Georgia, serif",i.fillText(l(5),0,157,67),a){i.save(),i.translate(1,282),i.rotate(Math.PI/2),i.font='italic 27px "Crimson Pro", Georgia, serif';const c=r?l(10):"";i.fillText(o??c,0,7,136),i.restore()}else{const c=4+n%5;i.lineWidth=1.2,i.strokeRect(-44,221,88,121),n%3&&i.strokeRect(-38,227,76,109);for(const u of[-32,32])for(const h of[236,327])wt(i,u,h,7,4);tn(i,0,282,32,c,1.5),tn(i,0,282,28,c,1),wt(i,0,282,16,c,.32+e()*.35);for(const u of[48,404,468]){wt(i,0,u,9,c);for(const h of[-28,28])wt(i,h,u,5,4)}}n%4!==2&&(i.font="20px Georgia, serif",i.fillText(l(3),0,430)),i.restore()}return Us(i)}function zf(i,e){i.save(),i.scale(e,e),i.lineCap="round";const t=as(701);function n(s,r,o,a,l,c){const u=(t()-.5)*.46,h=s+Math.sin(o)*a,f=r-Math.cos(o)*a,d=s+Math.sin(o+u)*a*.51,p=r-Math.cos(o+u)*a*.51;if(i.beginPath(),i.moveTo(s,r),i.quadraticCurveTo(d,p,h,f),i.lineWidth=1.22+l**1.78*(c?.39:.51),i.stroke(),l){const v=.35+t()*.32;for(const m of[-1,1])n(h,f,o*.78+m*v,a*(.62+t()*.18),l-1,c)}else c?wt(i,h,f,2.2,5):(i.beginPath(),i.ellipse(h,f,2.9,7.6,o,0,Ct),i.fill())}i.beginPath(),i.moveTo(-26,54),i.bezierCurveTo(-4,47,-14,12,-6,-21),i.lineTo(7,-18),i.bezierCurveTo(0,13,4,47,25,54),i.fill();for(const s of[-1,1])n(0,-5,s*1.03,48,5,!1),n(0,-14,s*.32,36,5,!1),n(0,47,Math.PI+s*1.27,38,4,!0),n(0,46,Math.PI+s*.62,37,4,!0),i.lineWidth=1.4,kt(i,s*21,54,s*136,54,1.5),wt(i,s*146,54,6,4);n(0,47,Math.PI,31,3,!0),i.restore()}function Mb(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/920,n/920),i.strokeStyle=i.fillStyle="#705433";for(const s of[-1,1])wt(i,0,372*s,13,6),kt(i,-186,372*s,-31,372*s,1.7),kt(i,31,372*s,186,372*s,1.7);tn(i,0,0,238,6,2.5),tn(i,0,0,223,6,1.4),tn(i,0,0,183,100,2);for(let s=0;s<6;s++)wt(i,0,208,6,6),i.rotate(Ct/6);i.fillStyle=i.strokeStyle="#285540",zf(i,1),i.restore()}function Uh(i){const e=i?1:8,t=i?320:200,n=Ir(e*t,t*4);n.fillStyle="#000",n.fillRect(0,0,n.canvas.width,n.canvas.height);for(let s=0;s<e;s++){n.save(),n.translate((s+.5)*t,0),n.scale(t/320,t/320),n.strokeStyle=n.fillStyle="#f00";for(const a of[30,104,177,504,565,880,950,1162,1242])kt(n,-149,a-7,149,a-7,2),kt(n,-149,a,149,a,5);const r=5+s%4;for(const a of[62,531,914,1200])for(let l=-4;l<=4;l++)wt(n,l*31,a,l%3?6:10,r);n.lineWidth=3,n.strokeRect(-121,192,242,274),n.fillStyle="#005800",n.fillRect(-135,181,270,296),n.fillStyle="#ff0000",n.strokeRect(-114,200,228,259),i&&(n.textAlign="center",n.font='600 43px "Crimson Pro",Georgia,serif',n.fillText("Catalogue",0,311,215),n.font='italic 34px "Crimson Pro",Georgia,serif',n.fillText("of catalogues",0,369,201));for(const a of[245,412])wt(n,0,a,12,6);const o=[6,48,8,6,12,48,6,8][s];if(tn(n,0,722,128,o,4),tn(n,0,722,118,o,2),s%2){for(const a of[-1,1])for(const l of[592,850])wt(n,a*106,l,15,4);n.lineWidth=2,n.strokeRect(-137,573,274,295)}n.save(),n.translate(0,722),zf(n,.61),n.restore(),wt(n,0,1052,48,(s+3)%5+5,.31+s*.027),s%3&&tn(n,0,1052,56,o,3);for(const a of[-1,1])wt(n,a*84,1052,18,r+1);n.restore()}return Us(n)}function I0(i,e,t,n,s){i.save(),i.translate(e,t),i.scale(n,s);for(let r=0;r<2;r++){i.save(),r&&i.transform(0,1,1,0,0,0),i.beginPath(),i.moveTo(4,4),i.bezierCurveTo(37,77,97,112,137,65),i.bezierCurveTo(172,19,110,5,98,30),i.bezierCurveTo(86,58,121,64,126,45),i.moveTo(65,73),i.bezierCurveTo(110,90,149,43,182,41),i.bezierCurveTo(200,39,224,51,231,70),i.moveTo(134,61),i.bezierCurveTo(190,0,264,25,296,25),i.lineWidth=2.7,i.stroke();for(let o=0;o<10;o++)i.save(),i.translate(34+o*12,47+Math.sin(o*.36)*32),i.rotate(-.63+o*.164),i.beginPath(),i.ellipse(1,-12,3.1,9,0,0,Ct),i.fill(),i.restore();wt(i,188,51,18,7),wt(i,222,41,8,4),wt(i,28,26,12,5),i.restore()}i.restore()}const O0=[{text:"Catalogue",y:-433,max:608,font:'600 132px "Crimson Pro", Georgia, serif'},{text:"of catalogues",y:493,max:555,font:'italic 80px "Crimson Pro", Georgia, serif'}];function Sb(i){i.save(),i.globalCompositeOperation="lighter",i.strokeStyle=i.fillStyle="#0000ff",i.lineJoin="round";for(const e of[-1,1]){for(const t of[-1,1])I0(i,e*422,t*678,-e,-t);for(const t of[27,32,65])tn(i,0,e*482,t,56,t===32?5:2);wt(i,0,e*482,29,8,.56);for(let t=0;t<24;t++){const n=t*Ct/24,s=Math.sin(n),r=Math.cos(n),o=t%3?54:78;kt(i,41*s,482*e+41*r,o*s,482*e+o*r,t%3?2:4)}for(const t of[-1,1])kt(i,91*t,482*e,226*t,482*e,3),wt(i,246*t,482*e,13,4);kt(i,0,e*568,0,e*647,3),wt(i,0,e*610,11,4)}for(const[e,t]of[[34,6],[45,2],[56,3],[88,5]])i.lineWidth=t,i.strokeRect(-512+e,-768+e,1024-2*e,1536-2*e);for(const[e,t]of[[350,3],[334,12],[316,3],[284,5]])tn(i,0,0,e,6,t);for(let e=0;e<6;e++){i.rotate(Ct/6),wt(i,0,-334,27,6,.58),wt(i,0,-379,9,4);for(let t=-8;t<=8;t++)wt(i,t*16,-260,t%3?3:7,4)}for(const e of[264,169,108,69]){i.globalAlpha=.29+.71*e/264,i.save(),i.scale(e/264,e/264),tn(i,0,0,264,6,9),tn(i,0,0,249,6,3),tn(i,0,0,183,6,5);for(let t=0;t<6;t++){i.save(),i.rotate((t+.5)*Ct/6);for(const n of[-1,1])kt(i,n*129,-222,n*86,-149,5),kt(i,n*113,-215,n*78,-155,2);if(t%3===1){kt(i,-61,-158,61,-158,3);for(const n of[32,45])i.beginPath(),i.moveTo(-n,-158),i.lineTo(-n,-178),i.bezierCurveTo(-n,-219,n,-219,n,-178),i.lineTo(n,-158),i.lineWidth=n===32?6:2,i.stroke()}else{for(let n=0;n<=5;n++){const s=161+n*10.3;kt(i,-s*.507,-s,s*.507,-s,2)}for(let n=-15;n<=15;n++)kt(i,n*5.09,-161,n*6.71,-212,.95)}i.restore()}i.restore()}i.globalAlpha=1,wt(i,0,0,24,4,.28);for(const e of[-1,1])for(const t of[-1,1]){for(let n=0;n<=20;n++){const s=.5+n*.019,r=332/Math.cos(s-Ct/12),o=r+32+(20-n)*3+(n%5===0?15:0);kt(i,t*Math.sin(s)*r,e*Math.cos(s)*r,t*Math.sin(s)*o,e*Math.cos(s)*o,n%5?1.5:3.5)}for(let n=0;n<6;n++)wt(i,t*(132+n*15),e*(382-n*10),n%2===0?3:6,4)}i.restore()}function kh(i){const e=Ir(1024,1536),t=as(41);e.fillStyle="#000",e.fillRect(0,0,1024,1536),e.translate(512,768),e.strokeStyle="#005600";for(let s=-11;s<=11;s++)for(let r=-9;r<=9;r++){const o=r*66+s%2*33,a=s*58;tn(e,o,a,38.2,6,2),tn(e,o,a,28,6,.9)}e.strokeStyle=e.fillStyle="#ff0000";for(const[s,r]of[[31,4],[40,1.5],[54,2],[76,7],[87,2],[102,1]])e.lineWidth=r,e.strokeRect(-512+s,-768+s,1024-2*s,1536-2*s);for(const s of[-1,1]){for(let r=-32;r<=32;r++)wt(e,s*447,r*21,5,4,.7);for(let r=-21;r<=21;r++)wt(e,r*21,s*703,5,4,.7);for(const r of[-1,1])I0(e,s*422,r*678,-s,-r)}const n=[[288,6,4],[274,6,2],[251,6,1.5],[230,128,3],[220,128,1],[190,128,1.6]];for(const[s,r,o]of n)tn(e,0,0,s,r,o);for(let s=0;s<72;s++){if(e.save(),e.rotate(s*Ct/72),kt(e,0,-215,0,s%6?-205:-195,s%6?1.45:3.4),s%12===0){wt(e,0,-288,15,6);for(let r=0;r<9;r++){const o=36+Math.cos(r*.71)*9;kt(e,0,-302,0,-302-o,1.3),e.rotate(Ct/72)}}e.restore()}for(let s=0;s<260;s++){const r=(t()-.5)*731,o=(t()-.5)*804;Math.hypot(r,o)>312&&wt(e,r,o,1.2+t()*4.4,4)}if(e.save(),e.translate(0,15),zf(e,1.03),e.restore(),i){e.textAlign="center",e.fillStyle="#ff00ff";for(const s of O0)e.font=s.font,e.fillText(s.text,0,s.y,s.max);e.fillStyle="#ff0000";for(const s of[-1,1])kt(e,-228,533*s,228,533*s,2),wt(e,0,559*s,13,4)}else for(const s of[-1,1])wt(e,0,482*s,38,8),kt(e,-175,482*s,-56,482*s,2),kt(e,175,482*s,56,482*s,2);return i||Sb(e),Us(e)}async function wb(i,e){Bi(e);const t=await new Promise(n=>{const s=new Worker(new URL("/SylvanBabel/play/assets/grain.worker-TnbACyUR.js",import.meta.url),{type:"module"});function r(a){e==null||e.removeEventListener("abort",o),s.terminate(),n(a)}function o(){r(null)}s.onmessage=({data:a})=>r(a),s.onerror=a=>{a.preventDefault(),o()},s.onmessageerror=o,e==null||e.addEventListener("abort",o,{once:!0});try{s.postMessage(i)}catch{o()}}).catch(()=>null);return e!=null&&e.aborted&&t&&t.maps.forEach(n=>n.close()),Bi(e),t}function _b(i){const e=new nn(i);return e.needsUpdate=!0,e.addEventListener("dispose",()=>i.close()),e}async function Tb(i){const e=["timber","floor","calf","light","twill","skin","bounce"],t=await wb(e,i);if(t)return t.maps.map(_b);const n=new n0;return Promise.all(e.map(s=>n.loadAsync("/SylvanBabel/play/library/"+s+".webp")))}async function Eb(){await Promise.allSettled(["400","600","700","italic"].map(r=>document.fonts.load(r+' 16px "Crimson Pro"',"Catalogue of catalogues")));const i=bb(),e=kh(!0),t=kh(!1);await new Promise(r=>setTimeout(r,0));const n=Uh(!0),s=Uh(!1);return{spines:i,front:e,boards:t,crimsonSpine:n,greenSpine:s,signaturesMap:xb(),cut:yb()}}async function Ab(i){const[e,t]=await Promise.all([Tb(i),Eb()]),{spines:n,front:s,boards:r,crimsonSpine:o,greenSpine:a,signaturesMap:l,cut:c}=t,[u,h,f,d,p,v,m]=e;for(const b of[u,h,f,p,v])b.wrapS=b.wrapT=Ls,b.anisotropy=8;for(const b of[d,m])b.flipY=!1,b.generateMipmaps=!1,b.minFilter=jt;const g=[...e,...Object.values(t)],y={signaturesMap:{value:l},pageEdges:{value:c},twill:{value:p},skin:{value:v},spineRed:{value:o},spineGreen:{value:a},visible:{value:d},irradiance:{value:m},timber:{value:u},floorGrain:{value:h},leather:{value:f},dies:{value:n},catalogue:{value:s},boards:{value:r},litBook:{value:new N(0,-100,0)},candle:{value:0},highlight:{value:new rt(0,0,0,0)},sparkle:{value:0},quillTaken:{value:!1},palmShadow:{value:new rt(0,0,0,0)},tipShadow:{value:new N},stillRoom:{value:null},overStill:{value:!1},freezeSpines:{value:!1},shaftShadow:{value:null},shaftProjection:{value:new Ie},shaftSource:{value:new rt},footsteps:{value:new rt},leftSole:{value:new rt},rightSole:{value:new rt},polish:{value:null},polished:{value:new rt(0,0,1,1)},headroom:{value:!0},screenSize:{value:new ct(1,1)},roomShift:{value:new N},redRoom:{value:0}},M=(b={},I=dn)=>new Ft({vertexShader:Rb,fragmentShader:Lb,uniforms:y,defines:b,side:I,toneMapped:!1}),S=M({},_i),w=M(),_=M({BINDINGS:1},_i),x=M({READING:1});return{solid:S,hall:w,books:_,reading:x,uniforms:y,shader:M,textures:g,dispose(){for(const b of g)b.dispose();for(const b of[S,w,_,x])b.dispose()}}}const Rb=`
attribute vec4 pigment;
// XY locates the light map or printed ink. On a moving book Z carries
// leaf shadow on the paper and the grain direction on the back cover.
attribute vec3 illumination;
varying vec4 ink;
varying vec2 coords;
varying vec3 pos;
varying vec3 norm;
varying vec3 local;
varying vec3 lightSample;
#ifdef BINDINGS
attribute vec4 chart;
attribute vec4 binding;
varying vec4 style;
#endif
void main() {
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  local=position;
  ink=pigment;
  coords=uv;
  lightSample=illumination;
  #ifdef READING
    if(illumination.z<0.)local.z=-local.z;
  #endif
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    n=mat3(instanceMatrix)*n;
  #endif
  #ifdef BINDINGS
    style=binding;
    lightSample.xy=chart.xy+chart.zw*clamp(uv,.0,1.);
    if(binding.w < -1.) { gl_Position=vec4(2.,2.,2.,1.); return; }
  #endif
  pos=(modelMatrix*p).xyz;
  norm=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`,Pb=Object.entries(it).map(([i,e])=>"const int "+i.toUpperCase()+" = "+e+";").join(`
`),z0=`
vec4 lampHalo(vec2 point,float depth) {
  float scale=smoothstep(.12,1.,depth)*(1.-smoothstep(3.,10.,depth));
  float r=length(point);
  float halo=max(0.,exp(-r*9.)-.011);
  float core=.67*exp(-r*r*136.);
  return vec4(1.,.59,.216,scale*(halo*.56+core*.66));
}
`,F0=`
vec3 wellLight(float height){
  return mix(vec3(.310,.218,.102),vec3(1.05,.82,.45),smoothstep(14.,130.,height));
}
// Through the doorways the lamps of every gallery beyond add up the same way.
vec3 hallLight(float distance){
  return mix(vec3(.082,.112,.078),vec3(.80,.60,.30),smoothstep(20.,170.,distance));
}
`,Lb=`
uniform sampler2D visible, irradiance, timber, floorGrain, leather, dies, catalogue, boards, spineRed, spineGreen;
uniform vec3 litBook, roomShift;
#if !defined(READING) && !defined(BINDINGS)
  uniform sampler2DShadow shaftShadow;
  uniform mat4 shaftProjection;
  uniform vec4 shaftSource;
  uniform vec4 footsteps,leftSole,rightSole;
  uniform sampler2D polish;
  uniform vec4 polished;
#endif
uniform float candle, redRoom, bookLight;
uniform bool overStill;
// Drawn into the lens rather than straight to the screen.
uniform bool headroom;
uniform vec2 screenSize;
uniform vec4 highlight;
uniform float sparkle;
varying vec4 ink;
varying vec2 coords;
varying vec3 pos;
varying vec3 local;
varying vec3 norm;
varying vec3 lightSample;
#ifdef BINDINGS
varying vec4 style;
uniform sampler2D stillRoom;
uniform bool freezeSpines;
uniform vec4 palmShadow;
uniform vec3 tipShadow;
#endif
uniform bool quillTaken;
${Pb}

#ifdef READING
${z0}
// The floating Catalogue has no shelf, hands, copy or fall. Fix those
// inputs before linking so the driver can skip the corresponding work.
#ifdef CATALOGUE
const float crimson=1., written=0.;
const bool falling=false;
const vec4 edition=vec4(0.,0.,0.,-1.);
#else
const float crimson=0.;
uniform float written;
uniform bool falling;
uniform vec4 edition;
#endif
${Ap}
uniform vec3 fingers[24];
uniform vec4 lightChart;
uniform vec4 tabShadow[8];
uniform vec3 tabView;
uniform int tabCount;
uniform mat4 inRoom;
// The amber a book keeps for a moment as it leaves the room's print.
uniform vec3 amber;
uniform float printed, bindingWeight;
uniform sampler2D impression;
uniform sampler2D spread, signaturesMap, pageEdges;
uniform float inkWeight, fan;
float handShade(vec3 p,vec3 normal,vec3 lamp,int start) {
  // Minimum separation along each axis bounds every segment, even
  // when only one finger is present. Allow 11 cm from knuckle to pad
  // and 18 cm for the furthest edge of the penumbra.
  vec3 closest=abs(p-fingers[start]);
  closest=min(closest,abs(p-fingers[start+2]));
  closest=min(closest,abs(p-fingers[start+4]));
  closest=min(closest,abs(p-fingers[start+6]));
  closest=min(closest,abs(p-fingers[start+8]));
  closest=min(closest,abs(p-fingers[start+10]));
  if(dot(closest,closest)>.29*.29)return 0.;
  float shade=0.;
  for(int j=0;j<6;j++){
    int i=start+2*j;
    vec3 base=fingers[i];
    vec3 v=fingers[i+1]-base;
    vec3 d=p-base;
    // Meet the moving segment in the projection of the lamp. Retain
    // a little depth when light grazes a finger along its full length.
    vec3 axis=v-.95*dot(v,lamp)*lamp;
    float t=clamp(dot(d,axis)/max(.000001,dot(v,axis)),0.,1.);
    vec3 q=t*v-d;
    // The palm broadens toward the knuckles. The other five segments
    // run from each knuckle to its moving pad.
    float radius=j==5 ? mix(.025,.034,t) : j==0 ? .0112 : .0097;
    float z=max(0.,dot(q,lamp));
    float gap=length(q-z*lamp)-radius;
    float soft=.003+.51*z;
    float cover=1.-smoothstep(-soft,soft,gap);
    float front=smoothstep(-.003,.006,dot(q,normal));
    cover*=front*(1.-smoothstep(0.,.136,z));
    shade=max(shade,cover);
  }
  return shade;
}

float fingerShade(vec3 p,vec3 normal) {
  vec3 lamp=normalize(vec3(-.414,.511,1.))*mat3(viewMatrix);
  return max(handShade(p,normal,lamp,0),handShade(p,normal,lamp,12));
}
#endif
${R0}
${F0}
const float LIGHT=3.7;
float sat(float x) {return clamp(x,0.,1.);}
float sq(float a){return a*a;}
float hex(vec2 p){p=abs(p);return max(p.y,p.x*.8660254+p.y*.5);}
float hash(vec2 p){
  return fract(52.982 * fract(dot(p,vec2(.06711,.0058388))));
}
float repeatAt(float a,float spacing){return mod(a+spacing*.5,spacing)-spacing*.5;}
float edgeLight(vec3 q,float rad,vec3 n){
  float y=min(abs(q.y),abs(q.y-${vt}));
  float light=.58+.42*smoothstep(.0,.31,y);
  if(rad>2.43 && abs(q.z)<2.5 && abs(n.y)>.6)light*=.58+.42*(1.-smoothstep(2.48,2.55,rad));
  return light;
}
const vec3 FLAME=vec3(1.,.818,.58);
// X is the light on a matt surface, Y the glint on a polished one.
vec2 lamp(vec3 L, vec3 V, vec3 N, float gloss, float metal){
  float d2 = dot(L,L);
  vec3 l=normalize(L);
  vec3 h=normalize(l+V);
  float nh=max(dot(N,h),0.);
  float nl=max(dot(N,l),0.);
  float soft = .19+.81*nl;
  float fres=pow(1.-sat(dot(N,V)),4.);
  float width = mix(17.,148.,gloss);
  float spec=pow(nh,width)*(.24+1.9*gloss)+pow(nh,11.)*.105;
  return vec2(soft,spec*(.093+.14*fres+metal*.61))*(2.32/(d2+.85));
}
vec3 grainNormal(vec3 n, vec2 slope) {
  vec3 U = abs(n.y)>.93 ? vec3(1.,0.,0.) : normalize(cross(vec3(0.,1.,0.),n));
  return normalize(n+slope.x*U+slope.y*cross(n,U));
}
vec3 metalReflection(vec3 view, vec3 n) {
  vec3 r=reflect(-view,n);
  float band=abs(r.y*.95+.19*r.x);
  float rail=pow(1.-sat(abs(band-.14)),12.) + pow(1.-sat(abs(band-.61)),23.);
  float streak=smoothstep(.47,.99,abs(r.z+.08*r.x))*(.35+.65*sat(r.y+.6));
  float shaft=pow(sat(dot(r,vec3(-.16,.974,-.16))),4.);
  return vec3(.041,.092,.085)+vec3(.96,.724,.42)*(rail+streak)+vec3(1.,.87,.68)*shaft;
}
// Follow a mirrored sight line to the two globes on this floor. A sharp
// core sits in a wider bloom, as it does on buffed metal and lacquer.
float globes(vec3 q,float vy,vec3 r,float tight,float stretch){
  float seen=0.;
  for(int side=-1;side<=1;side+=2){
    vec3 to=vec3(float(side)*${Un}-q.x,-vy,-q.z);
    float along=max(dot(to,r),0.);
    vec3 miss=to-along*r;
    miss.y*=stretch;
    float off=dot(miss,miss)/(1.+.12*along*along);
    // The lamp's own ribs stand against its light instead of mirroring it.
    seen+=smoothstep(.16,.75,length(to))*(exp(-off*tight)+.22*exp(-off*tight*.11))*exp(-.07*along);
  }
  return seen;
}
#if !defined(READING) && !defined(BINDINGS)
// What polished brass sees of the gallery: a dim green ceiling, the warm
// band of the lit cases, the parquet, and the cool air of the well.
vec3 galleryIn(vec3 r,float well){
  float up=smoothstep(.12,.72,r.y),down=smoothstep(.02,-.55,r.y);
  vec3 cases=vec3(.74,.47,.23)*(.55+.45*smoothstep(.93,1.,sin(r.y*27.)*.5+.5));
  vec3 room=mix(cases,vec3(.040,.115,.093),up);
  return mix(room,mix(vec3(.36,.215,.112),vec3(.050,.112,.104),well),down);
}
// In the passage the same brass sees green panels, and a warm doorway at
// either end of the hall.
vec3 passageIn(vec3 r){
  float door=exp(-sq(r.x*2.1))*smoothstep(.35,.96,abs(r.z))*(1.-smoothstep(.10,.62,abs(r.y)));
  float stile=.72+.28*smoothstep(.35,.9,sin(atan(r.x,r.z)*11.)*.5+.5);
  vec3 panels=mix(vec3(.034,.105,.082),vec3(.022,.058,.051),smoothstep(-.1,.8,r.y))*stile;
  panels=mix(panels,vec3(.155,.088,.046),smoothstep(.05,-.6,r.y));
  return panels+vec3(1.,.70,.38)*1.15*door+vec3(.62,.44,.23)*.55*pow(sat(dot(r,vec3(-.16,.974,-.16))),6.);
}
// The distance from the nearest wall between cells of a honeycomb whose cells
// lie the same way as the gallery, with one of them at its centre.
float honeycomb(vec2 p,out vec2 cell){
  p=p.yx;
  vec2 h=vec2(1.,1.7320508);
  vec2 a=mod(p,h)-h*.5,b=mod(p-h*.5,h)-h*.5;
  cell=dot(a,a)<dot(b,b)?a:b;
  vec2 g=abs(cell);
  return .5-max(g.x,dot(g,h*.5));
}
// A strip of the given half width, kept to a steady tone when it is thinner
// than a pixel.
float strip(float off,float width){
  float soft=max(fwidth(off),.0004);
  return (1.-smoothstep(width-soft*.5,width+soft,abs(off)))*min(1.,3.6*width/soft);
}
// The low railing stands between each lamp and the far walk. Walk from the
// board towards the lamp to the first side of the hexagon, and see whether
// the sight line meets the handrail, a baluster or the kerb. A globe is a
// broad source, so its shadows soften as they leave the foot of the rail.
float railShade(vec3 q,float side){
  vec2 lamp=vec2(side*${Un},0.),p=q.xz,v=lamp-p;
  float enter=0.,leave=1.;
  vec2 face=vec2(0.,1.);
  for(int i=0;i<3;i++){
    float a=float(i)*${En};
    vec2 n=vec2(sin(a),cos(a));
    float c=dot(p,n),m=dot(v,n);
    if(abs(m)<.0001){if(abs(c)>${et})return 0.;continue;}
    float t0=(-sign(m)*${et}-c)/m,t1=(sign(m)*${et}-c)/m;
    if(t0>enter){enter=t0;face=n;}
    leave=min(leave,t1);
  }
  if(enter<=0.||enter>=leave)return 0.;
  float height=${bn}*enter;
  if(height>.62)return 0.;
  float soft=.004+.116*enter/(1.-enter);
  float along=dot(p+v*enter,vec2(face.y,-face.x));
  float slant=max(.35,abs(dot(normalize(v),face)));
  float gap=${et*Tn*2/8};
  float place=along/gap;
  float offset=abs(fract(place+.5)-.5)*gap*slant;
  float post=1.-step(.5,abs(mod(floor(place+.5),4.)));
  float bead=exp(-sq((height-.28)*38.))*.012;
  float width=mix(.010+bead,.027,post);
  float bars=1.-smoothstep(width-soft,width+soft,offset);
  // Conserve the light a thin bar takes away as its edge softens.
  bars*=min(1.,width/(soft*.75));
  float hand=smoothstep(.485-soft,.485+soft,height)*(1.-smoothstep(.548-soft,.548+soft,height));
  float kerb=1.-smoothstep(.078-soft*.5,.078+soft*.5,height);
  return max(max(bars*step(height,.52),hand),kerb);
}
#endif
// One of eight recessed dies frames each Library volume. The typeset
// letters come from the same alphabet as the rest of the Library.
#if defined(READING) || defined(BINDINGS)
float spineGleam(float die,float foil) {
  float band=fract(.092*sparkle+die*.73)*1.8-.44;
  return (.21+.92*foil)*exp(-sq((band-coords.y-.15*coords.x)*13.));
}
vec2 imprint(float die,vec2 p) {
  float id=mod(floor(die+.002),128.);
  // The fraction names a second die for the label, and the pair a third for
  // the foot, so that no two ordinary spines read alike.
  if(die<127.5){
    float label=floor((die+.002-id)*128.);
    id=p.y>.621?label:p.y<.229?mod(id*37.+label*11.,128.):id;
  }
  vec2 index=vec2(mod(id,${_s}.),${ja-1}.-floor(id/${_s}.));
  vec2 cells=vec2(${_s}.,${ja}.);
  // The seams between dies would otherwise pick a blurred mip.
  vec2 letters=texture2DGradEXT(dies,(index+clamp(p,.012,.988))/cells,dFdx(p)/cells,dFdy(p)/cells).rg;
  if(die<127.5)return letters;
  vec2 uv=vec2((mod(id,8.)+clamp(p.x,.01,.99))/8.,p.y);
  vec2 stamp=texture2D(spineGreen,uv).rg;
  if(abs(p.x-.5)<.325&&p.y>.68&&p.y<.79)stamp.r=max(letters.r,stamp.r);
  return stamp;
}
#endif
// Dust in the air between the eye and a surface catches the light of the two
// lamps on this floor. The light scattered along a straight line past a small
// source has a closed form, so the haze needs no steps and has no banding.
float scattered(vec3 eye,vec3 ray,float reach,vec3 source){
  vec3 to=source-eye;
  float along=dot(to,ray);
  float miss=sqrt(max(dot(to,to)-along*along,0.)+.012);
  return (atan((reach-along)/miss)+atan(along/miss))/miss;
}
vec3 litAir(vec3 eye,vec3 ray,float reach){
  float storey=floor((eye.y+.105)/${At})*${At}+${bn};
  float room=floor(eye.z/${lt}+.5)*${lt};
  float sum=scattered(eye,ray,reach,vec3(${Un},storey,room))
    +scattered(eye,ray,reach,vec3(-${Un},storey,room));
  // The open well is lit from every storey at once, and stands in the room
  // as a faint column of brighter air.
  vec2 off=eye.xz-vec2(0.,room);
  float a=max(dot(ray.xz,ray.xz),.0001),b=dot(off,ray.xz),c=dot(off,off)-1.75;
  float cross=sqrt(max(b*b-a*c,0.));
  float inside=max(0.,min(reach,(cross-b)/a)-max(0.,(-b-cross)/a));
  return vec3(1.,.60,.25)*.0135*sum+vec3(1.,.69,.34)*.17*(1.-exp(-.07*inside));
}
#if !defined(READING) && !defined(BINDINGS)
float boot(vec2 p,vec4 foot){
  vec2 v=foot.zw-foot.xy;
  float t=sat(dot(p-foot.xy,v)/max(dot(v,v),.00001));
  return length(p-foot.xy-v*t);
}
float penumbra(vec3 p){
  vec4 a=shaftProjection*vec4(p,1.);
  vec3 uv=a.xyz/a.w*.5+.5;
  if(a.w<=.0||uv.z>=1.||uv.z<=0.||any(greaterThan(abs(uv.xy-.5),vec2(.49))))return 0.;
  // A broad source in the passage, narrowing to a contact shadow at
  // the floor. Each hardware comparison filters four depth samples.
  float radius=mix(.0012,.0047,smoothstep(.02,.91,p.y-footsteps.y));
  float visible=0.;
  for(int i=0;i<24;i++){
    float t=float(i)*2.39996;
    vec2 off=vec2(cos(t),sin(t))*sqrt((float(i)+.5)/24.)*radius;
    visible+=texture(shaftShadow,vec3(uv.xy+off,uv.z-.00014));
  }
  return 1.-visible/24.;
}
#endif

vec3 graded(vec3 light, float red) {
  light=max(vec3(0.),(light-.036)*1.075);
  // Let the warm lamps keep their cores, gold highlights and deep
  // shadows while the unlit wood falls away in the lower gallery.
  float low=.86+.14*smoothstep(.14,.80,max(light.r,light.g));
  return mix(light,light*vec3(1.01,.917,.811)*low,red);
}

void main(){
  int surface=int(ink.a+.5);
  float alpha=1.;
  #ifdef READING
    alpha=bindingWeight;
  #endif
  #ifdef BINDINGS
    // A still exposure leaves its saved spines unlit in the alpha
    // channel. During the drift add only their changing specular light.
    float gleam=0.;
    vec4 plate;
    if(overStill){
      plate=texelFetch(stillRoom,ivec2(gl_FragCoord.xy),0);
      if(surface!=SPINE||plate.a>.99)discard;
    }
  #endif
  vec3 n=normalize(norm);
  if(!gl_FrontFacing) n=-n;
  vec3 V=normalize(cameraPosition-pos);
  vec3 q=pos+roomShift;
  vec2 lightUV=lightSample.xy;
  #ifdef READING
    if(crimson<.5){
      q=(inRoom*vec4(pos,1.)).xyz;
      lightUV=lightChart.xy+lightChart.zw*clamp(coords,0.,1.);
    }
  #endif
  #ifdef READING
    // Clear the handrail before losing the shelf's ambient occlusion.
    float descent=falling?1.-smoothstep(.58,.735,q.y):0.;
  #endif
  q.z=repeatAt(q.z,${lt});
  q.y=mod(q.y+.105,${At})-.105;
  float vy=q.y-${bn};
  #ifdef READING
    if(falling)vy=repeatAt(vy,${At});
  #endif
  float x=abs(q.x);
  float z=abs(q.z);
  float rad=hex(q.xz);
  float hall=smoothstep(2.42,3.48,z);
  // The lower gallery casts amber light through the doorway. The
  // brass in the open spiral also reflects light from other storeys.
  float red=redRoom*(1.-.65*hall*smoothstep(-.53,.21,q.x));
  float well=1.-smoothstep(1.04,2.48,rad);
  vec2 uvw=coords*.78;
  float d=distance(cameraPosition,pos);
  vec3 base=ink.rgb;
  float ao=1., gloss=.2, metal=0., glow=0.;
  // The instanced cases only contain paper edges, leather and spines.
  // Compiling the unused room and page branches in that pipeline can
  // stall Metal long enough for Safari to lose the WebGL context.
  #ifndef BINDINGS
  // The inlay uses the same brass as the rails. A moving book needs
  // none of the room's timber joinery, stair treads or lamp surfaces.
  if(surface==BRASS){
    vec3 grain=texture2D(timber,uvw).rgb;
    n=grainNormal(n,(grain.gb-.5)*.28);
    base*=.67+.23*grain.r;
    metal=.89;
    gloss=.68+.26*grain.r;
    ao=edgeLight(q,rad,n);
  }
  #ifndef READING
  else if(surface==WOOD || surface==GLASS || surface==FLOOR || surface==CLOTH || surface==SOFFIT || surface==TREAD || surface==PANELLING){
    // Quarter-sawn panels have vertical grain all around the stair.
    // Across a tapered tread the grain follows the front edge at its
    // actual width, including the narrower part beside the inner rail.
    if(surface==PANELLING)uvw=vec2(.67*local.y,1.31*dot(local.xz,abs(n.zx)));
    if(surface==TREAD || surface==SOFFIT){
      vec2 board=surface==TREAD?coords.yx:coords;
      float radius=mix(${sc},${On},board.x);
      float stepNo=surface==TREAD?local.y*${kn/At}:
        (local.y+${cd})*${kn/At}+1.-board.y;
      uvw=vec2(.79*radius+.231*stepNo,1.16*radius*(board.y-.5)*${Ct/kn}+.433*stepNo);
    }
    // Three complete repeats between corresponding thresholds. Moving
    // the origin by one room must leave the floor underfoot unchanged.
    vec3 grain = surface==FLOOR ? texture2D(floorGrain,pos.xz*(3./${lt})).rgb : texture2D(timber,uvw).rgb;
    n=grainNormal(n,(grain.gb-.5)*(surface==FLOOR?1.32:.82));
    base*=.60+.79*grain.r;
    if(surface==PANELLING)base*=1.13-.30*grain.r;
    if(surface==TREAD){
      float joint=min(coords.y,1.-coords.y);
      ao*=.63+.37*smoothstep(.0,.079,joint);
      ao*=.72+.28*smoothstep(.0,.22,1.-coords.x);
      float radius=mix(${sc},${On},coords.y);
      float across=radius*(coords.x*${Ct/kn}-${za});
      float seat=length(vec2(across,radius-${rc}))-.016;
      if(local.y>.01) {
        float foot=local.y<${1.5*At/kn} || local.y>${At-1.5*At/kn}?.051:.026;
        seat=min(seat,length(vec2(across,radius-${Qr}))-foot);
      }
      ao*=1.-.68*exp(-66.*max(seat,0.));
      float worn=exp(-sq(4.1*(coords.y-.52)))*smoothstep(.11,.28,coords.x);
      base+=vec3(.059,.049,.033)*worn;
    }
    gloss=surface==FLOOR?.37:surface==TREAD?.34:.18;
    if(z<2.86&&(surface==FLOOR||surface==WOOD&&norm.y*(gl_FrontFacing?1.:-1.)<-.9&&q.y>${vt-.02})){
      float gilt=0.;
      if(surface==FLOOR){
        // Two ebony bands with brass at their edges follow the well and the
        // cases, and stop at the thresholds.
        float open=(1.-smoothstep(.93,.95,x))*step(2.,z);
        float inner=rad-1.575,outer=rad-2.352;
        float band=max(strip(inner,.030),strip(outer,.017)*(1.-open));
        base=mix(base,vec3(.105,.062,.040)*(.7+.6*grain.r),.92*band);
        gilt=max(strip(abs(inner)-.033,.0021),strip(abs(outer)-.020,.0016)*(1.-open));
      }else{
        // The plan of the Library, hexagon against hexagon, runs over the
        // flat of the ceiling in thin gilt.
        vec2 cell;
        float wall=honeycomb(q.xz/.262,cell)*.262;
        float field=smoothstep(1.575,1.58,rad)*(1.-smoothstep(2.385,2.39,rad));
        gilt=field*max(strip(wall,.0026),strip(length(cell)*.262,.0075));
        base*=1.-.34*field*exp(-wall*95.);
        gilt=max(gilt,max(strip(rad-1.56,.0042),strip(rad-2.405,.0042)));
      }
      base=mix(base,vec3(.86,.56,.24)*(.72+.5*grain.r),gilt);
      metal=.72*gilt;
      gloss=mix(gloss,.62,gilt);
    }
    if(surface==WOOD&&z>2.87&&norm.y*(gl_FrontFacing?1.:-1.)<-.9&&q.y>${vt-.02}){
      // The same plan runs on over the hall, around the mouth of the stair.
      vec2 cell;
      // Set so that the border halves the outer cells and misses their centres.
      float wall=honeycomb((local.xz+vec2(.052,0.))/.262,cell)*.262;
      float edge=min(min(local.x-(${In}),2.12-local.x),1.879-abs(local.z));
      float mouth=length(local.xz-vec2(${Yn},0.))-${On};
      float field=smoothstep(.088,.092,min(edge,mouth));
      float gilt=max(field*max(strip(wall,.0026),strip(length(cell)*.262,.0075)),
        max(strip(edge-.09,.0042)*step(.09,mouth),strip(mouth-.09,.0042)*step(.09,edge)));
      base*=1.-.34*field*exp(-wall*95.);
      base=mix(base,vec3(.86,.56,.24)*(.72+.5*grain.r),gilt);
      metal=.72*gilt;
      gloss=mix(gloss,.62,gilt);
      // Both doorways throw the light of their galleries up off the parquet.
      glow=.62*exp(-1.35*(1.96-abs(local.z)))*(1.-.45*smoothstep(.6,1.7,abs(local.x)))+.16;
    }
    if(surface==GLASS){
      metal=.54;
      gloss=.68+.26*grain.r;
    }
    if (surface==FLOOR) {
      float rim=smoothstep(${et},1.49,rad);
      float wallAO=1.-smoothstep(2.11,2.56,rad);
      float door=(1.-smoothstep(.72,.94,x))*smoothstep(2.,2.5,z);
      ao=(.5+.5*rim)*mix(.41+.59*wallAO,1.,max(door,hall));
      ao*=1.-.25*exp(-sq((rad-1.36)*13.));
    } else ao*=edgeLight(q,rad,n);
  } else if(surface==LAMP){
    // Spherical fruit: amber rind, a paler flesh, and the light itself a
    // little below the middle. Faint meridians swell between the ribs.
    vec3 skin=normalize(vec3(q.x-sign(q.x)*${Un},vy,q.z));
    float facing=max(0.,dot(skin,V));
    float ripe=pow(facing,.62);
    float seed=exp(-3.1*(1.-facing)-sq((skin.y+.16)*1.1));
    float veins=.5+.5*cos(atan(skin.x,skin.z)*6.-1.08);
    vec3 colour=mix(vec3(.80,.262,.043),vec3(1.,.742,.352),ripe);
    colour=mix(colour,vec3(1.,.955,.80),seed);
    colour*=.93+.07*veins*(1.-seed);
    colour*=1.-.34*smoothstep(.55,.98,skin.y);
    // The flame stands well above white and leaves the rind amber.
    colour*=.98+1.5*pow(facing,2.4);
    gl_FragColor=vec4(mix(vec3(.30,.20,.08),colour,exp(-.020*max(d-3.,0.))),1.);
    return;
  } else if(surface==SHADE){
    base*=.24;
  } else if(surface==FEATHER) {
    if(quillTaken)discard;
    float vane=coords.y*.91+coords.x*(.058-.035*coords.y);
    float barbs=sin(vane*1460.)*(1.-smoothstep(.0009,.0028,fwidth(vane)));
    base*=.94+.05*barbs+.022*sin(vane*61.+4.*coords.x)-.22*coords.x;
    gloss=.34;
  }
  #endif
  else if(surface==VELLUM) {
    vec3 fibre=texture2D(leather,coords*vec2(.94,1.43)).rgb;
    float edge=min(1.-coords.x,min(coords.y,1.-coords.y)*1.52);
    float fox=texture2D(leather,coords*.46+.25).r;
    base=vec3(.967,.91,.774);
    base+=.038*(fibre.r-.5)+.03*(fox-.46);
    base*=1.-vec3(.09,.134,.19)*exp(-edge*22.)*(1.42-fibre.r);
    base*=.976+.024*smoothstep(0.,.018,edge);
    #ifndef READING
      base*=.62;
    #endif
    #ifdef READING
      float gutter=.37*exp(-coords.x*38.)+.077*exp(-coords.x*11.);
      // Reflected light on an open tree plate carries the dark ink
      // across the fold. Keep the sewing dark at the head and tail.
      if(edition.w>=127.5)gutter*=1.-.52*(1.-fan)*smoothstep(.015,.17,min(coords.y,1.-coords.y));
      base*=1.-gutter;
      base+=.029*exp(-sq((coords.x-.13)*13.));
      // The loose pages turn about their sewing. The exposed pair is
      // registered to the reader's spread, while the reverse of each
      // leaf has its own column, never a mirrored tree.
      bool recto=ink.r<.5;
      bool facing=gl_FrontFacing==recto;
      bool facePage=ink.r==ink.g&&facing;
      lightUV=vec2(0.);
      float edgeShade=exp(-17.*(1.-coords.x));
      base*=1.-fan*(.21*(1.-abs(dot(n,V)))+.13*edgeShade+.16*exp(-coords.x*7.));
      if(fan>.00001&&!facePage){
        float leaf=ink.r==ink.g?3.:floor(ink.b*3.+.5);
        float line=mod(leaf+(facing?0.:2.)+max(0.,floor(edition.w)),4.);
        vec2 block=vec2(line,ink.r);
        vec2 xy=vec2(gl_FrontFacing?coords.x:1.-coords.x,coords.y);
        vec3 set=texture2D(signaturesMap,(block+xy)*vec2(.25,.5)).rgb;
        base*=mix(vec3(1.),set,.94*smoothstep(.003,.11,fan));
        base*=1.-(.08+.074*(3.-leaf))*fan;
      }else if(facePage&&inkWeight>0.){
        // The live ink will cover alpha * (1 - inkWeight) of this
        // pixel. Lay down just the remaining pigment beneath it. The
        // engraving in the red catalogue is printed in multiply mode.
        vec4 inked=texture2D(spread,lightSample.xy);
        float weight=inkWeight/max(.0001,1.-inked.a*(1.-inkWeight));
        vec3 pigment=mix(inked.rgb,base*inked.rgb,crimson);
        base+=weight*(pigment-base*inked.a);
      }
      if(written>0. && facePage){
        vec2 page=vec2(.5+(.5-ink.r)*coords.x,coords.y);
        vec3 marks=texture2D(impression,page).rgb;
        // Each mark appears as the nib passes it, and is darkest while wet.
        float at=writtenAt(page);
        float laid=at<0.?1.:smoothstep(at,at+.012,written);
        float dry=at<0.?1.:smoothstep(at+.02,at+.24,written);
        base*=mix(vec3(1.),mix(marks*marks,marks,dry),laid);
      }
    #else
      // The loose stationery bears a faint impression of the binding die.
      base*=1.-.43*texture2D(boards,coords).r;
    #endif
    gloss=.03;
  } else
  #endif
  if(surface==PAPER){
    vec2 uv=coords;
    vec3 fibre=texture2D(timber,uv*vec2(1.7,18.)).rgb;
    #ifdef READING
    vec3 cut=texture2D(pageEdges,uv).rgb;
    float edge=min(uv.y,1.-uv.y);
    float wear=min(uv.x,1.-uv.x);
    float grain=.551+.858*cut.r+.175*(fibre.r-.5);
    float border=1.-.37*exp(-43.*edge)-.16*exp(-58.*wear);
    float joint=1.-.154*exp(-131.*abs(.5-uv.y));
    base*=grain*border*joint;
    if(crimson>.5) {
      float shine=pow(sat(dot(reflect(-V,n),normalize(vec3(-.56,.45,.81)))),12.);
      vec3 hide=texture2D(leather,uv*vec2(3.7,.914)).rgb;
      float patina=smoothstep(.19,.68,hide.r);
      float sheen=.33+.67*sq(sin(uv.x*4.1+V.x*1.7+V.z*2.82+uv.y*.29));
      vec3 gilt=mix(vec3(.76,.409,.121),vec3(1.,.825,.473),sheen);
      gilt+=vec3(.23,.215,.105)*shine;
      gilt*=1.-.63*cut.g;
      gilt+=vec3(.47,.416,.288)*cut.b*(1.-cut.g);
      float flash=pow(sheen,11.)*smoothstep(.43,.79,cut.r);
      base=(gilt*(.83+.25*patina)+.31*flash)*grain*border*joint;
    }
    #else
    float edgeT=uv.y;
    float texel=fwidth(edgeT);
    float lines=sin(edgeT*635.)*(1.-smoothstep(.002,.008,texel))
      +sin(edgeT*172.)*.94*(1.-smoothstep(.006,.031,texel));
    float sheet=mix(hash(vec2(floor(edgeT*210.),1.)),.5,smoothstep(.002,.011,texel));
    base*=.83+.15*fibre.r+.094*lines+.12*sheet;
    base*=1.-.27*exp(-19.*edgeT)-.26*exp(-22.*(1.-edgeT));
    base*=.86+.14*sin(edgeT*3.14159);
    gloss=.02;
    ao*=.84+.16*smoothstep(.0,.018,abs(uv.y));
    // The head of the leaves lies under the next shelf. Unshaded, a row
    // of them breaks into bright dashes across the room.
    ao*=1.-.66*smoothstep(.5,.9,abs(norm.y));
    #endif
  } else {
    vec3 grainPoint=local;
    #ifdef READING
      // The case is centred in the page block. The reading frame is
      // rotated a quarter turn with its origin on the rounded spine.
      if(surface==SPINE&&crimson<.5)grainPoint=vec3(local.z,local.y,${Wi/2}-local.x);
    #endif
    vec3 hide=texture2D(leather,grainPoint.xy*3.6+grainPoint.z*vec2(3.,4.)).rgb;
    float foil=0.;
    #if defined(BINDINGS) || defined(READING)
      #ifdef BINDINGS
        vec4 dye=style;
      #else
        vec4 dye=edition;
      #endif
      if(dye.w>=127.5){
        // Fallen volumes keep the emerald title ticket in oxblood
        // leather. The same dye follows the spine into the hand.
        vec2 tag=abs(coords-vec2(.5,.743));
        float ticket=surface==SPINE?(1.-smoothstep(.099,.108,tag.y))*(1.-smoothstep(.36,.38,tag.x)):0.;
        vec3 oxblood=vec3(.131+.66*dye.g,.055+.12*dye.r,.064+.23*dye.r);
        dye.rgb=mix(dye.rgb,oxblood,smoothstep(0.,.82,redRoom)*(1.-ticket));
      }
      if(dye.w>=0.)base=dye.rgb;
      if(surface==SPINE && dye.w>=0.){
        vec2 stamp=imprint(dye.w,coords);
        base*=1.-.48*stamp.g;
        foil=stamp.r;
        float edge=smoothstep(.26,.50,abs(coords.x-.5));
        base*=1.-.45*edge;
        if(dye.w>=127.5) {
          glow=.36+.16*foil;
          #ifdef BINDINGS
            gleam=spineGleam(dye.w,foil);
            if(overStill){
              if(gleam<.001)discard;
            }else if(freezeSpines)alpha=0.;
            else glow+=gleam;
          #else
            glow+=spineGleam(dye.w,foil)*(1.-bookLight);
          #endif
        }
        #ifdef BINDINGS
          float selected=highlight.w*(1.-smoothstep(.06,.105,length(pos.xz-highlight.xz)))
            *(1.-smoothstep(.17,.215,abs(pos.y-highlight.y)));
          glow+=selected*(.23+foil*.72);
        #endif
        ao*=.66+.34*smoothstep(0.,.061,min(coords.y,1.-coords.y));
        base+=vec3(.14,.079,.032)*smoothstep(.45,.495,abs(coords.x-.5))*(.44+hide.r);
      }
    #endif
    #ifdef READING
    if(surface==SPINE && edition.w<0.) {
      vec2 stamp=crimson>.5?texture2D(spineRed,coords).rg:imprint(128.,coords);
      base*=1.-.55*stamp.g;
      foil=stamp.r;
      base*=.7+.32*sin(coords.x*3.14159);
    }
    #endif
    #ifndef BINDINGS
    if(surface==FOIL){
      vec3 die = ink.b > .5 ? texture2D(catalogue,coords).rgb : texture2D(boards,coords).rgb;
      vec2 stamp=die.rg;
      base=ink.b>.5?vec3(.409,.061,.055):vec3(.022,.237,.195);
      #ifdef READING
        if(ink.r<.5 && crimson>.5 && printed<1.) {
          float rank=(coords.y>.5?.417:.574)*sat((coords.x-.2)/.60)+(coords.y>.5?.0:.426);
          stamp.r-=texture2D(catalogue,coords).b*(1.-smoothstep(rank-.066,rank+.018,printed));
        }
        if(edition.w>=0.){
          base=dye.rgb;
          if(edition.w<127.5&&length(coords-.5)<.316)stamp.r=0.;
        }
        if(ink.r>.5){
          if(crimson>.5){
            base=vec3(.347,.052,.043);
            float burnish=.72+.28*smoothstep(.2,.58,hide.r);
            stamp.r=die.b*burnish;
          }else{
            vec2 centre=abs(coords-.5)*vec2(1.,1.52);
            float inset=min(.5-centre.x,.76-centre.y);
            base*=1.-.56*stamp.r;
            stamp.r*=.055+.47*(1.-smoothstep(.04,.084,inset));
          }
        }
      #endif
      float rim=min(min(coords.x,1.-coords.x),min(coords.y,1.-coords.y)*1.52);
      base*=.79+.23*smoothstep(0.,.164,rim);
      base+=.115*vec3(.64,.35,.201)*exp(-rim*166.)*hide.r;
      base*=1.-stamp.g*.77;
      foil=stamp.r;
    }
    #endif
    n=grainNormal(n,(hide.gb-.5)*.5);
    base*=.66+.65*hide.r;
    base=mix(base,vec3(1.,.735,.322)*(.79+.32*hide.r),foil);
    gloss=.22+.48*foil;
    metal=foil*.72;
    glow+=foil*.1;
    #if defined(BINDINGS) || defined(READING)
      float above = mod(q.y-${Ia}+.001,${Oa});
      ao *= (.74+.26*smoothstep(0.,.1,above))*(1.-.45*smoothstep(.225,.369,above));
      ao *= 1.-.41*smoothstep(2.541,2.72,rad);
    #endif
  }
  vec3 volume=vec3(1.,.92,.36);
  if(lightUV.x>0.) volume=texture2D(visible,lightUV).rgb;
  #ifdef READING
    vec3 viewNormal=n, viewEye=V;
    if(crimson<.5){n=mat3(inRoom)*n; V=mat3(inRoom)*V;}
    if(falling){
      ao=mix(ao,1.,descent);
      volume=mix(volume,vec3(1.,.92,.36),descent);
    }
  #endif
  float lightBias=(1.-hall*.38)*(.15+.85*volume.r);
  float openness=volume.g;
  ao*=.24+.76*smoothstep(.01,.93,openness);
  gloss=mix(gloss,gloss*.54,metal);
  vec3 toEast=vec3(${Un}-q.x,-vy,-q.z), toWest=vec3(-${Un}-q.x,-vy,-q.z);
  vec2 east=lamp(toEast,V,n,gloss,metal);
  vec2 west=lamp(toWest,V,n,gloss,metal);
  // The large faces carry light traced through the whole gallery, with its
  // soft shadows and the colour it picks up from the boards and the books.
  // The grain only tilts that light towards or away from the lamps.
  vec3 traced=vec3(0.);
  float mapped=0.;
  if(lightUV.x>0.){
    traced=texture2D(irradiance,lightUV).rgb;
    traced*=traced*2.;
    #ifdef READING
      vec3 plain=n;
    #else
      vec3 plain=normalize(norm)*(gl_FrontFacing?1.:-1.);
    #endif
    float across=lamp(toEast,V,plain,gloss,metal).x+lamp(toWest,V,plain,gloss,metal).x;
    traced*=(east.x+west.x)/max(across,.001);
    mapped=1.;
    #ifdef READING
      if(falling)mapped=1.-descent;
    #endif
  }
  #if !defined(READING) && !defined(BINDINGS)
  if(surface==FLOOR&&rad<2.9&&d<5.5){
    // A lamp on this side of the well shines on the board directly.
    float near=.88*(1.-smoothstep(3.6,5.5,d));
    if(q.x<.9)east.y*=1.-near*railShade(q,1.);
    if(q.x>-.9)west.y*=1.-near*railShade(q,-1.);
  }
  #endif
  // Hold back the bindings right behind a globe, which would burn out.
  traced*=LIGHT;
  traced/=1.+.34*max(traced.r,traced.g);
  vec3 matt=mix(lightBias*FLAME*(east.x+west.x),traced,mapped)*(1.-.54*metal);
  vec3 direct=base*matt+lightBias*FLAME*(east.y+west.y);
  #ifdef READING
    // The floors screen the two lamps as the next pair comes into view.
    if(falling)direct*=mix(1.,1.64*(1.-smoothstep(.24,${At/2},abs(vy))),descent);
  #endif
  vec3 indirect=mix(mix(vec3(.158,.180,.176),vec3(.205,.176,.136),hall),vec3(.264,.419,.409),well);
  indirect=mix(indirect,mix(vec3(.172,.14,.127),vec3(.351,.264,.173),well),red);
  indirect*=.63+.94*volume.b;
  // The rest of the Library is dim and cool beside the traced light.
  indirect*=1.-.56*mapped*(1.-hall);
  indirect+=vec3(.127,.082,.043)*smoothstep(.1,1.,-n.y);
  vec3 light = base*(indirect+glow)+direct;
  float corridor=exp(-sq((z-${lt/2})*.69));
  vec3 axis = vec3(1.19-q.x,0.,sign(q.z)*(4.82-z));
  float ring=length(axis.xz);
  float shaft = exp(-1.23*ring*ring);
  float glint = .22+.78*max(0.,dot(n,normalize(axis+vec3(.0,.45,.0))));
  light+=corridor*base*vec3(.285,.236,.176)*(.68+volume.b*.7);
  light+=shaft*glint*(base*vec3(.87,.73,.61)*(1.-.69*metal)+metal*vec3(.041,.023,.015));
  light+=metal*shaft*vec3(.57,.432,.276)*pow(sat(dot(n,normalize(normalize(axis+vec3(.0,.71,.0))+V))),32.);
  light+=base*vec3(.19,.077,.02)*exp(-sq(q.y-.2)*.85)*(.3+well);
  if(metal>0.)light+=base*metal*metalReflection(V,n)*(.51+.21*well+.18*hall);
  float fresnel=pow(1.-sat(dot(n,V)),4.);
  light+=fresnel*vec3(.056,.081,.075)*(.35+gloss);
  #if !defined(READING) && !defined(BINDINGS)
  // Metal has no colour of its own in shadow. Replace most of its painted
  // tone with the room it reflects, then let the globes run along it.
  if(surface==BRASS&&d<9.){
    vec3 r=reflect(-V,n);
    vec3 tint=mix(base/max(max(base.r,base.g),.001),vec3(1.,.82,.52),.42);
    vec3 mirrored=tint*(mix(galleryIn(r,well),passageIn(r),hall)*(.55+.45*openness)
      +vec3(1.,.80,.50)*2.1*(1.-hall)*globes(q,vy,r,34.,.55));
    mirrored+=vec3(.30,.235,.14)*pow(1.-sat(dot(n,V)),3.)*tint;
    light=mix(light,mirrored+light*.24,.80*(1.-smoothstep(4.,9.,d)));
  }
  // Rubbed lacquer on the emerald joinery and the walnut shelf edges.
  if(d<5.&&hall<.9&&(surface==WOOD||surface==PANELLING||surface==GLASS)){
    vec3 r=reflect(-V,normalize(mix(norm*sign(dot(norm,V)),n,.45)));
    float coat=(.045+.5*pow(1.-sat(dot(n,V)),4.))*(surface==GLASS?3.2:1.)*(1.-smoothstep(3.2,5.,d));
    light+=vec3(1.,.79,.50)*coat*globes(q,vy,r,surface==GLASS?60.:19.,.5)*(1.-.7*hall);
  }
  #endif
  light*=mix(ao,sqrt(ao),mapped);
  #if !defined(READING) && !defined(BINDINGS)
  // The underside sees light reflected off the previous turn of stairs.
  // Keep the lip of each board legible even in the occluded inner corner.
  if(surface==SOFFIT){
    float edge=min(coords.y,1.-coords.y);
    float joint=smoothstep(.0,.036,edge);
    float lip=exp(-sq((coords.y-.043)*36.));
    float rim=exp(-coords.x*3.9);
    vec3 bounceLight=mix(vec3(.26,.232,.214),vec3(.52,.48,.46),rim);
    light+=base*bounceLight*(.79+.21*openness);
    light=light*(.62+.38*joint)+base*vec3(.139,.101,.068)*lip;
  }
  if(surface==FLOOR && footsteps.w>0. && abs(pos.y-footsteps.y)<.035) {
    float shade=exp(-5.4*length(pos.xz-footsteps.xz));
    float contact=min(boot(pos.xz,leftSole),boot(pos.xz,rightSole));
    light*=1.-footsteps.w*(.58*exp(-sq(12.*contact))+.336*shade);
  }
  if(shaftSource.w>0. && pos.x<.31 && abs(pos.z-shaftSource.z)<1.54 && abs(pos.y-footsteps.y)<2.23){
    float shadow=footsteps.w*shaftSource.w*penumbra(pos);
    vec3 r=pos-vec3(-1.757,footsteps.y+1.15,shaftSource.z+.226);
    float cone=exp(-sq((r.y-.11)*.93)-sq((r.z+.086*r.y)*2.54)-sq(max(r.x,0.)*.87));
    float beam=shaftSource.w*cone*max(0.,dot(normalize(shaftSource.xyz-pos),n));
    float contact=exp(-23.*length(pos.xz-footsteps.xz)-max(0.,pos.y-footsteps.y)*8.);
    light*=1.-.33*shadow;
    light+=base*vec3(1.024,.873,.674)*beam*(1.-.928*shadow);
    // Reflected light reaches the desktop even under the reader's shadow.
    vec3 desk=r-vec3(.296,-.123,0.);
    float reflected=exp(-sq(desk.x*2.7)-sq(desk.y*4.9)-sq(desk.z*2.54));
    light+=shaftSource.w*base*vec3(.626,.576,.512)*reflected*(.41+.59*max(n.y,0.));
    vec2 jar=pos.xz-vec2(${In+po.z},shaftSource.z+.226-${po.x});
    float stand=pos.y-footsteps.y-${Lo+dr};
    if(surface==WOOD&&abs(stand)<.01){
      vec2 penumbraOffset=jar+vec2(.04,-.002);
      float shade=.76*exp(-max(length(jar)-.049,0.)*98.)+.45*exp(-sq(penumbraOffset.x*14.)-sq(penumbraOffset.y*22.));
      light*=1.-min(shade,.9);
    }else if(surface==GLASS && length(jar)<.05 && abs(stand)<.095){
      // The two narrow bright edges come from the doorway.
      vec3 reflection=reflect(-V,n);
      float reflectedDoor=exp(-sq(4.6*(abs(reflection.z)-.63)))*smoothstep(-.2,.76,reflection.x);
      light+=vec3(.189,.204,.191)*reflectedDoor*(.5+.5*smoothstep(.031,.063,stand));
      light+=vec3(.032,.089,.062)*exp(-sq(42.*(stand-.05)));
    }
    light*=1.-.69*shaftSource.w*footsteps.w*contact;
  }
  #endif
  #if !defined(READING) && !defined(BINDINGS)
  // Waxed parquet. The boards of this storey mirror the room above them. No
  // two were planed quite alike, so the picture breaks from one to the next
  // and softens where the grain is open. Further floors keep the glow of
  // their lamps along the mirrored sight line.
  if(surface==FLOOR){
    vec3 bent=normalize(mix(vec3(0.,1.,0.),n,.34));
    vec3 r=reflect(-V,bent);
    float graze=.05+.95*pow(1.-sat(V.y),2.6);
    float here=polished.y*(1.-smoothstep(.03,.06,abs(pos.y-polished.x)));
    if(here<1.){
      float wax=globes(q,vy,r,30.,.30);
      float cases=smoothstep(.02,.5,r.y)*(1.-smoothstep(.5,.93,r.y));
      light+=(1.-here)*vec3(1.,.77,.49)*wax*(.16+1.15*graze)*(.4+.6*openness)*(1.-.8*hall);
      light+=(1.-here)*vec3(.21,.125,.057)*cases*graze*(1.-hall)*openness;
    }
    if(here>0.){
      vec2 at=gl_FragCoord.xy/screenSize;
      vec2 tilt=(mat3(viewMatrix)*vec3(n.x,0.,n.z)).xy;
      at=vec2(at.x,1.-at.y)+vec2(tilt.x*.030,tilt.y*.085)/(1.+.35*d);
      // Stretch the picture towards the reader, as a brushed coat does.
      vec3 seen=vec3(0.);
      float total=0.;
      for(int i=-3;i<=3;i++){
        float w=exp(-.16*float(i*i));
        vec3 s=textureLod(polish,at+vec2(0.,float(i)*.0075/(1.+.2*d)),1.2).rgb;
        seen+=w*s;total+=w;
      }
      seen/=total;
      float coat=.09+.62*pow(1.-sat(V.y),3.4);
      light=mix(light,seen,here*coat);
    }
  }
  #endif
  vec3 toBook=pos-litBook;
  light+=candle*vec3(.31,.048,.008)*exp(-2.7*length(toBook))*(.12+base);
  #ifdef READING
    n=viewNormal;V=viewEye;
    vec3 face=mat3(viewMatrix)*n;
    vec3 eye=mat3(viewMatrix)*V;
    vec3 key=normalize(vec3(-.64,.66,.82));
    float sky=.5+.54*max(0.,dot(face,key))+.075*face.y;
    float gleam=pow(sat(dot(face,normalize(key+eye))),17.);
    vec3 reading=base*vec3(1.,.965,.91)*(sky+.16+glow)+metal*vec3(.24,.19,.108);
    reading+=vec3(.177,.131,.075)*gleam*(.42+metal);
    reading+=vec3(.063,.057,.036)*pow(1.-sat(dot(n,V)),3.);
    if(surface==VELLUM) reading=base*(.88+.119*sat(face.z)+.027*face.y);
    if(surface==PAPER) reading=base*(.51+.23*max(0.,dot(face,key))+.15*face.z);
    if(surface==BRASS||surface==GLASS) {
      reading+=.58*metalReflection(V,n)*(.3+base);
    }
    if(surface==FOIL) {
      float gleamBand=exp(-sq((coords.x+coords.y*.63-.92+eye.x*.55)*2.38));
      reading+=.041*gleamBand*vec3(1.,.72,.5);
      reading+=metal*vec3(.35,.292,.144)*gleamBand;
      reading+=crimson*vec3(.063,.0,.0)*gleamBand;
    }
    light=mix(light,reading,bookLight);
    // As a book comes into reading light, let the paper lose the
    // lower room's amber cast. The leather still reflects the gallery.
    if(surface==VELLUM||surface==PAPER)red*=1.-bookLight;
    if(crimson<.5)light*=1.-vec3(.387,.454,.513)*fingerShade(pos,n);
    if (surface==PAPER || surface==LEATHER) {
      vec2 paperPoint=(gl_FragCoord.xy-tabView.xy)/tabView.z;
      for(int i=0;i<8;i++){
        if(i>=tabCount)break;
        vec4 tab=tabShadow[i];
        vec2 d=abs(paperPoint-tab.xy)-tab.zw;
        float gap=max(0.,max(d.x,d.y));
        light*=1.-.62*exp(-gap/max(1.,min(tab.z,tab.w)*.19));
      }
    }

  #endif
  float dist=max(0.,d-2.);
  float height=abs(pos.y-cameraPosition.y);
  float vertical=smoothstep(.56,.95,abs(V.y));
  #ifdef READING
    // On the separate reading camera the shaft runs mostly along Z.
    // Use the room's vertical for the same haze as the receding rails.
    if(falling){
      height=abs((mat3(inRoom)*pos).y);
      vertical=smoothstep(.56,.95,height/max(d,.001));
    }
  #endif
  float fog=exp(-dist*(mix(.020,.026,vertical)+mix(.0013,.0007,vertical)*dist));
  // At a steep angle the globes themselves disappear behind each
  // floor. Their reflection on the brass still locates each storey.
  if(surface==BRASS && abs(rad-${et})<.09){
    float glint=exp(-sq(7.*q.z))+.29*exp(-sq(19.*q.z));
    light+=vec3(.67,.423,.171)*glint*smoothstep(3.,7.,height);
  }
  vec3 air=mix(hallLight(d),wellLight(height),vertical);
  light*=1.-(.34-.24*vertical)*smoothstep(2.,9.,height);
  light=mix(air,light,fog);
  light+=vec3(.012,.034,.030)*min(.9,dist*.204)*fog;
  float veil=smoothstep(3.,12.,d)*fog;
  light+=vec3(.030,.044,.034)*veil;
  #ifndef READING
    light+=litAir(cameraPosition,-V,d);
  #endif
  float edge=1.-sat(dot(-V,vec3(-viewMatrix[0].z,-viewMatrix[1].z,-viewMatrix[2].z)));
  float falloff=1.-.53*edge;
  light*=falloff;
  #ifdef BINDINGS
    // Soft occlusion continues onto the neighbouring spines as the
    // fingers close on the one that is leaving the shelf.
    if(palmShadow.w>0. && d<1.1){
      vec3 p=(viewMatrix*vec4(pos,1.)).xyz-palmShadow.xyz;
      vec3 v=tipShadow-palmShadow.xyz;
      float t=sat(dot(p,v)/max(.00001,dot(v,v)));
      float nearHand=length(p-t*v);
      light*=1.-.47*palmShadow.w*exp(-sq(nearHand*mix(12.,23.,t)));
    }
    if(overStill){
      vec3 added=graded(light+base*gleam*ao*fog*falloff,red)-graded(light,red);
      gl_FragColor=vec4(plate.rgb+added*(1.-plate.a),1.);
      return;
    }
  #endif
  light=mix(graded(light,red),wellLight(height),vertical*(1.-exp(-.034*max(height-6.,0.))));
  light+=.009*(hash(gl_FragCoord.xy)-.5);
  #ifdef READING
    if(!headroom)light=developed(light);
    light+=light*amber;
    // The still exposure includes the lamps, but cannot include their
    // glimmer over the moving cover. Intersect this ray with the nearer
    // lamp's billboard, respecting the same depth test as a walk.
    if(overStill&&crimson>.5){
      vec3 source=(viewMatrix*vec4(-${Un},${bn},0.,1.)).xyz;
      vec3 board=(viewMatrix*vec4(pos,1.)).xyz;
      if(source.z>=board.z) {
        vec4 mist=lampHalo((board.xy*(source.z/board.z)-source.xy)/2.6,-source.z);
        light+=mist.rgb*mist.a;
      }
    }
  #endif
  gl_FragColor=vec4(light,alpha);
}
`,Cb=()=>new Ft({transparent:!0,depthWrite:!1,blending:Mr,vertexShader:`
    varying vec2 coord;
    varying float depth;
    void main(){
      vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
      depth=-center.z;
      center.xy+=position.xy*2.6;
      coord=uv-.5;
      gl_Position=projectionMatrix*center;
    }
  `,fragmentShader:`
    varying vec2 coord;
    varying float depth;
    ${z0}
    void main(){
      gl_FragColor=lampHalo(coord,depth);
    }
  `});function Na(i,e){i.position.set(e.x,e.y,e.z),i.rotation.set(e.pitch,e.yaw,0,"YXZ"),i.updateMatrixWorld()}function Nb(i,e){const t=jy(),n=new Ft({side:An,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      }
    `,fragmentShader:`
      varying vec3 direction;
      ${F0}
      // Gallery after gallery goes on past the last doorway that is built.
      // Step from one to the next until the sight line meets a wall or a floor.
      vec3 galleries(vec3 ray){
        float ahead=max(abs(ray.z),.02);
        vec3 eye=vec3(cameraPosition.x,mod(cameraPosition.y+.105,${At})-.105,
          (mod(cameraPosition.z+${lt/2},${lt})-${lt/2})*sign(ray.z));
        vec3 seen=vec3(0.);
        float left=1.,reach=0.;
        for(int i=3;i<19;i++){
          float middle=float(i)*${lt}-eye.z;
          for(int side=-1;side<=1;side+=2){
            float rail=(middle+float(side)*${et})/ahead,wall=(middle+float(side)*${qt})/ahead;
            vec2 q=eye.xy+ray.xy*rail;
            float soft=rail*.0016;
            float metal=(1.-smoothstep(.022,.022+soft,abs(q.y-.52)))*step(abs(q.x),${et*Tn});
            vec2 w=eye.xy+ray.xy*wall;
            // How far the sight line passes outside the doorway.
            float past=max(abs(w.x)-${es},w.y-2.18);
            float shut=smoothstep(-.5*soft,.5*soft,past);
            float gilt=1.-smoothstep(.011,.011+.55*soft,abs(past-.018));
            float boards=1.-smoothstep(-soft,soft,w.y);
            reach=wall;
            vec3 surface=mix(vec3(.040,.075,.056),vec3(.62,.41,.17),gilt);
            // Lamplit books stand on either side of the farther doorway.
            if(side>0)surface=mix(surface,vec3(.34,.17,.065),smoothstep(1.55,1.75,abs(w.x)));
            surface=mix(surface,vec3(.17,.105,.055),boards);
            float veil=1.-exp(-.0125*reach);
            float hit=max(shut,boards);
            seen+=left*metal*mix(vec3(.62,.41,.17),hallLight(rail),veil);
            left*=1.-metal;
            seen+=left*hit*mix(surface,hallLight(wall),veil);
            left*=1.-hit;
          }
          float lamps=middle/ahead;
          vec2 q=eye.xy+ray.xy*lamps;
          float globe=length(vec2(abs(q.x)-${Un},q.y-${bn}));
          seen+=left*vec3(1.4,.98,.50)*(1.-smoothstep(.10,.12+lamps*.0016,globe));
          if(left<.01)break;
        }
        return seen+left*hallLight(200.);
      }
      void main(){
        vec3 ray=normalize(direction);
        vec3 farEnd=galleries(ray);
        float steep=smoothstep(.56,.95,abs(ray.y));
        // The shaft goes on past the last storey that is built. Follow the ray
        // to the side it meets, and find the railing or the open floor there.
        vec2 p=vec2(cameraPosition.x,mod(cameraPosition.z+${lt/2},${lt})-${lt/2});
        float reach=1e4;
        for(int i=0;i<3;i++){
          float a=float(i)*${En};
          vec2 side=vec2(sin(a),cos(a));
          float m=dot(ray.xz,side);
          if(abs(m)>1e-5)reach=min(reach,(sign(m)*${et}-dot(p,side))/m);
        }
        float y=cameraPosition.y+ray.y*max(reach,0.);
        float storey=mod(y+.21,${At});
        float soft=clamp(fwidth(y),.001,4.);
        float wood=1.-smoothstep(.045,.045+soft,abs(storey-.745));
        float brass=1.-smoothstep(.022,.022+soft,abs(storey-.700));
        brass+=1.-smoothstep(.02,.02+soft,abs(storey-.29));
        float boards=1.-smoothstep(.21,.21+soft,storey);
        vec3 seen=mix(vec3(.30,.215,.095),vec3(.045,.085,.062),boards)+vec3(.62,.41,.17)*brass;
        seen=mix(seen,vec3(.17,.078,.036),wood);
        seen=mix(seen,vec3(.36,.275,.125),smoothstep(.25,1.6,soft));
        float height=abs(y-cameraPosition.y);
        vec3 shaft=mix(seen,wellLight(height),1.-exp(-.034*height));
        gl_FragColor=vec4(mix(farEnd,shaft,steep),1.);
      }
    `}),s=new Lt(new Af(42,32,24),n);s.frustumCulled=!1,s.renderOrder=1,i.add(s);const r=Ch(!0),o=Ch(!1),a=hb(),l=ub(),{shelves:c}=Jy([r,a,l]),u=ya(e,1,c,!0),h=ya(e,0,c),f=ya(e,1,c),d=ya(e,1,c),p=M=>M<0?f:d,v=Cb(),m=new Xi,g=(M,S,w,_=!1)=>(M.position.set(0,S,w),i.add(M),t.track(M,_?S+bn+1.3:void 0),M),y=(M,S)=>{const w=M===0&&S===0,_=Math.abs(M)<=1&&Math.abs(S)<=2,x=new Bn;x.add(new Lt(_?r:o,e.solid));const b=w?u.cases:M===0&&Math.abs(S)===1?p(S).cases:void 0;if(b?x.add(...b):x.add(h.cases[0].clone()),_)for(const I of[-1,1]){const A=new Lt(m,v);A.position.set(I*Un,bn,0),x.add(A)}if(g(x,M*At,S*lt,_),b)for(const I of b)t.track(I)};for(let M=-3;M<=3;M++){const S=M===0?12:Math.abs(M)<=2?2:0;for(let x=-S;x<=S;x++)y(x,M);if(M===3)continue;const w=(M+.5)*lt,_=Math.abs(w)<lt?10:Math.abs(w)<2*lt?2:0;for(let x=-_;x<=_;x++)g(new Lt(l,e.hall),x*At,w),Math.abs(x)<=2&&g(new Lt(a,e.hall),x*At,w)}return{volumes:u,adjacent:p,light:v,distance:n,sight:t}}function Db(i){const e=new Set;i.traverse(t=>{t instanceof Lt&&e.add(t.geometry),t instanceof No&&t.dispose()});for(const t of e)t.dispose()}async function Yl(i,e){Bi(e);const t=i.getContext();if(!("fenceSync"in t))return;const n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(n){t.flush();try{await new Promise(s=>{let r;function o(){window.clearTimeout(r),e==null||e.removeEventListener("abort",o),s()}const a=()=>{t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED?r=window.setTimeout(a,8):o()};e==null||e.addEventListener("abort",o,{once:!0}),a()})}finally{t.deleteSync(n)}if(Bi(e),t.isContextLost())throw new Error("The graphics context was lost.")}}async function Ib(i,e){const t=new V3({canvas:i,antialias:!0,powerPreference:"low-power",alpha:!1}),n=new As;n.background=new ht(198922);const s=new Qt(62,1,.013,44);n.add(s),Na(s,Xt);const r=Gy(t);let o;try{r.link(),o=await Ab(e);const O=Math.min(8,t.capabilities.getMaxAnisotropy());for(const R of o.textures)R.anisotropy=O;let U=performance.now();for(const R of o.textures)Bi(e),t.initTexture(R),performance.now()-U>10&&(await new Promise(k=>setTimeout(k,0)),U=performance.now());await Yl(t,e),r.draw()}catch(O){throw r.dispose(),o==null||o.dispose(),t.dispose(),O}const a=new As;n.add(a);const{volumes:l,adjacent:c,light:u,distance:h,sight:f}=Nb(a,o);n.onBeforeRender=a.onBeforeRender=(O,U,R)=>{a.visible&&f.prepare(R.userData.sight??R,R!==s)};const d=l.glints;n.add(d);const{freezeSpines:p,stillRoom:v,overStill:m,screenSize:g}=o.uniforms,y=Yy(o.uniforms.sparkle,g);n.add(y.dust);const M=Wy(t),S=Zy(t,o),w=new Qt(62,1,.008,44),_=new As,x=new Lt(ib(),new Ss({colorWrite:!1})),b=new Bn,I=[-1,1].map(O=>({mesh:new Lt(l.cases[0].geometry,x.material),offset:O}));for(const O of[x,...I.map(U=>U.mesh)])O.matrixAutoUpdate=!1,O.renderOrder=-1,b.add(O);b.visible=!1,_.add(b);const A=new N;function L(O,U,R){const k=wp(O,U,R);return A.x===O&&A.y===U&&A.z===k?!1:(A.set(O,U,k),s.aspect=O/U,s.fov=fd(s.aspect),s.updateProjectionMatrix(),t.setDrawingBufferSize(O,U,k),M.resize(i.width,i.height),S.resize(i.width,i.height),g.value.set(i.width,i.height),!0)}return{camera:s,scene:n,renderer:t,materials:o,volumes:l,adjacent:c,resize:L,actors:_,stage:w,invalidate:M.release,ready:(O,U)=>Promise.all([M.compile(O,s,n),t.compileAsync(U,w,_)]),async prepare(O,U){await Promise.all([M.compile(n,s),t.compileAsync(_,w),t.compileAsync(O,w,_)]),Bi(e);const R=t.getViewport(new rt),k=w.position.z;try{w.position.z=.45,t.setViewport(0,0,1,1),b.visible=!0,t.render(_,w),t.render(U,w),await Yl(t,e),t.render(O,w),M.expose(n,s,0),M.compose()}finally{b.visible=!1,w.position.z=k,t.setViewport(R)}await Yl(t,e)},paint(O=0,U=!1,R){if(b.visible=R!==void 0,R){x.matrix.makeRotationY(-R.wall*En).premultiply(s.matrixWorldInverse),x.matrixWorldNeedsUpdate=!0;for(const{mesh:q,offset:X}of I){const j=R.column+X;q.visible=j>=0&&j<ss,q.visible&&(q.matrix.multiplyMatrices(s.matrixWorldInverse,l.at({...R,column:j})),q.matrixWorldNeedsUpdate=!0)}}y.follow(s.position);const k=n.background;try{(!U||!M.exposed(s))&&S.reflect(a,s),U?(p.value=!0,v.value=n.background=M.still(a,s),p.value=!1,a.visible=!1,m.value=!0,d.visible=d.count>0):M.release(),M.expose(n,s,O)}finally{S.release(),p.value=!1,v.value=null,d.visible=m.value=!1,a.visible=!0,n.background=k}this.foreground()},foreground(){M.compose(),_.children.length>1&&(t.autoClear=!1,t.clearDepth(),o.uniforms.headroom.value=!1,t.render(_,w),o.uniforms.headroom.value=!0,t.autoClear=!0)},dispose(){x.geometry.dispose(),x.material.dispose(),Db(n),M.dispose(),S.dispose(),y.dispose(),r.dispose(),o.dispose(),u.dispose(),h.dispose(),t.dispose()}}}function U0(i,e=0){const t=i.attributes.position.array,n=i.index.array,s=new Float32Array(t.length),r=new Tt(s,3).setUsage(_r);return i.setAttribute("normal",r),e?Ob(t,r,e):()=>{s.fill(0);for(let o=0;o<n.length;o+=3){const a=3*n[o],l=3*n[o+1],c=3*n[o+2],u=t[c]-t[l],h=t[c+1]-t[l+1],f=t[c+2]-t[l+2],d=t[a]-t[l],p=t[a+1]-t[l+1],v=t[a+2]-t[l+2],m=h*v-f*p,g=f*d-u*v,y=u*p-h*d;s[a]+=m,s[a+1]+=g,s[a+2]+=y,s[l]+=m,s[l+1]+=g,s[l+2]+=y,s[c]+=m,s[c+1]+=g,s[c+2]+=y}for(let o=0;o<s.length;o+=3){const a=s[o],l=s[o+1],c=s[o+2],u=1/(Math.sqrt(a*a+l*l+c*c)||1);s[o]=u*a,s[o+1]=u*l,s[o+2]=u*c}r.needsUpdate=!0}}function Ob(i,e,t){const n=e.array,s=t*3;return()=>{for(let r=0;r<i.length;r+=s){const o=r+s-3,a=r===0,l=o+3===i.length;for(let c=r;c<o;c+=3){const u=l?c:c+s,h=c+3,f=a?c:h-s,d=a?c:c-s,p=c===r?o-3:c-3,v=l?c:p+s,m=i[u]-i[f],g=i[u+1]-i[f+1],y=i[u+2]-i[f+2],M=i[h]-i[v],S=i[h+1]-i[v+1],w=i[h+2]-i[v+2],_=i[f]-i[p],x=i[f+1]-i[p+1],b=i[f+2]-i[p+2],I=i[d]-i[v],A=i[d+1]-i[v+1],L=i[d+2]-i[v+2],O=g*w-y*S+x*L-b*A,U=y*M-m*w+b*I-_*L,R=m*S-g*M+_*A-x*I,k=1/(Math.sqrt(O*O+U*U+R*R)||1);n[c]=O*k,n[c+1]=U*k,n[c+2]=R*k}n[o]=n[r],n[o+1]=n[r+1],n[o+2]=n[r+2]}e.needsUpdate=!0}}const zb=[[21,16,12,-1],[19,29,23,-1],[13,30,25,-1],[12.3,30.5,25.5,-.85],[12,31,26,0],[12.4,32,27,0],[14,32,27,0],[17,32.5,27.5,0],[21,33,28,0],[26,33.5,28.5,0],[27,34,29,0],[27,37.3,33.3,1],[28,38.5,34.5,1],[29,39,35,1],[33,39.5,35.5,1],[40,39.3,35.3,1],[48,38.9,34.9,1],[56,38.7,34.7,1],[64,38.8,34.8,1],[72,39.2,35.2,1],[80,39.7,35.7,1],[88,40.3,36.3,1],[95,40.9,36.9,1],[102,41.5,37.5,2],[109,42.1,38.1,2],[116,42.7,38.7,2],[123,43.3,39.3,2],[131,44,40,2],[138,44.6,40.6,2],[146,45.2,41.2,2],[155,45.9,41.9,2],[164,46.5,42.5,2],[173,47,43,2],[182,47.4,43.4,2],[191,47.8,43.8,2],[199,48.1,44.1,2],[207,48.4,44.4,2],[215,48.6,44.6,2],[222,48.8,44.8,2],[229,49,45,2],[235,49.1,45.1,2],[241,49.2,45.2,2],[246,49.4,45.4,2],[252,49.6,45.6,2],[257,49.8,45.8,2],[263,50,46,2],[269,50.2,46.2,2],[277,50.5,46.5,2],[285,50.9,46.9,2],[294,51.3,47.3,2],[303,51.8,47.8,2],[317,52.7,48.7,2],[334,54,50,2],[353,55.5,51.5,2],[381,57.5,53.5,2],[411,60,56,2],[448,63,59,2],[489,67,63,2],[544,73,69,2]],Bh=zb.map(([i,e,t,n])=>{const s=H(i,34,158)*(1-.42*H(i,190,262)),r=n<=0?0:1.2+1.5*s+1.5*H(i,262,411),o=1-.15*H(i,96,230)-.1*H(i,270,430);return[i,e*o+r,t*o+.86*r,n]}),Fb=[[57,15,-1.5,1.25,3.4],[73,-22,2.3,1.35,4.4],[88,25,-.35,1.2,4.6],[104,-30,-2,1.5,5.8],[122,27,1.5,1.35,6],[141,-28,-.6,1.4,6.6],[163,33,2.7,1.45,6.6],[184,-29,.7,1.4,7],[208,28,-1.4,1.45,7.4],[233,-24,1.9,1.4,7.6],[259,23,.2,1.45,7.4],[289,-24,-2.2,1.5,6.6]],lr=Bh.flatMap((i,e)=>{const t=Bh[e+1];return i[0]>=88&&i[0]<317&&t[0]-i[0]>6?[i,i.map((n,s)=>(n+t[s])*.5)]:[i]}),yn=52,ba=[48,64,80],ti={around:251,centre:65,halfWidth:19,halfLength:33,corner:8},k0=.21,B0=.008,H0=.112,zt=(i,e)=>Math.exp(-((i/e)**2));function G0(i){return lr.map(([e,t,n,s])=>{const r=new Float32Array((yn+1)*5),o=e*.001;let a=0;const l=H(e,51,112)*(1-H(e,297,451)),c=H(e,92,109);for(let p=0;p<=yn;p++){const v=p*Ct/yn,m=Math.cos(v),g=Math.sin(v),y=-i*m,M=Math.abs(v-Math.PI/2),S=M*ti.around/Ct-ti.halfWidth,w=Math.abs(e-ti.centre)-ti.halfLength,_=Math.max(S,w,Math.SQRT1_2*(S+w+ti.corner)),x=H(e,28,34)*(2.87*H(_,3.8,-3.8)-.87*zt(_-2.5,2.9)),b=c*(.47*zt(M-.13,.09)-.56*zt(M,.071)),I=.62*y+.785*g,A=.62*g-.785*y,L=A+.41-.0031*(e-83),O=1.45*l*H(I,.26,.93)*zt(e-145,72),U=O*(2.69*zt(L-.22,.293)-2.34*zt(L,.176)),R=e-115+25*y+9*g*y,k=H(g,.48,.934)*(.76-.98*y),q=k*(2.44*zt(R-13,13)-3.17*zt(R,9.1)),X=H(I,.07,.77),j=e-189-45*A+11*A*A,D=e-236+30*A+15*A*A,Z=e-268-37*A,K=X*H(A,-.67,.35),se=X*H(A,.62,-.37),ue=K*(zt(j,9.78)-.74*zt(j+16,15))+.92*se*(zt(D,9.7)-.74*zt(D-14,15))+.59*K*(zt(Z,11.5)-.66*zt(Z+17,16)),G=H(-g,.21,.84),Y=e-168-34*y+17*y*y,F=G*(2.84*zt(Y+15,16)-3.51*zt(Y,9.2)),de=H(y,.36,.89)*H(g,.49,-.21),re=e-126+36*g+14*g*g,ye=de*(2.65*zt(re-14,15)-2.67*zt(re,9.1)),Ue=l*(1.53*y*(1-4*g*g)+.86*g*(1-4*y*y)-.75*y*g),ne=i*(v-Math.PI/2)+k0-B0*(e-12),ve=1.46*zt(ne-.17,.19)-1.08*zt(ne+.05,.11),Ce=.8*Math.sin(v*3)+ve*(1-H(e,19,27));let Ae=0,Ne=0;for(const[st,qe,nt,Pe,Oe]of Fb){const B=Gt(nt,i*(v-Math.PI/2)),ot=H(Math.abs(B),Pe,Pe*.3);if(!ot)continue;const Qe=e-st-qe*B,Ze=e<102?H(_,2,15):1;Ae+=.62*Ze*ot*Oe*(.74*zt(Qe-11,10.5)-.86*zt(Qe,7.6)),Ne+=Ze*ot*Oe*zt(Qe,8.2)}const We=s>0?b+x+U+Ue+q+F+ye+Ae:Ce;r[p*5]=.001*(t+We)*m;const je=s<=0?(.0021*y-.001+.0023*zt(ne-.29,.32))*(1-H(e,12,26)):(1-H(e,47,112))*(.0039*g+.0016*y);r[p*5+1]=(8e-4+9e-4*l)*Math.sin(-i*v*2+o*18)+je,r[p*5+2]=.001*(n+We)*g-.001,r[p*5+3]=ue;const He=Math.hypot(r[p*5],r[p*5+1],r[p*5+2]);a=Math.max(a,He*(1-H0*Math.min(0,ue))),r[p*5+4]=.093*O*zt(L,.143)+.11*k*zt(R,9.3)+.146*G*zt(Y,8.8)+.127*de*zt(re,8.5)+.052*Ne}const u=H(e,21,27)*(1-H(e,69,131)),h=xe(.26,.94,H(e,29,256)),f=1-H(e,67,131),d=s>0?.006*H(e,38,190)*(1-.5*H(e,300,448)):0;return{mm:e,width:o,pattern:r,ride:u,draw:f,slip:h,hang:d,radius:a+d}})}const Ub=G0(-1),kb=G0(1);function Bb(i,e,t){const n=e.getAttribute("position"),s=e.getAttribute("normal"),r=[[4.6,-1.4],[5.1,.56],[4.91,1.48],[4.53,1.79],[4.12,1.73],[3.38,1.4],[2.85,1.28],[2.43,2.02],[1.72,2.45],[.89,2.79],[0,2.86]],o=new Ef(r.map(([v,m])=>new ct(v*.001,m*.001)),18),a=new Ft({uniforms:{bookLight:t},vertexShader:`
      varying vec3 outward,view;
      varying float radius;
      void main(){
        radius=length(position.xz)*1000.;
        outward=normalMatrix*mat3(instanceMatrix)*normal;
        vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
        view=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform float bookLight;
      varying vec3 outward,view;
      varying float radius;
      void main(){
        vec3 n=normalize(outward),eye=normalize(view);
        vec3 key=normalize(vec3(-.61,.74,.59));
        float incidence=dot(n,key);
        float wrap=smoothstep(-.7,.94,incidence);
        float highlight=max(0.,dot(n,normalize(eye+key)));
        float rim=1.-max(0.,dot(n,eye));
        float aa=max(.14,.45*fwidth(radius));
        vec3 horn=mix(vec3(.024,.019,.031),vec3(.092,.065,.056),wrap);
        vec3 gilt=mix(vec3(.154,.075,.033),vec3(.832,.597,.26),wrap);
        float cap=1.-smoothstep(2.49-aa,2.49+aa,radius);
        float band=1.-smoothstep(.23-aa,.23+aa,abs(radius-4.43));
        vec3 colour=mix(horn,gilt,cap+.52*band);
        colour+=vec3(.135,.165,.154)*rim*rim;
        colour+=vec3(.78,.75,.65)*pow(highlight,40.)*(.19+.58*cap);
        colour*=1.-vec3(.147,.190,.216)*(1.-bookLight);
        gl_FragColor=vec4(colour,1.);
      }`}),l=new No(o,a,i.length);l.instanceMatrix.setUsage(_r);const c=new N,u=new N,h=new N,f=new N,d=new Ie;function p(){for(let v=0;v<i.length;v++){const m=i[v];c.fromBufferAttribute(n,m),u.fromBufferAttribute(s,m).negate(),f.fromBufferAttribute(n,m+yn+1).sub(c),h.crossVectors(u,f).normalize(),f.crossVectors(h,u),l.setMatrixAt(v,d.makeBasis(h,u,f).setPosition(c))}l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere()}return{studs:l,fasten:p,dispose(){l.dispose(),o.dispose(),a.dispose()}}}function Hb(i,e,t){const n=e<0?Ub:kb,s=[],r=[],o=[],a=new Float32Array((yn+1)*lr.length*3);for(let D=0;D<lr.length;D++)for(let Z=0;Z<=yn;Z++)if(r.push(Z/yn,lr[D][0]*.001,lr[D][3]),Z===yn/4+e&&ba.includes(lr[D][0])&&o.push(D*(yn+1)+Z),Z&&D){const K=(D-1)*(yn+1)+Z-1;s.push(K,K+yn+1,K+1,K+1,K+yn+1,K+yn+2)}const l=new an,c=new Tt(a,3).setUsage(_r);l.setAttribute("position",c);const u=new Tt(new Float32Array(a.length/3),1).setUsage(_r);l.setAttribute("occlusion",u),l.setAttribute("seam",new Tt(new Float32Array(r),3)),l.setIndex(s);const h=U0(l,yn+1),f=new Ft({side:dn,uniforms:{bookLight:t,grain:i.uniforms.twill,direction:{value:e}},vertexShader:`
      varying vec3 outward,uvs,view;
      varying float shadow;
      attribute vec3 seam;
      attribute float occlusion;
      uniform float direction;
      void main(){
        shadow=occlusion;
        uvs=seam;
        uvs.x=.25+direction*(seam.x-.25);
        outward=normalMatrix*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        view=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform float bookLight;
      varying vec3 outward,uvs,view;
      varying float shadow;
      uniform sampler2D grain;
      void main(){
        vec3 n=normalize(outward);
        if(!gl_FrontFacing)n=-n;
        float shirt=1.-smoothstep(.03,.97,uvs.z);
        vec2 uv=vec2(uvs.x,uvs.y*3.46);
        float fleece=texture2D(grain,uv).r-.5;
        float plain=texture2D(grain,uv*2.).r-.5;
        // On each wrist the vent and its buttons are on the outside.
        float edge=abs(uvs.x-.25);
        float split=1.-smoothstep(.092,.128,uvs.y);
        float seam=exp(-pow(edge*201.,2.))*(1.-split);
        float light=dot(n,normalize(vec3(-.61,.74,.59)));
        float fill=max(0.,dot(n,normalize(vec3(.76,.4,-.41))));
        float incidence=clamp(abs(dot(n,normalize(view))),0.,1.);
        float rim=pow(1.-incidence,3.);
        float key=.56*smoothstep(-.49,1.05,light)+.44*smoothstep(.02,.69,light);
        vec3 wool=mix(vec3(.022,.029,.049),vec3(.146,.166,.219),key);
        wool+=vec3(.025,.042,.05)*fill+vec3(.084,.071,.058)*pow(max(light,0.),3.);
        wool*=1.+.358*fleece+.068*plain;
        float sheen=pow(max(0.,dot(n,normalize(normalize(view)+vec3(-.61,.74,.59)))),9.);
        wool+=vec3(.06,.063,.074)*sheen+vec3(.086,.091,.111)*rim;
        wool*=1.-.52*smoothstep(.48,.86,rim);
        // The two edges of the pressed seam catch different light.
        float edgeWidth=max(.00065,.5*fwidth(uvs.x));
        float ridge=exp(-pow(abs(uvs.x-.244)/(.0034+edgeWidth),2.))*(1.-split);
        wool+=vec3(.023,.023,.026)*ridge;
        wool*=1.-.29*seam;
        float finish=1.-smoothstep(.003,.009,edgeWidth);
        float stitch=cos(uvs.y*1378.)*(1.-smoothstep(.0006,.00174,fwidth(uvs.y)));
        wool+=vec3(.009,.012,.017)*ridge*stitch*finish;
        wool*=1.-shadow;
        float stitchWidth=max(.00024,.5*fwidth(uvs.y));
        // Only the cuff reaches deep under the shelf. Let the shadow
        // fall away along the arm before it gets to the elbow.
        float shade=(1.-bookLight)*(1.-smoothstep(.06,.29,uvs.y));
        vec3 lightOnCloth=1.-vec3(.136,.186,.216)*shade;
        if(uvs.y>.16){
          gl_FragColor=vec4(wool*lightOnCloth,1.);
          return;
        }
        // Save the plain panel before laying the braid underneath it.
        vec3 panelCloth=wool+vec3(.003,.009,.012);
        float hem=exp(-pow(abs(uvs.y-.030)*850.,2.));
        wool*=1.-.27*hem;
        float roll=exp(-pow(abs(uvs.y-.0285)*1100.,2.));
        wool+=vec3(.044,.045,.046)*roll;
        float turn=exp(-pow(abs(uvs.y-.0355)*615.,2.));
        wool+=vec3(.019,.024,.028)*turn;
        // The emerald welt and narrow gilt thread continue the trim
        // on the traveller's mantle. Filter the edges as the wrist tips.
        float facing=1.-smoothstep(.00158-stitchWidth,.00158+stitchWidth,abs(uvs.y-.0326));
        wool=mix(wool,vec3(.027,.247,.186)*(.62+.60*key),facing*.88);
        float braid=1.-smoothstep(.0009-stitchWidth,.0009+stitchWidth,abs(uvs.y-.0377));
        float fade=1.-smoothstep(.0014,.0038,stitchWidth);
        vec3 gilt=mix(vec3(.224,.143,.084),vec3(.613,.449,.262),key);
        wool=mix(wool,gilt+vec3(.116,.108,.074)*sheen,braid*.84*fade);
        // On the turn, keep the clipped corners and the fine edge
        // inside the sleeve silhouette, just like the pocket cuff.
        float around=(uvs.x-.25)*${ti.around/1e3};
        vec2 panel=vec2(around,uvs.y-${ti.centre/1e3});
        vec2 end=abs(panel)-vec2(${ti.halfWidth/1e3},${ti.halfLength/1e3});
        float edgeDistance=max(max(end.x,end.y),${Math.SQRT1_2}*(end.x+end.y+${ti.corner/1e3}));
        float border=max(.00024,.5*fwidth(edgeDistance));
        float cover=1.-smoothstep(-border,border,edgeDistance);
        float lip=exp(-abs(edgeDistance)*306.);
        wool*=1.-.68*lip;
        wool=mix(wool,panelCloth*(1.-.19*lip),cover);
        float trim=1.-smoothstep(.00055-border,.00055+border,abs(edgeDistance+.0022));
        wool=mix(wool,vec3(.026,.203,.149)*(.79+.64*key),trim*.79*fade);
        wool*=1.-.38*(1.-smoothstep(.00053-border,.00053+border,abs(edgeDistance)));
        // The shirt turns back against the wrist. The overhanging
        // coat casts a narrow, warm shadow across the linen.
        float turnUnder=exp(-pow(abs(uvs.y-.016)*1350.,2.));
        vec3 linen=mix(vec3(.087,.111,.149),vec3(.276,.299,.355),key);
        linen+=vec3(.042,.046,.059)*fill+vec3(.049,.047,.044)*rim;
        float lap=uvs.x-.25+${k0/Ct}-${B0*1e3/Ct}*(uvs.y-.012);
        float under=exp(-abs(lap)*86.);
        linen*=1.+.225*plain-.148*turnUnder-.39*under;
        linen+=vec3(.042,.044,.046)*exp(-abs(lap-.007)*148.);
        linen+=vec3(.053,.046,.047)*exp(-pow(abs(uvs.y-.013)*1030.,2.));
        linen*=1.-.66*smoothstep(.04,.77,-uvs.z);
        linen*=1.-vec3(.29,.36,.39)*exp(-max(0.,.027-uvs.y)*221.);
        vec3 colour=mix(wool,linen,shirt);
        // The fastenings sit a stitch to the outside of the seam.
        vec2 stud=vec2(around-${ti.around/(yn*1e3)},uvs.y-${ba[0]/1e3});
        const float spacing=${(ba[1]-ba[0])/1e3};
        stud.y-=spacing*clamp(floor(stud.y/spacing+.5),0.,2.);
        colour*=lightOnCloth;
        colour*=1.-.72*exp(-pow(length(stud+vec2(.0006,-.0013))*157.,2.));
        gl_FragColor=vec4(colour,1.);
      }`}),d=new Lt(l,f),p=new gn,v=new Jn,m=new gn;d.intersectsFrustum=D=>p.isEmpty()||D.intersectsBox(p);const g=Bb(o,l,t);d.add(g.studs);const y=new N(0,-1,0),M=y.clone(),S=new N,w=new N,_=new N,x=new _t,b=new Ie,I=new _t,A=new _t,L=new _t,O=new _t,U=new N,R=new N,k=new N,q=new N,X=new _t;function j(D,Z,K,se){w.copy(D).normalize(),_.copy(Z).normalize(),A.setFromUnitVectors(y,w).premultiply(K);const ue=e*Math.PI/2,G=ue+Gt(ue,2*Math.atan2(A.y,A.w)),Y=w.dot(_),F=H(Y,.93,.06);k.subVectors(_,w),q.set(0,-1,0).applyQuaternion(d.getWorldQuaternion(X).invert());const de=xe(.078,H0,F),re=xe(-.0042,.0028,H(Y,.995,.42)),ye=.072+.044*F,Ue=.257;L.setFromUnitVectors(y,w),A.setFromUnitVectors(w,_),U.copy(w),S.set(0,0,0);let ne=0,ve=0;p.makeEmpty();for(const{mm:Ce,width:Ae,pattern:Ne,slip:We,ride:je,draw:He,hang:st,radius:qe}of n){if(Ae<=Ue-ye)S.copy(w).multiplyScalar(Ae+re*je+se*He),x.copy(L);else{const Pe=Math.min(1,(Ae-Ue+ye)/(2*ye));O.identity().slerp(A,Pe),M.copy(w).applyQuaternion(O),S.addScaledVector(R.addVectors(U,M).normalize(),Ae-ve),U.copy(M),x.multiplyQuaternions(O,L)}ve=Ae,v.set(S,qe).applyMatrix4(d.matrixWorld).getBoundingBox(m),p.union(m),I.setFromAxisAngle(y,xe(-e*.17,G-e*.58,We)),b.makeRotationFromQuaternion(x.multiply(I));const nt=b.elements;for(let Pe=0;Pe<=yn;Pe++){const Oe=Ne[Pe*5],B=Ne[Pe*5+1],ot=Ne[Pe*5+2],Qe=nt[0]*Oe+nt[4]*B+nt[8]*ot,Ze=nt[1]*Oe+nt[5]*B+nt[9]*ot,pe=nt[2]*Oe+nt[6]*B+nt[10]*ot;let mt=1,Ge=Ne[Pe*5+4];if(Ce>116&&Ce<353){const P=H(Qe*k.x+Ze*k.y+pe*k.z,-.041,.039),J=de*(.28+.72*P)*Ne[Pe*5+3];mt-=J,Ge+=J*2.6}u.array[ne/3]=Ge;const Xe=st&&st*H(Qe*q.x+Ze*q.y+pe*q.z,-.006,.05);a[ne++]=S.x+mt*Qe+Xe*q.x,a[ne++]=S.y+mt*Ze+Xe*q.y,a[ne++]=S.z+mt*pe+Xe*q.z}}c.needsUpdate=u.needsUpdate=!0,h(),g.fasten()}return{mesh:d,drape:j,dispose(){g.dispose(),l.dispose(),f.dispose()}}}const jr=.234,jl=.317;function Gb(){const i=new N,e=new N,t=new N,n=new N,s=new N,r=new N,o=new N;function a(c,u){const h=tt((.092-c.dot(o))/u,-1,1),f=i.dot(o);f<h&&i.addScaledVector(o,-f).normalize().multiplyScalar(Math.sqrt(1-h*h)).addScaledVector(o,h),n.copy(c).addScaledVector(i,u)}function l(c,u,h,f,d=0,p=0,v=0,m=0){const g=H(Math.abs(u.x),.31,.82),y=zi(0,-c.z-.485,.04);n.set(h*(.193+.041*g),-.237-.041*g,.062-y-.023*g),i.subVectors(n,c);const M=jr+jl-.007,S=M-zi(0,M-Math.max(.18,i.length()),.1);i.normalize();const w=f.projectionMatrix.elements,_=H(f.aspect,.82,1.18),x=xe(m,1,_);o.set(h*(1-x),-x,(1-x)/w[0]+x/w[5]).normalize(),a(c,S);const b=(S*S+jr**2-jl**2)/(2*S),I=Math.sqrt(Math.max(0,jr**2-b**2));if(r.copy(u).negate(),e.set(h*xe(.24,.78,g),-1,.1).normalize(),t.lerpVectors(r,e,.39).normalize(),t.addScaledVector(i,-t.dot(i)).normalize(),s.copy(c).addScaledVector(i,b).addScaledVector(t,I),d){t.subVectors(s,c).normalize().lerp(r,.74*d).normalize(),p&&h*t.x<0&&(t.x*=1-.41*p,t.normalize());const A=zi(.065,.24-h*c.x,.13),L=zi(.18,.335+c.y,.09);e.set(h*A,-L,.205).normalize();const O=zi(.065,.25-r.distanceTo(t),.08),U=.86*Math.min(1,d)*H(c.y,-.36,-.175);if(t.lerp(e,U*O/Math.hypot(O,e.distanceTo(t))).normalize(),m){const R=xe(.174,.147,m)-.018*H(-u.z,.43,.74),k=(h*R-c.x)/jr;t.x=xe(t.x,k,.78*m),t.normalize().lerp(r,xe(.16,.22,_)*m).normalize()}v&&t.addScaledVector(e.set(h*.087,-.121,-.042),v).normalize(),s.copy(c).addScaledVector(t,jr),i.subVectors(n,s).normalize(),m&&(e.set(h*.224,-.275,.91),r.crossVectors(c,t).normalize(),e.addScaledVector(r,-.82*e.dot(r)),i.lerp(e.normalize(),m*.87).normalize()),p&&i.lerp(e.set(h*.225,-.266,.938),p).normalize(),v&&i.addScaledVector(e.set(h*.294,-.456,0),v).normalize(),a(s,jl)}return{elbow:s,shoulder:n}}return l}const Vb=[new N(-.00548,.01836,-.0132),new N(-.00166,.01734,-.01413),new N(.00241,.0187,-.01257),new N(.00644,.01792,-.01197),new N(.00623,.01276,-.00904)],V0=`
  uniform mat4 front, back;
  const vec3 centre=vec3(.1145,0.,-.01575);
  const vec3 extent=vec3(.1145,.176,.02075);
  const vec3 key=normalize(vec3(-.61,.74,.59));
  varying vec3 base, local, normalAt, point, bed;
  varying float dorsal, occlusion, shadow;
`,Wb=`
  #include <common>
  #include <skinning_pars_vertex>
  attribute vec3 color;
  ${V0}
  uniform float cuffLift;
  uniform vec3 fingers[24], knuckles[10], towardElbow[2];
  // Follow the cone from the skin to the warm light above the shelf.
  // As it broadens past the fore edge the shadow softens on the palm.
  float blocked(mat4 board,vec3 origin,vec3 ray){
    vec3 p=(board*vec4(origin,1.)).xyz-centre;
    vec3 stepToLamp=mat3(board)*ray;
    float cover=0.;
    float t=.005;
    for(int j=0;j<6;j++){
      vec3 d=abs(p+t*stepToLamp)-extent;
      float edge=max(d.x,max(d.y,d.z));
      float penumbra=.002+.35*t;
      cover=max(cover,1.-smoothstep(-penumbra,penumbra,edge));
      t*=2.;
    }
    return cover;
  }
  // The middle joint can sit two centimetres outside a straight
  // line through a bent finger. Follow both sides of the bend.
  float shadeFrom(vec3 a,vec3 b,vec3 n,float nearWidth,float farWidth){
    vec3 along=b-a;
    float t=clamp(-dot(a,along)/max(.000001,dot(along,along)),0.,1.);
    vec3 v=a+t*along;
    float d=max(.0001,length(v));
    float facing=smoothstep(-.24,.76,dot(v,n)/d);
    float width=mix(nearWidth,farWidth,t);
    return facing*(1.-smoothstep(.76*width,3.29*width,d));
  }
  // Measure the nail in its own rest plane. The third coordinate
  // distinguishes the face of the nail from the fleshy pad behind it.
  vec3 nail(vec3 origin,vec3 across,vec3 along){
    vec3 offset=position*1000.-origin;
    return vec3(dot(offset,across),dot(offset,along),dot(normal,normalize(cross(across,along))));
  }
  void main(){
    #include <skinbase_vertex>
    #include <beginnormal_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    dorsal=smoothstep(-.46,.57,normal.z);
    base=color;
    // Distance above the shirt in the bent skeleton. The wrist turns
    // inside the cuff, which shades only the last few millimetres.
    int hand=determinant(mat3(modelMatrix))<0.?0:1;
    float gap=.012+(hand==0?cuffLift:0.)-dot(transformed,towardElbow[hand]);
    base*=1.-vec3(.71,.82,1.06)*exp(-max(0.,gap)*127.);
    local=position;
    // The first skin influence identifies each last phalanx.
    int tip=int(skinIndex.x);
    if(tip==3)bed=nail(vec3(-73.1372,88.2251,-55.6732),vec3(.0200,.1036,.0802),vec3(-.0161,.0798,-.0737));
    else if(tip==6)bed=nail(vec3(-33.2392,163.8833,-33.1938),vec3(.1694,.0376,-.0091),vec3(-.0073,.0896,-.0828));
    else if(tip==9)bed=nail(vec3(9.2275,173.1664,-31.2689),vec3(.1701,-.0099,-.0115),vec3(.0103,.1037,-.0690));
    else if(tip==12)bed=nail(vec3(41.6288,160.8548,-26.2738),vec3(.1864,-.0254,-.0221),vec3(.0231,.0860,-.0884));
    else if(tip==15)bed=nail(vec3(59.8620,127.9095,-26.6585),vec3(.2074,-.0768,-.0274),vec3(.0479,.1108,-.0985));
    else bed=vec3(0.,-3.,-1.);
    point=(modelMatrix*vec4(transformed,1.)).xyz;
    normalAt=mat3(modelMatrix)*objectNormal;
    // Contact darkens the web and the sides of the curled fingers.
    // The mirrored rig owns the first five pad segments on the book.
    int offset=hand*12;
    vec3 outwards=normalize(normalAt);
    vec3 lamp=key*mat3(viewMatrix);
    vec3 origin=point+.0015*outwards;
    shadow=max(blocked(front,origin,lamp),blocked(back,origin,lamp));
    occlusion=0.;
    for(int f=0;f<5;f++){
      // A finger only receives shadows from the other digits.
      if(tip>0 && (tip-1)/3==f)continue;
      int i=offset+f*2;
      vec3 a=fingers[i]-point;
      vec3 k=knuckles[hand*5+f]-point;
      vec3 b=fingers[i+1]-point;
      float hinge=f==0?.0122:.0104;
      float cover=max(shadeFrom(a,k,outwards,f==0?.0168:.0132,hinge),
                      shadeFrom(k,b,outwards,hinge,f==0?.0096:.0087));
      occlusion+=cover*(1.-occlusion);
    }
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }
`,Xb=`
  uniform sampler2D detail;
  ${V0}
  uniform mat4 toShelf;
  uniform float nearBook, bookLight;
  float box(vec3 p){
    vec3 d=abs(p-centre)-extent;
    return length(max(d,0.));
  }
  void main(){
    vec3 n=normalize(mat3(viewMatrix)*normalAt);
    vec3 eye=normalize(mat3(viewMatrix)*(cameraPosition-point));
    vec3 soft=normalize(vec3(.76,.4,-.41));
    // A warm key at the knuckles and a cool edge from the well, as on
    // the face. Let the paper throw a little light back under the thumb.
    float incidence=dot(n,key);
    float steep=smoothstep(.102,.467,incidence);
    float wrap=smoothstep(-.72,1.14,incidence);
    float bounce=smoothstep(.15,.95,dot(n,soft));
    float facing=abs(dot(n,eye));
    float rim=pow(max(0.,1.-facing),3.);
    vec2 chart=(local.xy+vec2(.078,.029))/vec2(.152,.218);
    vec3 mark=texture2D(detail,chart).rgb-.5;
    vec3 tint=(base-vec3(.788,.494,.349))*vec3(.448,.576,.555);
    // The two sides share a chart in the rest pose. The palm folds
    // into the grip. The extensor ridges stay on the back of the hand.
    tint+=mix(mark.b,mark.r,dorsal)*vec3(.306,.345,.313);
    tint+=mark.g*vec3(.045,-.020,-.023)*dorsal;
    // Use the same paper white as the portrait. A firmer plane of
    // colour at the turn of the thumb keeps its silhouette legible.
    vec3 paper=vec3(.993,.852,.788);
    float plane=.578*wrap+.422*steep;
    // Diffuse light under the thumb reaches the whole hollow of the
    // palm. Keep the darker accents at contact and between the digits.
    float hollow=(1.-dorsal)*(1.-smoothstep(.062,.112,local.y));
    vec3 umber=vec3(.663,.399,.365)+vec3(.071,.105,.091)*hollow;
    vec3 lit=mix(umber,paper,plane);
    lit*=mix(vec3(.996,.952,.913),vec3(.99,.917,.87),dorsal);
    float light=pow(max(0.,dot(n,normalize(eye+key))),19.);
    vec3 skin=lit+tint+vec3(.063,.102,.13)*bounce*(.45+.55*rim);
    skin+=light*vec3(.034,.036,.046)*(.41+.59*dorsal);
    // A soft cuticle and the sliver of light along the trimmed tip.
    vec2 uv=bed.xy;
    uv.x*=1.+.071*uv.y;
    vec2 dist=abs(uv);
    dist.y*=1.-.047*uv.y;
    float radius2=dot(dist,dist);
    float arc=sqrt(radius2-.966*dist.x*dist.x*dist.y*dist.y/max(.00001,radius2));
    float aa=clamp(fwidth(arc)*.69,.015,.194);
    if(bed.z>.172&&arc<1.56){
      float side=smoothstep(.172,.696,bed.z);
      float nail=side*(1.-smoothstep(.94-aa,1.+aa,arc));
      float tip=smoothstep(.56,.98,uv.y+.26*uv.x*uv.x);
      float cut=exp(-abs(arc-.988)/(aa+.026))*side*(1.-smoothstep(.17,.83,uv.y));
      skin*=1.-cut*vec3(.078,.139,.121);
      vec2 glint=(uv-vec2(-.27+.42*n.x,.17+.25*n.y))*vec2(5.96,2.75);
      float spark=exp(-dot(glint,glint))*(.21+.79*wrap);
      skin+=nail*(vec3(.008,-.007,-.004)+vec3(.042,.079,.091)*tip+vec3(.086,.111,.124)*spark);
    }
    skin+=vec3(.075,.083,.084)*rim*smoothstep(-.08,.79,n.y);
    skin*=1.-vec3(.184,.243,.266)*nearBook*shadow*(.52+.48*wrap);
    skin*=1.-vec3(.241,.317,.304)*occlusion;
    float edge=min(box((front*vec4(point,1.)).xyz),box((back*vec4(point,1.)).xyz));
    skin+=nearBook*vec3(.124,.134,.115)*exp(-17.*edge)*(1.-wrap);
    skin*=1.-nearBook*vec3(.242,.329,.312)*exp(-93.*edge);
    // Light from above is cut off where the fingers curl into the
    // narrow gap under the rail. The hand brightens as it comes free.
    vec3 shelf=(toShelf*vec4(point,1.)).xyz;
    float shade=smoothstep(-.106,-.012,shelf.x)*smoothstep(.075,.188,shelf.y);
    skin*=1.-vec3(.47,.51,.49)*shade;
    skin*=.875+.125*smoothstep(-.006,.025,local.y);
    // The binding and the fingertips leave the recess together.
    skin*=.89*(1.-vec3(.147,.190,.216)*(1.-bookLight));
    // A fine ink line around convex silhouettes. A crease inside the
    // hand can face away just as sharply, so soften the line there.
    vec3 dx=dFdx(point),dy=dFdy(point);
    float bend=dot(dFdx(normalAt),dx)+dot(dFdy(normalAt),dy);
    float shape=bend/max(.000000001,dot(dx,dx)+dot(dy,dy));
    float silhouette=smoothstep(-6.,39.,shape);
    float line=1.-smoothstep(.036,.169+.4*min(.35,fwidth(facing)),facing);
    skin=mix(skin,vec3(.172,.086,.124),(.095+.391*silhouette)*line);
    gl_FragColor=vec4(skin,1.);
  }
`;async function qb(i){const e=await fetch("/SylvanBabel/play/library/hand.glb",{signal:i});if(!e.ok)throw new Error("The hand model could not be loaded.");return new v0().parseAsync(await e.arrayBuffer(),"/SylvanBabel/play/library/")}function Zb(i,e){const t=Array.from({length:24},()=>new N(0,20,0)),n=Array.from({length:10},()=>new N(0,20,0)),s={detail:e.uniforms.skin,front:{value:new Ie},back:{value:new Ie},nearBook:{value:0},toShelf:{value:new Ie},fingers:{value:t},knuckles:{value:n},bookLight:{value:1},cuffLift:{value:0},towardElbow:{value:[new N,new N]}},r=new Ft({uniforms:s,vertexShader:Wb,fragmentShader:Xb});function o(c){const u=c?m0(i.scene):i.scene,h=u.getObjectByName("palm"),f=[];for(let O=1;O<=5;O++)for(let U=1;U<=3;U++)f.push(u.getObjectByName("digit"+O+"_"+U));h.material=r,h.boundingSphere=h.geometry.boundingSphere.clone();const d=new Bn;c&&(u.scale.x=-1);const p=c?-1:1,v=Hb(e,p,s.bookLight);d.add(u,v.mesh);const m=c?[[-4.052,-4.402,-5.368],[3.435,.979,6.792],[-3.41,-.072,-1.783],[2.778,-.643,2.385],[1.709,-1.036,-2.773]].map((O,U)=>{const R=f[U*3],k=R.position.clone(),q=k.clone().addScaledVector(new N().fromArray(O),.001);return{base:R,rest:k,closed:q,length:k.length()}}):[];function g(O,U=0){for(const{base:R,rest:k,closed:q,length:X}of m)U?R.position.lerpVectors(k,q,U).setLength(X):R.position.copy(k);f.forEach((R,k)=>R.rotation.set(O[k*3]||0,O[k*3+1]||0,O[k*3+2]||0,"XYZ"))}const y=Gb(),M=h.skeleton.getBoneByName("forearm"),S=s.towardElbow.value[c?0:1],w=new N(0,-1,0),_=new N,x=new _t,b=new _t,I=new N;function A(O,U=0,R=0,k=0,q=0){d.getWorldPosition(I),d.getWorldQuaternion(x),_.set(0,1,0).applyQuaternion(x);const{elbow:X,shoulder:j}=y(I,_,p,O,U,R,k,q);b.copy(x).invert(),j.sub(X).applyQuaternion(b),X.sub(I).applyQuaternion(b),S.copy(X).normalize(),S.x*=p,M.quaternion.setFromUnitVectors(w,S),M.updateMatrixWorld();const D=.006*q;c&&(s.cuffLift.value=D),v.drape(X,j,x,D)}function L(){const O=c?0:12,U=c?0:5;if(!d.visible){for(let R=O;R<O+12;R++)t[R].set(0,20,0);for(let R=U;R<U+5;R++)n[R].set(0,20,0);return}for(let R=0;R<5;R++){const k=t[O+R*2],q=t[O+R*2+1];k.setFromMatrixPosition(f[R*3+(R?0:1)].matrixWorld),q.copy(Vb[R]).applyMatrix4(f[R*3+2].matrixWorld),n[U+R].setFromMatrixPosition(f[R*3+(R?1:2)].matrixWorld)}t[O+10].setFromMatrixPosition(d.matrixWorld),t[O+11].lerpVectors(t[O+2],t[O+8],.5)}return{wrist:d,root:u,mesh:h,digit:f,articulate:g,cuff:v,reach:A,shadow:L}}const a=o(!0),l=o(!1);return{left:a,right:l,uniforms:s,contact(c,u,h=c){a.shadow(),l.shadow();const f=c.paint.uniforms;f.fingers.value=t,s.bookLight.value=f.bookLight.value,h.paint.uniforms.fingers.value=t,s.front.value.copy(c.front.matrixWorld).invert(),s.back.value.copy(h.back.matrixWorld).invert(),s.nearBook.value=1,u?s.toShelf.value.copy(u).invert():s.toShelf.value.makeTranslation(-2,0,0)},dispose(){for(const c of[a,l])c.wrist.removeFromParent(),c.cuff.dispose(),c.mesh.skeleton.dispose();r.dispose(),l.mesh.geometry.dispose()}}}const W0=Wi-dd,X0=Bt/2,Hh=X0-.006,Yb=W0-.007,q0=Math.PI/2-oi,Z0=Math.PI/2/q0,jb=.002,Gh=.014;function Vh(i,e){const t=new us,n=X0,s=ro,r=W0,o=e?.002:.0016,a=e?6623504:678215,{foil:l,brass:c}=it;t.box(r*.5,0,s*.5,r-2*o,Bt-2*o,s-3e-4,a,it.leather);const u=(v,m,g)=>[[v,-n+m,g],[r-v,-n+m,g],[r-v,n-m,g],[v,n-m,g]],h=[u(o,o,0),u(0,0,o),u(0,0,s-o),u(o,o,s)];for(let v=1;v<h.length;v++){const m=h[v-1],g=h[v];for(let y=0;y<4;y++){const M=(y+1)%4;t.quad(m[y],m[M],g[M],g[y],a,it.leather)}}t.quad(...h[3],i?e?255:0:16711680,l,[[0,0],[1,0],[1,1],[0,1]]);const f=.0046;for(const v of[-1,1])t.box(r/2,v*(n-f),2e-5,r-.009,74e-5,55e-5,15448683,c),t.box(r/2+v*(r/2-f),0,2e-5,74e-5,Bt-.009,55e-5,15448683,c);for(const v of[.004,.007])t.box(v,0,s,86e-5,Bt-.003,69e-5,e?4919308:537645,it.leather);const d=t.bake(),p=new Tt(new Float32Array(d.attributes.position.count*3),3);if(d.setAttribute("illumination",p),!i){d.scale(1,1,-1);const v=d.index.array;for(let m=0;m<v.length;m+=3){const g=v[m+2];v[m+2]=v[m+1],v[m+1]=g}for(let m=0;m<p.count;m++)p.setZ(m,-1)}return d}function Jb(){const i=[],e=[],t=[],n=[];function s(o,a,l,c,u,h){const f=t.length/4;i.push({first:f,w:o,h:a,at:u});for(let d=0;d<=a;d++)for(let p=0;p<=o;p++)if(t.push((l>>16)/255,(l>>8&255)/255,(l&255)/255,c),n.push(p/o,(h==null?void 0:h[d])??d/a),p&&d){const v=f+(d-1)*(o+1)+p-1;e.push(v,v+1,v+o+2,v,v+o+2,v+o+1)}return f}function r(){const o=new Float32Array(t.length/4*3),a=new an,l=new Tt(o,3).setUsage(_r);a.setAttribute("position",l),a.setAttribute("pigment",new Tt(new Float32Array(t),4)),a.setAttribute("uv",new Tt(new Float32Array(n),2)),a.setAttribute("illumination",new Tt(new Float32Array(o.length),3).setUsage(_r)),a.setIndex(e);const c=U0(a);return{geometry:a,update(){for(const{first:u,w:h,h:f,at:d}of i){let p=u*3;for(let v=0;v<=f;v++)for(let m=0;m<=h;m++,p+=3)d(m/h,v/f,o,p)}l.needsUpdate=!0,c(),a.computeBoundingSphere()}}}return{patch:s,bake:r}}function Qc(i,e){const t=new Bn,n=new Ft({vertexShader:i.reading.vertexShader,fragmentShader:i.reading.fragmentShader,defines:{READING:1,CATALOGUE:e},side:i.reading.side,uniforms:{...i.uniforms,bindingWeight:{value:1},impression:{value:null},written:{value:0},strokes:{value:Array.from({length:Rp+1},()=>new rt)},heading:{value:new N(0,1,.2)},spread:{value:null},inkWeight:{value:0},fan:{value:0},falling:{value:!1},tabView:{value:new N(0,0,1)},tabShadow:{value:Array.from({length:8},()=>new rt)},tabCount:{value:0},inRoom:{value:new Ie},amber:{value:new N},lightChart:{value:new rt},edition:{value:new rt(0,0,0,-1)},printed:{value:1},fingers:{value:Array.from({length:24},()=>new N(0,20,0))},bookLight:{value:1}}});e||(n.blending=pd);const s=new Lt(Vh(!0,e),n),r=new Lt(Vh(!1,e),n),o=new Bn;o.scale.z=r.scale.z=-1,o.add(r);const{patch:a,bake:l}=Jb();let c=-1,u=0,h=1,f=0,d=0,p=0,v=0;const m=(j,D,Z,K,se)=>{j[D]=p+h*Z-f*se,j[D+1]=K,j[D+2]=v+f*Z+h*se},g=e?6492432:1268808,y=[0,.012,.026,.097,.106,.11,.117,.13,.269,.28,.284,.293,.301,.596,.607,.612,.62,.628,.851,.862,.866,.874,.883,.974,.988,1];function M(j,D,Z,K,se=0){const ue=j*2-1,G=Math.round(D*(y.length-1)),F=(.0115+(G===0||G===y.length-1?-.003:G===1||G===y.length-2?.001:[5,10,15,20].includes(G)?.0028:[4,6,9,11,14,16,19,21].includes(G)?.0016:0)*(e?1.8:1))*(1-ue*ue*.8),de=se*6e-4,re=ro-.0025*se,ye=-(1-se)*F+de*h-re*f,Ue=(y[G]-.5)*(Bt-.0016*se);m(Z,K,ye,Ue,ue*(d+de*f+re*h))}a(24,y.length-1,g,it.spine,M,y);for(const j of[0,1])a(1,y.length-1,g,it.leather,(D,Z,K,se)=>M(j,Z,K,se,D),y),a(24,1,g,it.leather,(D,Z,K,se)=>M(D,j,K,se,Z));const S=34e-5/Ho,w=44,_=8;let x;for(const j of[1,-1]){const D=(ue,G,Y,F,de)=>{if(!ue&&!e&&Y<=3*S){m(F,de,Pp(f),(G*2-1)*(Hh-.0013-.01*f),0);return}const re=(.0093*Math.sin(Math.PI*Math.pow(ue,.63))+.0013*Math.sin(3*Math.PI*ue)-.016*Math.exp(-29*ue))*f,ye=.0018*f*Math.sin(Y*Math.PI*2+G)*Math.pow(ue,7),Ue=.0055*h*h*(1-Y*Y),ne=ue*(Yb-f*(1-Y)*.018-Ue)+ye,ve=(1-Y)*(Ho+re)+jb*f*(1-Y)*Math.sin(G*Math.PI)*ue,Ce=(1-Y)*(Gh+.016*h)*f,Ae=e?0:Y*d*f,Ne=d-(Ce+Ae)*Math.exp(-ue*19),We=(G*2-1)*(Hh-(.0013+.01*f)*(1-Y)+ye*.46);m(F,de,ne*h+ve*f,We,j*(Ne+ne*f-ve*h))};j===-1&&(x=D);const Z=j===1?16776960:0,K=j===1?16711680:65280;a(w,_,K,it.vellum,(ue,G,Y,F)=>D(ue,G,S*3,Y,F));for(let ue=0;ue<3;ue++){const G=(2-ue)*S,Y=j>0?.16+.19*ue:.082+.118*ue,F=new Float32Array(3);a(w,_,ue===2?Z:K+85*(ue+1),it.vellum,(de,re,ye,Ue)=>{!de&&!re&&D(0,0,G,F,0),D(de,re,G,ye,Ue);const ne=n.uniforms.fan.value*Y;if(!ne)return;const ve=-j*ne*(.45+.49*de+.083*re+.079*Math.sin((de+.23*re)*Math.PI)),Ce=ye[Ue]-F[0],Ae=ye[Ue+2]-F[2],Ne=Math.cos(ve),We=Math.sin(ve);ye[Ue]+=Ce*(Ne-1)-Ae*We,ye[Ue+2]+=Ce*We+Ae*(Ne-1),ye[Ue+1]+=.0028*ne*de*de*(re-.55)})}const se=Array.from({length:15},(ue,G)=>.5+j*G/28);a(20,14,14203529,it.paper,(ue,G,Y,F)=>D(1,ue,G,Y,F),se);for(const ue of[0,1])a(36,14,14730129,it.paper,(G,Y,F,de)=>D(G,ue,Y,F,de),se)}const b=l(),I=new Lt(b.geometry,n);t.add(s,o,I),e&&(s.scale.y=o.scale.y=I.scale.y=ls);const A=b.geometry.getAttribute("illumination");function L(j,D=!1){const Z=tt(j,0,Z0);Z===c&&D===n.uniforms.falling.value||(n.uniforms.falling.value=D,c=Z,u=q0*c,h=Math.cos(u),f=Math.sin(u),n.uniforms.fan.value=D?.88*Math.sin(c*Math.PI):c>=1?0:Math.sin(c*Math.PI)**2,d=Ho*h+Gh*f,p=dd*h,v=-Ho*f,s.position.set(p-f*d,0,v+h*d),o.position.set(p+f*d,0,v-h*d),s.rotation.y=-2*u,b.update())}L(1);const O=s.position.clone(),U=b.geometry.attributes.position.array.slice();let R=NaN,k=NaN,q=NaN;function X(j,D,Z){const K=(j.centre-D/2)/j.unit,se=(Z/2-j.y)/j.unit,ue=(j.fold-D/2)/j.unit;if(K===R&&se===k&&ue===q)return;R=K,k=se,q=ue;const G=Bt*(e?ls:1),Y=Math.cos(oi),F=Math.sin(oi);for(let de=0;de<U.length;de+=3){const re=Y*U[de]-F*U[de+2],ye=F*U[de]+Y*U[de+2],Ue=U[de+1]*I.scale.y,ne=mo/(mo-ye);A.setXY(de/3,.5+((re+K)*ne-ue)/(2*.604*Bt),.5+((Ue+se)*ne-se)/(.905*G))}A.needsUpdate=!0}return L(0),{group:t,front:s,back:o,openFront:O,paint:n,open:L,register:X,edge(j,D,Z){const K=new Float32Array(3);return x(j,D,Z,K,0),new N().fromArray(K).applyMatrix4(I.matrixWorld)},illuminate(j){n.uniforms.bookLight.value=j},dispose(){t.removeFromParent();for(const j of[s.geometry,r.geometry,I.geometry])j.dispose();n.dispose()}}}function al(i,e){i.font=[e.fontStyle,e.fontWeight,e.fontSize,e.fontFamily].join(" "),i.letterSpacing=e.letterSpacing==="normal"?"0px":e.letterSpacing,i.fillStyle=e.color}function Kb(i,e,t,n,s){const r=e.data;if(!r.trim())return;al(i,n);const o=i.measureText("Mg"),a=(o.fontBoundingBoxAscent-o.fontBoundingBoxDescent)/2,l=Number(n.webkitLineClamp)||1/0,c=parseFloat(n.fontSize)*.54,u=n.direction==="rtl";i.direction=u?"rtl":"ltr",i.textAlign="start";let h=0;for(let f=1;f<=l&&h<r.length;f++){t.setStart(e,h);const d=Lp(h,r.length,g=>{t.setEnd(e,g);const y=t.getClientRects();if(y.length<2)return!0;const M=w=>w.y+w.height/2,S=M(y[0]);return Array.from(y).every(w=>Math.abs(M(w)-S)<c)});if(d<=h)break;t.setEnd(e,d);const p=t.getBoundingClientRect();if(p.y+p.height/2>=s.bottom)break;const v=r.slice(h,d).replace(/\s+/g," ").trim(),m=Math.min(p.width,s.width);if(v&&m){const y=f===l&&d<r.length?Cp(i,v,m,!0):v;i.fillText(y,u?p.right:p.x,p.y+p.height/2+a,m)}h=d}}function Wh(i,e,t,n){const s=e.viewBox.baseVal,r=Math.min(t.width/s.width,t.height/s.height);i.save(),i.translate(t.x+(t.width-s.width*r)/2,t.y+(t.height-s.height*r)/2),i.scale(r,r);const o=e.querySelectorAll("text"),a=getComputedStyle(o[0]);al(i,a),i.fillStyle=a.fill;for(const[l,c]of o.entries()){const u=(n==null?void 0:n[l])??c.textContent;i.save(),u===Kf?i.textAlign="center":i.scale(s.width/i.measureText(u).width,1),i.fillText(u,u===Kf?s.width/2:0,c.y.baseVal.getItem(0).value),i.restore()}i.restore()}function Y0(i,e){i.beginPath(),i.rect(e.x,e.y,e.width,e.height),i.clip()}function Qb(i){var o;const e=i.querySelectorAll("path[data-trajectory-geometry][mask]");if(e.length<2)return;const t=(o=e[0].parentElement)==null?void 0:o.parentElement,n=e[0].getAttribute("mask");if(!(t!=null&&t.matches("g:not([mask])"))||!n.startsWith("url(#")||!n.endsWith(")"))return;const s=i.getElementById(n.slice(5,-1));if(!(s!=null&&s.matches('mask[maskUnits="userSpaceOnUse"]'))||s.getAttribute("maskContentUnits")==="objectBoundingBox")return;let r=0;for(const a of t.children)if(!a.matches("defs")){if(!a.matches("g:not([mask]):not([transform])"))return;for(const l of a.children){if(!l.matches("path[data-trajectory-geometry]:not([transform])")||l.getAttribute("mask")!==n)return;r++}}if(r===e.length){for(const a of e)a.removeAttribute("mask");t.setAttribute("mask",n)}}function $b(i){const e=new Map;for(const n of i.querySelectorAll("[style]:not([class])")){const s=n.getAttribute("style");if(!s||/[{}]/.test(s))continue;let r=e.get(s);r||(r="ink"+e.size,e.set(s,r)),n.setAttribute("class",r),n.removeAttribute("style")}const t=document.createElementNS("http://www.w3.org/2000/svg","style");t.textContent=Array.from(e,([n,s])=>"."+s+"{"+n+"}").join(""),i.prepend(t)}function eM(i,e){const t=e.querySelectorAll("text"),n=[];for(const[s,r]of i.querySelectorAll("text").entries()){if(r.closest("defs,mask,clipPath"))continue;const o=r.getScreenCTM();if(!o)continue;const a=[r,...r.querySelectorAll("tspan")];for(const l of a){const c=l.firstChild;if(!(c instanceof Text)||!c.data.trim()||!l.getNumberOfChars())continue;const u=l.getStartPositionOfChar(0);n.push({text:c.data,style:l.style,matrix:o,start:u,rtl:l.getEndPositionOfChar(0).x<u.x})}t[s].remove()}return s=>{s.textRendering="geometricPrecision",s.textAlign="start";for(const{text:r,style:o,matrix:a,start:{x:l,y:c},rtl:u}of n)s.save(),s.transform(a.a,a.b,a.c,a.d,a.e,a.f),al(s,o),s.direction=u?"rtl":"ltr",o.stroke!=="none"&&(s.lineJoin="round",s.strokeStyle=o.stroke,s.lineWidth=parseFloat(o.strokeWidth),s.globalAlpha=+o.strokeOpacity,s.strokeText(r,l,c)),o.fill!=="none"&&(s.fillStyle=o.fill,s.globalAlpha=+o.fillOpacity,s.fillText(r,l,c)),s.restore()}}async function tM(i,e,t,n,s){let r,o;if(e instanceof SVGSVGElement){const u=e.cloneNode(!0),h=e.closest(".lib-impression");h&&(o=eM(e,u),Qb(u),$b(u)),u.setAttribute("width",String(Math.ceil(t.width*n))),u.setAttribute("height",String(Math.ceil(t.height*n))),u.setAttribute("color",getComputedStyle(e).color),r=new Image;const f="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(u));h!=null&&h.closest(".lib-folio[inert]")&&await new Promise(requestAnimationFrame),r.src=f}else r=e;await r.decode();const a=Math.min(t.width/r.naturalWidth,t.height/r.naturalHeight),l=r.naturalWidth*a,c=r.naturalHeight*a;i.save(),Y0(i,s),i.drawImage(r,t.x+(t.width-l)/2,t.y+(t.height-c)/2,l,c),o==null||o(i),i.restore()}function Xh(i){const e=i.getBoundingClientRect(),t=1664,n=t/e.width,s=16*Math.round(e.height*n/16),r=document.createElement("canvas");r.width=t,r.height=s;const o=r.getContext("2d",{willReadFrequently:!0});if(o.scale(n,o.canvas.height/e.height),o.translate(-e.left,-e.top),i.closest(".is-single")&&!i.querySelector(":scope>.verso.lib-folded")){const u=i.querySelector(".lib-type"),h=Number(u==null?void 0:u.dataset.leaf);if(u&&h>1){const f=u.querySelector("svg"),d=f.getBoundingClientRect();d.x=e.left+(e.width/2-d.width)/2,Wh(o,f,d,hd(u.dataset.address,h-1).split(`
`))}else Mb(o,e.left+e.width/4,e.top+e.height/2,e.width/2)}const a=new Range,l=[];function c(u,h){if(u.matches(".lib-curl,.lib-pen,.lib-write,.sr-only,select"))return;if(u.matches(".lib-record>.lib-leaf")){for(const p of u.children)c(p,h);return}const f=u.getBoundingClientRect();if(!f.height||!f.width||f.top>=h.bottom||f.bottom<=h.top||f.left>=h.right||f.right<=h.left)return;const d=getComputedStyle(u);if(d.visibility!=="hidden"){if(u instanceof HTMLImageElement||u instanceof SVGSVGElement){u instanceof SVGSVGElement&&u.closest(".lib-script")?Wh(o,u,f):l.push(tM(o,u,f,n,h));return}if(o.save(),d.overflow!=="visible"){const p=Math.max(h.x,f.x),v=Math.max(h.y,f.y);h=new DOMRect(p,v,Math.min(h.right,f.right)-p,Math.min(h.bottom,f.bottom)-v),Y0(o,h)}u.matches(".lib-running i,.lib-leader,.lib-search")&&(o.fillStyle=u.matches(".lib-search")?"#69451d":"#794c2980",o.fillRect(f.x,f.bottom-1,f.width,1)),u instanceof HTMLInputElement&&u.type==="search"&&(al(o,u.value?d:getComputedStyle(u,"::placeholder")),o.textBaseline="middle",o.fillText(u.value||u.placeholder,f.x,f.y+f.height/2,f.width));for(const p of u.childNodes)p instanceof Text?Kb(o,p,a,d,f):p instanceof Element&&c(p,h);o.restore()}}return c(i,e),Promise.all(l).then(()=>o)}function nM(i){const e=new WeakMap;function t(a){const l=a.querySelector(".lib-record");if(!(l!=null&&l.querySelector(".lib-impression svg"))||l.querySelector("form"))return Xh(a);const c=a.getBoundingClientRect(),u=[c.width,c.height,innerWidth,innerHeight,a.closest(".is-single")!==null].join("/"),h=e.get(l);if(h){e.delete(l);const v=h.watch.takeRecords().length>0;if(h.watch.disconnect(),!v&&h.size===u)return h.image}const f=Xh(a),d=()=>{var v;p.disconnect(),((v=e.get(l))==null?void 0:v.watch)===p&&e.delete(l)},p=new MutationObserver(d);return f.catch(d),p.observe(l,{attributes:!0,childList:!0,characterData:!0,subtree:!0}),e.set(l,{size:u,image:f,watch:p}),f}let n;function s(a="",l=0,c=!1){var d;const u=(d=i.parentElement)==null?void 0:d.querySelector(".lib-folio");if(!u)return;const h=u.querySelector(".lib-spread"),f=u.querySelector(".lib-ribbons");u.style.transform=a,h&&(h.style.opacity=a?String(l):""),f&&(f.style.opacity=a&&c?"1":"")}function r(){var c;if(s(),!n)return;const{spread:a,inkWeight:l}=n.book.paint.uniforms;(c=a.value)==null||c.dispose(),a.value=null,l.value=0,n=void 0}async function o(a,l=!1){var f,d;if(n)return;const c=(f=i.parentElement)==null?void 0:f.querySelector(".lib-folio"),u=c==null?void 0:c.querySelector(".lib-spread");if(!c||!u||u.querySelector(".lib-tree [role=status]"))return;const h=n={book:a};try{const p=c.style.transform,v=u.querySelector("template[data-facing-page]"),m=(d=v==null?void 0:v.content.firstElementChild)==null?void 0:d.cloneNode(!0);let g;try{c.style.transform="none",c.dataset.printing="",m&&(v==null||v.before(m)),g=t(u)}finally{m==null||m.remove(),c.style.transform=p,delete c.dataset.printing}const y=await g;if(l&&n===h&&(await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame)),n===h){const M=Us(y);M.premultiplyAlpha=!0,a.paint.uniforms.spread.value=M}}catch{}}return{take:o,release:r,project:s}}const $i=20,io=4,Jl=2*io;function iM(i){const e=Array.from({length:io},()=>new N),t=new Ft({uniforms:{tails:{value:!1},tips:{value:e}},side:dn,vertexShader:`
      attribute vec4 cut;
      attribute vec2 overlap;
      varying vec2 at;
      varying vec4 tab;
      void main(){
        tab=cut;
        at=overlap;
        gl_Position=projectionMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec4 tab;
      varying vec2 at;
      uniform bool tails;
      uniform vec3 tips[4];
      const float notch=6.5;
      float sat(float a){return clamp(a,0.,1.);}
      float line(float x, float size){return 1.-smoothstep(size,size+1.,abs(x));}
      void main(){
        float x=tab.x, y=tab.y, length=tab.z;
        float border=min(y,1.-y);
        float grain=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        float fibre=sin(y*133.+grain*.9)*.011+sin(x*3.6+y*27.)*.008;
        float bite=sat(x*.099);
        float edge=length-x;
        bool behind=at.y>0.;
        if(tails){
          // A shallow V follows the double stitched hem.
          edge-=notch*2.*border;
          if(edge<0.)discard;
        }
        vec3 stock=mix(vec3(.948,.881,.74),vec3(.841,.765,.604),y*y*.88);
        float rule=tails ? line(edge-3.4,.08)+.48*line(edge-5.2,.06) : line(edge-5.,.25)+line(edge-7.,.12);
        if(tab.w>.5){
          stock=tab.w<1.5?vec3(.027,.268,.209):vec3(.485,.135,.071);
          stock*=.94+.085*sin(x*3.7+y*89.)+.064*cos(y*126.-x*.88);
          stock+=vec3(.72,.52,.24)*(.36*rule+.38*line(border*35.-2.,.04));
        }else{
          stock*=1.-.19*rule-.041*cos(x*.09);
          if(tails){
            if(behind)stock*=vec3(.99,.977,.941);
            stock*=1.-.16*line(border*35.-1.55,.08);
          }
        }
        stock+=fibre+.039*(grain-.5);
        if(tails){
          stock*=.39+.61*smoothstep(10.,27.,x);
          stock*=1.-.024*cos(12.7*y+.032*x);
          stock+=.04*exp(-pow(abs(x-29.)*.149,2.));
        }else{
          stock*=.29+.71*smoothstep(3.,17.,x);
          stock+=.062*exp(-(x-19.)*(x-19.)*.0222);
        }
        stock*=.88+.12*sin(1.19+3.1*x/length);
        stock+=.043*smoothstep(.85,1.,bite);
        stock*=1.-.26*line(35.*(1.-y),.5)-.25*line(edge,.28);
        stock+=.14*line(35.*y,.34);
        if(behind){
          // A long strip peeks out between two shorter ones. Each lip casts
          // its own soft shadow, leaving the gap between them in light.
          float nearest=1000.;
          for(int i=0;i<4;i++){
            float dx=abs(at.x-tips[i].x-1.5)-tips[i].y;
            float dy=at.y-tips[i].z-2.1+notch*sat(-dx/max(1.,tips[i].y));
            vec2 d=max(vec2(dx,dy),vec2(0.));
            nearest=min(nearest,dot(d,d));
          }
          stock*=1.-.48*exp(-sqrt(nearest)*.38);
        }
        gl_FragColor=vec4(stock,1.);
      }`}),n=new an,s=($i+1)*2*Jl,r=new Tt(new Float32Array(s*3),3),o=new Tt(new Float32Array(s*4),4);n.setAttribute("position",r),n.setAttribute("cut",o);const a=new Tt(new Float32Array(s*2),2);n.setAttribute("overlap",a);const l=[];for(let v=0;v<s;v+=2)v/2%($i+1)!==$i&&l.push(v,v+1,v+2,v+1,v+3,v+2);n.setIndex(l);const c=new Lt(n,t);c.frustumCulled=!1,c.visible=!1;const u=[],h=new gn;let f=!0;function d(v,m){u.length=0;const g=i.parentElement.querySelector(".lib-folio");if(!g)return;const y=g.querySelectorAll(".lib-ribbons button");if(m){g.style.transform="";for(const b of y)b.style.removeProperty("--tab-scale")}const M=i.getBoundingClientRect(),S=g.hasAttribute("inert"),w=S?M:g.getBoundingClientRect(),_=S?1:M.width/w.width,x=i.ownerDocument.createRange();for(const b of y){const I=b.getBoundingClientRect();x.selectNodeContents(b);const A=x.getBoundingClientRect(),L=v.single?I.height:I.width,O=L?tt((v.single?A.bottom-I.top:A.right-I.left)/L):1,U=new gn;U.min.set((I.left-w.left)*_-v.centre,(I.top-w.top)*_-v.y,0),U.max.set((I.right-w.left)*_-v.centre,(I.bottom-w.top)*_-v.y,0);const R=b.classList.contains("lib-negative")?2:b.classList.contains("lib-positive")?1:0;u.push({button:b,paper:U,start:0,end:0,low:0,high:0,cloth:R,nameEnd:O})}f=!1}function p(v,m,g,y,M,S,w,_){const x=S<1,b=g.single;f&&d(g,!!_);for(const F of u){h.copy(F.paper),_&&h.applyMatrix4(_);const{min:de,max:re}=h;F.start=b?de.y+g.y:de.x+g.centre,F.end=b?re.y+g.y:re.x+g.centre,F.low=b?de.x+g.centre:de.y+g.y,F.high=b?re.x+g.centre:re.y+g.y}const I=.5*M*m.projectionMatrix.elements[5];let A=0;const L=i.width/y,O=v.paint.uniforms,U=!b&&!w,R=g.paired&&u.length===Jl;t.uniforms.tails.value=R;const k=F=>y*.5-I*F.x/F.z,q=b?k(v.edge(.024,0,0)):0,X=b?k(v.edge(.99,0,0)):0,j=F=>xe(.024,.99,tt((F-q)/Math.max(1,X-q))),D=R&&!b,Z=D?u[0].low:0,K=D?u[Jl-1].high:0,se=D?Math.max(0,g.y-g.leafHeight*.44-Z):0,ue=D?Math.max(0,K-g.y-g.leafHeight*.305):0,G=F=>K>Z?F+xe(se,-ue,(F-Z)/(K-Z)):F;let Y=0;for(const[F,de]of u.entries()){const{button:re,start:ye,end:Ue,low:ne,high:ve,cloth:Ce}=de,Ne=((D?Math.max(ve,u[io+F%io].high):ve)-g.y)/g.leafHeight,je=.79+(w?0:b?.096*H(F/Math.max(1,u.length-1),.18,.93):.18*H(Ne,-.11,.4)),He=(S-je)/Math.min(.111,1-je),st=H(He,0,.847);if(!st){re.style.setProperty("--tab-ink","0");continue}const qe=(ne+ve)*.5,nt=b?0:tt(.5-(G(qe)-g.y)/g.leafHeight),Pe=R&&F>=io,Oe=(ve-ne)*(Pe?.408:R?.467:.5),B=b?tt(qe-(Pe?7:1),q+Oe,X-Oe):qe,ot=(F+.7)/(u.length+.4),Qe=b?.17+.75*ot:ot*(U?.6:1),Ze=U?.032*H(Ne,.24,.38):0,pe=v.edge(b?j(B):1,nt,Qe),mt=b?M*.5+I*pe.y/pe.z:k(pe),Ge=b?Math.max(10,g.leafHeight*.023):R?11:5,Xe=Math.min(mt-Ge,ye-2),P=Ue-Xe,T=R?1.2:Math.min((ve-ne)*.215,8),J=b?[B-Oe,B+Oe].map(oe=>Math.min(pe.z,v.edge(j(oe),0,Qe).z)):null,me=Xe+P*st;if(x){const oe=Math.max(1,Ue-ye),be=tt((me-ye)/Math.min(oe,oe*de.nameEnd+9));re.style.setProperty("--tab-scale",String(be)),re.style.setProperty("--tab-ink",String(H(be,.14,.56)))}else re.style.removeProperty("--tab-scale"),re.style.removeProperty("--tab-ink");const le=(ve-ne)*.499;R&&!Pe&&e[F].set(qe,le,me);const we=Math.max(0,me-mt)*.5,Re=mt+we,ce=O.tabShadow.value[Y++];we?ce.set(b?B:Re,M-(b?Re:qe)-2.3,b?Oe:we,b?we:le).multiplyScalar(L):ce.set(-100,-100,0,0);for(let oe=0;oe<=$i;oe++){const be=oe===$i?P:(P-T)*oe/($i-1),z=Xe+be*st,fe=tt((z-mt)/Math.max(1,Ue-mt)),ae=b?.041*fe*fe*(3-2*fe):.0024*Math.sin(fe*3.84)-.0036*fe*fe,Me=(z-mt)*(-pe.z/I),Se=b?H(z,mt-3,ye+7):H(Me,0,.071);for(let Ee=0;Ee<2;Ee++){const Ve=oe===$i?T:0,dt=xe(ne+.65+Ve,ve-.65-Ve,Ee),_e=xe(b?B+(2*Ee-1)*Oe:G(dt),dt,Se),ke=xe((J==null?void 0:J[Ee])??pe.z,pe.z,Se)+ae+Ze*H(Me,0,.05),Ye=-ke/I,Le=b?_e:z,gt=b?z:_e;r.setXYZ(A,(Le-y*.5)*Ye,(M*.5-gt)*Ye,ke),a.setXY(A,_e,Pe?z:0),o.setXYZW(A++,be,Ee,P,Ce)}}}O.tabCount.value=Y,n.setDrawRange(0,$i*6*Y),r.needsUpdate=o.needsUpdate=a.needsUpdate=!0,c.visible=A>0}return{mesh:c,place:p,invalidate(){f=!0},dispose(){n.dispose(),t.dispose(),c.removeFromParent()}}}const Kl=new N(1,0,0),sM=new N(.59,1,.11).normalize(),rM=new N(0,0,1),qh=new N(Wi*.5,0,0),Eo=.557,Zh=Eo+2.41,j0=.116,$c=i=>j0*H(i,.067,1.14);function Yh(i,e=0){return{...i,pitch:i.pitch+(j0-$c(e-Eo))}}function J0(i,e,t,n=0){const{lowered:s,distance:r=0,walking:o=0,cast:a=0}=t,l=r/.776*Math.PI,c=o*Math.sin(l),u=o*Math.sin(2*l-.5),h=Math.tan(e.fov*Math.PI/360),f=Math.max(.497,.208/h),d=Math.min(.243,.519*f*h*e.aspect),p=new N(-d+.012*c,-.182+.008*u,-f-.013*c),v=new Pn(-.39-.032*u,.72-.041*c,-.19-.029*c,"YXZ"),m=H(a,0,Eo),g=Math.sin(Math.PI*m);p.lerp(new N(-.122,.045,-.636),m),p.y+=g*.023,v.x=xe(v.x,-.255,m)+.092*g,v.y=xe(v.y,.261,m),v.z=xe(v.z,-.064,m)-.056*g,i.position.lerp(p,s),i.quaternion.slerp(new _t().setFromEuler(v),s);const y=a-Eo;y<0&&y>-.183&&K0(i,y*H(y,-.183,0),n)}function oM(i){const e=i-Eo;return{slide:H(e,-.106,.106),open:H(e,0,.14),thumb:H(e,-.054,.102),index:H(e,-.029,.121),drawBack:H(e,0,.525),seconds:Math.max(0,e)}}function K0(i,e,t){const n=e,s=qh.clone().applyQuaternion(i.quaternion),r=new N(.122*n,-.62*n-4.905*Math.max(n,0)**2,-.474*n).applyAxisAngle(Kl,-t);i.quaternion.premultiply(new _t().setFromAxisAngle(sM,3.71*n)),i.quaternion.premultiply(new _t().setFromAxisAngle(rM,1.58*n)),i.position.add(s).applyAxisAngle(Kl,$c(n)),i.quaternion.premultiply(new _t().setFromAxisAngle(Kl,$c(n)));const o=qh.clone().applyQuaternion(i.quaternion);return i.position.add(r).sub(o),H(r.length(),.02,Bt*10)}function ks(i,e){const t=i.slice();for(const[n,s,r,o]of e)t.push(n,0,s,r,0,0,o,0,0);return t}function Oo(i,e,t,n){return{position:new N().fromArray(i),rotation:new _t().fromArray(e).normalize(),digits:ks(t,n)}}const aM=ks([-.045,-.227,-.411,.028,.064,.045,.127,-.195,.195],[[.156,-.156,-.061,-.018],[.087,.075,-.136,-.082],[.057,.209,-.29,-.117],[.085,.335,-.329,-.17]]),Q0=Oo([.011863,.072021,.108371],[-.258583,.052335,-.015415,.964447],[-.26865,-.34364,-.48926,.11246,.03347,-.11482,-.1642,.13247,.86507],[[.148247,-.236496,-.454268,-.119882],[.221876,.210957,-.753273,-.119944],[.009263,.428262,-.8377,-.737235],[.11,.389203,-.655,-.833856]]),$0=Oo([-.023277,-.086142,.047618],[-.085791,.208934,-.450983,.863482],[-.36848,-.44826,.40535,.14117,-.33494,.29953,-.08298,-.19239,-.65107],[[.06966,-.19795,-.48034,-.41353],[-.30472,.17939,-.5366,-.08333],[-.68295,.33161,-.11437,-.0582],[-.77798,.3855,-.08274,-.059]]),lM=Oo([.291634,-.128817,-.015356],[-.384574,.866997,-.169882,.267506],[-.40594,-.51,-.48427,-.10855,-.01954,.22411,.70773,-.56745,.13617],[[-.09555,-.0887,-.14375,-.14055],[-.3393,.09344,-.12518,-.0371],[-.51894,.17122,-.10422,-.01103],[-.64025,.23522,-.10521,.01911]]),cM=Oo([.282301,-.141289,-14e-6],[-.319179,.837044,-.185998,.403593],[-.37062,-.24336,-.288,.27268,-.30943,.10057,.47653,-.2969,.42147],[[-.04597,-.26623,-.25653,-.2164],[-.43407,.05375,-.19464,-.05536],[-.565,.23788,-.3555,-.11713],[-.76845,.48738,-.30546,-.15787]]),fM=ks([.1228,-.6632,-.3694,.2275,-.1778,.3757,.5397,-.3287,.8382],[[-.3509,-.3727,-.5389,-.6537],[-.6406,.3156,-.6858,.3172],[-.6974,.1756,-1.1516,-.4287],[-.8614,.2296,-.744,-.5503]]),uM=new N(-.0207,.1112,-.0649),hM=new N(-.2882,.0291,.9571).normalize(),dM=new N(1,0,0);function jh(i,e=0){const t=hM.clone().applyAxisAngle(dM,-e),n=new N(Math.cos(i),0,Math.sin(i));n.addScaledVector(t,-n.dot(t)).normalize();const s=new N().crossVectors(n,t);return new Ie().makeBasis(n,t,s).setPosition(uM).invert()}const Ql={pitch:.1,height:.0352,digits:ks([-.0293,-.6066,-.6462,.0053,.0655,.1148,.5281,-.4055,.1357],[[.0778,-.1916,-.5325,-.0828],[.048,.0193,-.37,-.1224],[.0271,.1815,-.459,-.1103],[-.1286,.3544,-.3228,-.1326]])},ur=ks([-.162,-.48,-.61,-.078,.06,.143,.413,-.39,.201],[[-.11,-.19,-.26,-.155],[-.191,.112,-.344,-.175],[-.24,.29,-.435,-.195],[-.169,.475,-.398,-.175]]),pM=ks([.069,-.137,-.133,-.094,.012,.207,.062,-.071,.073],[[.125,-.21,-.19,-.119],[.105,-.034,-.245,-.126],[.044,.135,-.478,-.23],[-.074,.303,-.651,-.333]]),mM=ks([-.215,-.48,-.494,-.078,.06,.143,.413,-.39,.201],[[-.073,-.27,-.295,-.16],[-.166,.115,-.378,-.19],[-.24,.36,-.55,-.24],[-.295,.623,-.634,-.304]]),gM=Oo([.09015,-.25058,-.00428],[.10499,-.93147,.344,.05476],[-.87387,-.21291,-.9009,-.22364,-.06854,.05136,1.77084,-.22433,.66867],[[-.66745,-.17405,.04322,.1761],[-.49789,.10627,-.10835,.02671],[-.47043,.22382,-.04667,.00829],[-.11821,.20876,-.03629,-.04974]]),vM=[0,1,2,9,18,27,36,3,5,6,8],xM=[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[.073,-15.613,-5.541,78e-5,-.01396,-.00591,-.04346,.02334,.05925,.04294,.00199,.00793,.01346,-.0147,.0228,-.01334,-.01631],[.17,-33.157,-11.873,.0132,-.01562,-.00272,-.04806,.0603,.10398,.07855,.0313,.02259,.03381,-.01789,.04175,-.02693,-.02637],[.28,-51.15,-18.958,.02662,.00675,.05527,-.02974,.13443,.14412,.13192,.0737,.05841,.07692,-.01398,.06902,-.0346,-.00654],[.39,-65.11,-23.41,.0469,.027,.17143,.00909,.23728,.17888,.1815,.13031,.11597,.14021,-.01322,.1096,-.03736,.05442],[.487,-66.784,-20.632,.08229,.01227,.3173,.06311,.30956,.18629,.19254,.23034,.16423,.18913,-.02323,.14797,-.04388,.13781],[.555,-56.607,-9.466,.127,-.02185,.42759,.13518,.29989,.13351,.18794,.30169,.16995,.19458,-.03118,.15455,-.05323,.19914],[.614,-44.277,6.049,.17047,-.03028,.5102,.20881,.25842,.0643,.18047,.32003,.15759,.17936,-.03638,.14698,-.06065,.24026],[.665,-31.788,20.389,.20148,.02914,.53052,.25105,.24191,.0366,.16198,.26918,.13782,.15683,-.0362,.14264,-.05847,.25262],[.718,-13.737,31.062,.21395,.13728,.47024,.26047,.27169,.06495,.13232,.1537,.11175,.12878,-.02786,.14681,-.04307,.2363],[.768,5.129,34.183,.19772,.20587,.35938,.24116,.33268,.12974,.10116,.05471,.0857,.1016,-.01441,.15648,-.02053,.20151],[.817,19.176,30.196,.15336,.24372,.22943,.2246,.40071,.186,.07186,-.0215,.06172,.07633,.00973,.15638,.00665,.15262],[.858,22.344,23.796,.10891,.2263,.1584,.20145,.38637,.16775,.0504,-.04805,.04438,.05686,.02464,.12864,.01961,.11054],[.894,20.075,18.431,.07709,.18076,.11841,.1413,.31752,.13527,.03449,-.03833,.03155,.04111,.02003,.09909,.01894,.08045],[.922,17.261,14.787,.05823,.13903,.084,.06939,.251,.12623,.02394,-.01853,.02287,.02963,.0057,.08391,.01314,.06178],[.947,13.735,11.23,.04249,.0984,.05117,.01042,.18385,.11624,.01567,-.0012,.01575,.01988,-.00714,.06992,.00673,.04571],[.969,8.946,7.126,.02631,.05844,.02752,-.01106,.11252,.08145,.00898,.00501,.00954,.01154,-.0096,.04663,.00263,.02861],[.986,4.325,3.332,.01214,.02629,.01177,-.00858,.05181,.03957,.00402,.00351,.0045,.0052,-.00549,.02225,9e-4,.01332],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]];function ef(i,e){if(e<=0)return c=>i[0][c];if(e>=1)return c=>i[i.length-1][c];const t=i.findIndex(c=>c[0]>=e),n=i[Math.max(0,t-2)],s=i[t-1],r=i[t],o=i[Math.min(t+1,i.length-1)],a=r[0]-s[0],l=(e-s[0])/a;return c=>{const u=(r[c]-n[c])*a/(r[0]-n[0]),h=(o[c]-s[c])*a/(o[0]-s[0]);return s[c]+(r[c]-s[c])*l*l*(3-2*l)+l*(1-l)*((1-l)*u-l*h)}}function yM(i,e){if(e<=0||e>=1)return i;const t=ef(xM,e),n=i.digits.slice();return i.position.x-=t(1)*.001,i.position.z+=t(2)*.001,i.rotation.premultiply(new _t().setFromEuler(new Pn(t(3),-t(4),-t(5)))),vM.forEach((s,r)=>{n[s]+=t(r+6)}),{...i,digits:n}}const bM=[0,1,2,3,4,5,6,7,8,9,11,12,15,18,20,21,24,27,29,30,33,36,38,39,42],Ff=[1,62.48,-147.149,.396,-.14639,.01037,.39903,.2808,.46261,.62578,-.0455,-.48697,.18447,.17836,-.48733,-1.03054,.138,-.34238,.33371,-.33259,-.09693,-.67601,.30603,-.4338,-.49759,-.171,.41082,.53745,-.60866,-.16858,.49203,.68745],MM=[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[.042969,.942,-5.541,-4.015,-.04548,-.04051,.01328,.05671,-.02014,-6e-5,-.02564,-.00803,.01,.01674,-.02782,-.03319,.05061,-.03239,.05251,.00289,.02864,-.05167,.07634,.00388,-.06929,-.11118,.04775,.05476,.05368,-.15106,.10637,.05275],[.129094,3.063,-17.118,-10.992,-.14225,-.11373,.02513,.1581,-.04324,.0214,-.07758,-.02028,.03944,.04785,-.08406,-.09836,.14624,-.08923,.14884,.00183,.125,-.15843,.19638,-.00153,-.16601,-.23353,.16066,.15728,.10756,-.33317,.26258,.15527],[.226582,6.074,-31.662,-15.269,-.24025,-.18127,.01266,.24959,-.02229,.08121,-.12942,-.0375,.07886,.07972,-.15848,-.19126,.23372,-.12726,.22231,-.02928,.23487,-.24259,.26052,-.04258,-.24607,-.21932,.29604,.26487,.06117,-.41004,.35902,.25798],[.328176,9.829,-48.7,-14.988,-.3028,-.22947,-.00397,.3309,.02593,.16305,-.15225,-.07898,.09712,.11123,-.25198,-.32083,.30944,-.13677,.25159,-.1083,.21562,-.26545,.25514,-.11833,-.28275,-.2283,.4057,.35537,-.08075,-.47203,.40113,.34455],[.384,12.249,-58.681,-13.126,-.32205,-.23579,-92e-5,.36382,.06774,.21949,-.15117,-.11754,.09746,.13079,-.31256,-.40697,.34925,-.14154,.25529,-.16597,.20595,-.29032,.25916,-.15095,-.2955,-.25095,.44558,.39528,-.17972,-.51095,.41148,.38298],[.42525,14.29,-66.232,-11.097,-.32964,-.23163,.00653,.38366,.10477,.26576,-.14404,-.15186,.09352,.14516,-.36045,-.47577,.37544,-.14845,.25464,-.21195,.19878,-.31597,.26266,-.17493,-.30669,-.26779,.46493,.42029,-.25657,-.53995,.41625,.40761],[.512499,19.481,-82.389,-5.401,-.32967,-.19965,.0348,.39959,.19298,.37215,-.12752,-.2351,.08045,.16369,-.46292,-.6253,.4209,-.17508,.2502,-.30945,.18174,-.39373,.26568,-.22952,-.34162,-.29779,.4787,.46041,-.4216,-.59845,.42339,.45058],[.599407,26.288,-97.839,.889,-.31221,-.14521,.0732,.32086,.29069,.50545,-.14602,-.32783,.08772,.17394,-.5655,-.77915,.45778,-.2134,.25738,-.38657,.16546,-.49045,.2604,-.29354,-.39495,-.32072,.46507,.48401,-.57067,-.64245,.43553,.48638],[.671824,32.544,-109.696,4.962,-.28969,-.09491,.11807,.26688,.35283,.57669,-.15154,-.4095,.07033,.15607,-.63097,-.89435,.45261,-.2517,.26371,-.42852,.14303,-.56849,.24311,-.35182,-.45727,-.3236,.43959,.49429,-.66727,-.66114,.4489,.51506],[.705,35.575,-114.711,6.28,-.27735,-.0729,.14071,.23526,.37023,.60446,-.16029,-.44585,.0677,.1441,-.65682,-.93722,.44242,-.26947,.26907,-.43869,.13021,-.60213,.2344,-.37661,-.48676,-.32201,.42741,.49777,-.69827,-.66405,.45486,.52882],[.740741,38.892,-119.789,7.186,-.26307,-.05085,.16704,.20528,.38005,.6261,-.16865,-.482,.06714,.1314,-.67368,-.97097,.42444,-.28783,.27569,-.44335,.11276,-.63307,.22455,-.40027,-.5178,-.31679,.41514,.50122,-.72124,-.66272,.46082,.54434],[.814719,45.907,-129.144,7.15,-.23195,-.01396,.22715,.17028,.38759,.64597,-.17623,-.52136,.08951,.11578,-.63416,-.97246,.36552,-.31925,.29154,-.43292,.06323,-.67144,.20722,-.43517,-.57523,-.28248,.39603,.50928,-.73313,-.63714,.47094,.57941],[.896,53.334,-137.744,4.836,-.1959,.00652,.30171,.1979,.41332,.65444,-.13587,-.52874,.13178,.12906,-.57689,-.97296,.2693,-.33844,.30761,-.39783,-.00215,-.68224,.2178,-.44858,-.58977,-.22817,.3952,.52168,-.69606,-.52923,.47952,.62378],[.967334,59.693,-144.273,1.883,-.16112,.01172,.36796,.24185,.43493,.64484,-.08681,-.50887,.17723,.15713,-.5261,-1.00862,.18105,-.3423,.32622,-.3537,-.06432,-.67687,.27331,-.44131,-.53927,-.18722,.40416,.53346,-.6372,-.30579,.48776,.66707],Ff],SM=[[0,34.066,-190.031,-36.841,.39898,-.01927,.14047,.40902,.20294,.25928,.20622,.04555,.11586,.02333,-.16913,-.9163,.12785,-.02916,.6811,.19748,.13788,-.22933,.9413,.20822,.30005,-.24725,.93375,.81912,.06383,-.07487,.78298,.94334],[.056407,33.649,-189.088,-34.13,.3562,-.01831,.16057,.37996,.2194,.29021,.17709,.01918,.12757,.03181,-.19541,-.92859,.11208,-.07791,.65486,.1646,.13146,-.27371,.91663,.17212,.23121,-.31333,.92706,.80603,.06343,-.2861,.7453,.92083],[.178425,33.162,-186.827,-28.112,.26031,-.01965,.19518,.33737,.24093,.34324,.1245,-.03898,.14487,.05361,-.24956,-.95417,.08776,-.14505,.60672,.09919,.12313,-.37865,.86579,.09511,.08795,-.43531,.89573,.77456,.02974,-.6375,.66637,.87301],[.316406,33.972,-183.347,-21.293,.14401,-.01848,.21996,.30826,.28044,.3992,.07726,-.10363,.15895,.08162,-.31605,-.98785,.06924,-.19214,.56588,.04463,.13357,-.48714,.81254,.0099,-.07359,-.51171,.83621,.73918,-.05995,-.82274,.58853,.82269],[.393,35.219,-180.855,-17.694,.08035,-.0153,.23219,.30344,.30857,.42756,.05829,-.13875,.16363,.09862,-.35426,-1.00903,.05985,-.21766,.54497,.01571,.14031,-.53623,.77737,-.03952,-.15806,-.52341,.79944,.72139,-.12293,-.87385,.55262,.79711],[.442422,36.345,-179.023,-15.457,.04182,-.01354,.24008,.3045,.32779,.44427,.04886,-.16189,.16515,.10947,-.37983,-1.02371,.05536,-.23056,.53144,-.00372,.14255,-.56323,.75083,-.07285,-.21214,-.51991,.77374,.70997,-.16643,-.89494,.53259,.78162],[.571893,40.479,-173.374,-9.979,-.04557,-.01144,.26287,.32034,.37874,.48102,.03364,-.22505,.16359,.13522,-.44922,-1.06465,.05388,-.24955,.49536,-.06031,.13718,-.61587,.6659,-.16561,-.3537,-.47206,.6978,.67864,-.28607,-.91478,.49285,.74526],[.631,42.887,-170.388,-7.789,-.07585,-.01054,.27576,.32773,.40276,.50172,.02842,-.25786,.16364,.14466,-.48364,-1.08411,.05899,-.25688,.47665,-.0904,.12317,-.63098,.61945,-.20977,-.41396,-.43524,.65929,.66241,-.33811,-.90412,.48177,.73141],[.697044,45.921,-166.758,-5.605,-.1018,-.00975,.29241,.33273,.42798,.52581,.02219,-.2971,.16423,.15248,-.52139,-1.10429,.06972,-.26428,.45421,-.12726,.09775,-.64191,.56227,-.25974,-.47445,-.38516,.61417,.6428,-.39314,-.87254,.47446,.71822],[.810098,51.802,-159.882,-2.573,-.12706,-.0077,.32701,.3185,.46361,.57247,-5e-5,-.36831,.17212,.15964,-.57155,-1.12503,.09456,-.2881,.41476,-.19753,.03622,-.65163,.45504,-.3431,-.54739,-.28689,.53477,.60595,-.4784,-.7473,.47317,.70159],[.928576,58.538,-152.017,-.612,-.13832,.00322,.36898,.27417,.4516,.61421,-.04962,-.44418,.19125,.1612,-.52991,-1.07454,.12675,-.32165,.36889,-.27974,-.04961,-.66092,.34766,-.41334,-.54578,-.20127,.45504,.56397,-.55942,-.449,.48296,.69163],[.966,60.626,-149.473,-.071,-.14232,.00713,.38418,.27356,.45281,.62148,-.05133,-.46931,.1899,.1685,-.51141,-1.05215,.13373,-.33255,.35128,-.30711,-.07551,-.66798,.323,-.42674,-.52387,-.18449,.43155,.5502,-.5851,-.30915,.48753,.68934],Ff],wM=[[0,60.749,-158.167,35.133,-.98444,-.08573,.25106,-.09989,-.1046,.8946,.02867,-.36838,.41437,.08127,-.32489,-1.51609,-.07855,.03856,-.02604,-.29362,-.5266,-.03157,.21671,.03662,-.69219,-.09667,.72333,.67904,-.88795,-.00372,.57226,.77486],[.122,62.563,-159.738,29.993,-.87934,-.13373,.30752,-.14643,.02309,.79248,.04826,-.29263,.26961,.06405,-.3269,-1.40259,-.00869,-.12396,.01368,-.41389,-.52511,-.14286,.27909,-.01149,-.6944,-.17317,.6846,.66841,-.76834,-.3566,.5567,.76304],[.233,63.962,-160.435,25.874,-.76807,-.14457,.33854,-.09625,.07607,.75953,.00832,-.30717,.22483,.03392,-.33197,-1.34734,.04608,-.22946,.09291,-.44154,-.4781,-.22824,.28477,-.0733,-.68813,-.20292,.6722,.66255,-.72371,-.45544,.54425,.75279],[.341,64.602,-160.157,21.675,-.66627,-.13479,.36125,-.04736,.11327,.74927,-.02152,-.33445,.21485,.03308,-.34652,-1.30097,.06562,-.31839,.16814,-.44201,-.42,-.28695,.25079,-.14571,-.68618,-.19388,.67345,.65942,-.70286,-.46307,.53393,.74329],[.452,64.912,-158.943,17.289,-.56727,-.11036,.37745,-.00152,.15831,.74834,-.03374,-.36083,.22044,.05487,-.37385,-1.2471,.06652,-.38949,.24172,-.40608,-.35831,-.33854,.19625,-.22677,-.68851,-.17623,.66395,.65111,-.68148,-.45681,.52452,.73369],[.569,64.984,-156.911,12.852,-.46584,-.07616,.38827,.05721,.22473,.75242,-.03011,-.38893,.22859,.09129,-.42731,-1.21481,.09093,-.41595,.29721,-.37121,-.2937,-.39877,.14267,-.31356,-.68864,-.1601,.63638,.63555,-.65318,-.45654,.51525,.72348],[.68,64.715,-154.533,8.987,-.37042,-.03962,.40124,.10258,.27931,.75511,-.03552,-.42666,.23867,.11704,-.4867,-1.18589,.09771,-.40683,.34053,-.32986,-.23457,-.46267,.1158,-.38821,-.68893,-.14814,.59444,.61479,-.62275,-.46227,.50727,.71379],[.78,64.511,-152.207,5.697,-.2922,-.01213,.40475,.16498,.33288,.75011,-.04431,-.46019,.24596,.13405,-.53502,-1.15529,.1055,-.38256,.34434,-.32771,-.18711,-.53417,.11203,-.43968,-.68001,-.13877,.5526,.59425,-.59784,-.46379,.50127,.70529],[.89,63.823,-149.637,2.715,-.21053,.00705,.40518,.22995,.37667,.723,-.06621,-.49455,.24584,.14725,-.55394,-1.10452,.12509,-.35562,.33429,-.33706,-.13252,-.60483,.17915,-.44583,-.63399,-.14745,.48552,.56274,-.58595,-.40536,.49616,.69626],Ff];function _M(i,e,t,n){const s=n?ef(wM,1-n):ef(t?SM:MM,e);i.position.x+=s(1)*.001,i.position.y+=s(2)*.001,i.position.z+=s(3)*.001;const r=new N(s(4),s(5),s(6)),o=r.length();i.rotation.premultiply(new _t().setFromAxisAngle(r.normalize(),o));const a=i.digits.slice();return bM.forEach((l,c)=>{a[l]+=s(c+7)}),i.digits=a,i}const TM=[-.06134,-.11103,-.02233,-.04446,-.13186,-.01252,.05744,-.20121,-.03562];function Jh(i,e){if(!e)return;const t=i.digits.slice();TM.forEach((n,s)=>{t[s]+=e*n}),i.digits=t}const Uf=.148,kf=.085,ll=2.52,ep=1.38,EM=1.97,AM=1.86,RM=1.86,Dn=.434,ho=.012,Rs=.06,zs=i=>i*(.48+i*(.62-.1*i)),tp=i=>i-Uf*H(i,0,.56)-kf*H(i,.783,1.26),np=Uf+kf+ep,PM=ep/ll,LM=i=>Dn*zs(tp(i*np)/ll)/zs(PM),Ar=.874,Ps=.48,ip=(zs(Ps+1e-4)-zs(Ps-1e-4))/2e-4,sp=Uf+kf+ll*(Ps+(1-zs(Ps))/ip),CM=i=>{const e=tp(i*sp)/ll;return e<Ps?zs(e):Math.min(1,zs(Ps)+ip*(e-Ps))};function NM(i,e){const t=i/e,n=.468,s=.084,r=e===1?.162:0,o=Math.max(.062,.166-.05*t),a=t*(e-Rs)+n+s+r+o;return{seconds:a,at(l){if(l===0)return e;const c=a*(1-l);if(c<=n)return Rs*c/n;let u=c-n+Rs*t;const h=tt((c-n)/(.176*t+s));return u-=s*h*(2-h),u-=o*H(u,.092*t,.215*t+o),u-=r*H(u,.617*t,.914*t+r),u/t}}}const Hn=(i,e,t)=>new _t().setFromEuler(new Pn(i,e,t,"YXZ")),Bf=(i,e=!1)=>{const t=i.position.clone(),n=i.rotation.clone();return e&&(t.x*=-1,n.y*=-1,n.z*=-1),{position:t,rotation:n,digits:i.digits}};function rp(i,e,t){return{position:i.position.clone().lerp(e.position,t),rotation:i.rotation.clone().slerp(e.rotation,t),digits:i.digits.map((n,s)=>xe(n,e.digits[s],t))}}function Hf(i,e){return i.position.applyQuaternion(e),i.rotation.premultiply(e),i}const op=Hn(0,-Math.PI/2,0),tf=i=>Hf(Bf(i,!0),op);function Ja(i,e){i.wrist.position.copy(e.position),i.wrist.quaternion.copy(e.rotation),i.articulate(e.digits,e.cup)}const nf=.116,Kh=.122,Qh=.166,DM=.286,IM=(i,e)=>H(i,.009,e?Rs:nf),ap=i=>.09*H(-i,.14,.26);function OM(i,e){const t=Bf(Q0,!0);if(i<nf){const n=tt((i+.032)/.125),s=(1-n)**3*(1+3*n+6*n**2),r=1-H(i,-.016,.101),o=1-H(i,.06,nf),a=1-H(i,.026,.093);t.position.x-=.162*s+.018*r+.047*a,t.position.y-=(.639+ap(e))*s+.019*o*(1+o),t.position.z+=.184*r+(.052-.235*e)*s+.019*a,t.rotation.premultiply(Hn(-.24*s+.066*a,-.237*a,-.13*s+.042*a));const l=H(i,.046,.086),c=H(i,.051,.092),u=t.digits.map((h,f)=>xe(aM[f],h,f>=27?c:l));for(let h=0;h<2;h++)u[9+9*h]+=(.074*o-.265*s)*l,u[12+9*h]+=((.471+.066*h)*o-.48*s)*l;t.digits=u}return Hf(t,op)}function zM(i,e,t){const n=1-H(e,-.014,Rs);i.position.x-=.203*(1-(1-n)**2*(1-.46*n)),i.position.y-=(.551+ap(t)-.088*H(t,0,.46))*n,i.position.z-=.17*n,i.rotation.premultiply(new _t().setFromEuler(new Pn(-.18*n,.124*n,-.372*n,"YZX")));const s=H(n,.04,.52);return i.digits=i.digits.map((r,o)=>xe(r,ur[o],s)),i}function FM(i,e,t,n){if(n===1)return tf($0);if(!e&&i<=Qh)return OM(i,t);const s=e?H(i,.104,.208):H(i,Qh,DM),r=e?s+(.25+.5*s)*s*(1-s):s,o=_M(tf(Q0),r,e,n);return t>.22&&(o.position.y-=.034*(1-n)*(e?r:H(i,.213,.293))),e&&i<Rs?zM(o,i,t):(o.cup=H(r,.075,1)*(1-n),o)}const $h=i=>1-H(i,.868,.983);function lp(i,e,t=0,n=.068){const s=rp(lM,e?gM:cM,i);e||(s.position.y-=n*i,i=0);const r=Math.sin(i*Math.PI),o=H(t,0,.08);return s.digits[0]-=.108*o+.15*r,s.digits[2]+=.063*o+.026*r,s.position.z+=.0315-.0076*r,s.position.x+=.071*r,s.position.y-=.057*r,s}const sf=i=>i?.31:.303;function cp(i,e,t,n=!1,s){const r=s??1-H(i,sf(t),.561),o=H(i,n?.851:Ar,.992),a=lp(o,n,r);if(a.position.add(e.back.position),s===void 0&&!t){const l=H(r,.077,.58);a.position.x+=.101*H(r,0,.444)+.038*r+.041*l,a.position.y-=(.36+.197*r)*r-.106*l}else a.position.x+=.128*H(r,0,.47)+.049*r,a.position.y-=(.366+.148*r)*r;if(a.position.z+=.129*H(r,.27,1)-.016*H(r,0,.21),a.rotation.premultiply(Hn(-.36*r,-.37*r,.41*r)),s===void 0&&r>.068){const l=H(r,.068,t?.48:.46),c=H(r,.072,t?.39:.38);for(let u=0;u<a.digits.length;u++){const h=u<18?l:c;a.digits[u]=xe(a.digits[u],mM[u],h)}a.digits[2]+=.067*l,a.digits[0]-=.044*l,t?(a.position.x-=.025*l,a.position.y+=.023*l,a.rotation.premultiply(Hn(0,0,.14*l)),a.rotation.multiply(Hn(.04*l,.558*l,.11*l))):a.rotation.multiply(Hn(-.113*l,.842*l,-.073*l))}return a}function ed(i,e,t){const n=Bf(lp(e,t,0,.042),!0);return Hf(n,Hn(0,2*oi,0)),n.position.add(i.openFront),n}function fp(i,e,t,n,s,r=!1,o=1){if(!t)return FM(i,n,s,o);if(t===1){const c=r?H(i,Ar,.992):H(i,.91,.998);return ed(e,c,r)}const a=tf($0),l=rp(a,ed(e,0,r),t);return yM(l,t)}function di(i,e=0,t=!1){const n=H(e,t?.13:.177,t?.338:.381),s=xe(.565,.791,n),r=af(i.row),o=H(r,1.73,2)*(1-n),a=tt(r+xe(.136,.083,n),.56,1.748)+.02*o,l=t?.098*H(e,.075,.204)*(1-H(e,.244,.399)):.132*H(e,.101,.264)*(1-H(e,.295,Dn)),c=xe(.196,.034,n)+l,u=el(i.wall,tl(i.column)+c,a,Ht-s),h=Math.atan2(c-xe(.022,.008,n),s)-i.wall*En,f=Math.atan2(r-a+xe(.058,.047,n)+.047*o,Math.hypot(s,c));return{...u,yaw:h,pitch:f}}function UM(i,e,t){if(t)return new Ie().copy(i.matrixWorldInverse).multiply(t).multiply(new Ie().makeTranslation(0,0,Wi/2)).multiply(new Ie().makeRotationY(Math.PI/2));const n=ud(e),s=new Ie().makeRotationY(Math.PI/2-e.wall*En);return s.setPosition(n.x,n.y,n.z),s.premultiply(i.matrixWorldInverse)}function kM(i,e=0,t=0){const n=tt(.316*i.aspect/.95,.218,.316),s=Bt*ls/(2*n*Math.tan(i.fov*Math.PI/360)),r=.126*Math.sin(e*.93)+.028*Math.sin(e*1.51),o=.0158*Math.sin(e*1.49)+.0027*Math.sin(e*2.63),a=Hn(-.013+Math.sin(e*.94)*.023,r,.008*Math.sin(e*1.35)),l=new Ie().makeRotationFromQuaternion(a);return l.setPosition(0,o+.016*t,.051*t-s),l.multiply(new Ie().makeTranslation(-.12,0,-.012))}const td=.047,Gf=i=>td*H(i,.458,.537)+(1-td)*H(i,.508,Ar),up=(i,e)=>e.single?i+1.25*(i*(1-i))**2:i,hp=i=>.16*H(i,.23,.622)+.84*H(i,.438,.879);function BM(i,e){const{camera:t,stage:n,source:s,layout:r,width:o,height:a,hands:l,book:c}=i,{group:u}=c;l.left.wrist.visible=l.right.wrist.visible=!1;const h=H(e,ho,.796),f=H(e,r.single?.708:.635,1),d=H(e,.14,.728),p=hp(e),v=new N(.12,0,.012).applyMatrix4(s),m=Bt*ls,g=-m/(2*v.z*Math.tan(t.fov*Math.PI/360)),y=mo*r.unit,M=360/Math.PI*Math.atan(a/(2*y));n.fov=xe(t.fov,M,d),n.aspect=t.aspect,n.updateProjectionMatrix();const S=xe(xe(g,Math.min(.691,.659*t.aspect),h),r.leafHeight/a,f),w=m/(2*S*Math.tan(n.fov*Math.PI/360)),_=Math.sin(Math.PI*H(e,ho,.936)),x=H(e,ho,.873),b=Hn(-.126*_,.174*_-oi*p,.049*_);u.quaternion.setFromRotationMatrix(s).slerp(b,x);const I=new N(.12*(1-H(p,.224,1)),0,.012*(1-p)).applyQuaternion(u.quaternion),A=f*m/(a*S);return u.position.set(xe(v.x,0,h)+(r.centre-o/2)*A,xe(v.y,0,h)+.014*_+(a/2-r.y)*A,-w).sub(I),u.visible=!0,c.paint.uniforms.inRoom.value.copy(t.matrixWorld),c.illuminate(1),c.open(p),p>0&&c.register(r,o,a),u.updateWorldMatrix(!0,!0),d}function HM(i,e){const{camera:t,stage:n,layout:s,width:r,height:o,source:a,book:l,hands:c,catalogue:u,carry:h}=i,{group:f}=l,d=tt(e);if(u)return BM(i,up(d,s));const p=!!i.returning,v=H(d,p?.2:.284,p?.324:.372),m=H(d,p?.283:.332,h?Dn:.501),g=H(d,p?.283:.332,h?Dn:.458),y=Gf(d),M=H(d,.7,1),S=H(d,.271,.709)*(1-((h==null?void 0:h.lowered)??0)),w=s.single,_=mo*s.unit,x=360/Math.PI*Math.atan(o/(2*_)),b=xe(t.fov,x,S);n.fov=b,n.aspect=t.aspect,n.updateProjectionMatrix();const I=new N().setFromMatrixPosition(a),A=new _t().setFromRotationMatrix(a).normalize(),L=new N((s.centre-r/2)/s.unit,(o/2-s.y)/s.unit,-mo),O=Hn(0,-oi,0),U=Math.sin(Math.PI*y),R=Hn(-.19+y*.145,.174*(1-y)-oi*y,.056*(1-y)),k=w?xe(.197,.26,y):.18,q=zi(Bt*.5/.74,k/n.aspect,.03),X=zi(.46,q/Math.tan(b*Math.PI/360),.26),j=.046+.2*X*Math.tan(b*Math.PI/360)*H(n.aspect,1.05,.62),D=new N(-.117*(1-y),-j-.011*U,-X-.157*U),Z=p?0:.103*H(d,Kh,.18)*(1-H(d,.255,.343)),K=p?.108*H(d,Rs,.116)+.184*v:.04*H(d,.152,.198)+.252*H(d,.249,.372),se=new N(-K-Bt/2*Math.sin(Z),.009*v+Bt/2*(Math.cos(Z)-1),0).applyQuaternion(A);if(Z&&A.multiply(Hn(0,0,Z)),p){const ne=Math.sin(Math.PI*H(d,.277,.434));se.y+=.012*ne,se.x-=.019*ne}I.add(se);const ue=M*D.z/xe(L.z,D.z,M);I.lerp(D,m).lerp(L,ue),h||(I.x-=.04*m*(1-m)),A.slerp(R,g).slerp(O,M),f.position.copy(I),f.quaternion.copy(A),h&&J0(f,n,h,t.rotation.x),f.visible=!0,l.paint.uniforms.inRoom.value.copy(t.matrixWorld);const G=H(d,p?.072:Kh,.474)*(1-.28*((h==null?void 0:h.lowered)??0));l.illuminate(G);const Y=h!=null&&h.cast?oM(h.cast):void 0;Y!=null&&Y.seconds||l.open(y),y>0&&l.register(s,r,o),f.add(c.left.wrist,c.right.wrist),c.left.wrist.visible=d>.002,c.right.wrist.visible=d>(h?Dn:sf(p));const F=fp(d,l,y,p,t.rotation.x,!1,g);if(Y!=null&&Y.slide){const ne=H(Y.seconds,.097,.411);F.digits=F.digits.map((Ce,Ae)=>{const Ne=Ae<9?Y.thumb:Ae<18?Y.index:Y.open;return xe(xe(Ce,pM[Ae],Ne),ur[Ae],ne)}),F.position.x-=.107*Y.slide+.176*Y.drawBack,F.position.y-=.476*Y.drawBack,F.position.z+=.045*Y.drawBack;const ve=H(Y.seconds,.051,.337);F.rotation.premultiply(Hn(-.163*Y.drawBack,.325*ve-.149*Y.open,-.086*Y.open)),c.left.wrist.visible=Y.drawBack<1}const de=cp(d,l,p,!1,h?1-H(d,Dn,.584):void 0);if(!h&&m<1&&c.right.wrist.visible){const ne=A.clone().invert();de.position.applyQuaternion(R).add(D);const ve=H(n.aspect,.91,.59)*H(d,.45,sf(p));de.position.z+=.074*ve,de.position.sub(I).applyQuaternion(ne),de.rotation.premultiply(ne.multiply(R))}const re=H(d,.838,Ar);Jh(F,re),Jh(de,re),Ja(c.left,F),Ja(c.right,de),f.updateWorldMatrix(!0,!0);let ye=0;if(Y!=null&&Y.seconds){f.parent.attach(c.left.wrist),f.parent.attach(c.right.wrist),ye=K0(f,Y.seconds,t.rotation.x);const ne=new N(1,0,0).applyQuaternion(f.quaternion).applyQuaternion(t.quaternion),ve=H(Y.seconds,.15,.486)*H(Y.seconds,1.25,.862);l.open(.214*ve*H(-ne.y,.04,.951),!0),f.updateWorldMatrix(!0,!0)}const Ue=H(d,.446,.631);if(c.left.wrist.visible){const ne=xe(p?.94:.9,1.08,H(d,.14,.308)),ve=H(t.rotation.x,.2,.46)*H(d,.013,.085)*(1-H(d,.172,.293)),Ce=H(d,p?.112:.17,p?.208:.264)*(1-g);c.left.reach(n,ne,Ue,ve,Ce)}return c.right.wrist.visible&&c.right.reach(n,1,Ue),c.contact(l,d<.36?a:void 0),Y!=null&&Y.seconds&&l.illuminate(xe(G,.081,ye)),S}function GM(i,e){const{stage:t,book:n,layout:s,width:r,height:o}=i,a=i.catalogue?hp(up(e,s)):Gf(e),l=(1-a)*(Math.PI/2-oi),c=n.group.matrixWorld.clone().multiply(new Ie().makeRotationY(oi+l)),u=o*.5/Math.tan(t.fov*Math.PI/360),h=c.elements,f=r*.5-s.centre,d=o*.5-s.y,p=-h[14]-.097*Math.sin(l),v=Math.cos(l)/s.unit,m=-1/s.unit,g=[v*(u*h[0]-f*h[2]),v*(-u*h[1]-d*h[2]),0,-v*h[2],m*(u*h[4]-f*h[6]),m*(-u*h[5]-d*h[6]),0,-m*h[6],0,0,p,0,u*h[12]+f*p,-u*h[13]+d*p,0,p],y=a===1;y&&(g[3]=g[7]=0);const M=new Ie().fromArray(g).multiplyScalar(1/p),S=M.elements,w=y?[S[0],S[1],S[4],S[5],S[12],S[13]]:S;return{projection:M,transform:(y?"matrix(":"matrix3d(")+w.join(",")+")"}}const yi=3.86,$l=3.3,Ao=1.3,cr=1.86,fr=2.1,Ma=1.2,gi=2.86,ec=2.42,VM=3.12,WM=i=>{const e=tt(i);return e<.2?e*e/.4:e-.1+.1*H(e,.2,1)},Jr=(i,e,t)=>{const n=Math.pow(tt((i-e)/(t-e)),.78);return n*n*n*(n*(6*n-15)+10)},nd=1e-6,XM=new N(.054,-.014,-.123),xr=(i,e=0,t=0)=>new _t().setFromEuler(new Pn(i,e,t,"YXZ")),Ka=(i,e)=>new Ie().compose(i,e,new N(1,1,1)),Kr=Math.atan2(Ms.high-Ms.low,Ms.foot-Ms.head),dp=.29,id=-.7,sd=-1.2,rd=.108,od=.6,tc={x:.075,y:-.085},ad=.12,Vf=.054,Ro=Ka(new N(0,Lo+Ms.low+.002,Ms.foot-.008).add(new N(0,Math.cos(Kr),Math.sin(Kr)).multiplyScalar(Vf)).add(new N(0,Math.sin(Kr),-Math.cos(Kr)).multiplyScalar(Bt/2)),xr(Kr-Math.PI/2)),pp=i=>Ka(new N(0,Lo+dr+Math.cos(i)*Bt/2+Math.sin(i)*Vf,-.505-Math.sin(i)*Bt/2),xr(-i).multiply(xr(0,-oi))),Wf=pp(dp),qM=new Ie().makeTranslation(po.x,Lo+dr+.083,po.z),ZM=i=>new Ie().makeRotationY(Math.PI/2).setPosition(In,0,i*lt/2+Nn),Qa=i=>1-H(i,.5,.85),Rr=(i,e=-1,t=1)=>[e,t].flatMap(n=>[-.236,.236].flatMap(s=>[-Vf,.02].map(r=>new N(s,n*Bt/2,r).applyMatrix4(i))));function nc(i,e,t,n,s,r=.5){const o=Math.tan(fd(e)*Math.PI/360),a=.045,l=Math.atan(o*(1-2*Math.max(t,a))),c=Math.atan(o*(1-2*a));let u=s,h=1.7;const f=d=>{const p=i.map(S=>Math.atan2(S.y-n,d-S.z)),v=Math.max(...p),m=Math.min(...p),g=l+c-(v-m),y=v-l+g*r,M=i.every(S=>{const w=(d-S.z)*Math.cos(y)+(S.y-n)*Math.sin(y);return w>.05&&Math.abs(S.x)<o*e*w*(1-2*a)});return{fits:g>=0&&M,look:{y:n,z:d,pitch:y}}};if(f(u).fits)return f(u).look;for(let d=0;d<18;d++){const p=(u+h)/2;f(p).fits?h=p:u=p}return f(h).look}const YM=[...Rr(Wf),...Rr(Ro)],jM=[...Rr(Ro),...Rr(Wf,-1,-.35)],JM=[...Rr(Wf),...Rr(Ro,.62,1)];let or;function KM(i,e){const t=tt(104/e,.06,.34);return((or==null?void 0:or.aspect)!==i||or.head!==t)&&(or={aspect:i,head:t,rest:nc(YM,i,t,Ut+.02,.12),write:nc(jM,i,0,Ut-.035,.03),place:nc(JM,i,0,Ut-.06,0,xe(.9,.55,Qa(i)))}),or}function QM(i,e,t,n=0,s=800){const{rest:r,write:o,place:a}=KM(e,s),l={y:i.y,z:i.x-In,pitch:i.pitch},c=(v,m,g)=>({y:xe(v.y,m.y,g),z:xe(v.z,m.z,g),pitch:xe(v.pitch,m.pitch,g)}),u=H(t,xe(.62,1.05,Qa(e)),cr+.04),h=H(t,gi-.42,yi+.02),f=H(n,.94,Ao),d=c(c(l,a,u),c(o,r,f),h);d.pitch+=.05*H(t,.2,.7)*(1-H(t,.9,1.5));const p=H(t,fr-.1,gi-.2)*(1-H(t,gi-.1,yi-.1));return{...i,x:In+d.z,y:d.y,pitch:d.pitch,yaw:i.yaw-xe(.07,.1,Qa(e))*p}}function $M(i,e,t,n,s){const{actors:r,camera:o,stage:a,scene:l,materials:c}=i,u=ZM(s),h=Qc(c,!1),f=fb();r.add(f.mesh);const d=[n.page,n.copy].map(D0),{left:p,right:v}=t,m=new _t,g=new N,y=new Pn(0,0,0,"YXZ"),M=new N,S=e.paint.uniforms,w=h.paint.uniforms,_=n.strokes??Np,{rows:x,heading:b}=Dp(_);w.strokes.value.forEach((ne,ve)=>ne.fromArray(x[ve])),w.heading.value.fromArray(b);const I=new Qt;I.matrixAutoUpdate=!1;const A=new Qd({side:dn,colorWrite:!1}),L=w.fingers.value,O=new Ie,U=new Ie,R=new Ie,k=new Ie;function q(){e.paint.uniforms.impression.value=null,f.mesh.visible=!1,c.uniforms.quillTaken.value=!1,l.add(h.group),h.illuminate(.52),w.amber.value.set(0,0,0),u.clone().multiply(Ro).decompose(h.group.position,h.group.quaternion,h.group.scale),w.inRoom.value.identity(),w.written.value=nd}w.edition.value.copy(S.edition.value),w.impression.value=d[1],h.open(Z0),q(),i.ready(h.group,f.mesh),h.group.updateMatrixWorld(!0);const X=h.group.matrixWorld.clone().invert(),j=Array.from({length:23},(ne,ve)=>h.edge(ve/22,.5,0).applyMatrix4(X));function D(ne){const ve=Math.abs(ne);let Ce=1;for(;Ce<j.length-1&&Math.abs(j[Ce].x)<ve;)Ce++;const Ae=j[Ce-1],Ne=j[Ce];return xe(Ae.z,Ne.z,tt((ve-Math.abs(Ae.x))/(Math.abs(Ne.x)-Math.abs(Ae.x))))}function Z(ne){const{renderer:ve}=i;I.projectionMatrix.copy(ne.projectionMatrix),I.matrix.multiplyMatrices(o.matrixWorldInverse,ne.matrixWorld),I.updateMatrixWorld(!0);const Ce=ve.autoClear,Ae=r.overrideMaterial;try{r.overrideMaterial=A,ve.autoClear=!1,ve.render(r,I)}finally{r.overrideMaterial=Ae,ve.autoClear=Ce}}function K(ne,ve){return{position:ve.position.clone().applyMatrix4(ne),rotation:new _t().setFromRotationMatrix(ne).multiply(ve.rotation),digits:ve.digits,cup:ve.cup}}const se=(ne,ve,Ce)=>({position:ne.position.clone().lerp(ve.position,Ce),rotation:ne.rotation.clone().slerp(ve.rotation,Ce),digits:ne.digits.map((Ae,Ne)=>xe(Ae,ve.digits[Ne],Ce)),cup:xe(ne.cup??0,ve.cup??0,Ce)});function ue(ne,ve,Ce,Ae=0){const Ne=ne.clone().multiply(new Ie().makeTranslation(...cb(ve))).multiply(jh(Ce,Ae)),We={position:new N,rotation:new _t,digits:fM};return Ne.decompose(We.position,We.rotation,M),We}const G=ne=>.444*(ne-.5),Y=ne=>.336*(ne-.5);function F(ne,ve){const Ce=xr(.04,.62,.48),Ae=Ka(new N,Ce).multiply(jh(sd).invert()),Ne=new N(...lb()).applyMatrix4(Ae),We=((ve.y-ne.y)*-.075+(ve.x-ne.x)*tc.y)/(tc.x**2+tc.y**2),je=xr(0,0,ad*Math.tanh(.4*We/ad)),He=new N().setFromMatrixPosition(Ae).sub(Ne).applyQuaternion(je).add(ve);return Ka(He,je.multiply(new _t().setFromRotationMatrix(Ae)))}const de={x:.15,y:-.15};function re(ne,ve,Ce){const Ae=tt(ne),Ne=H(ne,1.01,Ao-.02),We=Qf(_,Ae),je={x:0,y:0},He=9;for(let Oe=0;Oe<He;Oe++){const B=Qf(_,Ae+.16*(Oe/(He-1)-.5));je.x+=B.x/He,je.y+=B.y/He}const st=xe(de.x,.128,ve),qe=xe(de.y,-.142,ve),nt=(Oe,B)=>{const ot=new N(xe(G(Oe.x),st,Ne),xe(Y(Oe.y),qe,Ne),0);return ot.z=D(ot.x)+B,ot},Pe=.011*Math.max(1-H(ne,0,.02),Ne)+.0065*We.up*(1-Ne)+.0016*Ce*Ne;return F(nt(je,0),nt(We,Pe))}function ye(ne,ve,Ce,Ae=ve){const Ne=H(ne,0,.6),We=Qa(o.aspect);a.fov=o.fov,a.aspect=o.aspect,a.updateProjectionMatrix(),O.multiplyMatrices(o.matrixWorldInverse,u);const je=ne<Ma?xe(Dn,Ar,WM((ne-.22)/(Ma-.22))):xe(Ar,1,tt((ne-Ma)/(cr-Ma))),He=Gf(je),st=H(ne,gi,yi)*Math.sin(Ce*1.76),qe=e.group;S.impression.value=d[0],S.written.value=Ao,S.inRoom.value.copy(o.matrixWorld),e.open(He),e.illuminate(xe(.72,1,Ne)),qe.visible=!0,J0(qe,a,{lowered:1});const nt=Math.sin(He*Math.PI),Pe=Math.tan(a.fov*Math.PI/360),Oe=zi(Bt*.5/.74,xe(.18,xe(.197,.26,He),We)/a.aspect,.03),B=zi(.46,Oe/Pe,.26),ot=.046+.2*B*Pe*H(a.aspect,1.05,.62);g.set(-.117*(1-He),-ot-.011*nt,-B-.13*nt),y.set(-.19+.145*He,xe(.174,-oi,He),.056*(1-He)),qe.position.lerp(g,Ne),qe.quaternion.slerp(m.setFromEuler(y),Ne);const Qe=tt((ne-cr)/(fr-.06-cr));U.multiplyMatrices(O,pp(xe(-.02,dp,Qe*Qe*(1.6-.6*Qe)))),g.setFromMatrixPosition(U);const Ze=H(ne,1.02,cr+.02),pe=H(ne,.92,1.6),mt=H(ne,1.56,cr),Ge=xe(.06-.035*H(a.aspect,1.7,2.1),.135,We)*(pe-mt);qe.position.set(xe(qe.position.x,g.x,Ze),xe(qe.position.y,g.y,xe(pe,Ze,.4))+Ge,xe(qe.position.z,g.z,Ze)),qe.quaternion.slerp(m.setFromRotationMatrix(U),Ze),qe.updateMatrixWorld(!0),R.multiplyMatrices(O,Ro),r.add(h.group),h.illuminate(1),w.amber.value.copy(XM).multiplyScalar(1-H(ne,0,.9)),R.decompose(h.group.position,h.group.quaternion,h.group.scale),h.group.updateMatrixWorld(!0),w.inRoom.value.copy(o.matrixWorld),w.written.value=Math.max(nd,Ae),r.add(p.wrist),p.wrist.visible=!0;const Xe=Jr(ne,ec-.12,ec+.3),P=Jr(ne,ec,VM),T=K(qe.matrixWorld,fp(je,e,He,!1,0));Xe&&(T.position.add(new N(-.05,-.05,.05).multiplyScalar(Xe)),T.digits=T.digits.map((oe,be)=>xe(oe,ur[be],.55*Xe)));const J=K(R,{position:new N(-.232,-.232,D(.232)+Ql.height+.0012*st),rotation:xr(Ql.pitch,.067,-.4),digits:Ql.digits}),me=se(T,J,P);me.digits=me.digits.map((oe,be)=>xe(oe,ur[be],.35*Math.sin(Math.PI*P))),me.position.z+=.03*Math.sin(Math.PI*P),Ja(p,me),r.add(v.wrist),v.wrist.visible=ne>0;let le=K(qe.matrixWorld,cp(je,e,!1,!1));le.position.add(new N(.06,-.24,.02).multiplyScalar(1-H(ne,0,.36)));const we=ne>=gi,Re=Jr(ne,fr,fr+.34);Re&&(le.position.add(new N(.055,-.015,.05).multiplyScalar(Re)),le.digits=le.digits.map((oe,be)=>xe(oe,ur[be],.7*Re))),k.multiplyMatrices(O,qM);let ce=-1;if(we){const oe=R.clone().multiply(re(ve,We,st)),be=Jr(ne,gi+.03,yi+.04),z=new N,fe=new N,ae=new _t,Me=new _t;k.decompose(z,ae,M),oe.decompose(fe,Me,M);const Se=H(be,.1,1);z.lerp(fe,Se);const Ee=.07*Math.sin(Math.PI*Math.pow(be,.56));Se<.02&&(ce=.012-Ee),z.y+=Ee,k.compose(z,ae.slerp(Me,Se),new N(1,1,1));const Ve=H(be,.1,.8);le=ue(k,xe(rd,.036,Ve),xe(id,sd,Ve),od*(1-Ve))}else{const oe=Jr(ne,fr+.02,gi),be=ue(k,rd,id,od),z={...be,digits:be.digits.map((fe,ae)=>xe(fe,ur[ae],.6*(1-H(ne,gi-.24,gi-.01))))};le=se(le,z,oe),le.position.z+=.035*Math.sin(Math.PI*oe)}Ja(v,le),f.mesh.visible=we,c.uniforms.quillTaken.value=we,f.place(k,ce),p.reach(a,1.08*$h(je)*(1-P)),v.reach(a,$h(je)*(1-H(ne,fr,gi))),p.wrist.updateMatrixWorld(!0),v.wrist.updateMatrixWorld(!0),t.contact(P>.5?h:e,void 0,P>.5?h:e),(P>.5?S:w).fingers.value=L}function Ue(ne=n.copy){d[1].image!==ne&&(d[1].image=ne,d[1].needsUpdate=!0)}return{show:ye,cast:Z,book:n.book,copy:h,pen:f.mesh,reprint:Ue,leave:q,dispose(){c.uniforms.quillTaken.value=!1,S.impression.value=null,S.written.value=0,A.dispose(),f.dispose();for(const ne of d)ne.dispose();h.dispose()}}}const Sa=.5,rf=1.9,of=rf+.45,mp=.062,bs=of+mp*21+.545;function eS(i){const e=[];for(let n=0;n<11;n++)for(let s=0;s<15;s++){const r=(n-5)*.016,o=(s-7)*.0198*ls;Math.hypot(r,o)<.074||Math.abs(r)>.053&&Math.abs(o)>.113||e.push({x:r+.127,y:o,tx:r+.127,ty:o,letter:0,order:-1})}let t=0;for(const{font:n,text:s,max:r,y:o}of O0){i.font=n;const a=i.measureText(s).width,l=.229/1024*Math.min(1,r/a);for(let c=0;c<s.length;c++){if(s[c]===" ")continue;const h=.1265+(i.measureText(s.slice(0,c)).width+.5*i.measureText(s[c]).width-a/2)*l,f=(o<0?30-o:22-o)*Bt*ls/1536,d=v=>v.order<0?Math.hypot(v.x-h,v.y-f):1/0,p=e.reduce((v,m)=>d(v)<d(m)?v:m);Object.assign(p,{order:t++,tx:h,ty:f,letter:oo.indexOf(s[c].toLowerCase())})}}return e}function tS(i,e){const t=new Bn,n=Ir(640,640);n.textAlign="center",n.textBaseline="alphabetic",n.font='italic 500 100px "Crimson Pro", Georgia, serif',n.fillStyle="#fff";for(let k=0;k<oo.length;k++)n.fillText(oo[k],64+k%5*128,89+Math.floor(k/5)*128);const s=Us(n),r=eS(n),o=as(2525),a=new an,l=[],c=[],u=[],h=[],f=[];for(let k=0;k<340;k++){const q=Math.floor(o()*oo.length),X=o(),j=o()*Ct,D=o(),Z=o(),K=r[k];for(const[ue,G]of[[0,0],[1,0],[1,1],[0,1]])l.push(ue-.5,G-.5,q),c.push(X,j,D,Z),K?h.push(K.x,K.y,K.tx,K.ty):h.push(.124,0,.124,0),f.push((K==null?void 0:K.order)??-2,(K==null?void 0:K.letter)??0);const se=k*4;u.push(se,se+1,se+2,se,se+2,se+3)}a.setAttribute("position",new Tt(new Float32Array(l),3)),a.setAttribute("seed",new Tt(new Float32Array(c),4)),a.setAttribute("target",new Tt(new Float32Array(h),4)),a.setAttribute("mark",new Tt(new Float32Array(f),2)),a.setIndex(u);const d={value:0},p={value:0},v={value:0},m={value:new Ie},g=new Ft({transparent:!0,depthWrite:!1,uniforms:{letters:{value:s},time:d,cover:m},vertexShader:`
      attribute vec4 seed,target;
      attribute vec2 mark;
      uniform float time;
      uniform mat4 cover;
      varying vec2 v;
      varying float alpha,heat,y;
      void main(){
        float ft=max(0.,time-.25*seed.x)*(.8+.4*seed.w)*3.1;
        float start=2600.+1800.*fract(seed.y*123.481);
        float top=-170.+250.*pow(fract(seed.x*417.7),.8);
        float level=top+(start-top)*exp(-ft);
        float r=6.+86.*pow(seed.z,1.9);
        float angle=seed.y+ft*.55*(1.+40./(r+20.));
        float rad=r*(1.+.35*(1.-exp(-ft*.4)))*.007;
        vec3 source=vec3(cos(angle)*rad,(230.-level)*.007,sin(angle)*rad);
        float core=1.-min(1.,r/95.);
        float sz=(15.+13.*core*core+6.*(1.-seed.x))*.007;
        float delay=mark.x < -1. ? .44*seed.x : .16*seed.w;
        float k=smoothstep(1.+delay,1.65+delay,time);
        float e=k*k*(3.-2.*k);
        float strike=time-${of}-mark.x*${mp};
        float settle=smoothstep(.0,.5,strike);
        vec2 cell=mix(target.xy,target.zw,settle);
        vec3 world=(cover*vec4(cell,.04245,1.)).xyz;
        vec4 moving=viewMatrix*vec4(mix(source,world,e),1.);
        moving.z+=.149*sin(e*3.14159265);
        vec2 offset=position.xy*vec2(.73,1.);
        vec3 paper=mat3(viewMatrix)*mat3(cover)*vec3(offset,0.);
        moving.xyz+=mix(vec3(offset,0.),paper,e)*mix(sz,mix(.019,.023,settle),e);
        float letter=position.z;
        if(k>.4) {
          float tick=floor((time+seed.x)*(5.+seed.z*4.));
          letter=floor(fract(sin(seed.y*31.+tick*91.)*3187.47)*25.);
        }
        if(mark.x>=0.&&strike>0.)letter=mark.y;
        v=(position.xy+.5+vec2(mod(letter,5.),4.-floor(letter/5.)))/5.;
        y=position.y+.5;
        float fade=mark.x < -1. ? 1.-k : (mark.x<0. ? 1.-smoothstep(2.77+seed.z*.86,3.27+seed.z*.86,time) : 1.-smoothstep(.34,.51,strike));
        alpha=(1.-smoothstep(610.,2060.,level))*(.78+.22*core)*fade*mix(1.,.8+.2*sin(seed.y+time*7.),e*(1.-settle));
        heat=mix(1.15+.3*core,1.09,e);
        if(mark.x>=0.&&strike>0.)heat+=1.-settle;
        gl_Position=projectionMatrix*moving;
      }`,fragmentShader:`
      uniform sampler2D letters;
      varying vec2 v;
      varying float alpha,heat,y;
      void main(){
        float ink=texture2D(letters,v).r;
        vec3 gold=mix(vec3(.78,.55,.2),vec3(1.,.9,.6),smoothstep(.2,.85,y));
        gl_FragColor=vec4(gold*heat,alpha*ink);
      }`}),y=new Lt(a,g);y.frustumCulled=!1;const M=new Ft({transparent:!0,depthWrite:!1,blending:Mr,uniforms:{light:p,burst:v,cover:m},vertexShader:`
      varying vec2 v;
      varying float forward;
      uniform mat4 cover;
      void main(){
        v=uv-.5;
        mat4 board=modelViewMatrix*cover;
        vec4 point=board*vec4(.126,0.,-.071,1.);
        forward=smoothstep(.03,.49,-point.z)*(1.-smoothstep(5.,18.,-point.z));
        // Even when seen edge-on or from behind, the halo is beyond
        // the farthest corner. It cannot slice diagonally through a board.
        float farEdge=.119*abs(board[0].z)+.174*abs(board[1].z)+.047*abs(board[2].z);
        point.z=min(point.z,(board*vec4(.126,0.,0.,1.)).z-farEdge-.002);
        point.xy+=position.xy*vec2(1.28,1.47);
        gl_Position=projectionMatrix*point;
      }`,fragmentShader:`
      varying vec2 v;
      varying float forward;
      uniform float light,burst;
      void main(){
        vec2 d=max(abs(v)-vec2(.065,.09),vec2(0.));
        float r=length(d);
        gl_FragColor=vec4(1.,.094+.077*burst,.021,light*forward*(.37*exp(-r*34.)+.71*exp(-r*14.)));
      }`}),S=new Ft({transparent:!0,depthWrite:!1,blending:Mr,uniforms:{burst:v},vertexShader:`
      varying vec2 v;
      void main(){
        v=uv-.5;
        vec4 point=viewMatrix*vec4(0.,.364,0.,1.);
        point.xy+=position.xy*vec2(2.58,4.94);
        gl_Position=projectionMatrix*point;
      }`,fragmentShader:`
      varying vec2 v;
      uniform float burst;
      void main(){
        float centre=exp(-v.x*v.x*33.-v.y*v.y*11.);
        float mist=exp(-v.x*v.x*13.-v.y*v.y*8.);
        gl_FragColor=vec4(1.,.082+.14*centre,.016,burst*(.66*centre+.24*mist));
      }`}),w=new Xi,_=new Lt(w,S);for(const k of[new Lt(w,M),_])k.frustumCulled=!1,k.renderOrder=1,t.add(k);y.renderOrder=2,t.add(y);const x=new N,b=new N,I=new N;let A=0,L=1,O=1;function U(k,q,X){const j=Math.abs(k),D=et+.69,Z=j>=Da?0:j<=D?1:O;return Z!==O&&(q*=(j-(Z?D:Da))/(j-A),O=Z),A=j,L=X?Z:tt(L+(Z?q/.9:-q/.55)),L!==Z}function R(k,q,X=0,j=0){const D=yr(L),Z=(1-H(j,ho,.526))*H(D,.04,.78);t.visible=Z>.001;const K=Math.min(bs,q),se=Math.max(0,K-Sa),ue=tt(se/(rf-Sa)),G=1-(1-ue)**3,Y=Math.sin(Math.PI*Math.min(1,ue*1.15))*.047*(1-ue),F=Math.exp(-se/.26)*tt(se/.04),de=Math.exp(-se/1.1),{group:re}=i,ye=Math.max(0,q-rf),Ue=kM(k,ye,X);if(m.value.multiplyMatrices(k.matrixWorld,Ue),!j){if(m.value.decompose(re.position,re.quaternion,re.scale),ue<1||D<1){b.set(.12,0,.012).applyMatrix4(m.value);const ve=ue<1?G**1.6:D;b.x*=ve,b.z*=ve,b.y=ue<1?-1.4+(b.y+1.4)*G+Y:b.y-(b.y+1.55)*(1-D)**1.73,re.rotateY(ue<1?2.6*(1-ue)**2.65:.89*(1-D)),I.set(.12,0,.012).applyQuaternion(re.quaternion),re.position.copy(b).sub(I)}re.updateMatrixWorld(!0),m.value.copy(re.matrixWorld)}d.value=K;const ne=H(K,0,Sa);return v.value=(.64*ne*de+1.14*F)*(1-H(K,1.14,2.56))*Z,_.visible=v.value>0,p.value=(.278+.26*de+F+.074*Math.sin(ye*2.08)+.14*X)*Z,re.visible=K>=Sa&&D>0,y.visible=K<bs,i.paint.uniforms.printed.value=tt((q-of-.348)/1.284,-1,1),x.set(.124,0,.03).applyMatrix4(m.value),e.uniforms.litBook.value.copy(x),e.uniforms.candle.value=(.56+.98*ne*de+3.1*F+.14*Math.sin(ye*2.08)+.16*X)*Z,Ue}return{group:t,follow:U,show:R,dispose(){t.removeFromParent(),s.dispose(),a.dispose(),g.dispose(),w.dispose(),M.dispose(),S.dispose()}}}function nS(i,e){let t=1/0,n;const s=(l,c)=>{l>0&&l<t&&(t=l,n=c)},r=l=>i.x+l*e.x,o=l=>i.y+l*e.y,a=l=>i.z+l*e.z;for(const l of so){const c=Math.sin(l*En),u=Math.cos(l*En),h=e.x*c-e.z*u;if(h<=0)continue;const f=(Ht-i.x*c+i.z*u)/h,d=r(f)*u+a(f)*c;if(Math.abs(d)>1.48||o(f)<0||o(f)>vt)continue;const p=Math.floor((o(f)-Ia)/Oa),v=Math.floor(d/Po+ss/2);p>=0&&p<hr&&v>=0&&v<ss&&o(f)-Ia-p*Oa<=Bt+.015?s(f,{kind:"book",slot:{wall:l,row:p,column:v},distance:f}):s(f,{kind:"case",wall:l,along:d})}if(e.y>.001&&Math.abs(i.z)<2.64){const l=(vt-i.y)/e.y;Ts(r(l),a(l))<et&&s(l,{kind:"well",above:!0})}else if(e.y<-.001){const l=-i.y/e.y,c={x:r(l),z:a(l)};Ts(c.x,c.z)<et+.1?s(l,{kind:"well"}):Ca(c,.203)&&s(l,{kind:"floor",point:{...i,...c}});const u=(Math.min(.79,i.y)-i.y)/e.y;Ts(r(u),a(u))<=et+.085&&s(u,{kind:"well"})}for(const l of[-1,1]){const c=l*lt/2,u=(l*2.64-i.z)/e.z;if(Math.abs(i.z)<2.64&&(u<0||Math.abs(r(u))>.98||o(u)>2.22))continue;const h=i.x-Yn,f=i.z-c,d=h*e.x+f*e.z,p=e.x**2+e.z**2,v=d*d-p*(h*h+f*f-On**2);v>=0&&s((-d-Math.sqrt(v))/p,{kind:"stair",side:l});const m=(ki-i.x)/e.x;Math.abs(a(m)-c)<wi/2+.069&&Math.abs(o(m)-br)<Mi/2+.074&&i.x>ki&&s(m,{kind:"mirror",side:l});for(const y of[-1,1]){const M=(y*.99-i.x)/e.x;Math.abs(a(M)-c-Nn)<.45&&o(M)>0&&o(M)<2.16&&s(M,y<0?{kind:"copy",side:l}:void 0)}Math.abs(i.z)<2.64&&u>0&&Math.abs(r(u))<.96&&o(u)>0&&!Number.isFinite(t)&&s(u,{kind:"passage",side:l});const g=(c+l*2.26-i.z)/e.z;Math.abs(r(g))<.96&&o(g)>0&&o(g)<vt&&s(g,{kind:"passage",side:l})}return n}function iS(i,e,t,n,s,r){const o=Math.max(.001,r*Math.PI/180/s);return{...i,yaw:i.yaw+e*Math.max(o,1.25/n),pitch:tt(i.pitch+t*o,-1.47,1.45)}}const ic=.82,wa=i=>i.slice(0,pr).map((e,t)=>_p(t)),sS=new gn(new N(-.012,-Bt*ls/2,-.042),new N(.244,Bt*ls/2,.042));let gp=!1;const ld=i=>gp&&i.kind==="book"&&!!i.id;async function fS(i,e,t){const[n,s]=await Promise.allSettled([Ib(i,t),qb(t)]);if(n.status==="rejected")throw n.reason;const r=n.value;if(s.status==="rejected")throw r.dispose(),s.reason;const o=Zb(s.value,r.materials);if(t.aborted){o.dispose(),r.dispose();return}const{camera:a,stage:l,scene:c,actors:u,volumes:h}=r;r.renderer.debug.onShaderError=(C,W,te,$)=>{throw console.error("Library shader",C.getProgramInfoLog(W),C.getShaderInfoLog(te),C.getShaderInfoLog($)),new Error("Unable to draw the gallery.")};const f=new Jn(new N,.278),d=new fs,p=Qc(r.materials,!0),v=Qc(r.materials,!1),m=tS(p,r.materials),g=Vy(r.renderer,c,i,r.materials);let y=!1,M,S=0,w=0;const _=a.clone();c.add(m.group,p.group);const x=iM(i),b=nM(i);u.add(v.group,x.mesh);function I(){b.release(),g.dispose(),x.dispose(),m.dispose(),o.dispose(),p.dispose(),v.dispose(),r.dispose()}try{if(x.mesh.visible=!0,await Promise.all([r.prepare(o.left.wrist,p.group),g.resident()]),x.mesh.visible=!1,t.aborted){I();return}}catch(C){throw I(),C}const A=matchMedia("(prefers-reduced-motion: reduce)"),L=new Co,O=new Ie,U=new N,R=new Set,k=new Set,q=[];let X=1,j=1,D=Xt,Z=Xt;const K=i.parentElement;let se;function ue(C){se=C,!Ae&&ne&&(F==null?void 0:F.fraction)===1&&!B&&!Ne?oe(!0):z()}let G,Y="gallery",F,de=!0,re=bs,ye=0,Ue=!1,ne=!0,ve=!0,Ce,Ae=!1,Ne=0,We=0,je=-1,He=!1,st,qe,nt=0,Pe,Oe,B=!1,ot,Qe=!1,Ze=!1,pe,mt,Ge,Xe=0,P=0,T,J,me=!1;const le=()=>{window.clearTimeout(Oe),Oe=void 0,qe=void 0,Ue=!1,i.style.cursor="grab",e.hover()};function we(){X=Math.max(1,i.clientWidth),j=Math.max(1,i.clientHeight),r.resize(X,j,devicePixelRatio||1)&&(Ce=void 0,x.invalidate(),_.fov=a.fov,_.aspect=a.aspect,_.updateProjectionMatrix(),Na(_,Xt),z())}function Re(C){var ft;if((ft=l.view)!=null&&ft.enabled&&l.clearViewOffset(),C){ce(),r.foreground();return}K.toggleAttribute("data-page-open",(F==null?void 0:F.fraction)===1);const W=pe&&Ge!==void 0?QM(D,a.aspect,Ge,Xe,j):D;Na(a,W);let te=0;if(v.group.visible=!1,x.mesh.visible=!1,pe&&Ge!==void 0)m.show(_,re),pe.show(Ge,Xe,re,P);else if(F&&(F.ref.kind==="book"||F.fraction>ho)){const{ref:Je,fraction:at,returning:Fe}=F,Vt=Je.kind==="catalogue",Mt=Vt?p:v;Vt?p.group.parent!==u&&u.add(p.group):(p.group.parent!==c&&c.add(p.group),p.open(0),m.show(_,re));const ci=Je.kind==="catalogue"?m.show(_,re,ye,at):UM(a,Je.slot,h.at(Je.slot));Vt&&D!==Xt&&ci.premultiply(_.matrixWorld).premultiply(a.matrixWorldInverse);const $t={camera:a,stage:l,source:ci,book:Mt,hands:o,layout:Ip(X,j,Vt),width:X,height:j,catalogue:Vt,returning:Fe,carry:F.carry};te=HM($t,at),Mt.paint.uniforms.tabCount.value=0;const ds=.27,fi=Je.kind==="catalogue"?.154:Je.id?.009:ds;if(G===Je&&at>fi&&at<1&&!A.matches){const Vn=!Fe&&!Vt&&at<ds;b.take(Mt,Vn)}if(at>(Vt?.403:.57)){const{spread:Vn,inkWeight:Et}=Mt.paint.uniforms,Kt=Vn.value?H(at,.931,.992):H(at,.757,.865);Et.value=Vn.value?1-Kt:0;const Mn=at>.79,Nt=B&&(Kt>0||Mn)?GM($t,at):void 0;Mn&&x.place(Mt,l,$t.layout,X,j,at,Vt,Nt==null?void 0:Nt.projection),B&&b.project(Nt==null?void 0:Nt.transform,Kt,Mn)}}else p.group.parent!==c&&c.add(p.group),o.left.wrist.visible=o.right.wrist.visible=!1,p.paint.uniforms.tabCount.value=0,p.open(0),p.illuminate(1),m.show(_,re,ye),f.center.set(.12,0,.012).applyMatrix4(p.group.matrixWorld);d.setFromProjectionMatrix(O.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),de=p.group.visible&&d.intersectsSphere(f),ce();const $=r.materials.uniforms;$.highlight.value.w=0;const{palmShadow:he,tipShadow:Te}=$;if(he.value.w=0,(F==null?void 0:F.ref.kind)==="book"&&F.fraction<.27&&o.left.wrist.visible){const Je=v.paint.uniforms.fingers.value,at=Je[11];he.value.set(at.x,at.y,at.z,1-H(F.fraction,.15,.27)),Te.value.lerpVectors(Je[3],Je[7],.5)}if($.sparkle.value=re,st){const Je=ud(st);$.highlight.value.set(Je.x,Je.y,Je.z,nt)}y=g.reflect(D,a,re,te>.75,M,pe==null?void 0:pe.cast);const ge=D.x===Xt.x&&D.y===Xt.y&&D.z===Xt.z&&de&&!A.matches&&!He&&((F==null?void 0:F.ref.kind)==="catalogue"||!B&&!F)&&!st&&!(Pe!=null&&Pe.dragged)&&!R.size,Be=(F==null?void 0:F.ref.kind)==="book"&&F.fraction<.36?F.ref.slot:void 0,$e=!B&&!pe&&(F==null?void 0:F.fraction)===1?F:void 0;$e&&Ce===$e?r.foreground():r.paint(te,ge,Be),Ce=$e}function ce(){const C=se&&(F==null?void 0:F.fraction)===1&&!B?se:void 0,W=v.paint.uniforms.tabView.value;if(C){const{x:te,y:$,scale:he}=C;l.setViewOffset(X,j,-te/he,-$/he,X/he,j/he);const Te=i.width/X;W.set(te*Te,(j*(1-he)-$)*Te,he)}else W.set(0,0,1);!B&&(F==null?void 0:F.fraction)===1&&Op(K,C)}function oe(C=!1){try{return Re(C),!0}catch(W){return console.error(W),e.lost(),!1}}function be(){if(Ae||ve||B||(F==null?void 0:F.fraction)!==1||se)return;const C=document.createElement("canvas");C.width=i.width,C.height=i.height;const W=C.getContext("2d",{alpha:!1});if(!(!W||!oe(!0)))return W.drawImage(i,0,0),{sheet:C,width:X,height:j}}function z(){T&&!Ne&&!Ae&&ne&&(Ne=requestAnimationFrame(_e))}function fe(){if(B){if(ot=void 0,Qe=!1,b.release(),B=!1,je=-1,pe&&(F==null?void 0:F.ref.kind)==="book"){G=void 0;const C=pe;e.state({mode:"copy",copying:{book:C.book,reprint(W){pe!==C||B||(C.reprint(W),z())}}});return}me&&!Ze&&Ur(),G=F==null?void 0:F.ref,F||Na(a,D),e.state(F?{mode:"reading",volume:F.ref}:{mode:Y,above:Y==="well"&&D.y>Ut})}}function ae(C,W){var te;for(;q.length;){const $=q[0];je<0&&(je=C);const he=W||$.seconds===0?1:tt((C-je)/(1e3*$.seconds));if($.draw(he),he<1)break;q.shift(),je+=$.seconds*1e3,(te=$.end)==null||te.call($)}q.length||(B&&!W&&(F==null?void 0:F.ref.kind)==="book"&&F.ref.id&&F.fraction===1&&!F.returning&&(gp=!0),fe())}function Me(){He&&(re=bs,He=!1,je=-1);const C=B;ae(performance.now(),!0),C&&m.follow(D.z,0,!0),z()}function Se(){ot?Qe=!0:Me()}function Ee(C){C===ot&&(ot=void 0,Qe&&Me())}function Ve(C){if(!T)return;const{ids:W,next:te=W,previous:$=W,below:he}=T;Kn(C<0?{ids:te,below:he,previous:W}:{ids:$,below:he,next:W}),e.cross(C)}function dt(){if(Math.abs(D.z)<lt/2+.92)return;const C=Math.sign(D.z);D={...D,z:D.z-C*lt},Ve(C)}function _e(C){if(Ne=0,Ae||Qe)return;const W=Math.max(0,(C-We)/1e3),te=tt(W,.001,.047);We=C,He&&(je<0&&(je=C),re=(C-je)/1e3,(re>=bs||A.matches)&&(He=!1,re=bs,je=-1)),q.length&&ae(C,A.matches),!He&&(!F||B||pe)&&!A.matches&&(re+=te,(F==null?void 0:F.ref.kind)==="catalogue"?F.fraction>=.8&&(ye=0):(!Pe||Pe.dragged)&&(ye+=(Number(Ue)-ye)*(1-Math.exp(-te*7.9))));let $=0;if(R.size&&!F&&!B){const ge=(at,Fe)=>Number(R.has(at))-Number(R.has(Fe)),Be=ge("w","s"),$e=ge("d","a"),ft=te*1.72/Math.max(1,Math.hypot(Be,$e));D=_y(D,ge("arrowleft","arrowright")*te*1.75,ge("arrowup","arrowdown")*te*1.29);const Je=D;D=Ty(D,Be*ft,$e*ft),$=Math.hypot(D.x-Je.x,D.z-Je.z)*Math.sign(Be||$e),dt(),(Be||$e)&&(D.y=xe(D.y,Ut,Math.min(1,te*5)),Y!=="gallery"&&(Y="gallery",e.state({mode:Y})))}!B&&!F&&!A.matches&&(w=tt(w+te*($?4.8:-4.8)),S+=$*Math.PI/.742,M=w?{heading:D.yaw,phase:S,weight:yr(w)}:void 0),st||(st=qe);const he=st&&qe&&ts(st)===ts(qe)?1:0;st&&(nt=A.matches?he:nt+tt(he-nt,-te*9,te*6.3),Math.abs(he-nt)<1e-4&&(nt=he),nt||(st=void 0));const Te=m.follow(D.z,W,A.matches);if(!oe())return;ve&&(ve=!1,e.painted()),(!A.matches&&(pe||!F&&(de||y))||He||Te||B||R.size||w||nt!==he||!st&&qe)&&z()}function ke(C,W="gallery",te){se=void 0,Me(),G&&(F==null?void 0:F.fraction)===1&&!A.matches&&b.take(G.kind==="catalogue"?p:v),le(),Pe=void 0,st=void 0,nt=0,R.clear(),M=void 0,w=0,B=!0,ot=te,Y=W,e.state({mode:"moving",volume:G,printing:ot}),q.push(...C),A.matches?Me():z()}function Ye(C){return{seconds:C.seconds,draw(W){var te;D=C.sample(W),M=W<1?(te=C.stride)==null?void 0:te.call(C,W):void 0}}}function Le(C){C!==G&&(b.release(),G=C,e.state({mode:"moving",volume:C,printing:ot}))}function gt(C,W=!1,te=C.kind==="book"?sp:AM,$){const he=!W&&!$&&ld(C),Te=W&&C.kind==="book"&&$!=="depart"?NM(te,$==="shelve"?Dn:1):void 0;return{seconds:he?EM:(Te==null?void 0:Te.seconds)??te,opensCatalogue:!W&&C.kind==="catalogue",draw(De){let ge;if(C.kind==="catalogue"?ge=W?1-De:De:Te?ge=Te.at(De):$==="depart"?ge=xe(1,Dn,De+.41*De*De*(1-De)):$==="fetch"?ge=LM(De):ge=CM(De),C.kind==="book"){D=di(C.slot,ge,W);const $e=IM(ge,W),{bindingWeight:ft}=v.paint.uniforms;((F==null?void 0:F.ref)!==C||ft.value===1!=($e===1))&&h.reserve($e===1?[C.slot]:[]),ft.value=$e,(F==null?void 0:F.ref)!==C&&(v.paint.uniforms.edition.value.copy(h.appearance(C.slot)),v.paint.uniforms.lightChart.value.copy(h.lightAt(C.slot)))}const Be=!W&&!$&&(G===C||ge>.04);Le(Be||ge>(C.kind==="catalogue"?.407:.58)?C:void 0),F={ref:C,fraction:ge,returning:W&&C.kind==="book",carry:$?{lowered:0}:void 0}},end(){!W||$==="depart"||(F=void 0,h.reserve([]),$==="shelve"&&Jt())}}}function Jt(){Ze=me=!1,J&&Kn(J),J=void 0}function Ln(C,W){F={ref:C,fraction:Dn,returning:!0,carry:W}}function Or(C,W,te){return{seconds:W.seconds,draw($){var he,Te;D=W.sample($),M=$<1?(he=W.stride)==null?void 0:he.call(W,$):void 0,Ln(C,{lowered:te?1-H($,.78,1):H($,0,.22),distance:(Te=W.distance)==null?void 0:Te.call(W,$),walking:H($,.06,.24)*(1-H($,.74,.95))})}}}function Bs(C,W,te){const $=gt(C,!0,Kc),he=Ly(di(W)),Te=r.materials.uniforms.redRoom,De=Te.value;let ge=!1;return{seconds:he.seconds,draw(Be){var ft;if(D=he.sample(Be),ge)return;const $e=tt(Be*he.seconds/$.seconds);Te.value=xe(De,T!=null&&T.below?ic:0,yr($e)),$.draw($e),$e===1&&(ge=!0,(ft=$.end)==null||ft.call($),te==null||te())}}}function cl(C,W){if(B||pe||!F)return!1;const{id:te}=C.book;let $;const he=[];if(W){if(F.ref.kind!=="catalogue")return!1;$={kind:"book",slot:W.slot,id:te},he.push(Bs(F.ref,$.slot),gt($,!1,np,"fetch")),me=!0,Kn({ids:W.ids}),W.arrive()}else{if(F.ref.kind!=="book"||F.ref.id!==te)return!1;$=F.ref,he.push(gt($,!0,1.01,"depart"))}const Te=di($.slot,Dn,!0),De=qa(Te.z>0?1:-1,!0);return g.primeReflection(),pe=$M(r,v,o,C,Te.z>0?1:-1),Ze=!0,Xe=P=0,ke([...he,Or($,Cn(Te,De),!1),{seconds:yi+$l,draw(ge){const Be=ge*(yi+$l);Ge=Math.min(Be,yi),Xe=P=Ao*tt((Be-yi+.1)/($l+.1))}}],"copy"),!0}function zr(){mt==null||mt.dispose(),mt=void 0}function zo(C){const W=di(C.slot,Dn,!0);ke([{seconds:yi*.79,draw(te){Ge=(1-H(te,.05,1.07)/H(1,.05,1.07))*yi,P=Ao*(1-H(te,0,.19))},end(){Ge=void 0,pe==null||pe.leave(),mt=pe,pe=void 0}},Or(C,Cn(D,W),!0),gt(C,!0,.87,"shelve"),{seconds:0,draw(){},end:zr}])}function Ai(C){Me();const W=F==null?void 0:F.ref;if(!W||W.kind!=="book"||!W.id)return!1;const te=di(W.slot,Dn,!0),$=[gt(W,!0,1.01,"depart")];if(Ze=!0,C){const he={...W,slot:C.slot},Te=di(he.slot,Dn,!0),De=te.z>Te.z?1:-1,ge=Ny(te,Te,De),Be=r.adjacent(De);Be.fill(wa(C.ids),C.ids),Be.reserve([he.slot]);let $e=!1;const ft={seconds:ge.seconds,draw(Je){var Fe;const at=ge.sample(Je);!$e&&at.z*De>=lt/2&&($e=!0,J=void 0,Ze=!1,Kn({ids:C.ids}),h.reserve([he.slot]),C.arrive()),D=$e?{...at,z:at.z-De*lt}:at,Ln($e?he:W,{lowered:H(Je,0,.19)*(1-H(Je,.81,1)),distance:(Fe=ge.distance)==null?void 0:Fe.call(ge,Je),walking:H(Je,.09,.25)*(1-H(Je,.75,.91))})}};$.push(ft,gt(he,!0,.87,"shelve")),ke($)}else{const he=Dy(te),Te=Cn(te,he);Z=he;const De=ql(he),ge=sr(he,Yh(De));$.push({seconds:Math.max(.67,Te.seconds),draw(Be){D=Te.sample(Be),Ln(W,{lowered:H(Be,0,.88)})}},{seconds:ge.seconds,draw(Be){D=ge.sample(Be),Ln(W,{lowered:1})}},{seconds:Zh,draw(Be){const $e=Zh*Be;D=Yh(De,$e),Ln(W,{lowered:1,cast:$e})},end(){F=void 0,h.reserve([]),Jt()}}),ke($,"well")}return!0}function qi(C=!1){if(!F)return[];const{ref:W}=F;return W.kind==="book"?[gt(W,!0,C?1.27:RM)]:[gt(W,!0,C?Kc:1.42)]}function Fr(C,W){Me();const te=F==null?void 0:F.ref,$=()=>{C.kind==="book"&&C.id&&Le(C)};if((te==null?void 0:te.kind)==="catalogue"&&C.kind==="book"){const ge=Bs(te,C.slot,$);me=!0,W==null||W(),ke([ge,gt(C)],"gallery",C.id);return}const he=qi(!0);let Te=(te==null?void 0:te.kind)==="book"?di(te.slot):D;Y==="well"&&(he.push(Ye(sr(D,Z))),Te=Z),(W||C.kind==="book"&&C.id)&&he.push({seconds:0,draw(){W==null||W(),$()}});const De=gt(C);if(C.kind==="book"){const ge=di(C.slot),Be=Cn(Te,ge);if(ld(C)&&Math.hypot(Te.x-ge.x,Te.z-ge.z)<2.1*Po&&Math.abs(Te.y-ge.y)<.04&&Math.abs(Te.yaw-ge.yaw)<.18&&Math.abs(Te.pitch-ge.pitch)<.18){he.push({...De,draw($e){De.draw($e),$e<.174&&(D=Be.sample($e/.174))}}),ke(he,"gallery",C.id);return}he.push(Ye(Be))}else Te!==Xt&&he.push(Ye(Cn(Te,Xt)));he.push(De),ke(he,"gallery",C.kind==="book"?C.id:void 0)}function Hs(){Me(),pe&&(F==null?void 0:F.ref.kind)==="book"?zo(F.ref):ke(F?qi():Y==="well"?[Ye(sr(D,Z))]:[Ye(Cn(D,Xt))])}function Gs(C){if(Me(),C.kind==="catalogue"){Fr(C);return}const W=qi(!0),te=F==null?void 0:F.ref;let $=(te==null?void 0:te.kind)==="book"?di(te.slot):D;if(Y==="well"){if(C.kind==="well"){if(!!C.above==D.y>Ut){Hs();return}ke([Ye(sr(D,ql(Z,C.above)))],"well");return}W.push(Ye(sr(D,Z))),$=Z}if(C.kind==="well"){Z=Math.abs($.z)>2.36?{...Xt,x:0,z:Math.sign($.z)*2.11,yaw:$.z>0?0:Math.PI}:$,$!==Z&&W.push(Ye(Cn($,Z))),W.push(Ye(sr(Z,ql(Z,C.above)))),ke(W,"well");return}if(C.kind==="book")W.push(Ye(Cn($,Sh(C.slot.wall,tl(C.slot.column)))));else if(C.kind==="case")W.push(Ye(Cn($,Sh(C.wall,C.along))));else if(C.kind==="floor")W.push(Ye(Cn($,{...C.point,y:Ut})));else if(C.kind==="passage"){const{side:he}=C;g.primeReflection();const Te=Py($,he);let De=!1;W.push({seconds:Te.seconds,draw(ge){var $e;const Be=Te.sample(ge);if(M=ge<1?($e=Te.stride)==null?void 0:$e.call(Te,ge):void 0,!De&&Be.z*he>=lt/2&&(De=!0,Ve(he)),D=ge===1?Xt:De?{...Be,z:Be.z-he*lt}:Be,De&&(M!=null&&M.feet)){const[ft,Je]=M.feet;M.feet=[{...ft,z:ft.z-he*lt},{...Je,z:Je.z-he*lt}]}}})}else if("side"in C){const{side:he,kind:Te}=C;g.primeReflection();const De=Te==="mirror"?b0(he):Te==="stair"?Jc(he):qa(he,!0);W.push(Ye(Cn($,De))),ke(W,Te);return}ke(W)}function Fo(C,W){Me(),g.primeReflection();const te=D.z>=0?1:-1,$=Jc(te),he=qi(!0),Te=F==null?void 0:F.ref,De=(Te==null?void 0:Te.kind)==="book"?di(Te.slot):D;(De.x!==$.x||De.z!==$.z||De.yaw!==$.yaw||De.pitch!==$.pitch)&&he.push(Ye(Cn(De,$)));const ge=Cy(te,C,"passage"),Be=at=>({...at,y:at.y-C*At,z:at.z+(C-te)*lt/2});let $e=!1;const ft=r.materials.uniforms.redRoom,Je=ft.value;ke([...he,{seconds:ge.seconds,draw(at){!$e&&at>=.5&&($e=!0,W());const Fe=ge.sample(at);D=$e?Be(Fe):Fe,ft.value=xe(Je,C<0?ic:0,H(at,.26,.74))}},Ye(Cn(Be(ge.sample(1)),Xt))])}function Ur(){if(me=!1,!T)return;const{ids:C,next:W=C,previous:te=C}=T;r.invalidate(),r.adjacent(-1).fill(wa(W),W),r.adjacent(1).fill(wa(te),te)}function Kn(C){if(Ze){J=C;return}T=C;const{ids:W,below:te}=C;Ce=void 0,r.invalidate();const $=wa(W);k.clear();for(const he of $)k.add(ts(he));h.fill($,W),me||Ur(),(F==null?void 0:F.ref.kind)==="book"&&v.paint.uniforms.bindingWeight.value===1&&h.reserve([F.ref.slot]),r.materials.uniforms.redRoom.value=te?ic:0,z()}function fl(){Me(),F=void 0,h.reserve([]),D=Xt,Y="gallery",e.state({mode:Y}),He=!A.matches,re=He?0:bs,je=-1,z()}function hs(C){const W=i.getBoundingClientRect(),te=(C.clientX-W.left)/W.width,$=(C.clientY-W.top)/W.height;if(L.origin.copy(a.position),L.direction.set(te*2-1,1-$*2,.5).unproject(a).sub(L.origin).normalize(),de||He){if(He&&Math.abs(te-.5)<.146&&Math.abs($-.5)<.21)return{kind:"catalogue"};if(O.copy(p.group.matrixWorld).invert(),L.clone().applyMatrix4(O).intersectBox(sS,U))return{kind:"catalogue"}}return nS(D,L.direction)}function Uo(C){if(B||F||Pe||C.pointerType==="touch")return;const W=hs(C);i.style.cursor=W?"pointer":"grab",Ue=(W==null?void 0:W.kind)==="catalogue",qe=(W==null?void 0:W.kind)==="book"&&(W.distance<1.82||k.has(ts(W.slot)))?W.slot:void 0,e.hover(W,C.clientX,C.clientY),z()}function ko(C){const W=hs(C);qe=(W==null?void 0:W.kind)==="book"&&k.has(ts(W.slot))?W.slot:void 0,e.hover(qe?W:void 0,C.clientX,C.clientY,!0),z()}function Vs(){Pe=void 0,le(),z()}function ul(C){if(!(!C.isPrimary||C.button!==0||F&&!B)){if(i.focus({preventScroll:!0}),i.setPointerCapture(C.pointerId),Pe={id:C.pointerId,x:C.clientX,y:C.clientY,start:D,dragged:!1,skip:B},le(),C.pointerType==="touch"&&!B&&!He){const W=hs(C);(W==null?void 0:W.kind)==="book"&&k.has(ts(W.slot))&&(qe=W.slot,Oe=window.setTimeout(()=>{Oe=void 0,!(!Pe||Pe.id!==C.pointerId||Pe.dragged||B||F)&&(Pe.preview=!0,ko(C))},360))}z()}}function Bo(C){if(!Pe){Uo(C);return}if(Pe.skip||Pe.id!==C.pointerId)return;if(Pe.preview){ko(C);return}const W=C.clientX-Pe.x,te=C.clientY-Pe.y;Math.hypot(W,te)<(Oe===void 0?5:9)&&!Pe.dragged||(Oe!==void 0&&le(),Pe.dragged=!0,He&&Me(),i.style.cursor="grabbing",D=iS(Pe.start,W,te,X,j,a.fov),z())}function E(C){if((Pe==null?void 0:Pe.id)!==C.pointerId)return;if(Pe.preview){Vs();return}const{skip:W,dragged:te}=Pe;if(Oe!==void 0&&(le(),z()),Pe=void 0,W)Se();else if(!te){const $=hs(C);$&&e.select($)}i.style.cursor="grab"}function V(C){if(C.altKey||C.ctrlKey||C.metaKey||pe&&!B)return;if(C.key==="Enter"||C.key===" "){C.preventDefault(),C.repeat||(B?Se():e.select({kind:"catalogue"}));return}const W=C.key.toLowerCase();if(["arrowleft","arrowright","arrowup","arrowdown","a","s","d","w"].includes(W)&&(C.preventDefault(),!(F||B))){if(Y==="well"&&W.length===1){Hs();return}He&&Me(),R.add(W),le(),z()}}const ie={signal:t};A.addEventListener("change",()=>{A.matches&&(w=0,M=void 0,ye=0,Me()),z()},ie),i.addEventListener("pointerdown",ul,ie),i.addEventListener("pointermove",Bo,ie),i.addEventListener("pointerup",E,ie),i.addEventListener("pointercancel",Vs,ie),i.addEventListener("lostpointercapture",C=>{C.pointerId===(Pe==null?void 0:Pe.id)&&Vs()},ie),i.addEventListener("contextmenu",C=>{(Oe!==void 0||Pe!=null&&Pe.preview)&&C.preventDefault()},ie),i.addEventListener("pointerleave",()=>{le(),z()},ie),i.addEventListener("keydown",V,ie),i.addEventListener("keyup",C=>R.delete(C.key.toLowerCase()),ie),i.addEventListener("blur",()=>{R.clear(),Pe&&Vs()},ie),i.addEventListener("webglcontextlost",e.lost,ie);const Q=new ResizeObserver(we),ee=new IntersectionObserver(C=>{ne!==C[0].isIntersecting&&(ne=C[0].isIntersecting,ne&&z())});return ee.observe(i),Q.observe(i),we(),t.addEventListener("abort",()=>{Ae=!0,window.clearTimeout(Oe),cancelAnimationFrame(Ne),Q.disconnect(),ee.disconnect(),K.removeAttribute("data-page-open"),pe==null||pe.dispose(),zr(),I()},{once:!0}),{read:Fr,close:Hs,go:Gs,stairs:Fo,setBooks:Kn,introduction:fl,settle:Me,skipJourney:Se,printed:Ee,deliver:Ai,makeCopy:cl,inspect:ue,binding:be,openingCatalogue:()=>{var C;return((C=q.at(-1))==null?void 0:C.opensCatalogue)===!0},labels(){x.invalidate(),z()}}}export{fS as enterLibrary};
